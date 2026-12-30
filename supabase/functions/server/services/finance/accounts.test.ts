import { accountPayload, openingAmount } from "./accounts.ts";
function eq(a: unknown, b: unknown) {
  if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error("Mismatch");
}
for (const currency of ["UZS", "USD", "EUR", "RUB"]) {
  Deno.test(`account amounts ${currency} are bounded exact decimals`, () => {
    eq(openingAmount("999999999999.99", currency), "999999999999.99");
    eq(openingAmount("0", currency), "0");
    for (
      const v of [
        1,
        "-1",
        "01",
        "1e3",
        "1.001",
        "1000000000000",
        "0.000",
        "NaN",
      ]
    ) {
      let failed = false;
      try {
        openingAmount(v, currency);
      } catch {
        failed = true;
      }
      eq(failed, true);
    }
  });
}
Deno.test("JPY integer only; unknown currency denied", () => {
  eq(openingAmount("999999999999", "JPY"), "999999999999");
  for (const [v, c] of [["1.00", "JPY"], ["1", "XXX"]]) {
    let failed = false;
    try {
      openingAmount(v, c);
    } catch {
      failed = true;
    }
    eq(failed, true);
  }
});
Deno.test("account payload rejects authority injection and unsafe versions", () => {
  for (
    const p of [
      { expectedVersion: 1, role: "leader" },
      { expectedVersion: 0 },
      { expectedVersion: 1.5 },
      { expectedVersion: "1" },
      { expectedVersion: 1, name: 12 },
    ]
  ) {
    let failed = false;
    try {
      accountPayload("edit", p);
    } catch {
      failed = true;
    }
    eq(failed, true);
  }
  eq(accountPayload("submit", { expectedVersion: 2 }), { expectedVersion: 2 });
});
Deno.test("approval explicitly verifies source; opening rejects numeric transport", () => {
  for (
    const [action, p] of [["approve", {
      expectedVersion: 1,
      sourceVerified: false,
    }], ["opening", { expectedVersion: 1, amount: 10 }]] as const
  ) {
    let failed = false;
    try {
      accountPayload(action, p);
    } catch {
      failed = true;
    }
    eq(failed, true);
  }
  eq(accountPayload("approve", { expectedVersion: 2, sourceVerified: true }), {
    expectedVersion: 2,
    sourceVerified: true,
  });
});

Deno.test("correction and reversal reject unsafe amounts, authority and missing evidence", () => {
  const valid = {
    expectedVersion: 1,
    kind: "correction",
    amount: "12.50",
    sourceRef: "TEST",
    reason: "Synthetic",
  };
  eq(accountPayload("correction", valid), valid);
  eq(
    accountPayload("correction", {
      expectedVersion: 1,
      kind: "reversal",
      sourceRef: "TEST",
      reason: "Synthetic",
    }).kind,
    "reversal",
  );
  for (
    const p of [
      { ...valid, amount: "1.001" },
      { ...valid, amount: 1 },
      { ...valid, kind: "reversal" },
      { ...valid, reason: " " },
      { ...valid, sourceRef: "" },
      { ...valid, approvedBy: "spoof" },
    ]
  ) {
    let failed = false;
    try {
      accountPayload("correction", p);
    } catch {
      failed = true;
    }
    eq(failed, true);
  }
  let failed = false;
  try {
    accountPayload("correction-approve", {
      expectedVersion: 1,
      sourceVerified: false,
    });
  } catch {
    failed = true;
  }
  eq(failed, true);
});
