import type { Task } from "../tasks/types";
import type { InboxItem } from "../inbox/types";

export type InsightType = 'danger' | 'warning' | 'info';

export type Insight = {
  type: InsightType;
  title: string;
  desc: string;
};

export type DeptScores = {
  hr: number;
  tasks: number;
  docs: number;
  sales: number;
};

export type DashboardStats = {
  healthScore: number | null;
  deptScores: DeptScores | null;
  monthlyRevenue: number | null;
  tasksOverdue: number;
  pendingApprovals: number | null;
  chartData: {day: string; score: number}[];
  generatedAt: string;
  trendHealth: string | null; trendRevenue: string | null; trendOverdue: string | null; trendApprovals: string | null;
  counts: {inbox: number; unreadInbox: number; activeTasks: number; completedTasks: number; docsReview: number};
  provenance: Record<string, unknown>;
  insights: Insight[];
};

export type DashboardData = {
  stats: DashboardStats | null;
  inboxCount: number;
  unreadInbox: number;
  activeTasks: number;
  overdueTasks: number;
  docsReviewCount: number;
  aiHandledCount: number | null;
  recentInbox: InboxItem[];
  recentTasks: Task[];
};

/** Health score rangi: yashil/sariq/qizil */
export function healthScoreColor(score: number): 'emerald' | 'amber' | 'rose' {
  if (score >= 75) return 'emerald';
  if (score >= 50) return 'amber';
  return 'rose';
}
