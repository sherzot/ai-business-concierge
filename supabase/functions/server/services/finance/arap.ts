import { FinanceValidationError } from "./foundation.ts";
import { openingAmount } from "./accounts.ts";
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
const fields: Record<string, string[]> = {
  party: ["name", "partyType", "reference", "sourceRef"],
  "party-update": ["partyId", "name", "sourceRef", "reason"],
  "party-archive": ["partyId", "sourceRef", "reason"],
  invoice: [
    "side",
    "partyId",
    "reference",
    "documentDate",
    "dueDate",
    "amount",
    "sourceRef",
    "description",
    "department",
    "costCenter",
  ],
  void: ["invoiceId", "sourceRef", "reason"],
  binding: [
    "paymentId",
    "partyId",
    "previousBindingId",
    "classification",
    "sourceRef",
    "reason",
  ],
  allocation: ["invoiceId", "paymentId", "bindingId", "amount", "sourceRef"],
  unlink: ["allocationId", "sourceRef", "reason"],
};
const fail = (): never => {
  throw new FinanceValidationError("FINANCE_INVALID_INPUT");
};
const record = (v: unknown): Record<string, unknown> => {
  if (!v || typeof v !== "object" || Array.isArray(v)) return fail();
  return v as Record<string, unknown>;
};
const uuid = (v: string) =>
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
    .test(v);
export function arapDate(v: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(v) &&
    Number.isFinite(Date.parse(v + "T00:00:00Z")) &&
    new Date(v + "T00:00:00Z").toISOString().slice(0, 10) === v;
}
export function arapData(kind: string | undefined, value: unknown) {
  const d = record(value),
    allowed = kind ? fields[kind] : [...new Set(Object.values(fields).flat())];
  if (!allowed || Object.keys(d).some((k) => !allowed.includes(k))) {
    return fail();
  }
  for (const [k, v] of Object.entries(d)) {
    if (
      typeof v !== "string" ||
      v.length > (["description", "reason"].includes(k) ? 500 : 100) ||
      (!["department", "costCenter", "previousBindingId"].includes(k) &&
        !v.trim())
    ) return fail();
    if (k.endsWith("Id") && !(k === "previousBindingId" && !v) && !uuid(v)) {
      return fail();
    }
    if (k === "amount") {
      openingAmount(v, "UZS");
      if (!/[1-9]/.test(v)) return fail();
    }
    if (["documentDate", "dueDate"].includes(k) && !arapDate(v)) return fail();
  }
  if (kind) {
    for (
      const k of allowed.filter((k) =>
        !["department", "costCenter"].includes(k)
      )
    ) if (!(k in d)) return fail();
  }
  if (
    d.partyType !== undefined &&
    !["customer", "supplier", "both"].includes(String(d.partyType))
  ) return fail();
  if (d.side !== undefined && !["ar", "ap"].includes(String(d.side))) {
    return fail();
  }
  if (
    d.classification !== undefined &&
    !["trade_receipt", "trade_payment"].includes(String(d.classification))
  ) return fail();
  if (
    typeof d.documentDate === "string" && typeof d.dueDate === "string" &&
    d.dueDate < d.documentDate
  ) return fail();
  return d;
}
export function arapPayload(action: string, value: unknown) {
  const p = record(value);
  const allowed = action === "create"
    ? ["kind", "data"]
    : action === "edit"
    ? ["expectedVersion", "data"]
    : action === "approve"
    ? ["expectedVersion", "sourceVerified"]
    : action === "reject"
    ? ["expectedVersion", "reason"]
    : ["submit", "withdraw"].includes(action)
    ? ["expectedVersion"]
    : null;
  if (!allowed || Object.keys(p).some((k) => !allowed.includes(k))) {
    return fail();
  }
  if (
    action !== "create" &&
    (!Number.isInteger(p.expectedVersion) || Number(p.expectedVersion) < 1 ||
      Number(p.expectedVersion) > 999999999)
  ) return fail();
  if (action === "create") {
    if (
      typeof p.kind !== "string" ||
      !arapKinds.includes(p.kind as typeof arapKinds[number])
    ) return fail();
    arapData(p.kind, p.data);
  }
  if (action === "edit") arapData(undefined, p.data);
  if (
    action === "reject" &&
    (typeof p.reason !== "string" || !p.reason.trim() || p.reason.length > 500)
  ) return fail();
  if (action === "approve" && p.sourceVerified !== true) {
    throw new FinanceValidationError("FINANCE_SOURCE_REQUIRED");
  }
  return p;
}
