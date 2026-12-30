import { financeCurrency, FinanceValidationError } from "./foundation.ts";

export function openingAmount(value: unknown, currency: unknown): string {
  const unit = financeCurrency(currency);
  if (
    typeof value !== "string" ||
    !(unit === "JPY"
      ? /^(?:0|[1-9]\d{0,11})$/
      : /^(?:0|[1-9]\d{0,11})(?:\.\d{1,2})?$/).test(value)
  ) throw new FinanceValidationError("FINANCE_INVALID_INPUT");
  return value;
}
export const accountActions = [
  "create",
  "edit",
  "opening",
  "submit",
  "withdraw",
  "reject",
  "approve",
  "cancel",
  "archive",
  "freeze",
  "correction",
  "correction-approve",
  "correction-reject",
  "correction-withdraw",
] as const;
export function accountPayload(action: string, value: unknown) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new FinanceValidationError("FINANCE_INVALID_INPUT");
  }
  const p = value as Record<string, unknown>;
  const fields: Record<string, string[]> = {
    create: [
      "code",
      "name",
      "kind",
      "currency",
      "sourceAccountRef",
      "bankLast4",
    ],
    edit: ["expectedVersion", "code", "name", "sourceAccountRef", "bankLast4"],
    opening: [
      "expectedVersion",
      "amount",
      "cutoverDate",
      "sourceType",
      "sourceRef",
      "note",
    ],
    correction: ["expectedVersion", "kind", "amount", "sourceRef", "reason"],
    "correction-approve": ["expectedVersion", "sourceVerified"],
    "correction-reject": ["expectedVersion", "reason"],
    "correction-withdraw": ["expectedVersion"],
    approve: ["expectedVersion", "sourceVerified"],
    reject: ["expectedVersion", "reason"],
    freeze: ["expectedVersion", "reason"],
    submit: ["expectedVersion"],
    withdraw: ["expectedVersion"],
    cancel: ["expectedVersion"],
    archive: ["expectedVersion"],
  };
  const allowed = fields[action];
  if (!allowed || Object.keys(p).some((k) => !allowed.includes(k))) {
    throw new FinanceValidationError("FINANCE_INVALID_INPUT");
  }
  if (
    action !== "create" &&
    (!Number.isInteger(p.expectedVersion) || Number(p.expectedVersion) < 1 ||
      Number(p.expectedVersion) > 999999999)
  ) {
    throw new FinanceValidationError("FINANCE_INVALID_INPUT");
  }
  for (const [key, v] of Object.entries(p)) {
    if (
      !["expectedVersion", "sourceVerified"].includes(key) &&
      typeof v !== "string"
    ) {
      throw new FinanceValidationError("FINANCE_INVALID_INPUT");
    }
  }
  if (action === "opening") openingAmount(p.amount, "UZS");
  if (action === "correction") {
    if (p.kind === "correction") openingAmount(p.amount, "UZS");
    else if (p.kind !== "reversal" || "amount" in p) {
      throw new FinanceValidationError("FINANCE_INVALID_INPUT");
    }
    if (
      typeof p.reason !== "string" || !p.reason.trim() ||
      p.reason.length > 500 ||
      typeof p.sourceRef !== "string" || !p.sourceRef.trim() ||
      p.sourceRef.length > 100
    ) throw new FinanceValidationError("FINANCE_INVALID_INPUT");
  }
  if (
    ["approve", "correction-approve"].includes(action) &&
    p.sourceVerified !== true
  ) {
    throw new FinanceValidationError("FINANCE_SOURCE_REQUIRED");
  }
  return p;
}
