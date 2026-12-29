import React from "react";
import { act, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ReportsPage } from "../pages/ReportsPage";
import { getDashboardStats } from "../api/reportsApi";
const auth = vi.hoisted(() => ({ token: "a" }));
vi.mock(
  "../../auth/context/AuthContext",
  () => ({
    useAuthContext: () => ({
      session: { access_token: auth.token },
      profile: null,
      currentTenant: null,
    }),
    useOptionalAuthContext: () => ({ session: { access_token: auth.token } }),
  }),
);
vi.mock("../api/reportsApi", () => ({ getDashboardStats: vi.fn() }));
vi.mock(
  "../../../app/providers/I18nProvider",
  () => ({ useI18n: () => ({ translate: (s: string) => s }) }),
);
vi.mock("../../../shared/lib/aiApi", () => ({ sendAIChatMessage: vi.fn() }));
vi.mock("recharts", () => ({
  ResponsiveContainer: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  AreaChart: () => null,
  Area: () => null,
  LineChart: () => null,
  Line: () => null,
  XAxis: () => null,
  YAxis: () => null,
  CartesianGrid: () => null,
  Tooltip: () => null,
}));
const stats = {
  healthScore: null,
  monthlyRevenue: null,
  pendingApprovals: null,
  tasksOverdue: 0,
  chartData: [],
  insights: [],
  provenance: {},
  generatedAt: "2026-12-29T12:00:00Z",
} as Awaited<ReturnType<typeof getDashboardStats>>;
beforeEach(() => {
  vi.resetAllMocks();
  auth.token = "a";
  vi.mocked(getDashboardStats).mockResolvedValue(stats);
});
describe("reports availability", () => {
  it("renders missing sources without fake zero currency, health or fallback risk stories", async () => {
    const { container } = render(
      <ReportsPage tenant={{ id: "a", name: "Synthetic" }} />,
    );
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "reports.download" }))
        .toBeEnabled()
    );
    expect(screen.getAllByText("reports.unavailable").length).toBeGreaterThan(
      2,
    );
    expect(container.textContent).not.toContain("$0");
    expect(container.textContent).not.toContain("0/100");
    expect(screen.queryByText("reports.insight.cashRisk")).toBeNull();
    expect(screen.queryByText("reports.compare")).toBeNull();
  });
  it("API error disables export and clears old KPI values", async () => {
    vi.mocked(getDashboardStats).mockRejectedValue(new Error("revoked"));
    const { container } = render(
      <ReportsPage tenant={{ id: "a", name: "Synthetic" }} />,
    );
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "reports.download" }))
        .toBeDisabled()
    );
    expect(container.textContent).not.toContain("$0");
  });
  it("a stale tenant response cannot restore KPI values or export", async () => {
    let resolve!: (s: typeof stats) => void;
    vi.mocked(getDashboardStats).mockImplementationOnce(() =>
      new Promise((r) => {
        resolve = r;
      })
    );
    const { rerender, container } = render(
      <ReportsPage tenant={{ id: "a", name: "A" }} />,
    );
    rerender(<ReportsPage tenant={{ id: "b", name: "B" }} />);
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "reports.download" }))
        .toBeEnabled()
    );
    await act(async () => resolve({ ...stats, monthlyRevenue: 99999 }));
    expect(container.textContent).not.toContain("99,999");
  });
});
