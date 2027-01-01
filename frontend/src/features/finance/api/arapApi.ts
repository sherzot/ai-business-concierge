import { apiRequest } from "../../../shared/lib/apiClient";
export const arapKinds = [
  "party",
  "party-update",
  "party-archive",
  "invoice",
  "void",
  "binding",
  "allocation",
  "unlink",
] as const;
export type ArapKind = typeof arapKinds[number];
export type Proposal = {
  id: string;
  tenantId: string;
  kind: ArapKind;
  data: Record<string, string>;
  status: "draft" | "submitted" | "approved" | "rejected" | "withdrawn";
  createdBy: string;
  submittedBy: string | null;
  approvedBy: string | null;
  version: number;
  rejectionReason: string | null;
  approvedAt: string | null;
  policyVersion: string;
  unlinked: boolean;
};
export type Party = {
  id: string;
  tenantId: string;
  name: string;
  partyType: "customer" | "supplier" | "both";
  reference: string;
  active: boolean;
};
export type Obligation = {
  id: string;
  tenantId: string;
  side: "ar" | "ap";
  partyId: string;
  partyName: string;
  reference: string;
  amount: string;
  allocated: string;
  open: string;
  currency: "UZS";
  documentDate: string;
  dueDate: string;
  recordDate: string;
  asOf: string;
  sourceRef: string;
  description: string;
  department: string;
  costCenter: string;
  approvedBy: string;
  status: "unpaid" | "partially_paid" | "paid" | "voided";
  overdue: boolean;
  aging: "settled" | "not_due" | "1-30" | "31-60" | "61-90" | "91+";
};
export type Payment = {
  id: string;
  tenantId: string;
  kind: "income" | "expense";
  amount: string;
  allocated: string;
  available: string;
  sourceRef: string;
  accountingDate: string;
  counterpartyLabel: string;
  bindingId: string | null;
  partyId: string | null;
  partyName: string | null;
  classification: "trade_receipt" | "trade_payment" | null;
  currency: "UZS";
  asOf: string;
};
export type DebtSummary = {
  count: number;
  total: string;
  allocated: string;
  open: string;
  overdue: string;
  aging: Record<string, string>;
};
export type ArapRequest = {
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
  throw Error("FINANCE_INVALID_RESPONSE");
};
const obj = (v: unknown): Record<string, unknown> => {
  if (!v || typeof v !== "object" || Array.isArray(v)) return fail();
  return v as Record<string, unknown>;
};
const string = (v: unknown, max = 500): v is string =>
  typeof v === "string" && v.length <= max;
const money = (v: unknown): v is string =>
  typeof v === "string" && v.length <= 100 && /^\d+(?:\.\d{1,2})?$/.test(v);
const date = (v: unknown): v is string =>
  string(v, 10) && /^\d{4}-\d{2}-\d{2}$/.test(v) &&
  Number.isFinite(Date.parse(v + "T00:00:00Z")) &&
  new Date(v + "T00:00:00Z").toISOString().slice(0, 10) === v;
function envelope(v: unknown, tenant: string) {
  const e = obj(v);
  if (e.tenantId !== tenant || e.contractVersion !== "finance-arap-v1") {
    return fail();
  }
  return obj(e.data);
}
function scoped(v: unknown, tenant: string) {
  const x = obj(v);
  if (!uuid(x.id) || x.tenantId !== tenant) return fail();
  return x;
}
function proposal(v: unknown, tenant: string): Proposal {
  const p = scoped(v, tenant);
  if (
    !arapKinds.includes(p.kind as ArapKind) ||
    !["draft", "submitted", "approved", "rejected", "withdrawn"].includes(
      String(p.status),
    ) || !uuid(p.createdBy) || !Number.isSafeInteger(p.version) ||
    Number(p.version) < 1 || typeof p.unlinked !== "boolean" ||
    p.policyVersion !== "AP-D01-08-v1"
  ) return fail();
  for (const k of ["submittedBy", "approvedBy"]) {
    if (p[k] !== null && !uuid(p[k])) return fail();
  }
  for (const k of ["rejectionReason", "approvedAt"]) {
    if (p[k] !== null && !string(p[k])) return fail();
  }
  const d = obj(p.data);
  const allowed = [
    "name",
    "partyType",
    "reference",
    "sourceRef",
    "partyId",
    "reason",
    "side",
    "documentDate",
    "dueDate",
    "amount",
    "description",
    "department",
    "costCenter",
    "invoiceId",
    "paymentId",
    "previousBindingId",
    "classification",
    "bindingId",
    "allocationId",
  ];
  if (Object.keys(d).some((k) => !allowed.includes(k))) return fail();
  for (const [k, v] of Object.entries(d)) {
    if (
      k.endsWith("Id") && !(k === "previousBindingId" && v === "") && !uuid(v)
    ) return fail();
    if (k === "amount" && !money(v)) return fail();
    if (["documentDate", "dueDate"].includes(k) && !date(v)) return fail();
  }

  if (Object.keys(d).length > 12 || Object.values(d).some((v) => !string(v))) {
    return fail();
  }
  return p as Proposal;
}
function party(v: unknown, tenant: string): Party {
  const p = scoped(v, tenant);
  if (
    !string(p.name, 100) || !string(p.reference, 100) ||
    typeof p.active !== "boolean" ||
    !["customer", "supplier", "both"].includes(String(p.partyType))
  ) return fail();
  return p as Party;
}
function obligation(v: unknown, tenant: string): Obligation {
  const x = scoped(v, tenant);
  if (
    !uuid(x.partyId) || !uuid(x.approvedBy) ||
    !["ar", "ap"].includes(String(x.side)) || x.currency !== "UZS" ||
    !["unpaid", "partially_paid", "paid", "voided"].includes(
      String(x.status),
    ) || typeof x.overdue !== "boolean" ||
    !["settled", "not_due", "1-30", "31-60", "61-90", "91+"].includes(
      String(x.aging),
    )
  ) return fail();
  for (const k of ["amount", "allocated", "open"]) {
    if (!money(x[k])) return fail();
  }
  for (const k of ["documentDate", "dueDate", "recordDate", "asOf"]) {
    if (!date(x[k])) return fail();
  }
  for (
    const k of [
      "partyName",
      "reference",
      "sourceRef",
      "description",
      "department",
      "costCenter",
    ]
  ) if (!string(x[k])) return fail();
  return x as Obligation;
}
function payment(v: unknown, tenant: string): Payment {
  const p = scoped(v, tenant);
  if (
    !["income", "expense"].includes(String(p.kind)) || p.currency !== "UZS" ||
    !date(p.accountingDate) || !date(p.asOf)
  ) return fail();
  for (const k of ["amount", "allocated", "available"]) {
    if (!money(p[k])) return fail();
  }
  for (const k of ["bindingId", "partyId"]) {
    if (p[k] !== null && !uuid(p[k])) return fail();
  }
  if (p.partyName !== null && !string(p.partyName, 100)) return fail();
  if (
    p.classification !== null &&
    !["trade_receipt", "trade_payment"].includes(String(p.classification))
  ) return fail();
  for (const k of ["sourceRef", "counterpartyLabel"]) {
    if (!string(p[k], 100)) return fail();
  }
  return p as Payment;
}
function page<T>(d: Record<string, unknown>, parse: (v: unknown) => T) {
  if (
    !Array.isArray(d.items) || d.items.length > 50 ||
    (d.next !== null && !uuid(d.next))
  ) return fail();
  return { items: d.items.map(parse), next: d.next as string | null };
}
async function read(
  tenant: string,
  action: string,
  filters: Record<string, string>,
  signal: AbortSignal,
) {
  const d = envelope(
    await apiRequest<unknown>(
      "/finance/arap/" + action + "?" +
        new URLSearchParams(Object.entries(filters).filter(([, v]) => v)),
      { tenantId: tenant, signal, cache: "no-store" },
    ),
    tenant,
  );
  if (filters.asOf && d.asOf !== filters.asOf) return fail();
  return d;
}
export async function listParties(
  tenant: string,
  filters: Record<string, string>,
  signal: AbortSignal,
) {
  return page(
    await read(tenant, "parties", filters, signal),
    (v) => party(v, tenant),
  );
}
export async function listPayments(
  tenant: string,
  filters: Record<string, string>,
  signal: AbortSignal,
) {
  return page(
    await read(tenant, "payments", filters, signal),
    (v) => payment(v, tenant),
  );
}
export async function listProposals(
  tenant: string,
  filters: Record<string, string>,
  signal: AbortSignal,
) {
  return page(
    await read(tenant, "proposals", filters, signal),
    (v) => proposal(v, tenant),
  );
}
export async function listObligations(
  tenant: string,
  filters: Record<string, string>,
  signal: AbortSignal,
) {
  const d = await read(tenant, "obligations", filters, signal),
    s = obj(d.summary);
  if (!Number.isSafeInteger(s.count) || Number(s.count) < 0) return fail();
  for (const k of ["total", "allocated", "open", "overdue"]) {
    if (!money(s[k])) return fail();
  }
  const buckets = obj(s.aging);
  for (const k of ["not_due", "1-30", "31-60", "61-90", "91+"]) {
    if (!money(buckets[k])) return fail();
  }
  if (!date(d.asOf)) return fail();
  return {
    ...page(d, (v) => obligation(v, tenant)),
    summary: s as DebtSummary,
    asOf: d.asOf,
  };
}
export async function arapDetail(
  tenant: string,
  id: string,
  signal: AbortSignal,
) {
  const d = envelope(
      await apiRequest<unknown>(
        "/finance/arap/proposals/" + encodeURIComponent(id),
        { tenantId: tenant, signal, cache: "no-store" },
      ),
      tenant,
    ),
    p = proposal(d.proposal, tenant);
  if (!Array.isArray(d.history) || d.history.length > 100) return fail();
  const history = d.history.map((v) => {
    const h = obj(v);
    if (!uuid(h.actorId) || !string(h.action, 30) || !string(h.at, 100)) {
      return fail();
    }
    return h as { action: string; actorId: string; at: string };
  });
  const names = obj(d.actorNames),
    participants = new Set([
      p.createdBy,
      p.submittedBy,
      p.approvedBy,
      ...history.map((h) => h.actorId),
    ]);
  for (const [id, n] of Object.entries(names)) {
    if (!uuid(id) || !participants.has(id) || !string(n, 200) || !n.trim()) {
      return fail();
    }
  }
  if (
    d.links !== undefined && (!Array.isArray(d.links) || d.links.length > 100)
  ) return fail();
  const links = ((d.links ?? []) as unknown[]).map((v) => {
    const x = obj(v);
    if (
      !uuid(x.id) || !uuid(x.paymentId) || !string(x.paymentRef, 100) ||
      !money(x.amount) || !date(x.effectiveDate) ||
      typeof x.unlinked !== "boolean"
    ) return fail();
    return x as {
      id: string;
      paymentId: string;
      paymentRef: string;
      amount: string;
      effectiveDate: string;
      unlinked: boolean;
    };
  });
  if (d.linksMore !== undefined && typeof d.linksMore !== "boolean") {
    return fail();
  }
  return {
    proposal: p,
    links,
    linksMore: d.linksMore === true,
    history,
    actorNames: names as Record<string, string>,
  };
}
function receipt(v: unknown, tenant: string) {
  const r = envelope(v, tenant);
  if (
    !uuid(r.id) || !Number.isSafeInteger(r.version) || Number(r.version) < 1
  ) return fail();
  return { id: r.id, version: Number(r.version) };
}
export async function mutateArap(
  tenant: string,
  r: ArapRequest,
  signal: AbortSignal,
) {
  return receipt(
    await apiRequest<unknown>(
      "/finance/arap/proposals" +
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
export async function arapReceipt(
  tenant: string,
  key: string,
  signal: AbortSignal,
) {
  return receipt(
    await apiRequest<unknown>(
      "/finance/arap/requests/" + encodeURIComponent(key),
      { tenantId: tenant, signal, cache: "no-store" },
    ),
    tenant,
  );
}
