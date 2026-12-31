import React from "react";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { FinancePage } from "../pages/FinancePage";
import { estimateFinance } from "../api/financeApi";
const auth = vi.hoisted(() => ({
  currentTenant: { id: "a", role: "leader" },
  profile: { tenants: [] as { id: string; role: string; name: string }[] },
  setCurrentTenant: vi.fn(),
  session: { access_token: "token-a", user: { id: "u" } },
  canAccess: (p: string) => p === "finance",
}));
vi.mock(
  "../pages/AccountsWorkspace",
  () => ({ AccountsWorkspace: () => <p>Accounts workspace</p> }),
);
vi.mock("../../auth/context/AuthContext", () => ({
  useAuthContext: () => auth,
}));
vi.mock("../../../app/providers/I18nProvider", () => ({
  useI18n: () => ({ locale: "en", translate: (k: string) => k }),
}));
vi.mock("../api/financeApi", async (original) => ({
  ...(await original<object>()),
  estimateFinance: vi.fn(),
}));
const model = () => ({
  tenantId: "a",
  contractVersion: "finance-estimator-v1",
  status: "estimated" as const,
  originalAmount: "100",
  originalCurrency: "USD",
  uzsAmount: "1230166",
  source: "CBU" as const,
  asOfDate: "2026-12-30",
  rate: "12301.66",
  nominal: "1",
  rateDate: "2026-12-30",
  fetchedAt: "2026-12-30T04:00:00Z",
});
beforeEach(() => {
  vi.resetAllMocks();
  auth.profile.tenants = [];
  auth.currentTenant = { id: "a", role: "leader" };
  auth.session.access_token = "token-a";
  auth.canAccess = (p) => p === "finance";
  vi.mocked(estimateFinance).mockResolvedValue(model());
});
function submit() {
  if (!screen.queryByLabelText("finance.amount")) {
    fireEvent.click(screen.getByRole("button", { name: "finance.intro" }));
  }
  fireEvent.change(screen.getByLabelText("finance.amount"), {
    target: { value: "100" },
  });
  fireEvent.click(screen.getByRole("button", { name: "finance.calculate" }));
}
describe("Finance estimator workspace", () => {
  it.each([
    "employee",
    "hr",
    "manager",
    "department_head",
    "super_admin",
    "sub_admin",
    "unknown",
  ])("denies %s without fetching", (role) => {
    auth.currentTenant.role = role;
    render(<FinancePage />);
    expect(screen.getByRole("alert")).toHaveTextContent("finance.denied");
    expect(estimateFinance).not.toHaveBeenCalled();
  });
  it.each(["leader", "company_admin", "accounting", "accountant"])(
    "allows %s and shows explicit estimate/source/date",
    async (role) => {
      auth.currentTenant.role = role;
      render(<FinancePage />);
      submit();
      expect(await screen.findByTestId("finance-result")).toHaveTextContent(
        "1230166",
      );
      expect(screen.getByText("CBU")).toBeInTheDocument();
      expect(screen.getByText("finance.notice")).toBeInTheDocument();
      expect(screen.getAllByText("2026-12-30")).toHaveLength(2);
    },
  );
  it("requires permission even for an allowed role", () => {
    auth.canAccess = () => false;
    render(<FinancePage />);
    expect(screen.getByRole("alert")).toHaveTextContent("finance.denied");
  });
  it("clears output on edits and does not refetch without submit", async () => {
    render(<FinancePage />);
    submit();
    await screen.findByTestId("finance-result");
    fireEvent.change(
      screen.getByLabelText("finance.currency", { exact: true }),
      {
        target: { value: "EUR" },
      },
    );
    expect(screen.queryByTestId("finance-result")).toBeNull();
    expect(estimateFinance).toHaveBeenCalledTimes(1);
  });
  it("clears result and input on tenant/session switch", async () => {
    const view = render(<FinancePage />);
    submit();
    await screen.findByTestId("finance-result");
    auth.currentTenant.id = "b";
    auth.session.access_token = "token-b";
    view.rerender(<FinancePage />);
    expect(screen.queryByTestId("finance-result")).toBeNull();
    expect(screen.getByLabelText("finance.amount")).toHaveValue("");
  });
  it("ignores late response after scope switch", async () => {
    let resolve!: (v: ReturnType<typeof model>) => void;
    vi.mocked(estimateFinance).mockImplementation(
      () =>
        new Promise((r) => {
          resolve = r;
        }),
    );
    const view = render(<FinancePage />);
    submit();
    auth.currentTenant.id = "b";
    view.rerender(<FinancePage />);
    await act(async () => resolve(model()));
    expect(screen.queryByTestId("finance-result")).toBeNull();
  });
  it("clears result when periodic reauthorization is denied", async () => {
    vi.useFakeTimers();
    try {
      render(<FinancePage />);
      submit();
      await act(async () => {});
      expect(screen.getByTestId("finance-result")).toBeInTheDocument();
      vi.mocked(estimateFinance).mockRejectedValue(new Error("denied"));
      await act(async () => {
        vi.advanceTimersByTime(15000);
      });
      expect(screen.queryByTestId("finance-result")).toBeNull();
      expect(screen.getByRole("alert")).toHaveTextContent("finance.error");
    } finally {
      vi.useRealTimers();
    }
  });
  it("clears private output offline", async () => {
    render(<FinancePage />);
    submit();
    await screen.findByTestId("finance-result");
    fireEvent(window, new Event("offline"));
    expect(screen.queryByTestId("finance-result")).toBeNull();
  });
  it("fails visibly without substituting zero", async () => {
    vi.mocked(estimateFinance).mockRejectedValue(
      new Error("provider unavailable"),
    );
    render(<FinancePage />);
    submit();
    await waitFor(() =>
      expect(screen.getByRole("alert")).toHaveTextContent("finance.error")
    );
    expect(screen.queryByTestId("finance-result")).toBeNull();
  });
});

it("opens accounts first, keeping the estimator secondary", () => {
  render(<FinancePage />);
  expect(screen.getByText("Accounts workspace")).toBeInTheDocument();
  expect(screen.queryByLabelText("finance.amount")).toBeNull();
});

it("opens only an assigned demo company through the normal tenant switch", () => {
  const demo = { id: "demo-business-visible-v1", name: "DEMO", role: "leader" };
  auth.profile.tenants = [demo];
  render(<FinancePage />);
  fireEvent.click(screen.getByRole("button", { name: "finance.intro" }));
  fireEvent.click(
    screen.getByRole("button", { name: "financeAccounts.openDemo" }),
  );
  expect(auth.setCurrentTenant).toHaveBeenCalledWith(demo);
  expect(screen.getByText("Accounts workspace")).toBeInTheDocument();
});
