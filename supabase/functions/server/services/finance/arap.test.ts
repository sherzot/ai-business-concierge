import { arapData, arapDate, arapPayload } from "./arap.ts";
function ok(v: unknown) {
  if (!v) throw Error("Assertion failed");
}
function denied(fn: () => unknown) {
  let failed = false;
  try {
    fn();
  } catch {
    failed = true;
  }
  ok(failed);
}
const id = "11111111-1111-4111-8111-111111111111";
Deno.test("ARAP invoice money, strict fields and exact dates", () => {
  const d = {
    side: "ar",
    partyId: id,
    reference: "INV",
    documentDate: "2026-12-31",
    dueDate: "2027-01-01",
    amount: "0.01",
    sourceRef: "REF",
    description: "Synthetic",
  };
  ok(arapData("invoice", d));
  for (const amount of ["0", "-1", "1.001", "1e3", 1]) {
    denied(() => arapData("invoice", { ...d, amount }));
  }
  denied(() => arapData("invoice", { ...d, approvedBy: id }));
  denied(() => arapData("invoice", { ...d, documentDate: "2026-02-30" }));
  denied(() => arapData("invoice", { ...d, dueDate: "2000-01-01" }));
  ok(!arapDate("2026-02-30"));
});
Deno.test("ARAP identity and reviewed binding are explicit", () => {
  const d = {
    paymentId: id,
    partyId: id,
    previousBindingId: "",
    classification: "trade_receipt",
    sourceRef: "R",
    reason: "Reviewed",
  };
  ok(arapData("binding", d));
  denied(() => arapData("binding", { ...d, partyId: "Same name" }));
  denied(() => arapData("binding", { ...d, classification: "loan" }));
  denied(() =>
    arapData("party", {
      name: "X",
      partyType: "admin",
      reference: "X",
      sourceRef: "X",
    })
  );
  denied(() =>
    arapData("allocation", {
      invoiceId: id,
      paymentId: id,
      amount: "1",
      sourceRef: "X",
    })
  );
});
Deno.test("ARAP commands protect version, approval confirmation and reason", () => {
  denied(() =>
    arapPayload("approve", { expectedVersion: 0, sourceVerified: true })
  );
  denied(() =>
    arapPayload("approve", { expectedVersion: 1, sourceVerified: false })
  );
  denied(() => arapPayload("reject", { expectedVersion: 1, reason: "" }));
  denied(() => arapPayload("create", { kind: "allocation", data: [] }));
  ok(
    arapPayload("create", {
      kind: "party",
      data: { name: "X", partyType: "both", reference: "R", sourceRef: "R" },
    }),
  );
  ok(arapPayload("approve", { expectedVersion: 2, sourceVerified: true }));
});
