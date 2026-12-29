/**
 * Analytics API client — real DB aggregation
 * Endpoint: GET /analytics
 */

import { requireCounts, requireReportingContract } from "./reportingContract";
import { apiRequest } from "../../../shared/lib/apiClient";

export interface TaskStats {
  total: number;
  todo: number;
  in_progress: number;
  done: number;
  overdue: number;
}

export interface TaskTrendPoint {
  day: string;
  created: number;
  done: number | null;
}

export interface InboxCategory {
  name: string;
  count: number;
}

export interface EmployeeStats {
  total: number;
  active: number;
  pending: number;
  recent_joins: number;
}

export interface AnalyticsData {
  taskStats: TaskStats;
  taskTrend: TaskTrendPoint[];
  inboxCategories: InboxCategory[];
  employeeStats: EmployeeStats;
  generatedAt: string;
}

export async function getAnalytics(tenantId: string): Promise<AnalyticsData> {
  const row = requireReportingContract(
    await apiRequest<unknown>("/analytics", { method: "GET", tenantId }),
  );
  requireCounts(row.taskStats, [
    "total",
    "todo",
    "in_progress",
    "done",
    "overdue",
  ]);
  requireCounts(row.employeeStats, [
    "total",
    "active",
    "pending",
    "recent_joins",
  ]);
  if (!Array.isArray(row.taskTrend) || !Array.isArray(row.inboxCategories)) {
    throw new Error("REPORTING_UNAVAILABLE");
  }
  for (const point of row.taskTrend) {
    requireCounts(point, ["created"]);
    if (typeof point.day !== "string" || point.done !== null) {
      throw new Error("REPORTING_UNAVAILABLE");
    }
  }
  for (const category of row.inboxCategories) {
    requireCounts(category, ["count"]);
    if (typeof category.name !== "string") {
      throw new Error("REPORTING_UNAVAILABLE");
    }
  }
  return row as unknown as AnalyticsData;
}
