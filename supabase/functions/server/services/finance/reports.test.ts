import { reportQuery, reportsCsv } from "./reports.ts";
function eq(a: unknown, b: unknown) {
  if (JSON.stringify(a) !== JSON.stringify(b)) {
    throw new Error(`Expected ${JSON.stringify(b)}, got ${JSON.stringify(a)}`);
  }
}
function fails(fn: () => unknown, code: string) {
  try {
    fn();
  } catch (e) {
    eq((e as Error).message, code);
    return;
  }
  throw new Error("Expected failure");
}
Deno.test("report query enforces report-specific scopes and valid months", () => {
  eq(reportQuery({ kind: "accounts", month: "2020-01-01" }, true), {
    month: "2020-01-01",
    kind: "accounts",
    filters: {},
  });
  const invalidQueries: Record<string, string>[] = [
    {
      kind: "budget",
      month: "2020-01-01",
      accountId: "11111111-1111-4111-8111-111111111111",
    },
    { kind: "accounts", month: "2020-13-01" },
    { kind: "cash", month: "2020-01-02" },
    { kind: "cash", month: "2020-01-01", actor: "fake" },
  ];
  for (const q of invalidQueries) {
    fails(() => reportQuery(q, true), "FINANCE_INVALID_INPUT");
  }
});
Deno.test("report pagination accepts only bounded page offsets", () => {
  eq(reportQuery({ offset: "50" }, false), { offset: 50 });
  for (const offset of ["-1", "1", "NaN", "100000"]) {
    fails(() => reportQuery({ offset }, false), "FINANCE_INVALID_INPUT");
  }
});
const data = (row: Record<string, unknown>) => ({
  rows: [row],
  metrics: [{ key: "net", value: "-0.01", state: "complete", reason: null }],
  month: "2020-01-01",
  currency: "UZS",
});
Deno.test("CSV neutralizes formula text, preserves quotes Unicode and exact signed cents", () => {
  const csv = reportsCsv(
    data({
      label: ' =HYPERLINK("bad")',
      amount: "-0.01",
      sourceRef: "SECRET",
      checkerName: "山田",
    }),
  );
  if (
    !csv.startsWith("\uFEFF") || !csv.includes('"\' =HYPERLINK(""bad"")"') ||
    !csv.includes('"-0.01"') || !csv.includes("山田") || csv.includes("SECRET")
  ) throw new Error("CSV safety mismatch");
});
Deno.test("CSV refuses untyped monetary cells and nested source payloads", () => {
  fails(() => reportsCsv(data({ amount: "=1+1" })), "Invalid monetary cell");
  fails(
    () => reportsCsv(data({ label: { secret: "private" } })),
    "Invalid report cell",
  );
});
Deno.test("CSV refuses row and UTF8 byte overflow instead of truncation", () => {
  fails(
    () => reportsCsv({ rows: Array(10001).fill({}), metrics: [] }),
    "FINANCE_REPORT_LIMIT",
  );
  fails(
    () => reportsCsv(data({ label: "山".repeat(1800000) })),
    "FINANCE_REPORT_LIMIT",
  );
});
