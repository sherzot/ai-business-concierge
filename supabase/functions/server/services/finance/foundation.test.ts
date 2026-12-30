import {
  decimalAmount,
  estimateUzs,
  FINANCE_PILOT,
  financeCurrency,
  FinanceValidationError,
  PILOT_CURRENCIES,
} from "./foundation.ts";
function equal(actual: unknown, expected: unknown) {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error("Unexpected finance result");
  }
}
function rejects(fn: () => unknown, code: string) {
  try {
    fn();
  } catch (e) {
    if (e instanceof FinanceValidationError && e.code === code) return;
    throw e;
  }
  throw new Error(`Expected ${code}`);
}
const rate = {
  source: "CBU",
  currency: "USD",
  rate: "12000.50",
  nominal: "1",
  effectiveDate: "2026-12-30",
  fetchedAt: "2026-12-30T03:00:00Z",
  applicability: "confirmed_for_valuation_date",
};
const estimate = (amount: unknown, evidence: unknown = rate) =>
  estimateUzs(amount, "USD", evidence, "2026-12-30");
Deno.test("finance pilot retains approved configuration without enabling posting/import", () => {
  equal([
    FINANCE_PILOT.baseCurrency,
    FINANCE_PILOT.recognitionBasis,
    FINANCE_PILOT.timeZone,
    FINANCE_PILOT.posting,
    FINANCE_PILOT.bankImport,
  ], ["UZS", "accrual", "Asia/Tashkent", "not_implemented", "deferred"]);
  equal(
    Object.isFrozen(FINANCE_PILOT) && Object.isFrozen(PILOT_CURRENCIES),
    true,
  );
});
Deno.test("five supported currencies; aliases and unknown codes fail", () => {
  for (const currency of PILOT_CURRENCIES) {
    equal(financeCurrency(currency), currency);
  }
  for (const invalid of ["usd", "YEN", "CNY", null, 1]) {
    rejects(() => financeCurrency(invalid), "CURRENCY_UNSUPPORTED");
  }
});
Deno.test("decimal text preserves precision beyond JS safe integer", () => {
  equal(decimalAmount("9007199254740993.0000001"), "9007199254740993.0000001");
  equal(decimalAmount("-0.0100"), "-0.0100");
});
Deno.test("decimal boundary rejects floats, exponents, whitespace, separators and oversized input", () => {
  for (
    const invalid of [
      0.1,
      NaN,
      Infinity,
      "1e3",
      " 1",
      "1,000",
      ".5",
      "1.",
      "01",
      "",
      "1".repeat(129),
    ]
  ) rejects(() => decimalAmount(invalid), "DECIMAL_REQUIRED");
});
Deno.test("exact UZS identity requires no FX source, including zero and negative", () => {
  equal(estimateUzs("0.000", "UZS", null, "2026-12-30").uzsAmount, "0");
  equal(
    estimateUzs("-100.2500", "UZS", null, "2026-12-30").uzsAmount,
    "-100.25",
  );
});
Deno.test("CBU estimate uses exact amount times rate divided by nominal", () => {
  const result = estimate("100.25");
  equal(result.uzsAmount, "1203050.125");
  equal(result.originalAmount, "100.25");
  equal(result.status, "estimated");
  equal(
    estimateUzs("100", "JPY", {
      ...rate,
      currency: "JPY",
      nominal: "100",
      rate: "7500",
    }, "2026-12-30").uzsAmount,
    "7500",
  );
  equal(estimate("-1.5").uzsAmount, "-18000.75");
});
Deno.test("large values retain exact digits; no display rounding is invented", () => {
  equal(
    estimate("9007199254740993", { ...rate, rate: "1" }).uzsAmount,
    "9007199254740993",
  );
  equal(
    estimate("0.0000001", { ...rate, rate: "0.1" }).uzsAmount,
    "0.00000001",
  );
  rejects(
    () => estimate("1", { ...rate, rate: "1", nominal: "3" }),
    "ROUNDING_POLICY_REQUIRED",
  );
});
Deno.test("missing or mismatched source cannot silently become zero or Google", () => {
  rejects(() => estimate("1", null), "FX_UNAVAILABLE");
  rejects(
    () => estimate("1", { ...rate, source: "Google" }),
    "FX_SOURCE_MISMATCH",
  );
  rejects(
    () => estimate("1", { ...rate, currency: "EUR" }),
    "FX_SOURCE_MISMATCH",
  );
});
Deno.test("future effective rate is denied; prior rate requires explicit applicability", () => {
  rejects(
    () => estimate("1", { ...rate, effectiveDate: "2026-12-31" }),
    "FX_FUTURE_RATE",
  );
  rejects(
    () => estimate("1", { ...rate, applicability: undefined }),
    "FX_APPLICABILITY_REQUIRED",
  );
  const result = estimate("1", { ...rate, effectiveDate: "2026-12-29" });
  equal(result.rateDate, "2026-12-29");
  equal(result.freshness, "prior_effective_date");
});
Deno.test("malformed dates, rates, nominal and fetch times fail safely", () => {
  rejects(
    () => estimate("1", { ...rate, effectiveDate: "2026-02-30" }),
    "DATE_REQUIRED",
  );
  rejects(() => estimateUzs("1", "UZS", null, "2026-13-01"), "DATE_REQUIRED");
  rejects(
    () => estimate("1", { ...rate, fetchedAt: "yesterday" }),
    "FX_FETCH_TIME_REQUIRED",
  );
  for (const value of ["0", "-1"]) {
    rejects(() => estimate("1", { ...rate, rate: value }), "FX_RATE_INVALID");
  }
  for (const value of ["0", "1.5", "1000000000", 1]) {
    rejects(
      () => estimate("1", { ...rate, nominal: value }),
      "FX_RATE_INVALID",
    );
  }
});
Deno.test("fetch provenance rejects impossible calendar timestamps", () => {
  rejects(
    () => estimate("1", { ...rate, fetchedAt: "2026-02-30T03:00:00Z" }),
    "FX_FETCH_TIME_REQUIRED",
  );
  equal(
    estimate("1", { ...rate, fetchedAt: "2026-12-30T03:00:00.123Z" }).fetchedAt,
    "2026-12-30T03:00:00.123Z",
  );
});
Deno.test("same date result keeps rate provenance without mutating input", () => {
  const input = Object.freeze({ ...rate });
  const result = estimate("1", input);
  equal([
    result.rate,
    result.nominal,
    result.fetchedAt,
    result.rateDate,
    result.asOfDate,
    result.freshness,
  ], [
    "12000.50",
    "1",
    rate.fetchedAt,
    "2026-12-30",
    "2026-12-30",
    "same_effective_date",
  ]);
  equal(input.rate, "12000.50");
});
