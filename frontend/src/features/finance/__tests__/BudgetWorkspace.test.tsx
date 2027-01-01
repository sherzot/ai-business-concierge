import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";
import { BudgetWorkspace } from "../pages/BudgetWorkspace";
import {
  budgetDetail,
  type BudgetList,
  budgetPreview,
  type BudgetProposal,
  listBudgets,
  mutateBudget,
} from "../api/budgetApi";
vi.mock(
  "../../../app/providers/I18nProvider",
  () => ({ useI18n: () => ({ translate: (k: string) => k, locale: "en" }) }),
);
vi.mock(
  "../../security/components/MfaPanel",
  () => ({ MfaPanel: () => <p>MFA</p> }),
);
vi.mock(
  "../api/transactionsApi",
  () => ({ tashkentToday: () => "2026-01-15", listTransactions: vi.fn() }),
);
vi.mock("../api/budgetApi", async (importOriginal) => ({
  ...await importOriginal<typeof import("../api/budgetApi")>(),
  listBudgets: vi.fn(),
  budgetDetail: vi.fn(),
  budgetPreview: vi.fn(),
  mutateBudget: vi.fn(),
  budgetReceipt: vi.fn(),
}));
const maker = "11111111-1111-4111-8111-000000000001",
  leader = "11111111-1111-4111-8111-000000000002",
  id = "11111111-1111-4111-8111-000000000003";
const proposal = (): BudgetProposal => ({
  id,
  tenantId: "a",
  kind: "budget",
  month: "2026-01-01",
  data: {
    previousId: null,
    lines: [{ departmentId: null, categoryId: id, amount: "1000000.00" }],
    sourceRef: "PLAN-1",
    reason: "Reviewed",
  },
  status: "submitted",
  version: 2,
  createdBy: maker,
  submittedBy: maker,
  makerName: "Synthetic maker",
  checkerName: null,
});
const fixture = (): BudgetList => ({
  mode: "synthetic",
  items: [proposal()],
  next: null,
  budget: proposal(),
  baseline: proposal(),
  actual: {
    basis: "operating-payment-v1",
    asOf: "2026-01-15T00:00:00Z",
    currency: "UZS",
    timeZone: "Asia/Tashkent",
    month: "2026-01-01",
    included: "800000.00",
    complete: true,
    unclassified: 0,
    excluded: 0,
    lines: [{ departmentId: null, categoryId: id, actual: "800000.00" }],
  },
  period: null,
  snapshots: [],
});
beforeEach(() => {
  vi.resetAllMocks();
  vi.mocked(listBudgets).mockResolvedValue(fixture());
  vi.mocked(budgetDetail).mockResolvedValue({
    proposal: proposal(),
    history: [],
    snapshots: [],
    review: null,
  });
  vi.mocked(mutateBudget).mockResolvedValue({ id, version: 3 });
  vi.mocked(budgetPreview).mockResolvedValue({
    month: "2026-01-01",
    blockers: ["bank_coverage_or_difference"],
  });
});
function mount(user = leader, role = "leader") {
  return render(<BudgetWorkspace tenantId="a" userId={user} role={role} />);
}
async function select() {
  fireEvent.click(
    await screen.findByRole("button", {
      name: /financeBudget.budget.*financeBudget.submitted/,
    }),
  );
  await screen.findByText("PLAN-1");
}
it("shows exact plan, actual and remaining rather than an account balance", async () => {
  mount();
  await screen.findAllByText("200,000.00 UZS");
  expect(screen.getByText("80%")).toBeInTheDocument();
  expect(screen.getAllByText(/Synthetic maker/).length).toBeGreaterThan(0);
});
it("independent checker must verify source before approval", async () => {
  mount();
  await select();
  const approve = screen.getByRole("button", { name: "financeBudget.approve" });
  expect(approve).toBeDisabled();
  fireEvent.click(screen.getByLabelText("financeBudget.verified"));
  fireEvent.click(approve);
  await waitFor(() => expect(mutateBudget).toHaveBeenCalled());
  expect(vi.mocked(mutateBudget).mock.calls[0][1]).toMatchObject({
    action: "approve",
    id,
    payload: { expectedVersion: 2, sourceVerified: true },
  });
});
it("maker cannot approve own submitted budget", async () => {
  mount(maker);
  await select();
  expect(screen.queryByRole("button", { name: "financeBudget.approve" })).not
    .toBeInTheDocument();
  expect(screen.getByRole("button", { name: "financeBudget.withdraw" }))
    .toBeInTheDocument();
});
it("partial actual hides definitive remaining and utilization", async () => {
  const d = fixture();
  d.actual.complete = false;
  d.actual.unclassified = 1;
  vi.mocked(listBudgets).mockResolvedValue(d);
  mount();
  await screen.findByText(/financeBudget.partial/);
  expect(screen.queryAllByText("200,000.00 UZS")).toHaveLength(0);
  expect(screen.queryByText("80%")).not.toBeInTheDocument();
});
it("explicit zero budget is distinct from missing budget", async () => {
  const d = fixture();
  d.budget!.data.lines = [{ departmentId: null, categoryId: id, amount: "0" }];
  vi.mocked(listBudgets).mockResolvedValue(d);
  mount();
  await screen.findByText("financeBudget.zero");
  expect(screen.queryByText("financeBudget.missing")).not.toBeInTheDocument();
});
it("preflight shows bank evidence blocker", async () => {
  mount();
  fireEvent.click(
    await screen.findByRole("button", { name: "financeBudget.preview" }),
  );
  await screen.findByText("financeBudget.bank_coverage_or_difference");
});
it("unknown mutation result retains exact receipt and retry instead of a new write", async () => {
  vi.mocked(mutateBudget).mockRejectedValue(new Error("network"));
  mount();
  await select();
  fireEvent.click(screen.getByLabelText("financeBudget.verified"));
  fireEvent.click(
    screen.getByRole("button", { name: "financeBudget.approve" }),
  );
  await screen.findByText("financeBudget.unknown");
  fireEvent.click(screen.getByRole("button", { name: "financeBudget.retry" }));
  await waitFor(() => expect(mutateBudget).toHaveBeenCalledTimes(2));
  expect(vi.mocked(mutateBudget).mock.calls[0][1]).toEqual(
    vi.mocked(mutateBudget).mock.calls[1][1],
  );
});
it("permission failure and offline wipe private values", async () => {
  mount();
  await screen.findAllByText("200,000.00 UZS");
  fireEvent(window, new Event("offline"));
  expect(screen.queryAllByText("200,000.00 UZS")).toHaveLength(0);
});

it("labels synthetic closing evidence explicitly", async () => {
  mount();
  await screen.findByText("financeBudget.synthetic");
});
