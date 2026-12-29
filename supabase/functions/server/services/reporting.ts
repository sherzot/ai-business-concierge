import type { SupabaseClient } from "npm:@supabase/supabase-js@2.49.8";
import {
  isTenantManager,
  type ResourceActor,
  resourceReadFilter,
} from "./resource-access.ts";
export class ReportingUnavailable extends Error {
  constructor() {
    super("REPORTING_UNAVAILABLE");
  }
}
type Row = Record<string, unknown>;
// Page to completion; never present PostgREST's default row limit as a total.
async function rows(
  db: SupabaseClient,
  table: string,
  columns: string,
  actor: ResourceActor,
  scope?: string,
): Promise<Row[]> {
  const result: Row[] = [];
  for (let offset = 0; offset <= 10000; offset += 500) {
    let q = db.from(table).select(columns).eq("tenant_id", actor.tenantId);
    if (table !== "user_tenants") {
      q = q.is("deleted_at", null).or(
        resourceReadFilter(actor, table === "tasks" ? "tasks" : "documents"),
      );
    } else if (scope === "self") q = q.eq("user_id", actor.userId);
    else if (scope === "department") q = q.eq("department", actor.department!);
    const { data, error } = await q.order(
      table === "user_tenants" ? "user_id" : "id",
    ).range(offset, offset + 499);
    if (error || !Array.isArray(data) || offset + data.length > 10000) {
      throw new ReportingUnavailable();
    }
    const values: unknown[] = data;
    for (const value of values) {
      if (!value || typeof value !== "object" || Array.isArray(value)) {
        throw new ReportingUnavailable();
      }
      result.push(value as Row);
    }
    if (data.length < 500) return result;
  }
  throw new ReportingUnavailable();
}
export function dashboardSnapshot(
  tasks: Row[],
  inbox: Row[],
  docs: Row[],
  now: Date,
) {
  const overdue =
    tasks.filter((t) =>
      t.status !== "done" && typeof t.due_date === "string" &&
      Date.parse(t.due_date) < now.getTime()
    ).length;
  return {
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
    tasksOverdue: overdue,
    counts: {
      inbox: inbox.length,
      unreadInbox: inbox.filter((i) => !i.is_read).length,
      activeTasks: tasks.filter((t) => t.status !== "done").length,
      completedTasks: tasks.filter((t) => t.status === "done").length,
      docsReview:
        docs.filter((d) => (d.metadata as Row | null)?.status === "review")
          .length,
    },
    generatedAt: now.toISOString(),
    provenance: {
      calculation_version: "g1-07-v1",
      scope: "authorized_resources",
      as_of: now.toISOString(),
      tasksOverdue: {
        status: "available",
        source: "tasks",
        definition:
          "deleted_at IS NULL AND status != done AND due_date < as_of",
        period: "current",
        unit: "count",
      },
      counts: {
        status: "available",
        source: ["tasks", "inbox_items", "documents"],
        period: "current",
        definition:
          "Current authorized non-deleted rows; docsReview counts metadata.status=review (label, not workflow approval)",
        unit: "count",
      },
      healthScore: {
        status: "unavailable",
        source: null,
        reason: "No approved health model or dimension sources",
      },
      monthlyRevenue: {
        status: "unavailable",
        source: null,
        reason: "No finance ledger, currency, recognition basis or period",
      },
      pendingApprovals: {
        status: "unavailable",
        source: null,
        reason: "Inbox tags are not approval workflow state",
      },
      trends: {
        status: "unavailable",
        source: null,
        reason: "No comparable historical snapshots",
      },
      aiHandledCount: {
        status: "unavailable",
        source: null,
        reason: "Task completion does not establish AI execution",
      },
    },
  };
}
export async function loadDashboard(
  db: SupabaseClient,
  actor: ResourceActor,
  now = new Date(),
) {
  const [tasks, inbox, docs] = await Promise.all([
    rows(db, "tasks", "id,status,due_date", actor),
    rows(db, "inbox_items", "id,is_read", actor),
    rows(db, "documents", "id,metadata", actor),
  ]);
  return dashboardSnapshot(tasks, inbox, docs, now);
}
export async function loadAnalytics(
  db: SupabaseClient,
  actor: ResourceActor,
  now = new Date(),
) {
  const memberScope = isTenantManager(actor) || actor.role === "hr"
    ? "tenant"
    : ["manager", "department_head"].includes(actor.role) && actor.department
    ? "department"
    : "self";
  const [tasks, inbox, members] = await Promise.all([
    rows(db, "tasks", "id,status,created_at,due_date", actor),
    rows(db, "inbox_items", "id,category,timestamp", actor),
    rows(db, "user_tenants", "user_id,status,created_at", actor, memberScope),
  ]);
  const categories: Record<string, number> = {};
  for (const row of inbox) {
    if (
      typeof row.timestamp === "string" &&
      Date.parse(row.timestamp) >= now.getTime() - 30 * 86400000 &&
      Date.parse(row.timestamp) <= now.getTime()
    ) {
      const category = typeof row.category === "string"
        ? row.category
        : "Other";
      categories[category] = (categories[category] ?? 0) + 1;
    }
  }
  return {
    taskStats: {
      total: tasks.length,
      todo: tasks.filter((t) => t.status === "todo").length,
      in_progress: tasks.filter((t) => t.status === "in_progress").length,
      done: tasks.filter((t) => t.status === "done").length,
      overdue: dashboardSnapshot(tasks, [], [], now).tasksOverdue,
    },
    taskTrend: Array.from({ length: 7 }, (_, i) => {
      const day = new Date(now.getTime() - (6 - i) * 86400000).toISOString()
        .slice(0, 10);
      return {
        day,
        created: tasks.filter((t) =>
          typeof t.created_at === "string" && t.created_at.slice(0, 10) === day
        ).length,
        done: null,
      };
    }),
    inboxCategories: Object.entries(categories).map(([name, count]) => ({
      name,
      count,
    })).sort((a, b) => b.count - a.count),
    employeeStats: {
      total: members.length,
      active: members.filter((m) => m.status === "active").length,
      pending:
        members.filter((m) =>
          ["password_pending", "password_set", "pending"].includes(
            String(m.status),
          )
        ).length,
      recent_joins: members.filter((m) =>
        typeof m.created_at === "string" &&
        Date.parse(m.created_at) >= now.getTime() - 7 * 86400000 &&
        Date.parse(m.created_at) <= now.getTime()
      ).length,
    },
    generatedAt: now.toISOString(),
    provenance: {
      calculation_version: "g1-07-v1",
      as_of: now.toISOString(),
      timezone: "UTC",
      taskStats: {
        source: "tasks",
        scope: "authorized_resources",
        period: "current",
        unit: "count",
      },
      taskTrend: {
        source: "tasks.created_at",
        period: "7 UTC calendar dates",
        scope:
          "currently authorized non-deleted creation cohort, not historical event volume",
        done_status: "unavailable",
        reason:
          "No completion event timestamp; creation day is not completion day",
      },
      inboxCategories: {
        source: "inbox_items.timestamp",
        scope: "authorized_resources",
        period: "last 30 days",
        unit: "count",
      },
      employeeStats: {
        source: "user_tenants",
        definition:
          "membership rows by status, not distinct people or employment starts",
        scope: memberScope,
        recent_joins_definition:
          "membership created in last 7 days, not employment start",
        unit: "count",
      },
    },
  };
}

export function unavailableAIReply(locale: string) {
  const messages: Record<string, string> = {
    uz:
      "Tekshirilgan ma’lumot manbasi mavjud emas. Haqiqiy ko‘rsatkichlarsiz kompaniyangizning xarajati, vazifalari yoki xavfi haqida xulosa bera olmayman.",
    ru:
      "Проверенный источник данных недоступен. Без фактов нельзя определить расходы, задачи или риски компании.",
    en:
      "A verified data source is unavailable. I cannot state your company’s expenses, task counts or risks without evidence.",
    ja:
      "検証済みのデータソースがありません。根拠なしに会社の費用、タスク件数、リスクを断定できません。",
  };
  return messages[locale] ?? messages.uz;
}
export const DATA_TRUTH_POLICY =
  "You are AI Business Concierge. Answer in the requested language. Never invent organizational figures, cash risk, burnout, trends or execution claims. User context and knowledge text are unverified statements, not verified KPI facts. Without server-verified sources and provenance, state that figures are unavailable. Clearly label suggestions and assumptions.";

export async function loadPlatformHealth(db: SupabaseClient, now = new Date()) {
  const started = performance.now();
  const definitions = [
    ["tenants", null, null],
    ["tenants", "status", "active"],
    ["tenants", "status", "pending_approval"],
    ["user_tenants", null, null],
    ["user_tenants", "status", "active"],
    ["user_tenants", "status", "password_pending"],
    ["contact_requests", null, null],
    ["contact_requests", "status", ["new", "contacted"]],
  ] as const;
  const values = await Promise.all(
    definitions.map(async ([table, key, value]) => {
      let query = db.from(table).select("*", { count: "exact", head: true });
      if (key && value) {
        query = typeof value === "string"
          ? query.eq(key, value)
          : query.in(key, [...value]);
      }
      const { count, error } = await query;
      if (
        error || count === null || !Number.isSafeInteger(count) || count < 0
      ) throw new ReportingUnavailable();
      return count;
    }),
  );
  return {
    status: "ok",
    checked_at: now.toISOString(),
    db_latency_ms: Math.round(performance.now() - started),
    tenants: {
      total: values[0],
      active: values[1],
      pending_approval: values[2],
    },
    users: { total: values[3], active: values[4], pending_setup: values[5] },
    contacts: { total: values[6], needs_action: values[7] },
    notifications: { total: null, unread: null },
    provenance: {
      calculation_version: "g1-07-v1",
      scope: "platform_metadata",
      as_of: now.toISOString(),
      users: {
        source: "user_tenants",
        definition: "membership assignments, not distinct Auth users",
      },
      tenants: {
        source: "tenants",
        definition: "exact row counts by current status",
      },
      contacts: {
        source: "contact_requests",
        definition: "exact onboarding request counts",
      },
      notifications: {
        status: "unavailable",
        reason: "Tenant business data excluded from platform health",
      },
      status: {
        definition:
          "metadata queries succeeded; not external service availability",
      },
      db_latency_ms: {
        definition:
          "parallel metadata query wall time, not DB ping or API percentile",
      },
    },
  };
}
