import React from "react";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";
import { ReconciliationWorkspace } from "../pages/ReconciliationWorkspace";
import {
  type BankDetail,
  listBankEffects,
  listReconciliation,
  mutateReconciliation,
  type Proposal,
  reconciliationDetail,
} from "../api/reconciliationApi";
import { listAccounts } from "../api/accountsApi";
vi.mock(
  "../../../app/providers/I18nProvider",
  () => ({ useI18n: () => ({ translate: (k: string) => k, locale: "en" }) }),
);
vi.mock(
  "../../security/components/MfaPanel",
  () => ({ MfaPanel: () => <p>MFA</p> }),
);
vi.mock("../api/accountsApi", () => ({ listAccounts: vi.fn() }));
vi.mock(
  "../api/reconciliationApi",
  () => ({
    listReconciliation: vi.fn(),
    reconciliationDetail: vi.fn(),
    listBankEffects: vi.fn(),
    mutateReconciliation: vi.fn(),
    bankReceipt: vi.fn(),
    bankOriginal: vi.fn(),
  }),
);
const id = "11111111-1111-4111-8111-111111111111",
  maker = "22222222-2222-4222-8222-222222222222",
  leader = "33333333-3333-4333-8333-333333333333";
const proposal = (): Proposal => ({
  statementRef: "S1",
  accountName: "Bank reserve",
  id,
  tenantId: "a",
  kind: "match",
  batchId: id,
  lineId: id,
  effectId: id,
  matchId: null,
  reason: "Checked source",
  status: "submitted",
  version: 1,
  createdBy: maker,
  approvedBy: null,
  makerName: "Maker",
  checkerName: null,
  rejectionReason: null,
});
const detail = (): BankDetail => ({
  proposal: proposal(),
  batch: {
    id,
    tenantId: "a",
    accountId: id,
    bank: "Xalq banki",
    statementRef: "S1",
    adapter: "synthetic-csv-v1",
    dateFrom: "2027-01-01",
    dateTo: "2027-01-01",
    opening: "1000.00",
    closing: "1100.00",
    registerOpening: "1000.00",
    registerClosing: "1100.00",
    difference: "0.00",
    status: "partial",
    digest: "1".repeat(64),
    lineCount: 1,
    unmatchedLines: 1,
    unmatchedEffects: 1,
    overlappingBatches: 0,
    duplicateReason: "",
    asOf: "2027-01-01T00:00:00Z",
  },
  target: {
    lineReference: "BANK-EVIDENCE",
    ordinal: 1,
    lineAmount: "100.00",
    lineDate: "2027-01-01",
    direction: "credit",
    sourceRef: "REGISTER-EVIDENCE",
    delta: "100.00",
    effectDate: "2027-01-01",
  },
  lines: [],
  nextLine: null,
  history: [],
});
beforeEach(() => {
  vi.resetAllMocks();
  vi.mocked(listAccounts).mockResolvedValue({ items: [], next: null });
  vi.mocked(listReconciliation).mockResolvedValue({
    items: [proposal()],
    next: null,
  });
  vi.mocked(reconciliationDetail).mockResolvedValue(detail());
  vi.mocked(listBankEffects).mockResolvedValue({ items: [], next: null });
});
async function open() {
  fireEvent.click(
    await screen.findByRole("button", { name: /S1 · Bank reserve/ }),
  );
  await screen.findByText(/REGISTER-EVIDENCE/);
}
it("independent checker sees exact proposed line/effect and must confirm evidence", async () => {
  render(
    <ReconciliationWorkspace tenantId="a" userId={leader} role="leader" />,
  );
  await open();
  expect(screen.getByText(/BANK-EVIDENCE/)).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "financeReconciliation.approve" }))
    .toBeDisabled();
  fireEvent.click(screen.getByRole("checkbox"));
  expect(screen.getByRole("button", { name: "financeReconciliation.approve" }))
    .toBeEnabled();
});
it("self maker cannot approve even with leader role", async () => {
  render(<ReconciliationWorkspace tenantId="a" userId={maker} role="leader" />);
  await open();
  expect(
    screen.queryByRole("button", { name: "financeReconciliation.approve" }),
  ).not.toBeInTheDocument();
});
it("offline clears bank evidence and forms", async () => {
  render(
    <ReconciliationWorkspace tenantId="a" userId={leader} role="leader" />,
  );
  await open();
  fireEvent.click(
    screen.getByRole("button", { name: "financeReconciliation.new" }),
  );
  await screen.findByLabelText("financeReconciliation.file");
  act(() => window.dispatchEvent(new Event("offline")));
  expect(screen.queryByText(/REGISTER-EVIDENCE/)).not.toBeInTheDocument();
  expect(screen.queryByLabelText("financeReconciliation.file")).not
    .toBeInTheDocument();
});
it("unknown result retries only the original explicit request", async () => {
  vi.mocked(mutateReconciliation).mockRejectedValue(new TypeError("network"));
  render(
    <ReconciliationWorkspace tenantId="a" userId={leader} role="leader" />,
  );
  await open();
  fireEvent.click(screen.getByRole("checkbox"));
  fireEvent.click(
    screen.getByRole("button", { name: "financeReconciliation.approve" }),
  );
  await screen.findByRole("button", { name: "financeReconciliation.retry" });
  const first = vi.mocked(mutateReconciliation).mock.calls[0][1];
  fireEvent.click(
    screen.getByRole("button", { name: "financeReconciliation.retry" }),
  );
  await waitFor(() => expect(mutateReconciliation).toHaveBeenCalledTimes(2));
  expect(vi.mocked(mutateReconciliation).mock.calls[1][1]).toEqual(first);
});
it("permission revocation clears previous private bank values", async () => {
  render(
    <ReconciliationWorkspace tenantId="a" userId={leader} role="leader" />,
  );
  await open();
  vi.mocked(listReconciliation).mockRejectedValue(
    Object.assign(Error(), { status: 403, code: "FINANCE_DENIED" }),
  );
  act(() => window.dispatchEvent(new Event("focus")));
  await waitFor(() =>
    expect(screen.queryByText(/REGISTER-EVIDENCE/)).not.toBeInTheDocument()
  );
});
