import { budgetPayload } from "./budget.ts";
const id = "11111111-1111-4111-8111-000000000001";
const draft = {
  kind: "budget",
  month: "2026-01-01",
  data: {
    previousId: null,
    lines: [{ departmentId: null, categoryId: id, amount: "1000000.00" }],
    sourceRef: "BUDGET",
    reason: "Reviewed",
  },
};
function rejects(v: unknown, action = "create") {
  try {
    budgetPayload(action, v);
  } catch {
    return;
  }
  throw new Error("Expected validation denial");
}
Deno.test("budget accepts explicit zero and preserves fixed decimal text", () => {
  const p = budgetPayload("create", draft);
  if (JSON.stringify(p) !== JSON.stringify(draft)) throw new Error();
  budgetPayload("create", {
    ...draft,
    data: { ...draft.data, lines: [{ ...draft.data.lines[0], amount: "0" }] },
  });
});
Deno.test("budget denies unknown fields and duplicate terminal dimensions", () => {
  rejects({ ...draft, tenantId: "spoof" });
  rejects({
    ...draft,
    data: { ...draft.data, lines: [...draft.data.lines, ...draft.data.lines] },
  });
  rejects({ ...draft, data: { ...draft.data, basis: "accrual" } });
});
Deno.test("budget denies invalid dates, precision, negative, exponent and numeric money", () => {
  for (const month of ["2026-13-01", "2026-01-02", "not-month"]) {
    rejects({ ...draft, month });
  }
  for (const amount of ["-1", "1e5", "0.001", 100, "1000000000000"]) {
    rejects({
      ...draft,
      data: { ...draft.data, lines: [{ ...draft.data.lines[0], amount }] },
    });
  }
});
Deno.test("classification requires reviewed IDs and explicit exclusion", () => {
  const d = {
    transactionId: id,
    previousId: null,
    classification: "operating",
    departmentId: null,
    categoryId: id,
    sourceRef: "SOURCE",
    reason: "Review",
  };
  budgetPayload("create", { kind: "mapping", month: "2026-01-01", data: d });
  rejects({
    kind: "mapping",
    month: "2026-01-01",
    data: { ...d, categoryId: null },
  });
  rejects({
    kind: "mapping",
    month: "2026-01-01",
    data: { ...d, classification: "excluded" },
  });
});
Deno.test("approval requires exact version, explicit evidence and bounded reason", () => {
  rejects({ expectedVersion: 1, sourceVerified: false }, "approve");
  rejects({ expectedVersion: "1", sourceVerified: true }, "approve");
  rejects({ expectedVersion: 1, sourceVerified: true, actor: id }, "approve");
  rejects({ expectedVersion: 1, reason: " " }, "reject");
  budgetPayload("approve", { expectedVersion: 1, sourceVerified: true });
});
Deno.test("setup must use selected first month and explicit mode", () => {
  rejects({
    kind: "setup",
    month: "2026-01-01",
    data: {
      firstMonth: "2026-02-01",
      mode: "real",
      sourceRef: "PILOT",
      reason: "Cutover",
    },
  });
  rejects({
    kind: "setup",
    month: "2026-01-01",
    data: {
      firstMonth: "2026-01-01",
      mode: "unchecked",
      sourceRef: "PILOT",
      reason: "Cutover",
    },
  });
});

Deno.test("reopen requires explicit nonempty permitted actions", () => {
  const d = {
    snapshotId: id,
    sourceRef: "FIX",
    reason: "Budget only",
    actions: ["budget"],
  };
  budgetPayload("create", { kind: "reopen", month: "2026-01-01", data: d });
  for (const actions of [[], ["admin"], ["budget", "budget"]]) {
    rejects({ kind: "reopen", month: "2026-01-01", data: { ...d, actions } });
  }
});
