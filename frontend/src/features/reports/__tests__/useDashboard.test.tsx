import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useDashboard } from "../hooks/useDashboard";
import { getDashboardStats } from "../api/reportsApi";
import { getInboxItems } from "../../inbox/api/inboxApi";
import { getTasks } from "../../tasks/api/tasksApi";
const auth = vi.hoisted(() => ({ token: "a" }));
vi.mock(
  "../../auth/context/AuthContext",
  () => ({
    useOptionalAuthContext: () => ({ session: { access_token: auth.token } }),
  }),
);
vi.mock("../api/reportsApi", () => ({ getDashboardStats: vi.fn() }));
vi.mock("../../inbox/api/inboxApi", () => ({ getInboxItems: vi.fn() }));
vi.mock("../../tasks/api/tasksApi", () => ({ getTasks: vi.fn() }));
const stats = {
  counts: {
    inbox: 1201,
    unreadInbox: 3,
    activeTasks: 6,
    completedTasks: 8,
    docsReview: 2,
  },
  tasksOverdue: 1,
  healthScore: null,
  monthlyRevenue: null,
  insights: [],
};
beforeEach(() => {
  vi.resetAllMocks();
  auth.token = "a";
  vi.mocked(getDashboardStats).mockResolvedValue(
    stats as Awaited<ReturnType<typeof getDashboardStats>>,
  );
  vi.mocked(getInboxItems).mockResolvedValue([]);
  vi.mocked(getTasks).mockResolvedValue([]);
});
describe("dashboard data truth", () => {
  it("uses authoritative counts instead of preview length and never labels done tasks AI work", async () => {
    const { result } = renderHook(() => useDashboard("a"));
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.data?.inboxCount).toBe(1201);
    expect(result.current.data?.aiHandledCount).toBeNull();
    expect(result.current.data?.activeTasks).toBe(6);
  });
  for (const boundary of [getDashboardStats, getInboxItems, getTasks]) {
    it(`does not swallow ${boundary === getDashboardStats ? "stats" : boundary === getInboxItems ? "inbox" : "tasks"} failure as zeros`, async () => {
      vi.mocked(boundary).mockRejectedValue(new Error("revoked"));
      const { result } = renderHook(() => useDashboard("a"));
      await waitFor(() => expect(result.current.loading).toBe(false));
      expect(result.current.data).toBeNull();
      expect(result.current.error).toBeInstanceOf(Error);
    });
  }
  it("rejects an old tenant response and clears on session change", async () => {
    let resolve!: (v: typeof stats) => void;
    vi.mocked(getDashboardStats).mockImplementationOnce(() =>
      new Promise((r) => {
        resolve = r;
      })
    );
    const { result, rerender } = renderHook(
      ({ tenant }) => useDashboard(tenant),
      { initialProps: { tenant: "a" } },
    );
    rerender({ tenant: "b" });
    expect(result.current.data).toBeNull();
    await waitFor(() => expect(result.current.data?.activeTasks).toBe(6));
    await act(async () =>
      resolve({ ...stats, counts: { ...stats.counts, activeTasks: 999 } })
    );
    expect(result.current.data?.activeTasks).toBe(6);
    auth.token = "b";
    rerender({ tenant: "b" });
    expect(result.current.data).toBeNull();
    await waitFor(() => expect(result.current.loading).toBe(false));
  });
});
