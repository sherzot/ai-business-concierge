import { beforeEach, describe, expect, it, vi } from "vitest";
import { apiRequest } from "../../../shared/lib/apiClient";
import { estimateFinance } from "../api/financeApi";
vi.mock("../../../shared/lib/apiClient", () => ({ apiRequest: vi.fn() }));
const data = () => ({
  tenantId: "a",
  contractVersion: "finance-estimator-v1",
  status: "estimated",
  originalAmount: "100",
  originalCurrency: "USD",
  uzsAmount: "1230166",
  source: "CBU",
  asOfDate: "2026-12-30",
  rate: "12301.66",
  nominal: "1",
  rateDate: "2026-12-30",
  fetchedAt: "2026-12-30T03:00:00Z",
});
beforeEach(() => {
  vi.resetAllMocks();
  vi.mocked(apiRequest).mockResolvedValue(data());
});
describe("finance transport contract", () => {
  it("sends amount in body and passes tenant/abort signal", async () => {
    const signal = new AbortController().signal;
    await estimateFinance("a", "100", "USD", signal);
    expect(apiRequest).toHaveBeenCalledWith("/finance/estimate", {
      method: "POST",
      tenantId: "a",
      body: '{"amount":"100","currency":"USD"}',
      signal,
    });
  });
  it.each([
    { tenantId: "b" },
    { contractVersion: "old" },
    { originalAmount: "200" },
    { status: "verified" },
    { source: "Google" },
    { rateDate: "2026-12-31" },
    { asOfDate: "2026-02-30" },
    { uzsAmount: 100 },
    { rateDate: "bad" },
    { nominal: "0" },
  ])("rejects invalid response %j", async (patch) => {
    vi.mocked(apiRequest).mockResolvedValue({ ...data(), ...patch });
    await expect(
      estimateFinance("a", "100", "USD", new AbortController().signal),
    ).rejects.toThrow("FINANCE_INVALID_RESPONSE");
  });
});
