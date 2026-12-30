import type { SupabaseClient } from "npm:@supabase/supabase-js@2.49.8";
import {
  dashboardSnapshot,
  loadAnalytics,
  loadDashboard,
  ReportingUnavailable,
} from "./reporting.ts";
import type { ResourceActor } from "./resource-access.ts";
const now = new Date("2026-12-29T12:00:00Z");
const actor: ResourceActor = {
  tenantId: "a",
  userId: "11111111-1111-4111-8111-111111111111",
  role: "employee",
  department: "Ops",
};
function equal(a: unknown, b: unknown) {
  if (JSON.stringify(a) !== JSON.stringify(b)) {
    throw new Error(`Expected ${JSON.stringify(b)}, got ${JSON.stringify(a)}`);
  }
}
function database(
  data: Record<string, Record<string, unknown>[]>,
  errorTable?: string,
) {
  const queries: {
    table: string;
    filters: Record<string, unknown>;
    or?: string;
    ranges: number[][];
  }[] = [];
  const db = {
    from: (table: string) => {
      const record = {
        table,
        filters: {} as Record<string, unknown>,
        or: undefined as string | undefined,
        ranges: [] as number[][],
      };
      queries.push(record);
      const q = {
        select: () => q,
        eq: (key: string, value: unknown) => {
          record.filters[key] = value;
          return q;
        },
        is: (key: string, value: unknown) => {
          record.filters[key] = value;
          return q;
        },
        or: (value: string) => {
          record.or = value;
          return q;
        },
        order: () => q,
        range: (a: number, b: number) => {
          record.ranges.push([a, b]);
          return Promise.resolve({
            data: (data[table] ?? []).filter((r) =>
              Object.entries(record.filters).every(([k, v]) => r[k] === v)
            ).slice(a, b + 1),
            error: table === errorTable ? { message: "private failure" } : null,
          });
        },
      };
      return q;
    },
  } as unknown as SupabaseClient;
  return { db, queries };
}
Deno.test("dashboard: no finance/health/approval/AI/trend source means unavailable, never invented zero", () => {
  const s = dashboardSnapshot([], [], [], now);
  for (
    const key of [
      "healthScore",
      "monthlyRevenue",
      "pendingApprovals",
      "trendHealth",
      "trendRevenue",
      "trendOverdue",
      "trendApprovals",
    ] as const
  ) equal(s[key], null);
  equal(s.chartData, []);
  equal(s.insights, []);
  equal(s.tasksOverdue, 0);
  equal(s.provenance.aiHandledCount.status, "unavailable");
  equal(s.generatedAt, now.toISOString());
});
Deno.test("dashboard counts overdue open tasks, never infers cash or burnout", () => {
  const s = dashboardSnapshot(
    [
      { status: "done", due_date: "2026-12-01" },
      { status: "todo", due_date: "2026-12-28" },
      { status: "review", due_date: "invalid" },
      { status: "todo", due_date: "2027-01-01" },
    ],
    [{ is_read: false, category: "HR", tags: ["Approval"] }],
    [{ metadata: { status: "review" } }],
    now,
  );
  equal(s.tasksOverdue, 1);
  equal(s.counts, {
    inbox: 1,
    unreadInbox: 1,
    activeTasks: 3,
    completedTasks: 1,
    docsReview: 1,
  });
  equal(s.monthlyRevenue, null);
  equal(s.insights, []);
  equal(s.pendingApprovals, null);
});
Deno.test("dashboard fetches beyond default API page and applies tenant/ACL/deletion filters to every page", async () => {
  const tasks: Record<string, unknown>[] = Array.from(
    { length: 1201 },
    (_, i) => ({
      id: String(i),
      tenant_id: "a",
      deleted_at: null,
      status: "todo",
    }),
  );
  tasks.push({
    id: "foreign",
    tenant_id: "b",
    deleted_at: null,
    status: "todo",
  }, {
    id: "deleted",
    tenant_id: "a",
    deleted_at: "2026-01-01",
    status: "todo",
  });
  const { db, queries } = database({ tasks });
  const s = await loadDashboard(db, actor, now);
  equal(s.counts.activeTasks, 1201);
  equal(queries.filter((q) => q.table === "tasks").length, 3);
  for (const q of queries) {
    equal(q.filters.tenant_id, "a");
    equal(q.filters.deleted_at, null);
    equal(Boolean(q.or?.includes(actor.userId)), true);
  }
});
for (const table of ["tasks", "inbox_items", "documents"]) {
  Deno.test(`dashboard ${table} query error fails instead of fabricated zeros`, async () => {
    const { db } = database({}, table);
    let e;
    try {
      await loadDashboard(db, actor, now);
    } catch (error) {
      e = error;
    }
    equal(e instanceof ReportingUnavailable, true);
  });
}
Deno.test("bounded large snapshots fail explicitly instead of truncating totals", async () => {
  const { db } = database({
    tasks: Array.from(
      { length: 10001 },
      (_, i) => ({ id: String(i), tenant_id: "a", deleted_at: null }),
    ),
  });
  let error;
  try {
    await loadDashboard(db, actor, now);
  } catch (e) {
    error = e;
  }
  equal(error instanceof ReportingUnavailable, true);
});
for (
  const [role, department, scope] of [
    ["employee", "Ops", "self"],
    ["accounting", "Ops", "self"],
    ["manager", "Ops", "department"],
    ["manager", null, "self"],
    ["hr", "Ops", "tenant"],
    ["leader", "Ops", "tenant"],
  ] as const
) {
  Deno.test(`analytics membership scope ${role}/${department}: ${scope}`, async () => {
    const { db, queries } = database({
      tasks: [{
        id: "a",
        tenant_id: "a",
        deleted_at: null,
        status: "done",
        created_at: "2026-12-28T00:00:00Z",
      }],
      user_tenants: [{
        user_id: actor.userId,
        tenant_id: "a",
        department: "Ops",
        status: "blocked",
        created_at: "2026-12-28T00:00:00Z",
      }, {
        user_id: "other",
        tenant_id: "b",
        department: "Ops",
        status: "active",
      }],
    });
    const s = await loadAnalytics(db, { ...actor, role, department }, now);
    equal(s.provenance.employeeStats.scope, scope);
    equal(s.employeeStats.pending, 0);
    equal(s.taskTrend.every((p) => p.done === null), true);
    equal(s.taskTrend.at(-1)?.day, "2026-12-29");
    equal(s.taskStats.done, 1);
    const m = queries.find((q) => q.table === "user_tenants")!;
    if (scope === "self") equal(m.filters.user_id, actor.userId);
    if (scope === "department") equal(m.filters.department, "Ops");
  });
}
Deno.test("analytics query failures never masquerade as zero employees", async () => {
  const { db } = database({}, "user_tenants");
  let e;
  try {
    await loadAnalytics(db, actor, now);
  } catch (error) {
    e = error;
  }
  equal(e instanceof ReportingUnavailable, true);
});

Deno.test("AI fallback never invents amounts, task counts or trends in any supported locale", async () => {
  const { unavailableAIReply, DATA_TRUTH_POLICY } = await import(
    "./reporting.ts"
  );
  for (const locale of ["uz", "ru", "en", "ja", "unknown"]) {
    const reply = unavailableAIReply(locale);
    equal(/[0-9$%]/.test(reply), false);
    equal(reply.length > 20, true);
  }
  equal(DATA_TRUTH_POLICY.includes("unverified"), true);
});
Deno.test("platform health uses exact counts, labels memberships and excludes tenant notifications", async () => {
  const { loadPlatformHealth } = await import("./reporting.ts");
  const tables: string[] = [];
  const db = {
    from: (table: string) => {
      tables.push(table);
      const q = {
        select: () => q,
        eq: () => q,
        in: () => q,
        then: <T>(resolve: (v: { count: number; error: null }) => T) =>
          Promise.resolve({ count: 0, error: null }).then(resolve),
      };
      return q;
    },
  } as unknown as SupabaseClient;
  const result = await loadPlatformHealth(db, now);
  equal(result.tenants.total, 0);
  equal(result.notifications, { total: null, unread: null });
  equal(tables.includes("notifications"), false);
  equal(result.provenance.users.source, "user_tenants");
});
for (const count of [null, undefined, -1]) {
  Deno.test(`platform query missing/invalid count ${count} fails closed`, async () => {
    const { loadPlatformHealth } = await import("./reporting.ts");
    const db = {
      from: () => {
        const q = {
          select: () => q,
          eq: () => q,
          in: () => q,
          then: <T>(resolve: (v: unknown) => T) =>
            Promise.resolve({ count, error: null }).then(resolve),
        };
        return q;
      },
    } as unknown as SupabaseClient;
    let error;
    try {
      await loadPlatformHealth(db, now);
    } catch (e) {
      error = e;
    }
    equal(error instanceof ReportingUnavailable, true);
  });
}
Deno.test("platform query error never reports status ok with zero counts", async () => {
  const { loadPlatformHealth } = await import("./reporting.ts");
  const db = {
    from: () => {
      const q = {
        select: () => q,
        eq: () => q,
        in: () => q,
        then: <T>(resolve: (v: unknown) => T) =>
          Promise.resolve({ count: 0, error: { message: "private" } }).then(
            resolve,
          ),
      };
      return q;
    },
  } as unknown as SupabaseClient;
  let error;
  try {
    await loadPlatformHealth(db, now);
  } catch (e) {
    error = e;
  }
  equal(error instanceof ReportingUnavailable, true);
});
