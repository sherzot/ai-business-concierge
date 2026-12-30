export type ReportingRecord = Record<string, unknown> & {
  generatedAt: string;
  provenance: Record<string, unknown>;
};
export function requireReportingContract(value: unknown): ReportingRecord {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error("REPORTING_UNAVAILABLE");
  }
  const row = value as Record<string, unknown>;
  const provenance = row.provenance;
  if (
    !provenance || typeof provenance !== "object" ||
    Array.isArray(provenance) ||
    (provenance as Record<string, unknown>).calculation_version !==
      "g1-07-v1" ||
    typeof row.generatedAt !== "string" ||
    !Number.isFinite(Date.parse(row.generatedAt))
  ) throw new Error("REPORTING_UNAVAILABLE");
  return row as ReportingRecord;
}
export function requireCounts(row: unknown, keys: string[]) {
  if (!row || typeof row !== "object" || Array.isArray(row)) {
    throw new Error("REPORTING_UNAVAILABLE");
  }
  for (const key of keys) {
    const value = (row as Record<string, unknown>)[key];
    if (
      typeof value !== "number" || !Number.isSafeInteger(value) || value < 0
    ) throw new Error("REPORTING_UNAVAILABLE");
  }
  return row as Record<string, number>;
}
