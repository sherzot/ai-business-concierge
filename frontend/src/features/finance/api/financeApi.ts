import { apiRequest } from "../../../shared/lib/apiClient";
export const financeRoles = [
  "leader",
  "company_admin",
  "accounting",
  "accountant",
];
export const financeCurrencies = ["UZS", "USD", "EUR", "JPY", "RUB"] as const;
export const financeRoleAllowed = (role: string | undefined) =>
  financeRoles.includes(role ?? "");
export type Estimate = {
  tenantId: string;
  contractVersion: string;
  status: "estimated";
  originalAmount: string;
  originalCurrency: string;
  uzsAmount: string;
  source: "CBU" | "identity";
  asOfDate: string;
  rate?: string;
  nominal?: string;
  rateDate?: string;
  fetchedAt?: string;
  freshness?: string;
};
export async function estimateFinance(
  tenantId: string,
  amount: string,
  currency: string,
  signal: AbortSignal,
): Promise<Estimate> {
  const value = await apiRequest<unknown>("/finance/estimate", {
    method: "POST",
    tenantId,
    body: JSON.stringify({ amount, currency }),
    signal,
  });
  const r = value as Partial<Estimate> | null;
  const decimal = (s: unknown) =>
    typeof s === "string" && s.length <= 300 && /^-?\d+(?:\.\d+)?$/.test(s);
  const dateOnly = (s: unknown): s is string =>
    typeof s === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(s) &&
    Number.isFinite(Date.parse(s + "T00:00:00Z")) &&
    new Date(s + "T00:00:00Z").toISOString().slice(0, 10) === s;
  if (
    !r ||
    r.contractVersion !== "finance-estimator-v1" ||
    r.tenantId !== tenantId ||
    r.status !== "estimated" ||
    r.originalAmount !== amount ||
    r.originalCurrency !== currency ||
    !decimal(r.uzsAmount) ||
    !dateOnly(r.asOfDate) ||
    (currency === "UZS"
      ? r.source !== "identity"
      : r.source !== "CBU" ||
        !decimal(r.rate) ||
        !/^[1-9]\d*$/.test(r.nominal ?? "") ||
        !dateOnly(r.rateDate) ||
        r.rateDate > r.asOfDate! ||
        !r.fetchedAt ||
        !Number.isFinite(Date.parse(r.fetchedAt)))
  )
    throw new Error("FINANCE_INVALID_RESPONSE");
  return r as Estimate;
}
