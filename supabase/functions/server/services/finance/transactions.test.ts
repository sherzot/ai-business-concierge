import { transactionPayload } from "./transactions.ts";
const id = "11111111-1111-4111-8111-111111111111";
const valid = {
  kind: "income",
  amount: "0.01",
  accountId: id,
  accountingDate: "2026-12-31",
  sourceRef: "REF",
  category: "advance",
  counterparty: "Synthetic",
};
function check(v: unknown) {
  if (!v) throw Error("Failed");
}
function rejects(v: unknown, action = "create") {
  let failed = false;
  try {
    transactionPayload(action, v);
  } catch {
    failed = true;
  }
  check(failed);
}
Deno.test("transaction exact positive money and unknown fields", () => {
  check(transactionPayload("create", valid));
  for (
    const amount of [
      "0",
      "0.00",
      "-1",
      "01",
      "1e3",
      "1.001",
      "1000000000000",
      1,
    ]
  ) rejects({ ...valid, amount });
  rejects({ ...valid, approvedBy: id });
});
Deno.test("transfer requires two distinct accounts", () => {
  rejects({ ...valid, kind: "transfer" });
  rejects({ ...valid, kind: "transfer", toAccountId: id });
  rejects({ ...valid, toAccountId: id });
  check(
    transactionPayload("create", {
      ...valid,
      kind: "transfer",
      toAccountId: "22222222-2222-4222-8222-222222222222",
    }),
  );
});
Deno.test("transaction source/date and state request validation", () => {
  for (
    const bad of [{ sourceRef: "" }, { category: "" }, { counterparty: "" }, {
      accountingDate: "2026-02-30",
    }, { note: "x".repeat(501) }]
  ) rejects({ ...valid, ...bad });
  rejects({ ...valid, expectedVersion: 0 }, "edit");
  rejects({ expectedVersion: 1, sourceVerified: false }, "approve");
  rejects({ expectedVersion: 1, reason: "", sourceRef: "REF" }, "reverse");
  check(
    transactionPayload("approve", { expectedVersion: 1, sourceVerified: true }),
  );
});
