import { FinanceValidationError } from "./foundation.ts";
const invalid = (): never => {
  throw new FinanceValidationError("FINANCE_INVALID_INPUT");
};
const uuid =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
export function budgetPayload(
  action: string,
  value: unknown,
): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return invalid();
  }
  const p = value as Record<string, unknown>;
  const keys = action === "create"
    ? ["kind", "month", "data"]
    : action === "edit"
    ? ["expectedVersion", "data"]
    : action === "approve"
    ? ["expectedVersion", "sourceVerified"]
    : action === "reject"
    ? ["expectedVersion", "reason"]
    : ["expectedVersion"];
  if (Object.keys(p).length !== keys.length || keys.some((k) => !(k in p))) {
    return invalid();
  }
  if (action !== "create") {
    if (
      !Number.isSafeInteger(p.expectedVersion) || Number(p.expectedVersion) < 1
    ) return invalid();
    if (action === "approve" && p.sourceVerified !== true) return invalid();
    if (
      action === "reject" &&
      (typeof p.reason !== "string" || !p.reason.trim() ||
        p.reason.length > 500)
    ) return invalid();
    if (action === "edit") {
      if (
        !p.data || typeof p.data !== "object" || Array.isArray(p.data) ||
        JSON.stringify(p.data).length > 65536
      ) return invalid();
    }
    return p;
  }
  if (
    typeof p.month !== "string" || !/^\d{4}-\d{2}-01$/.test(p.month) ||
    !Number.isFinite(Date.parse(p.month)) ||
    new Date(p.month).toISOString().slice(0, 10) !== p.month
  ) return invalid();
  if (!p.data || typeof p.data !== "object" || Array.isArray(p.data)) {
    return invalid();
  }
  const d = p.data as Record<string, unknown>;
  const fields: Record<string, string[]> = {
    setup: ["firstMonth", "mode", "sourceRef", "reason"],
    department: ["name", "sourceRef"],
    category: ["name", "sourceRef"],
    mapping: [
      "previousId",
      "transactionId",
      "classification",
      "departmentId",
      "categoryId",
      "sourceRef",
      "reason",
    ],
    budget: ["previousId", "lines", "sourceRef", "reason"],
    close: ["sourceRef", "reason"],
    reopen: ["snapshotId", "sourceRef", "reason", "actions"],
  };
  const allowed = fields[String(p.kind)];
  if (
    !allowed || Object.keys(d).length !== allowed.length ||
    allowed.some((k) => !(k in d))
  ) return invalid();
  for (
    const k of [
      "sourceRef",
      ...(allowed.includes("reason") ? ["reason"] : []),
      ...(allowed.includes("name") ? ["name"] : []),
    ]
  ) {
    if (
      typeof d[k] !== "string" || !d[k].trim() ||
      d[k].length > (k === "reason" ? 500 : 100)
    ) return invalid();
  }
  for (
    const k of [
      "transactionId",
      "snapshotId",
      "departmentId",
      "categoryId",
      "previousId",
    ].filter((k) => allowed.includes(k))
  ) {
    if (
      d[k] === null && ["departmentId", "categoryId", "previousId"].includes(k)
    ) continue;
    if (typeof d[k] !== "string" || !uuid.test(d[k])) return invalid();
  }
  if (
    p.kind === "setup" &&
    (d.firstMonth !== p.month ||
      !["real", "synthetic"].includes(String(d.mode)))
  ) return invalid();
  if (
    p.kind === "mapping" &&
    (!["operating", "excluded"].includes(String(d.classification)) ||
      d.classification === "operating" && d.categoryId === null ||
      d.classification === "excluded" &&
        (d.categoryId !== null || d.departmentId !== null))
  ) return invalid();
  if (
    p.kind === "reopen" &&
    (!Array.isArray(d.actions) || !d.actions.length || d.actions.length > 6 ||
      new Set(d.actions).size !== d.actions.length || d.actions.some((x) =>
        ![
          "budget",
          "mapping",
          "transactions",
          "arap",
          "reconciliation",
          "opening",
        ].includes(String(x))
      ))
  ) return invalid();
  if (p.kind === "budget") {
    if (!Array.isArray(d.lines) || !d.lines.length || d.lines.length > 200) {
      return invalid();
    }
    const seen = new Set<string>();
    for (const line of d.lines) {
      if (
        !line || typeof line !== "object" || Array.isArray(line) ||
        Object.keys(line).sort().join() !== "amount,categoryId,departmentId" ||
        typeof line.amount !== "string" ||
        !/^(0|[1-9]\d{0,11})(\.\d{1,2})?$/.test(line.amount) ||
        !uuid.test(line.categoryId) ||
        !(line.departmentId === null || uuid.test(line.departmentId))
      ) return invalid();
      const key = String(line.departmentId) + ":" + line.categoryId;
      if (seen.has(key)) return invalid();
      seen.add(key);
    }
  }
  return p;
}
