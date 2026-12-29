import { useCallback } from "react";
import { getDashboardStats } from "../api/reportsApi";
import { getInboxItems } from "../../inbox/api/inboxApi";
import { getTasks } from "../../tasks/api/tasksApi";
import type { DashboardData } from "../types";
import { useScopedData } from "../../../shared/hooks/useScopedData";

export function useDashboard(tenantId: string) {
  const load = useCallback(async (): Promise<DashboardData> => {
    const [stats, inbox, tasks] = await Promise.all([
      getDashboardStats(tenantId),
      getInboxItems(tenantId),
      getTasks(tenantId),
    ]);
    return {
      stats,
      inboxCount: stats.counts.inbox,
      unreadInbox: stats.counts.unreadInbox,
      activeTasks: stats.counts.activeTasks,
      overdueTasks: stats.tasksOverdue,
      docsReviewCount: stats.counts.docsReview,
      aiHandledCount: null,
      recentInbox: inbox.slice(0, 8),
      recentTasks: tasks.filter((t) => t.status !== "done").slice(0, 6),
    };
  }, [tenantId]);
  return useScopedData<DashboardData | null>(tenantId, null, load);
}
