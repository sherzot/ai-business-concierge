import { beforeEach, describe, expect, it, vi } from "vitest";
import { getDashboardStats } from "../api/reportsApi";
import { getAnalytics } from "../api/analyticsApi";
import { getAdminHealth } from "../../admin/api/adminApi";
import { apiRequest } from "../../../shared/lib/apiClient";
vi.mock("../../../shared/lib/apiClient", () => ({ apiRequest: vi.fn() }));
const base = {
  generatedAt: "2026-12-29T12:00:00Z",
  provenance: { calculation_version: "g1-07-v1" },
};
const dashboard = {
  ...base,
  tasksOverdue: 0,
  counts: {
    inbox: 0,
    unreadInbox: 0,
    activeTasks: 0,
    completedTasks: 0,
    docsReview: 0,
  },
};
beforeEach(() => vi.resetAllMocks());
describe("reporting wire contract", () => {
  it("rejects old unprovenanced fake figures during rollout", async () => {
    vi.mocked(apiRequest).mockResolvedValue({
      healthScore: 78,
      monthlyRevenue: 40000,
    });
    await expect(getDashboardStats("a")).rejects.toThrow(
      "REPORTING_UNAVAILABLE",
    );
  });
  it("preserves genuine zero counts and masks unsupported financial/health claims", async () => {
    vi.mocked(apiRequest).mockResolvedValue({
      ...dashboard,
      healthScore: 78,
      monthlyRevenue: 40000,
      pendingApprovals: 7,
      insights: [{ title: "Cash risk" }],
    });
    const result = await getDashboardStats("a");
    expect(result.counts.inbox).toBe(0);
    expect(result.healthScore).toBeNull();
    expect(result.monthlyRevenue).toBeNull();
    expect(result.pendingApprovals).toBeNull();
    expect(result.insights).toEqual([]);
  });
  for (const invalid of [null, -1, 0.5, undefined]) {
    it(`rejects invalid source count ${invalid}`, async () => {
      vi.mocked(apiRequest).mockResolvedValue({
        ...dashboard,
        counts: { ...dashboard.counts, inbox: invalid },
      });
      await expect(getDashboardStats("a")).rejects.toThrow(
        "REPORTING_UNAVAILABLE",
      );
    });
  }
  it("rejects legacy completion history and accepts explicit unavailable trend", async () => {
    const analytics = {
      ...base,
      taskStats: { total: 1, todo: 0, in_progress: 0, done: 1, overdue: 0 },
      employeeStats: { total: 1, active: 1, pending: 0, recent_joins: 0 },
      taskTrend: [{ day: "2026-12-29", created: 1, done: null }],
      inboxCategories: [],
    };
    vi.mocked(apiRequest).mockResolvedValue(analytics);
    expect((await getAnalytics("a")).taskTrend[0].done).toBeNull();
    vi.mocked(apiRequest).mockResolvedValue({
      ...analytics,
      taskTrend: [{ day: "2026-12-29", created: 1, done: 1 }],
    });
    await expect(getAnalytics("a")).rejects.toThrow("REPORTING_UNAVAILABLE");
  });
  it("rejects analytics without versioned provenance", async () => {
    vi.mocked(apiRequest).mockResolvedValue({ taskStats: { total: 0 } });
    await expect(getAnalytics("a")).rejects.toThrow("REPORTING_UNAVAILABLE");
  });
});

describe("platform metadata wire contract", () => {
  it("rejects legacy status ok without count provenance", async () => {
    vi.mocked(apiRequest).mockResolvedValue({
      status: "ok",
      users: { total: 0 },
    });
    await expect(getAdminHealth()).rejects.toThrow("REPORTING_UNAVAILABLE");
  });
  it("preserves verified zero metadata counts without exposing tenant notifications", async () => {
    vi.mocked(apiRequest).mockResolvedValue({
      status: "ok",
      checked_at: base.generatedAt,
      provenance: base.provenance,
      db_latency_ms: 0,
      tenants: { total: 0, active: 0, pending_approval: 0 },
      users: { total: 0, active: 0, pending_setup: 0 },
      contacts: { total: 0, needs_action: 0 },
      notifications: { total: 9, unread: 9 },
    });
    const result = await getAdminHealth();
    expect(result.users.total).toBe(0);
    expect(result.notifications).toEqual({ total: null, unread: null });
  });
});
