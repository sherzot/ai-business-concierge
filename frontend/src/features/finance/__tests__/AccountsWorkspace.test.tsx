import React from "react";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AccountsWorkspace } from "../pages/AccountsWorkspace";
import {
  accountDetail,
  accountReceipt,
  type FinanceAccount,
  listAccounts,
  mutateAccount,
} from "../api/accountsApi";
vi.mock(
  "../../../app/providers/I18nProvider",
  () => ({ useI18n: () => ({ translate: (k: string) => k, locale: "en" }) }),
);
vi.mock(
  "../../security/components/MfaPanel",
  () => ({ MfaPanel: () => <p>MFA</p> }),
);
vi.mock(
  "../api/accountsApi",
  () => ({
    listAccounts: vi.fn(),
    accountDetail: vi.fn(),
    mutateAccount: vi.fn(),
    accountReceipt: vi.fn(),
  }),
);
const maker = "11111111-1111-4111-8111-111111111111",
  leader = "22222222-2222-4222-8222-222222222222",
  id = "33333333-3333-4333-8333-333333333333";
const model = (): FinanceAccount => ({
  id,
  tenantId: "a",
  createdBy: maker,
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
let a: FinanceAccount;
beforeEach(() => {
  vi.resetAllMocks();
  a = model();
  vi.mocked(listAccounts).mockImplementation(async () => ({
    items: [a],
    next: null,
  }));
  vi.mocked(accountDetail).mockImplementation(async () => ({
    account: a,
    actorNames: {},
    history: [],
    effects: [],
  }));
  vi.mocked(mutateAccount).mockResolvedValue({ id, version: 2 });
});
async function select() {
  fireEvent.click(await screen.findByRole("button", { name: /Private cash/ }));
  await screen.findByRole("heading", { name: "Private cash" });
}
describe("accounts workspace", () => {
  it("shows missing rather than fake zero and leaves cutover blank", async () => {
    render(<AccountsWorkspace tenantId="a" userId={maker} role="accounting" />);
    await select();
    expect(screen.getByText("financeAccounts.missing")).toBeInTheDocument();
    expect(screen.getByLabelText("financeAccounts.cutover")).toHaveValue("");
    expect(screen.queryByText("0.00")).not.toBeInTheDocument();
  });
  it("creates five-currency drafts with explicit source identity", async () => {
    render(<AccountsWorkspace tenantId="a" userId={maker} role="accountant" />);
    await screen.findByRole("button", { name: /Private cash/ });
    fireEvent.click(
      screen.getByRole("button", { name: "financeAccounts.new" }),
    );
    fireEvent.change(screen.getByLabelText("financeAccounts.name"), {
      target: { value: "Dollar" },
    });
    fireEvent.change(screen.getByLabelText("financeAccounts.code"), {
      target: { value: "USD" },
    });
    fireEvent.change(
      screen.getByLabelText("financeAccounts.sourceAccountRef"),
      { target: { value: "BANK" } },
    );
    fireEvent.change(screen.getByLabelText("financeAccounts.currency"), {
      target: { value: "USD" },
    });
    fireEvent.click(
      screen.getByRole("button", { name: "financeAccounts.save" }),
    );
    await waitFor(() => expect(mutateAccount).toHaveBeenCalledTimes(1));
    expect(vi.mocked(mutateAccount).mock.calls[0][1]).toMatchObject({
      action: "create",
      payload: { currency: "USD", sourceAccountRef: "BANK" },
    });
  });
  it("blocks excess precision and submits exact strings without rounding", async () => {
    render(<AccountsWorkspace tenantId="a" userId={maker} role="accounting" />);
    await select();
    fireEvent.change(screen.getByLabelText("financeAccounts.amount"), {
      target: { value: "1.001" },
    });
    expect(screen.getByRole("button", { name: "financeAccounts.saveOpening" }))
      .toBeDisabled();
    fireEvent.change(screen.getByLabelText("financeAccounts.amount"), {
      target: { value: "0.00" },
    });
    fireEvent.change(screen.getByLabelText("financeAccounts.cutover"), {
      target: { value: "2026-01-01" },
    });
    fireEvent.change(screen.getByLabelText("financeAccounts.sourceRef"), {
      target: { value: "COUNT" },
    });
    fireEvent.click(
      screen.getByRole("button", { name: "financeAccounts.saveOpening" }),
    );
    await waitFor(() => expect(mutateAccount).toHaveBeenCalledTimes(1));
    expect(vi.mocked(mutateAccount).mock.calls[0][1].payload).toMatchObject({
      amount: "0.00",
      cutoverDate: "2026-01-01",
      expectedVersion: 1,
    });
  });
  it("never offers self-approval even to leader", async () => {
    a.opening = {
      id,
      amount: "1.00",
      cutoverDate: "2026-01-01",
      sourceType: "cash_count",
      sourceRef: "COUNT",
      note: "",
      createdBy: maker,
      status: "submitted",
      rejectionReason: null,
    };
    render(<AccountsWorkspace tenantId="a" userId={maker} role="leader" />);
    await select();
    expect(screen.queryByRole("button", { name: "financeAccounts.approve" }))
      .not.toBeInTheDocument();
  });
  it("independent checker must verify source; MFA denial clears private data", async () => {
    a.opening = {
      id,
      amount: "1.00",
      cutoverDate: "2026-01-01",
      sourceType: "cash_count",
      sourceRef: "COUNT",
      note: "private evidence",
      createdBy: maker,
      status: "submitted",
      rejectionReason: null,
    };
    vi.mocked(mutateAccount).mockRejectedValue(
      Object.assign(new Error(), { status: 403, code: "MFA_STEP_UP_REQUIRED" }),
    );
    render(
      <AccountsWorkspace tenantId="a" userId={leader} role="company_admin" />,
    );
    await select();
    expect(screen.getByRole("button", { name: "financeAccounts.approve" }))
      .toBeDisabled();
    fireEvent.click(screen.getByLabelText("financeAccounts.sourceVerified"));
    fireEvent.click(
      screen.getByRole("button", { name: "financeAccounts.approve" }),
    );
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "financeAccounts.mfaRequired",
    );
    expect(screen.queryByText("private evidence")).not.toBeInTheDocument();
  });
  it("foreign drafts have no opening activation form", async () => {
    a.currency = "USD";
    render(<AccountsWorkspace tenantId="a" userId={maker} role="accounting" />);
    await select();
    expect(screen.getByText("financeAccounts.fxDeferred")).toBeInTheDocument();
    expect(screen.queryByLabelText("financeAccounts.amount")).not
      .toBeInTheDocument();
  });
  it("offline clears private snapshots", async () => {
    render(<AccountsWorkspace tenantId="a" userId={maker} role="accounting" />);
    await select();
    fireEvent(window, new Event("offline"));
    expect(screen.queryByText("Private cash")).not.toBeInTheDocument();
  });
  it("late response cannot restore private content after offline", async () => {
    let finish!: (v: { items: FinanceAccount[]; next: null }) => void;
    vi.mocked(listAccounts).mockReturnValue(
      new Promise((r) => {
        finish = r;
      }),
    );
    render(<AccountsWorkspace tenantId="a" userId={maker} role="accounting" />);
    fireEvent(window, new Event("offline"));
    await act(async () => finish({ items: [a], next: null }));
    expect(screen.queryByText("Private cash")).not.toBeInTheDocument();
  });
  it("network-unknown mutation requires explicit same-key retry/status lookup", async () => {
    a.opening = {
      id,
      amount: "1.00",
      cutoverDate: "2026-01-01",
      sourceType: "cash_count",
      sourceRef: "COUNT",
      note: "",
      createdBy: maker,
      status: "draft",
      rejectionReason: null,
    };
    vi.mocked(mutateAccount).mockRejectedValueOnce(new Error("network"));
    render(<AccountsWorkspace tenantId="a" userId={maker} role="accounting" />);
    await select();
    fireEvent.click(
      screen.getByRole("button", { name: "financeAccounts.submit" }),
    );
    await screen.findByText("financeAccounts.uncertain");
    expect(screen.getByRole("alert")).toHaveTextContent(
      "financeAccounts.networkError",
    );
    expect(mutateAccount).toHaveBeenCalledTimes(1);
    vi.mocked(mutateAccount).mockResolvedValue({ id, version: 2 });
    fireEvent.click(
      screen.getByRole("button", { name: "financeAccounts.retryRequest" }),
    );
    await waitFor(() => expect(mutateAccount).toHaveBeenCalledTimes(2));
    expect(vi.mocked(mutateAccount).mock.calls[0][1]).toEqual(
      vi.mocked(mutateAccount).mock.calls[1][1],
    );
    expect(accountReceipt).not.toHaveBeenCalled();
  });
});

it("submits a reversal without an invented zero and preserves original", async () => {
  a.status = "frozen";
  a.initialBalance = {
    amount: "2500.50",
    currency: "UZS",
    cutoverDate: "2026-01-01",
    approvedBy: leader,
    postedAt: "2026-12-30T00:00:00Z",
    policyVersion: "finance-accounts-v1",
  };
  a.effectiveBalance = {
    amount: "2500.50",
    currency: "UZS",
    cutoverDate: "2026-01-01",
    status: "posted",
    effectId: null,
  };
  render(<AccountsWorkspace tenantId="a" userId={maker} role="accounting" />);
  await select();
  fireEvent.change(screen.getByLabelText("financeAccounts.correctionKind"), {
    target: { value: "reversal" },
  });
  expect(screen.queryByLabelText("financeAccounts.amount")).not
    .toBeInTheDocument();
  fireEvent.change(screen.getByLabelText("financeAccounts.sourceRef"), {
    target: { value: "SYNTHETIC" },
  });
  fireEvent.change(screen.getByLabelText("financeAccounts.reason"), {
    target: { value: "Wrong opening" },
  });
  fireEvent.click(
    screen.getByRole("button", { name: "financeAccounts.proposeCorrection" }),
  );
  await waitFor(() => expect(mutateAccount).toHaveBeenCalled());
  expect(vi.mocked(mutateAccount).mock.calls[0][1]).toMatchObject({
    action: "correction",
    payload: {
      expectedVersion: 1,
      kind: "reversal",
      sourceRef: "SYNTHETIC",
      reason: "Wrong opening",
    },
  });
  expect(vi.mocked(mutateAccount).mock.calls[0][1].payload).not.toHaveProperty(
    "amount",
  );
});
it("independent checker requires source confirmation for correction approval", async () => {
  a.status = "frozen";
  a.initialBalance = {
    amount: "2500.50",
    currency: "UZS",
    cutoverDate: "2026-01-01",
    approvedBy: leader,
    postedAt: "2026-12-30T00:00:00Z",
    policyVersion: "finance-accounts-v1",
  };
  a.correction = {
    id,
    kind: "correction",
    amount: "12.50",
    sourceRef: "SYNTHETIC",
    reason: "Error",
    createdBy: maker,
    status: "submitted",
    rejectionReason: null,
  };
  render(<AccountsWorkspace tenantId="a" userId={leader} role="leader" />);
  await select();
  expect(screen.getByRole("button", { name: "financeAccounts.approve" }))
    .toBeDisabled();
  fireEvent.click(screen.getByLabelText("financeAccounts.sourceVerified"));
  fireEvent.click(
    screen.getByRole("button", { name: "financeAccounts.approve" }),
  );
  await waitFor(() => expect(mutateAccount).toHaveBeenCalled());
  expect(vi.mocked(mutateAccount).mock.calls[0][1]).toMatchObject({
    action: "correction-approve",
    payload: { expectedVersion: 1, sourceVerified: true },
  });
});
it("hides correction approval from its maker even with leader role", async () => {
  a.status = "frozen";
  a.initialBalance = {
    amount: "1.00",
    currency: "UZS",
    cutoverDate: "2026-01-01",
    approvedBy: leader,
    postedAt: "2026-12-30T00:00:00Z",
    policyVersion: "finance-accounts-v1",
  };
  a.correction = {
    id,
    kind: "reversal",
    amount: null,
    sourceRef: "TEST",
    reason: "Error",
    createdBy: leader,
    status: "submitted",
    rejectionReason: null,
  };
  a.effectiveBalance = {
    amount: null,
    currency: "UZS",
    cutoverDate: "2026-01-01",
    status: "reversed",
    effectId: id,
  };
  render(<AccountsWorkspace tenantId="a" userId={leader} role="leader" />);
  await select();
  expect(screen.queryByRole("button", { name: "financeAccounts.approve" })).not
    .toBeInTheDocument();
  expect(screen.getAllByText("financeAccounts.reversed").length)
    .toBeGreaterThan(0);
});

it("shows distinct original and latest approver names instead of UUIDs", async () => {
  a.status = "active";
  a.initialBalance = {
    amount: "200000.00",
    currency: "UZS",
    cutoverDate: "2026-01-01",
    approvedBy: maker,
    postedAt: "2026-12-30T00:00:00Z",
    policyVersion: "finance-accounts-v1",
  };
  a.effectiveBalance = {
    amount: "245000.00",
    currency: "UZS",
    cutoverDate: "2026-01-01",
    status: "posted",
    effectId: id,
  };
  vi.mocked(accountDetail).mockResolvedValue({
    account: a,
    history: [{
      action: "approve",
      actorId: leader,
      version: 2,
      at: "2026-12-30T00:00:00Z",
    }],
    effects: [{
      id,
      kind: "correction",
      amount: "245000.00",
      reversedAmount: "200000.00",
      preparedBy: maker,
      approvedBy: leader,
      version: 2,
      postedAt: "2026-12-30T00:00:00Z",
    }],
    actorNames: { [maker]: "Original Checker", [leader]: "Current Checker" },
  });
  render(<AccountsWorkspace tenantId="a" userId={leader} role="leader" />);
  await select();
  expect(screen.getByText("financeAccounts.approvedBy: Original Checker"))
    .toBeInTheDocument();
  expect(screen.getByText("financeAccounts.latestApprover: Current Checker"))
    .toBeInTheDocument();
  expect(screen.queryByText(new RegExp(leader))).not.toBeInTheDocument();
  expect(screen.queryByText(new RegExp(maker))).not.toBeInTheDocument();
});
