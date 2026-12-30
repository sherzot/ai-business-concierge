import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { RoleBasedDashboard } from "../../reports/pages/RoleBasedDashboard";
import { useDashboard } from "../../reports/hooks/useDashboard";
import { listEmployees } from "../../hr/api/employeesApi";
const auth = vi.hoisted(() => ({
  currentTenant: { id: "a", role: "employee" },
  session: { access_token: "a", user: { id: "user-a" } },
  canAccess: (module: string) => ["tasks", "inbox", "docs"].includes(module),
}));
vi.mock("../../auth/context/AuthContext", () => ({
  useAuthContext: () => auth,
  useOptionalAuthContext: () => auth,
}));
vi.mock("../../../app/providers/I18nProvider", () => ({
  useI18n: () => ({ locale: "en", translate: (k: string) => k }),
}));
vi.mock("../../reports/hooks/useDashboard", () => ({ useDashboard: vi.fn() }));
vi.mock("../../hr/api/employeesApi", () => ({ listEmployees: vi.fn() }));
const model = () => ({
  data: {
    stats: { generatedAt: "2026-12-30T09:30:00Z" },
    activeTasks: 1201,
    overdueTasks: 2,
    docsReviewCount: 7,
    unreadInbox: 0,
    recentTasks: [
      {
        id: "task-a",
        title: "Real scoped task",
        status: "todo",
        dueDate: null,
        assignee: null,
      },
    ],
    recentInbox: [],
  },
  error: null,
  loading: false,
  reload: vi.fn(),
});
beforeEach(() => {
  vi.resetAllMocks();
  auth.currentTenant = { id: "a", role: "employee" };
  auth.session.access_token = "a";
  auth.canAccess = (m) => ["tasks", "inbox", "docs"].includes(m);
  vi.mocked(useDashboard).mockReturnValue(model() as never);
  vi.mocked(listEmployees).mockResolvedValue([]);
});
describe("live native work desks", () => {
  it.each([
    ["leader", "leader"],
    ["company_admin", "leader"],
    ["hr", "hr"],
    ["accounting", "accounting"],
    ["accountant", "accounting"],
    ["manager", "manager"],
    ["department_head", "manager"],
    ["employee", "employee"],
  ])("%s uses the correct role and authoritative API totals", (role, view) => {
    auth.currentTenant.role = role;
    render(<RoleBasedDashboard tenant={{ id: "a", name: "Company A" }} />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      `workplace.title_${view}`,
    );
    expect(screen.getByText("1201")).toBeInTheDocument();
    expect(screen.getByText("workplace.docsReview")).toBeInTheDocument();
    expect(screen.getByText("Real scoped task")).toBeInTheDocument();
    expect(screen.queryByText("$40,000")).toBeNull();
    expect(screen.queryByText(/85%/)).toBeNull();
  });
  it("employee has no HR action and navigation opens actual modules", () => {
    const go = vi.fn();
    render(
      <RoleBasedDashboard tenant={{ id: "a", name: "A" }} onNavigate={go} />,
    );
    expect(screen.queryByText("nav.hrEmployees")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /Real scoped task/ }));
    expect(go).toHaveBeenCalledWith("tasks");
    fireEvent.click(
      screen.getByRole("button", { name: "workplace.nextAction" }),
    );
    expect(go).toHaveBeenLastCalledWith("security");
  });
  it("keeps planned finance unavailable instead of adding financial demo numbers", () => {
    auth.currentTenant.role = "accounting";
    render(<RoleBasedDashboard tenant={{ id: "a", name: "A" }} />);
    expect(screen.getByText("workplace.financeDesc")).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "workplace.finance" }),
    ).toBeNull();
    expect(screen.getByText("workplace.planned")).toBeInTheDocument();
  });
  it("on failure hides even stale model data and offers retry", () => {
    const state = model();
    state.error = new Error("revoked") as never;
    vi.mocked(useDashboard).mockReturnValue(state as never);
    render(<RoleBasedDashboard tenant={{ id: "a", name: "A" }} />);
    expect(screen.getByRole("alert")).toHaveTextContent("workplace.loadError");
    expect(screen.queryByText("1201")).toBeNull();
    expect(screen.queryByText("Real scoped task")).toBeNull();
    fireEvent.click(
      screen.getAllByRole("button", { name: "workplace.retry" })[0],
    );
    expect(state.reload).toHaveBeenCalled();
  });
  it("does not replace loading with zero counts", () => {
    vi.mocked(useDashboard).mockReturnValue({
      ...model(),
      data: null,
      loading: true,
    } as never);
    render(<RoleBasedDashboard tenant={{ id: "a", name: "A" }} />);
    expect(screen.getByRole("status")).toHaveAttribute(
      "aria-label",
      "workplace.loading",
    );
    expect(screen.queryByText("0")).toBeNull();
  });
  it("HR profile preview is removed on a role change and not requested for employees", async () => {
    auth.currentTenant.role = "hr";
    auth.canAccess = () => true;
    vi.mocked(listEmployees).mockResolvedValue([
      {
        id: "member-a",
        name: "Scoped staff name",
        role: "employee",
        status: "active",
      },
    ] as never);
    const { rerender } = render(
      <RoleBasedDashboard tenant={{ id: "a", name: "A" }} />,
    );
    await screen.findByText("Scoped staff name");
    expect(listEmployees).toHaveBeenCalledTimes(1);
    auth.currentTenant.role = "employee";
    auth.canAccess = (m) => m !== "hr";
    rerender(<RoleBasedDashboard tenant={{ id: "a", name: "A" }} />);
    expect(screen.queryByText("Scoped staff name")).toBeNull();
    expect(listEmployees).toHaveBeenCalledTimes(1);
  });
  it("an HR API error never exposes the old preview", async () => {
    auth.currentTenant.role = "hr";
    auth.canAccess = () => true;
    vi.mocked(listEmployees).mockRejectedValue(new Error("denied"));
    render(<RoleBasedDashboard tenant={{ id: "a", name: "A" }} />);
    await waitFor(() =>
      expect(screen.getByRole("alert")).toHaveTextContent(
        "workplace.loadError",
      ),
    );
  });
  it.each(["super_admin", "sub_admin", "unknown"])(
    "%s never loads a native reporting endpoint",
    (role) => {
      auth.currentTenant.role = role;
      const { container } = render(
        <RoleBasedDashboard tenant={{ id: "a", name: "A" }} />,
      );
      expect(container).toBeEmptyDOMElement();
      expect(useDashboard).not.toHaveBeenCalled();
    },
  );
});
