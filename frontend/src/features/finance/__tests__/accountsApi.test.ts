import { beforeEach, describe, expect, it, vi } from "vitest";
import { apiRequest } from "../../../shared/lib/apiClient";
import {
  accountDetail,
  accountReceipt,
  listAccounts,
  mutateAccount,
} from "../api/accountsApi";
vi.mock("../../../shared/lib/apiClient", () => ({ apiRequest: vi.fn() }));
const id = "11111111-1111-4111-8111-111111111111",
  actor = "22222222-2222-4222-8222-222222222222";
const model = () => ({
  id,
  tenantId: "a",
  createdBy: actor,
  code: "CASH",
  name: "Private cash",
  kind: "cash",
  currency: "UZS",
  sourceAccountRef: "SAFE",
  bankLast4: "",
  status: "draft",
  version: 1,
  opening: null,
  correction: null,
  effectiveBalance: null,
  initialBalance: null,
});
const wrap = (data: unknown) => ({
  tenantId: "a",
  contractVersion: "finance-accounts-v1",
  data,
});
beforeEach(() => vi.resetAllMocks());
describe("finance account wire boundary", () => {
  it("distinguishes missing opening from approved zero", async () => {
    vi.mocked(apiRequest).mockResolvedValue(
      wrap({ items: [model()], next: null }),
    );
    expect(
      (await listAccounts("a", new AbortController().signal)).items[0]
        .initialBalance,
    ).toBeNull();
    const a = {
      ...model(),
      status: "active",
      effectiveBalance: {
        amount: "0.00",
        currency: "UZS",
        cutoverDate: "2026-01-01",
        status: "posted",
        effectId: null,
      },
      initialBalance: {
        amount: "0.00",
        currency: "UZS",
        cutoverDate: "2026-01-01",
        approvedBy: actor,
        postedAt: "2026-12-30T00:00:00Z",
        policyVersion: "finance-accounts-v1",
      },
    };
    vi.mocked(apiRequest).mockResolvedValue(wrap({ items: [a], next: null }));
    expect(
      (await listAccounts("a", new AbortController().signal)).items[0]
        .initialBalance?.amount,
    ).toBe("0.00");
  });
  it.each(["tenant", "version", "currency", "amount", "count"])(
    "rejects invalid %s",
    async (kind) => {
      const a: Record<string, unknown> = model();
      let value: unknown = wrap({ items: [a], next: null });
      if (kind === "tenant") a.tenantId = "foreign";
      if (kind === "version") {
        value = {
          tenantId: "a",
          contractVersion: "old",
          data: { items: [] },
        };
      }
      if (kind === "currency") a.currency = "XXX";
      if (kind === "amount") {
        a.opening = {
          id,
          amount: "1e3",
          cutoverDate: "2026-01-01",
          sourceType: "cash_count",
          sourceRef: "SAFE",
          note: "",
          status: "draft",
          createdBy: actor,
          rejectionReason: null,
        };
      }
      if (kind === "count") {
        value = wrap({
          items: Array(51).fill(a),
          next: null,
        });
      }
      vi.mocked(apiRequest).mockResolvedValue(value);
      await expect(listAccounts("a", new AbortController().signal)).rejects
        .toThrow();
    },
  );
  it("detail binds requested object and validates history", async () => {
    vi.mocked(apiRequest).mockResolvedValue(
      wrap({ account: model(), history: [], effects: [] }),
    );
    expect(
      (await accountDetail("a", id, new AbortController().signal)).account.id,
    ).toBe(id);
    await expect(accountDetail("a", actor, new AbortController().signal))
      .rejects.toThrow();
  });
  it("mutation carries explicit idempotency key and no implicit retry", async () => {
    vi.mocked(apiRequest).mockResolvedValue(wrap({ id, version: 2 }));
    await mutateAccount("a", {
      key: id,
      action: "submit",
      id,
      payload: { expectedVersion: 1 },
    }, new AbortController().signal);
    expect(apiRequest).toHaveBeenCalledTimes(1);
    expect(apiRequest).toHaveBeenCalledWith(
      `/finance/accounts/${id}/submit`,
      expect.objectContaining({
        tenantId: "a",
        headers: { "Idempotency-Key": id },
        body: '{"expectedVersion":1}',
      }),
    );
  });
  it("receipt requires current versioned tenant envelope", async () => {
    vi.mocked(apiRequest).mockResolvedValue({
      tenantId: "foreign",
      contractVersion: "finance-accounts-v1",
      data: { id, version: 1 },
    });
    await expect(accountReceipt("a", id, new AbortController().signal)).rejects
      .toThrow();
  });
});

it("rejects reversal represented as zero instead of null", async () => {
  const a = {
    ...model(),
    initialBalance: {
      amount: "5.00",
      currency: "UZS",
      cutoverDate: "2026-01-01",
      approvedBy: actor,
      postedAt: "2026-12-30T00:00:00Z",
      policyVersion: "finance-accounts-v1",
    },
    effectiveBalance: {
      amount: "0.00",
      status: "reversed",
      effectId: id,
      currency: "UZS",
      cutoverDate: "2026-01-01",
    },
  };
  vi.mocked(apiRequest).mockResolvedValue(wrap({ items: [a], next: null }));
  await expect(listAccounts("a", new AbortController().signal)).rejects.toThrow(
    "FINANCE_INVALID_RESPONSE",
  );
});

it("returns only names of participants in an authorized detail", async () => {
  const a = model();
  vi.mocked(apiRequest).mockResolvedValue(
    wrap({
      account: a,
      history: [],
      effects: [],
      actorNames: { [actor]: "Prepared Person" },
    }),
  );
  expect(
    (await accountDetail("a", id, new AbortController().signal))
      .actorNames[actor],
  ).toBe("Prepared Person");
});
it("rejects unrelated identities and malformed actor labels", async () => {
  for (
    const actorNames of [{ [id]: "Unrelated person" }, {
      [actor]: " ".repeat(4),
    }, { [actor]: "a".repeat(201) }]
  ) {
    vi.mocked(apiRequest).mockResolvedValue(
      wrap({ account: model(), history: [], effects: [], actorNames }),
    );
    await expect(accountDetail("a", id, new AbortController().signal)).rejects
      .toThrow("FINANCE_INVALID_RESPONSE");
  }
});
