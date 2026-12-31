import { describe, expect, it } from "vitest";
import { accountStage, displayAmount } from "../presentation";
import type { FinanceAccount } from "../api/accountsApi";
describe("finance presentation", () => {
  it("formats exact amounts without floating point rounding", () => {
    expect(displayAmount("999999999999.99", "en")).toBe("999,999,999,999.99");
    expect(displayAmount("0.00", "en")).toBe("0.00");
    expect(displayAmount(null, "en")).toBe("—");
  });
  it("prioritizes pending correction and reversal over account status", () => {
    const a = {
      status: "frozen",
      correction: { status: "submitted" },
      effectiveBalance: { status: "posted" },
    } as FinanceAccount;
    expect(accountStage(a)).toBe("waiting");
    a.correction = null;
    a.effectiveBalance!.status = "reversed";
    expect(accountStage(a)).toBe("reversedShort");
  });
});
