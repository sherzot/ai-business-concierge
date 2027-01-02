import { FinanceValidationError } from "./foundation.ts";
export const reportKinds = [
  "accounts",
  "cash",
  "arap",
  "budget",
  "bank",
  "history",
  "queue",
] as const;
const uuid =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
export function reportQuery(
  query: Record<string, string>,
  generate: boolean,
): Record<string, unknown> {
  const invalid = (): never => {
    throw new FinanceValidationError("FINANCE_INVALID_INPUT");
  };
  const allowed = generate
    ? [
      "month",
      "kind",
      "accountId",
      "partyId",
      "departmentId",
      "categoryId",
      "snapshotId",
    ]
    : ["offset"];
  if (Object.keys(query).some((k) => !allowed.includes(k))) return invalid();
  if (!generate) {
    if (
      query.offset !== undefined &&
      (!/^(0|[1-9]\d{0,4})$/.test(query.offset) ||
        Number(query.offset) % 50 !== 0)
    ) return invalid();
    return { offset: Number(query.offset ?? "0") };
  }
  if (
    !/^\d{4}-\d{2}-01$/.test(query.month ?? "") ||
    !Number.isFinite(Date.parse(query.month)) ||
    new Date(query.month).toISOString().slice(0, 10) !== query.month ||
    !reportKinds.includes(query.kind as typeof reportKinds[number])
  ) return invalid();
  const filters: Record<string, string> = {};
  for (
    const key of [
      "accountId",
      "partyId",
      "departmentId",
      "categoryId",
      "snapshotId",
    ]
  ) {
    if (query[key] !== undefined && !uuid.test(query[key])) return invalid();
    if (key !== "snapshotId" && query[key]) filters[key] = query[key];
  }
  if (
    filters.accountId && !["accounts", "cash", "bank"].includes(query.kind) ||
    filters.partyId && query.kind !== "arap" ||
    (filters.departmentId || filters.categoryId) && query.kind !== "budget" ||
    query.snapshotId && ["queue", "history"].includes(query.kind)
  ) return invalid();
  return {
    month: query.month,
    kind: query.kind,
    filters,
    ...(query.snapshotId ? { snapshotId: query.snapshotId } : {}),
  };
}
// Only flat allowlisted projection columns are exported. Never dump source JSON.
export const reportColumns = [
  "label",
  "date",
  "state",
  "amount",
  "opening",
  "incoming",
  "outgoing",
  "basis",
  "originalKind",
  "rowKind",
  "side",
  "original",
  "allocated",
  "aging",
  "department",
  "plan",
  "remaining",
  "overspend",
  "from",
  "openingDifference",
  "unmatchedLines",
  "unmatchedEffects",
  "overlap",
  "coverage",
  "module",
  "version",
  "closedAt",
  "checkerName",
  "reason",
] as const;
export function reportsCsv(data: Record<string, unknown>): string {
  if (!Array.isArray(data.rows) || data.rows.length > 10000) {
    throw new FinanceValidationError("FINANCE_REPORT_LIMIT");
  }
  const money = new Set([
    "amount",
    "opening",
    "incoming",
    "outgoing",
    "basis",
    "original",
    "allocated",
    "plan",
    "remaining",
    "overspend",
    "openingDifference",
  ]);
  const quote = (value: unknown, numeric = false): string => {
    if (value === null || value === undefined) return '""';
    if (!["string", "number", "boolean"].includes(typeof value)) {
      throw new Error("Invalid report cell");
    }
    let text = String(value);
    if (numeric) {
      if (!/^-?(0|[1-9]\d*)(\.\d{1,2})?$/.test(text)) {
        throw new Error("Invalid monetary cell");
      }
    } else if (/^[\s\uFEFF]*[=+\-@\t\r\n]/u.test(text)) text = "'" + text;
    return '"' + text.replaceAll('"', '""') + '"';
  };
  const metadata = [
    "contractVersion",
    "month",
    "currency",
    "timeZone",
    "source",
    "periodState",
    "mode",
    "readiness",
    "complete",
    "snapshotVersion",
    "generatedAt",
    "expiresAt",
  ];
  const lines = metadata.map((k) =>
    [quote(k), quote(k === "contractVersion" ? "finance-reports-v1" : data[k])]
      .join(",")
  );
  if (!Array.isArray(data.metrics)) throw new Error("Invalid metrics");
  for (const m of data.metrics) {
    lines.push(
      [
        quote("metric"),
        quote(m.key),
        quote(m.value, true),
        quote(m.state),
        quote(m.reason),
      ].join(","),
    );
  }
  lines.push(reportColumns.map((k) => quote(k)).join(","));
  for (const row of data.rows) {
    lines.push(reportColumns.map((k) => quote(row[k], money.has(k))).join(","));
  }
  const csv = "\uFEFF" + lines.join("\r\n") + "\r\n";
  if (new TextEncoder().encode(csv).length > 5 * 1024 * 1024) {
    throw new FinanceValidationError("FINANCE_REPORT_LIMIT");
  }
  return csv;
}
