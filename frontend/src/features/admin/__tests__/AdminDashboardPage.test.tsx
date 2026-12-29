import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AdminDashboardPage } from "../pages/AdminDashboardPage";
import {
  getAdminAiStats,
  getAdminCompanies,
  getAdminHealth,
} from "../api/adminApi";
vi.mock("react-router-dom", () => ({ useNavigate: () => vi.fn() }));
vi.mock(
  "../../../app/providers/I18nProvider",
  () => ({ useI18n: () => ({ translate: (key: string) => key }) }),
);
vi.mock(
  "../api/adminApi",
  () => ({
    getAdminHealth: vi.fn(),
    getAdminCompanies: vi.fn(),
    getAdminAiStats: vi.fn(),
  }),
);
beforeEach(() => {
  vi.resetAllMocks();
  vi.mocked(getAdminHealth).mockResolvedValue({
    status: "ok",
    checked_at: "2026-12-29T12:00:00Z",
    db_latency_ms: 2,
    tenants: { total: 37, active: 31, pending_approval: 6 },
    users: { total: 8, active: 8, pending_setup: 0 },
    contacts: { total: 3, needs_action: 0 },
    notifications: { total: null, unread: null },
  });
  vi.mocked(getAdminCompanies).mockResolvedValue([]);
  vi.mocked(getAdminAiStats).mockRejectedValue(
    new Error("PLATFORM_SCOPE_DENIED"),
  );
});
describe("platform metric truth", () => {
  it("uses authoritative tenant total and does not replace unavailable AI usage/cost with zeros", async () => {
    render(<AdminDashboardPage />);
    await waitFor(() => expect(screen.getByText("37")).toBeInTheDocument());
    expect(screen.getAllByText("reports.unavailable").length)
      .toBeGreaterThanOrEqual(3);
    expect(screen.getByText("reports.memberships")).toBeInTheDocument();
    expect(screen.queryByText("$0.000")).toBeNull();
  });
  it("failed metadata fetch shows an error, never a zero tenant count", async () => {
    vi.mocked(getAdminHealth).mockRejectedValue(
      new Error("database unavailable"),
    );
    render(<AdminDashboardPage />);
    await waitFor(() =>
      expect(screen.getByRole("alert")).toHaveTextContent("reports.unavailable")
    );
    expect(screen.queryByText("Jami kompaniyalar")).toBeNull();
  });
});
