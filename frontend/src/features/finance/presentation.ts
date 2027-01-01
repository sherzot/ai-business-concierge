import type { FinanceAccount } from "./api/accountsApi";
export function accountStage(a: FinanceAccount) {
  if (
    a.correction?.status === "submitted" || a.opening?.status === "submitted"
  ) return "waiting";
  if (a.effectiveBalance?.status === "reversed") return "reversedShort";
  return a.status;
}
// Keep exact cents, including values beyond Number's exact decimal range.
export function displayAmount(amount: string | null, locale: string) {
  if (amount === null) return "—";
  const [whole, fraction = "00"] = amount.split(".");
  const separator =
    new Intl.NumberFormat(locale).formatToParts(1.1).find((p) =>
      p.type === "decimal"
    )?.value ?? ".";
  return (whole === "-0" ? "-" : "") + BigInt(whole).toLocaleString(locale) +
    separator +
    fraction.padEnd(2, "0");
}
