import { apiRequest } from "../../../shared/lib/apiClient";
import type { DashboardStats } from "../types";
import { requireCounts, requireReportingContract } from "./reportingContract";

export async function getDashboardStats(
  tenantId: string,
): Promise<DashboardStats> {
  const row = requireReportingContract(
    await apiRequest<unknown>("/dashboard", { tenantId }),
  );
  const scalars = requireCounts(row, ["tasksOverdue"]);
  const counts = requireCounts(row.counts, [
    "inbox",
    "unreadInbox",
    "activeTasks",
    "completedTasks",
    "docsReview",
  ]);
  // v1 has no approved finance/health/approval/history sources. Old server
  // fallbacks must never become reported facts during a staged rollout.
  return {
    tasksOverdue: scalars.tasksOverdue,
    generatedAt: row.generatedAt,
    provenance: row.provenance,
    counts: {
      inbox: counts.inbox,
      unreadInbox: counts.unreadInbox,
      activeTasks: counts.activeTasks,
      completedTasks: counts.completedTasks,
      docsReview: counts.docsReview,
    },
    healthScore: null,
    deptScores: null,
    monthlyRevenue: null,
    pendingApprovals: null,
    trendHealth: null,
    trendRevenue: null,
    trendOverdue: null,
    trendApprovals: null,
    chartData: [],
    insights: [],
  };
}
