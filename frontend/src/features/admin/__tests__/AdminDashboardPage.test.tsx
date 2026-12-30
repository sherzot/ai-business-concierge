import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { AdminDashboardPage } from "../pages/AdminDashboardPage";
import {
  getAdminAiStats,
  getAdminCompanies,
  getAdminHealth,
} from "../api/adminApi";
const auth = vi.hoisted(() => ({
  currentTenant: { role: "super_admin" },
  session: { access_token: "a", user: { id: "user-a" } },
}));
vi.mock("../../auth/context/AuthContext", () => ({
  useAuthContext: () => auth,
  useOptionalAuthContext: () => auth,
}));
vi.mock("../../../app/providers/I18nProvider", () => ({
  useI18n: () => ({ locale: "en", translate: (k: string) => k }),
}));
vi.mock("../api/adminApi", () => ({
  getAdminHealth: vi.fn(),
  getAdminCompanies: vi.fn(),
  getAdminAiStats: vi.fn(),
}));
beforeEach(() => {
  vi.resetAllMocks();
  auth.currentTenant.role = "super_admin";
  auth.session.access_token = "a";
  vi.mocked(getAdminHealth).mockResolvedValue({
    status: "ok",
    checked_at: "2026-12-30T09:30:00Z",
    db_latency_ms: 2,
    tenants: { total: 37, active: 31, pending_approval: 6 },
    users: { total: 8, active: 8, pending_setup: 0 },
    contacts: { total: 3, needs_action: 0 },
    notifications: { total: null, unread: null },
  });
  vi.mocked(getAdminCompanies).mockResolvedValue([]);
});
const show = () =>
  render(
    <MemoryRouter>
      <AdminDashboardPage />
    </MemoryRouter>,
  );
describe("separate platform workspaces", () => {
  it("uses authoritative metadata totals and never calls closed AI endpoints", async () => {
    show();
    await screen.findByText("37");
    expect(screen.getByText("workplace.memberships")).toBeInTheDocument();
    expect(getAdminAiStats).not.toHaveBeenCalled();
    expect(screen.queryByText("$0.000")).toBeNull();
    expect(screen.getByRole("link", { name: "workplace.jit" })).toHaveAttribute(
      "href",
      "/admin/security",
    );
  });
  it("Sub Admin has own MFA but no JIT/audit or mutation action", async () => {
    auth.currentTenant.role = "sub_admin";
    show();
    await screen.findByText("37");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "workplace.platformSub",
    );
    expect(screen.queryByRole("link", { name: "workplace.jit" })).toBeNull();
    expect(screen.queryByRole("link", { name: "workplace.audit" })).toBeNull();
    expect(
      screen.getAllByRole("link", { name: "workplace.mfaOwn" }).length,
    ).toBe(2);
  });
  it("metadata error is unavailable, not a zero company count", async () => {
    vi.mocked(getAdminHealth).mockRejectedValue(
      new Error("database unavailable"),
    );
    show();
    await waitFor(() =>
      expect(screen.getByRole("alert")).toHaveTextContent(
        "reports.unavailable",
      ),
    );
    expect(screen.queryByText("37")).toBeNull();
    expect(screen.queryByText("0")).toBeNull();
  });
  it("role switch drops the former platform result", async () => {
    const { rerender } = show();
    await screen.findByText("37");
    let resolve: (x: unknown) => void = () => {};
    vi.mocked(getAdminHealth).mockImplementationOnce(
      () =>
        new Promise((r) => {
          resolve = r;
        }) as never,
    );
    auth.currentTenant.role = "sub_admin";
    rerender(
      <MemoryRouter>
        <AdminDashboardPage />
      </MemoryRouter>,
    );
    expect(screen.queryByText("37")).toBeNull();
    expect(screen.queryByRole("link", { name: "workplace.jit" })).toBeNull();
  });
});
