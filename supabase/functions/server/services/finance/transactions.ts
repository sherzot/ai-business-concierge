import { openingAmount } from "./accounts.ts";
import { FinanceValidationError } from "./foundation.ts";
const fail = () => {
  throw new FinanceValidationError("FINANCE_INVALID_INPUT");
};
const id = (v: unknown) =>
  typeof v === "string" &&
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
    .test(v);
export function transactionPayload(action: string, value: unknown) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return fail();
  }
  const p = value as Record<string, unknown>;
  const financial = [
    "kind",
    "accountId",
    "toAccountId",
    "amount",
    "accountingDate",
    "sourceRef",
    "category",
    "counterparty",
    "department",
    "costCenter",
    "note",
  ];
  const fields: Record<string, string[]> = {
    create: financial,
    edit: ["expectedVersion", ...financial],
    reverse: ["expectedVersion", "sourceRef", "reason"],
    submit: ["expectedVersion"],
    withdraw: ["expectedVersion"],
    reject: ["expectedVersion", "reason"],
    approve: ["expectedVersion", "sourceVerified"],
  };
  if (
    !fields[action] || Object.keys(p).some((k) => !fields[action].includes(k))
  ) return fail();
  if (
    action !== "create" &&
    (!Number.isInteger(p.expectedVersion) || Number(p.expectedVersion) < 1 ||
      Number(p.expectedVersion) > 999999999)
  ) return fail();
  if (
    Object.entries(p).some(([k, v]) =>
      !["expectedVersion", "sourceVerified"].includes(k) &&
      typeof v !== "string"
    )
  ) return fail();
  if (["create", "edit"].includes(action)) {
    openingAmount(p.amount, "UZS");
    if (
      !/[1-9]/.test(p.amount as string) ||
      !["income", "expense", "transfer"].includes(String(p.kind)) ||
      !id(p.accountId)
    ) return fail();
    if (
      p.kind === "transfer"
        ? !id(p.toAccountId) || p.toAccountId === p.accountId
        : p.toAccountId !== undefined
    ) return fail();
    if (
      typeof p.accountingDate !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(p.accountingDate) ||
      !Number.isFinite(Date.parse(p.accountingDate + "T00:00:00Z")) ||
      new Date(p.accountingDate + "T00:00:00Z").toISOString().slice(0, 10) !==
        p.accountingDate
    ) return fail();
    for (const k of ["sourceRef", "category", "counterparty"]) {
      if (
        typeof p[k] !== "string" || !(p[k] as string).trim() ||
        (p[k] as string).length > 100
      ) return fail();
    }
    for (const k of ["department", "costCenter", "note"]) {
      if (
        p[k] !== undefined &&
        (p[k] as string).length > (k === "note" ? 500 : 100)
      ) return fail();
    }
  }
  if (
    ["reverse", "reject"].includes(action) &&
    (typeof p.reason !== "string" || !p.reason.trim() || p.reason.length > 500)
  ) return fail();
  if (
    action === "reverse" &&
    (typeof p.sourceRef !== "string" || !p.sourceRef.trim() ||
      p.sourceRef.length > 100)
  ) return fail();
  if (action === "approve" && p.sourceVerified !== true) {
    throw new FinanceValidationError("FINANCE_SOURCE_REQUIRED");
  }
  return p;
}
