import { beforeEach, expect, it, vi } from "vitest";
import { apiRequest } from "../../../shared/lib/apiClient";
import {
  listReconciliation,
  mutateReconciliation,
  reconciliationDetail,
} from "../api/reconciliationApi";
vi.mock("../../../shared/lib/apiClient", () => ({ apiRequest: vi.fn() }));
const id = "11111111-1111-4111-8111-111111111111",
  env = (data: unknown) => ({
    tenantId: "a",
    contractVersion: "finance-reconciliation-v1",
    data,
  });
beforeEach(() => vi.resetAllMocks());
it("rejects foreign tenant and malformed proposal contracts", async () => {
  vi.mocked(apiRequest).mockResolvedValue({
    tenantId: "b",
    contractVersion: "finance-reconciliation-v1",
    data: { items: [], next: null },
  });
  await expect(listReconciliation("a", new AbortController().signal)).rejects
    .toThrow();
  vi.mocked(apiRequest).mockResolvedValue(env({ items: [{ id }], next: null }));
  await expect(listReconciliation("a", new AbortController().signal)).rejects
    .toThrow();
});
it("upload and match use business API and exact idempotency key without cash posting", async () => {
  vi.mocked(apiRequest).mockResolvedValue(env({ id, version: 1 }));
  const request = {
    action: "upload",
    key: id,
    payload: { csv: "SYNTHETIC", bank: "Xalq banki" },
  };
  await mutateReconciliation("a", request, new AbortController().signal);
  expect(apiRequest).toHaveBeenCalledExactlyOnceWith(
    "/finance/reconciliation",
    expect.objectContaining({
      tenantId: "a",
      method: "POST",
      headers: { "Idempotency-Key": id },
      body: JSON.stringify(request.payload),
    }),
  );
});
it("detail requires current tenant and validated numbers, not arbitrary bank data", async () => {
  vi.mocked(apiRequest).mockResolvedValue(
    env({ proposal: { id }, batch: { csv: "private" } }),
  );
  await expect(reconciliationDetail("a", id, new AbortController().signal))
    .rejects.toThrow();
});
