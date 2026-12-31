import { apiRequest } from "../../../shared/lib/apiClient";
import { financeCurrencies } from "./financeApi";

export type FinanceAccount = {
  id: string;
  tenantId: string;
  name: string;
  code: string;
  kind: "cash" | "bank";
  currency: string;
  sourceAccountRef: string;
  bankLast4: string;
  status: "draft" | "active" | "frozen" | "archived" | "cancelled";
  createdBy: string;
  version: number;
  opening: null | {
    id: string;
    amount: string;
    cutoverDate: string;
    sourceType: string;
    sourceRef: string;
    note: string;
    status: string;
    createdBy: string;
    rejectionReason: string | null;
  };
  correction: null | {
    id: string;
    kind: "correction" | "reversal";
    amount: string | null;
    sourceRef: string;
    reason: string;
    createdBy: string;
    status: "submitted" | "posted" | "rejected" | "withdrawn";
    rejectionReason: string | null;
  };
  effectiveBalance: null | {
    amount: string | null;
    status: "posted" | "reversed";
    effectId: string | null;
    currency: "UZS";
    cutoverDate: string;
  };
  registerBalance?: null | { opening: string | null; incoming: string; outgoing: string; balance: string | null; currency: "UZS"; asOf: string; cutoverDate: string | null };
  initialBalance: null | {
    amount: string;
    currency: "UZS";
    cutoverDate: string;
    approvedBy: string;
    postedAt: string;
    policyVersion: string;
  };
};
export type BalanceEffect = {
  id: string;
  kind: "correction" | "reversal";
  amount: string | null;
  reversedAmount: string | null;
  approvedBy: string;
  preparedBy: string;
  postedAt: string;
  version: number;
};
export type AccountHistory = {
  action: string;
  actorId: string;
  version: number | null;
  at: string;
};
type Envelope = { tenantId: string; contractVersion: string; data: unknown };
const uuid = (v: unknown): v is string =>
  typeof v === "string" && /^[0-9a-f-]{36}$/i.test(v);
const text = (v: unknown, max = 500): v is string =>
  typeof v === "string" && v.length <= max;
const decimal = (v: unknown) =>
  text(v, 15) && /^(?:0|[1-9]\d{0,11})(?:\.\d{1,2})?$/.test(v);
const date = (v: unknown) =>
  text(v, 10) && /^\d{4}-\d{2}-\d{2}$/.test(v) &&
  new Date(v + "T00:00:00Z").toISOString().slice(0, 10) === v;
function fail(): never {
  throw new Error("FINANCE_INVALID_RESPONSE");
}
function record(v: unknown): Record<string, unknown> {
  if (!v || typeof v !== "object" || Array.isArray(v)) return fail();
  return v as Record<string, unknown>;
}
function unwrap(value: unknown, tenant: string) {
  const e = record(value) as unknown as Envelope;
  if (e.tenantId !== tenant || e.contractVersion !== "finance-accounts-v1") {
    fail();
  }
  return record(e.data);
}
function account(v: unknown, tenant: string): FinanceAccount {
  const a = record(v);
  if (
    !uuid(a.id) || a.tenantId !== tenant || !uuid(a.createdBy) ||
    !Number.isInteger(a.version) || Number(a.version) < 1 ||
    !text(a.name, 100) || !text(a.code, 32) || !text(a.sourceAccountRef, 64) ||
    !text(a.bankLast4, 4) ||
    !["cash", "bank"].includes(String(a.kind)) ||
    !financeCurrencies.includes(
      a.currency as typeof financeCurrencies[number],
    ) ||
    !["draft", "active", "frozen", "archived", "cancelled"].includes(
      String(a.status),
    )
  ) fail();
  if (a.opening !== null) {
    const o = record(a.opening);
    if (
      !uuid(o.id) || !uuid(o.createdBy) || !decimal(o.amount) ||
      !date(o.cutoverDate) ||
      !text(o.note) || !text(o.sourceRef, 100) ||
      !["bank_statement", "cash_count"].includes(String(o.sourceType)) ||
      !["draft", "submitted", "posted", "rejected", "withdrawn", "cancelled"]
        .includes(String(o.status)) ||
      !(o.rejectionReason === null || text(o.rejectionReason))
    ) fail();
  }
  if (a.initialBalance !== null) {
    const b = record(a.initialBalance);
    if (
      !decimal(b.amount) || b.currency !== "UZS" || a.currency !== "UZS" ||
      !date(b.cutoverDate) ||
      !uuid(b.approvedBy) || !text(b.postedAt, 40) ||
      !Number.isFinite(Date.parse(b.postedAt)) ||
      b.policyVersion !== "finance-accounts-v1"
    ) fail();
  }
  if (a.correction !== null) {
    const c = record(a.correction);
    if (
      !uuid(c.id) || !uuid(c.createdBy) ||
      !["correction", "reversal"].includes(String(c.kind)) ||
      !(c.kind === "reversal" ? c.amount === null : decimal(c.amount)) ||
      !text(c.sourceRef, 100) || !text(c.reason) ||
      !["submitted", "posted", "rejected", "withdrawn"].includes(
        String(c.status),
      ) || !(c.rejectionReason === null || text(c.rejectionReason))
    ) fail();
  }
  if (a.effectiveBalance !== null) {
    const e = record(a.effectiveBalance);
    if (
      a.initialBalance === null || e.currency !== "UZS" ||
      !date(e.cutoverDate) || !(e.effectId === null || uuid(e.effectId)) ||
      !(e.status === "reversed"
        ? e.amount === null && uuid(e.effectId)
        : e.status === "posted" && decimal(e.amount))
    ) fail();
  } else if (a.initialBalance !== null) fail();
  if (a.registerBalance !== undefined && a.registerBalance !== null) {
    const r = record(a.registerBalance);
    for (const k of ["incoming", "outgoing"]) if (typeof r[k] !== "string" || !/^\d+(?:\.\d{1,2})?$/.test(r[k] as string)) return fail();
    for (const k of ["opening", "balance"]) if (r[k] !== null && (typeof r[k] !== "string" || !/^\d+(?:\.\d{1,2})?$/.test(r[k] as string))) return fail();
    if (r.currency !== "UZS" || typeof r.asOf !== "string" || (r.cutoverDate !== null && !date(r.cutoverDate))) return fail();
  }
  return a as unknown as FinanceAccount;
}
export async function listAccounts(
  tenant: string,
  signal: AbortSignal,
  after?: string,
) {
  const d = unwrap(
    await apiRequest<unknown>(
      "/finance/accounts" +
        (after ? `?after=${encodeURIComponent(after)}` : ""),
      { tenantId: tenant, signal, cache: "no-store" },
    ),
    tenant,
  );
  if (
    !Array.isArray(d.items) || d.items.length > 50 ||
    !(d.next === null || uuid(d.next))
  ) return fail();
  return {
    items: d.items.map((v) => account(v, tenant)),
    next: d.next as string | null,
  };
}
export async function accountDetail(
  tenant: string,
  id: string,
  signal: AbortSignal,
) {
  const d = unwrap(
    await apiRequest<unknown>(`/finance/accounts/${encodeURIComponent(id)}`, {
      tenantId: tenant,
      signal,
      cache: "no-store",
    }),
    tenant,
  );
  const a = account(d.account, tenant);
  if (
    a.id !== id || !Array.isArray(d.history) || d.history.length > 100 ||
    d.history.some((v) => {
      const h = record(v);
      return !text(h.action, 30) || !uuid(h.actorId) ||
        !(h.version === null || Number.isInteger(h.version)) ||
        !text(h.at, 40) || !Number.isFinite(Date.parse(h.at));
    })
  ) return fail();
  if (!Array.isArray(d.effects) || d.effects.length > 100) return fail();
  for (const v of d.effects) {
    const e = record(v);
    if (
      !uuid(e.id) || !uuid(e.approvedBy) || !uuid(e.preparedBy) ||
      e.approvedBy === e.preparedBy ||
      !Number.isInteger(e.version) || !text(e.postedAt, 40) ||
      !Number.isFinite(Date.parse(e.postedAt)) ||
      !(e.reversedAmount === null || decimal(e.reversedAmount)) ||
      !(e.kind === "reversal"
        ? e.amount === null
        : e.kind === "correction" && decimal(e.amount))
    ) fail();
  }
  const participants = new Set(
    [
      a.createdBy,
      a.opening?.createdBy,
      a.initialBalance?.approvedBy,
      a.correction?.createdBy,
      ...(d.history as AccountHistory[]).map((h) => h.actorId),
      ...(d.effects as BalanceEffect[]).flatMap(
        (e) => [e.approvedBy, e.preparedBy],
      ),
    ].filter(Boolean),
  );
  const actorNames: Record<string, string> = {};
  if (d.actorNames !== undefined) {
    const labels = record(d.actorNames);
    if (Object.keys(labels).length > 304) return fail();
    for (const [id, name] of Object.entries(labels)) {
      if (
        !uuid(id) || !participants.has(id) || !text(name, 200) || !name.trim()
      ) return fail();
      actorNames[id] = name;
    }
  }
  return {
    account: a,
    actorNames,
    history: d.history as AccountHistory[],
    effects: d.effects as BalanceEffect[],
  };
}
export type AccountMutation = {
  key: string;
  action: string;
  id?: string;
  payload: Record<string, unknown>;
};
function mutationResult(v: unknown, tenant: string) {
  const d = unwrap(v, tenant);
  if (!uuid(d.id) || !Number.isInteger(d.version) || Number(d.version) < 1) {
    return fail();
  }
  return { id: d.id, version: d.version as number };
}
export async function mutateAccount(
  tenant: string,
  request: AccountMutation,
  signal: AbortSignal,
) {
  const path = request.action === "create"
    ? "/finance/accounts"
    : `/finance/accounts/${encodeURIComponent(request.id!)}/${
      encodeURIComponent(request.action)
    }`;
  return mutationResult(
    await apiRequest<unknown>(path, {
      method: "POST",
      tenantId: tenant,
      signal,
      headers: { "Idempotency-Key": request.key },
      body: JSON.stringify(request.payload),
    }),
    tenant,
  );
}
export async function accountReceipt(
  tenant: string,
  key: string,
  signal: AbortSignal,
) {
  return mutationResult(
    await apiRequest<unknown>(`/finance/requests/${encodeURIComponent(key)}`, {
      tenantId: tenant,
      signal,
      cache: "no-store",
    }),
    tenant,
  );
}
