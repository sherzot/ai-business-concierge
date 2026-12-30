/** Local domain foundation only: no persistence, authorization grants or live CBU feed. */
export const PILOT_CURRENCIES = Object.freeze(
  [
    "UZS",
    "USD",
    "EUR",
    "JPY",
    "RUB",
  ] as const,
);
export type FinanceCurrency = typeof PILOT_CURRENCIES[number];
export const FINANCE_PILOT = Object.freeze(
  {
    country: "UZ",
    entityKind: "service_mchj",
    baseCurrency: "UZS",
    reportCurrency: "UZS",
    recognitionBasis: "accrual",
    cashFlowView: "separate",
    calendar: "calendar_year",
    period: "monthly",
    timeZone: "Asia/Tashkent",
    rateSource: "CBU",
    registerAuthority: "platform",
    bankImport: "deferred",
    simulator: "deferred",
    posting: "not_implemented",
    roundingPolicy: "pending_review",
  } as const,
);
export class FinanceValidationError extends Error {
  constructor(public readonly code: string) {
    super(code);
    this.name = "FinanceValidationError";
  }
}
function fail(code: string): never {
  throw new FinanceValidationError(code);
}
export function financeCurrency(value: unknown): FinanceCurrency {
  if (typeof value !== "string") return fail("CURRENCY_UNSUPPORTED");
  for (const currency of PILOT_CURRENCIES) {
    if (value === currency) return currency;
  }
  return fail("CURRENCY_UNSUPPORTED");
}
/** Decimal text is preserved; the transport bound is not a currency precision policy. */
export function decimalAmount(value: unknown): string {
  if (
    typeof value !== "string" || value.length > 128 ||
    !/^-?(?:0|[1-9]\d*)(?:\.\d+)?$/.test(value)
  ) return fail("DECIMAL_REQUIRED");
  return value;
}
function fraction(value: string): [bigint, bigint] {
  const [whole, part = ""] = value.split(".");
  return [BigInt(whole + part), 10n ** BigInt(part.length)];
}
function exactDecimal(numerator: bigint, denominator: bigint): string {
  let a = numerator < 0n ? -numerator : numerator, b = denominator;
  while (b) [a, b] = [b, a % b];
  numerator /= a;
  denominator /= a;
  let twos = 0, fives = 0;
  while (denominator % 2n === 0n) {
    denominator /= 2n;
    twos++;
  }
  while (denominator % 5n === 0n) {
    denominator /= 5n;
    fives++;
  }
  if (denominator !== 1n) return fail("ROUNDING_POLICY_REQUIRED");
  const scale = Math.max(twos, fives);
  const coefficient = numerator * 2n ** BigInt(scale - twos) *
    5n ** BigInt(scale - fives);
  const negative = coefficient < 0n;
  const digits = (negative ? -coefficient : coefficient).toString().padStart(
    scale + 1,
    "0",
  );
  const result = scale
    ? `${digits.slice(0, -scale)}.${digits.slice(-scale)}`.replace(/\.?0+$/, "")
    : digits;
  return (negative ? "-" : "") + result;
}
function dateOnly(value: unknown): string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return fail("DATE_REQUIRED");
  }
  const date = new Date(`${value}T00:00:00Z`);
  if (
    !Number.isFinite(date.getTime()) ||
    date.toISOString().slice(0, 10) !== value
  ) return fail("DATE_REQUIRED");
  return value;
}
/** A future trusted adapter must verify applicability; this flag itself is not authorization. */
export function estimateUzs(
  amount: unknown,
  currency: unknown,
  evidence: unknown,
  valuationDate: unknown,
) {
  const originalAmount = decimalAmount(amount),
    originalCurrency = financeCurrency(currency);
  const asOfDate = dateOnly(valuationDate);
  const [quantity, quantityScale] = fraction(originalAmount);
  if (originalCurrency === "UZS") {
    return {
      status: "estimated" as const,
      originalAmount,
      originalCurrency,
      uzsAmount: exactDecimal(quantity, quantityScale),
      asOfDate,
      source: "identity" as const,
    };
  }
  if (!evidence || typeof evidence !== "object" || Array.isArray(evidence)) {
    return fail("FX_UNAVAILABLE");
  }
  const row = evidence as Record<string, unknown>;
  if (row.source !== "CBU" || row.currency !== originalCurrency) {
    return fail("FX_SOURCE_MISMATCH");
  }
  const rateDate = dateOnly(row.effectiveDate);
  if (rateDate > asOfDate) return fail("FX_FUTURE_RATE");
  if (row.applicability !== "confirmed_for_valuation_date") {
    return fail("FX_APPLICABILITY_REQUIRED");
  }
  if (
    typeof row.fetchedAt !== "string" ||
    !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/.test(row.fetchedAt) ||
    (!Number.isFinite(Date.parse(row.fetchedAt)) ||
      new Date(row.fetchedAt).toISOString() !==
        row.fetchedAt.replace(/(T\d{2}:\d{2}:\d{2})Z$/, "$1.000Z"))
  ) return fail("FX_FETCH_TIME_REQUIRED");
  const rate = decimalAmount(row.rate);
  const [rateUnits, rateScale] = fraction(rate);
  if (
    rateUnits <= 0n || typeof row.nominal !== "string" ||
    !/^[1-9]\d{0,8}$/.test(row.nominal)
  ) return fail("FX_RATE_INVALID");
  return {
    status: "estimated" as const,
    originalAmount,
    originalCurrency,
    uzsAmount: exactDecimal(
      quantity * rateUnits,
      quantityScale * rateScale * BigInt(row.nominal),
    ),
    source: "CBU" as const,
    rate,
    nominal: row.nominal,
    rateDate,
    fetchedAt: row.fetchedAt,
    asOfDate,
    freshness: rateDate === asOfDate
      ? "same_effective_date"
      : "prior_effective_date",
  };
}
