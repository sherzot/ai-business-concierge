import { beforeEach, expect, it, vi } from "vitest";
import { apiRequest } from "../../../shared/lib/apiClient";
import { decimalUnits, listBudgets, minorUnits } from "../api/budgetApi";
vi.mock("../../../shared/lib/apiClient", () => ({ apiRequest: vi.fn() }));
beforeEach(() => vi.resetAllMocks());
it("uses exact minor units above JS safe integer boundaries and signed reversals", () => {
  expect(decimalUnits(minorUnits("999999999999.99") + minorUnits("0.01"))).toBe(
    "1000000000000.00",
  );
  expect(decimalUnits(minorUnits("0") - minorUnits("0.01"))).toBe("-0.01");
});
it("rejects cross-tenant and unversioned envelopes", async () => {
  for (
    const data of [{
      tenantId: "other",
      contractVersion: "finance-budget-v1",
      data: {},
    }, { tenantId: "a", contractVersion: "old", data: {} }]
  ) {
    vi.mocked(apiRequest).mockResolvedValue(data);
    await expect(listBudgets("a", "2026-01-01", new AbortController().signal))
      .rejects.toThrow("FINANCE_INVALID_RESPONSE");
  }
});
it("rejects partial actual disguised as an unknown basis", async () => {
  vi.mocked(apiRequest).mockResolvedValue({
    tenantId: "a",
    contractVersion: "finance-budget-v1",
    data: { items: [], next: null, actual: { basis: "accrual" } },
  });
  await expect(listBudgets("a", "2026-01-01", new AbortController().signal))
    .rejects.toThrow();
});

import { displayAmount } from "../presentation";
it("preserves the minus sign for a reversal smaller than one UZS", () => {
  expect(displayAmount("-0.01", "en")).toBe("-0.01");
});
