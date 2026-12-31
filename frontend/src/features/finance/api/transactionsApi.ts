import { apiRequest } from "../../../shared/lib/apiClient";
export type FinanceTransaction = {
  id: string;
  tenantId: string;
  kind: "income" | "expense" | "transfer" | "reversal";
  accountId: string;
  toAccountId: string | null;
  originalId: string | null;
  amount: string;
  currency: "UZS";
  accountingDate: string;
  sourceRef: string;
  category: string;
  counterparty: string;
  department: string;
  costCenter: string;
  note: string;
  createdBy: string;
  submittedBy: string | null;
  approvedBy: string | null;
  status: "draft" | "submitted" | "posted" | "rejected" | "withdrawn";
  version: number;
  reversed: boolean;
  rejectionReason: string | null;
  postedAt: string | null;
  policyVersion: string;
};
export type TransactionRequest = {
  action: string;
  id?: string;
  payload: Record<string, unknown>;
  key: string;
};
const uuid = (v: unknown): v is string =>
  typeof v === "string" &&
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
    .test(v);
const fail = (): never => {
  throw new Error("FINANCE_INVALID_RESPONSE");
};
function record(v: unknown): Record<string, unknown> {
  if (!v || typeof v !== "object" || Array.isArray(v)) return fail();
  return v as Record<string, unknown>;
}
function unwrap(v: unknown, tenant: string) {
  const e = record(v);
  if (
    e.tenantId !== tenant || e.contractVersion !== "finance-transactions-v1"
  ) return fail();
  return record(e.data);
}
function transaction(v: unknown, tenant: string) {
  const t = record(v);
  if (
    !uuid(t.id) || t.tenantId !== tenant || !uuid(t.accountId) ||
    !uuid(t.createdBy) ||
    !["income", "expense", "transfer", "reversal"].includes(String(t.kind)) ||
    !["draft", "submitted", "posted", "rejected", "withdrawn"].includes(
      String(t.status),
    ) || t.currency !== "UZS" || typeof t.amount !== "string" ||
    !/^\d{1,12}\.\d{2}$/.test(t.amount) || !Number.isInteger(t.version) ||
    Number(t.version) < 1 || typeof t.reversed !== "boolean"
  ) return fail();
  for (const k of ["toAccountId", "originalId", "submittedBy", "approvedBy"]) {
    if (t[k] !== null && !uuid(t[k])) return fail();
  }
  for (
    const k of [
      "sourceRef",
      "category",
      "counterparty",
      "department",
      "costCenter",
      "note",
      "accountingDate",
      "policyVersion",
    ]
  ) {
    if (
      typeof t[k] !== "string" || (t[k] as string).length > 500
    ) return fail();
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(t.accountingDate as string)) return fail();
  for (const k of ["rejectionReason", "postedAt"]) {
    if (t[k] !== null && typeof t[k] !== "string") return fail();
  }
  return t as FinanceTransaction;
}
export async function listTransactions(
  tenant: string,
  filters: Record<string, string>,
  signal: AbortSignal,
) {
  const d = unwrap(
    await apiRequest<unknown>(
      "/finance/transactions?" +
        new URLSearchParams(Object.entries(filters).filter(([, v]) => v)),
      { tenantId: tenant, signal, cache: "no-store" },
    ),
    tenant,
  );
  if (
    !Array.isArray(d.items) || d.items.length > 50 ||
    (d.next !== null && !uuid(d.next))
  ) return fail();
  return {
    items: d.items.map((x) => transaction(x, tenant)),
    next: d.next as string | null,
  };
}
export async function transactionDetail(
  tenant: string,
  id: string,
  signal: AbortSignal,
) {
  const d = unwrap(
    await apiRequest<unknown>(
      "/finance/transactions/" + encodeURIComponent(id),
      { tenantId: tenant, signal, cache: "no-store" },
    ),
    tenant,
  );
  const t = transaction(d.transaction, tenant);
  if (!Array.isArray(d.history) || d.history.length > 100) return fail();
  const history = d.history.map((x) => {
    const h = record(x);
    if (
      !uuid(h.actorId) || typeof h.action !== "string" ||
      typeof h.at !== "string"
    ) return fail();
    return h as { actorId: string; action: string; at: string };
  });
  const names = record(d.actorNames),
    participants = new Set([
      t.createdBy,
      t.submittedBy,
      t.approvedBy,
      ...history.map((h) => h.actorId),
    ]);
  for (const [id, name] of Object.entries(names)) {
    if (
      !uuid(id) || !participants.has(id) || typeof name !== "string" ||
      !name.trim() || name.length > 200
    ) return fail();
  }
  return {
    transaction: t,
    history,
    actorNames: names as Record<string, string>,
  };
}
function receipt(v: unknown, tenant: string) {
  const d = unwrap(v, tenant);
  if (!uuid(d.id) || !Number.isInteger(d.version) || Number(d.version) < 1) {
    return fail();
  }
  return { id: d.id, version: Number(d.version) };
}
export async function mutateTransaction(
  tenant: string,
  r: TransactionRequest,
  signal: AbortSignal,
) {
  return receipt(
    await apiRequest<unknown>(
      "/finance/transactions" +
        (r.id ? "/" + encodeURIComponent(r.id) + "/" + r.action : ""),
      {
        tenantId: tenant,
        method: "POST",
        headers: { "Idempotency-Key": r.key },
        body: JSON.stringify(r.payload),
        signal,
      },
    ),
    tenant,
  );
}
export async function transactionReceipt(
  tenant: string,
  key: string,
  signal: AbortSignal,
) {
  return receipt(
    await apiRequest<unknown>(
      "/finance/transaction-requests/" + encodeURIComponent(key),
      { tenantId: tenant, signal, cache: "no-store" },
    ),
    tenant,
  );
}
export function tashkentToday() {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone: "Asia/Tashkent",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const part = (type: string) => parts.find((p) => p.type === type)!.value;
  return `${part("year")}-${part("month")}-${part("day")}`;
}
