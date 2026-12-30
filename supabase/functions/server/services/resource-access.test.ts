import { Hono } from "npm:hono@4.13.3";
import type { SupabaseClient } from "npm:@supabase/supabase-js@2.49.8";
import { resourceAuthorization } from "../middleware/resource-authorization.ts";
import {
  canManageResource,
  canReadResource,
  employeeProfileColumns,
  prepareDocumentAccess,
  prepareTaskAccess,
  projectEmployeeProfile,
  ResourceAccessError,
  type ResourceActor,
  resourceReadFilter,
  type WorkResource,
} from "./resource-access.ts";

const A = "11111111-1111-4111-8111-111111111111";
const B = "22222222-2222-4222-8222-222222222222";
const C = "33333333-3333-4333-8333-333333333333";
const actor = (
  role = "employee",
  department: string | null = "Ops",
): ResourceActor => ({ tenantId: "tenant-a", userId: A, role, department });
const resource = (data: Partial<WorkResource> = {}): WorkResource => ({
  tenant_id: "tenant-a",
  owner_id: B,
  department: "Ops",
  ...data,
});
function equal(actual: unknown, expected: unknown) {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error(
      `Expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`,
    );
  }
}
async function denied(action: () => unknown | Promise<unknown>, status = 403) {
  try {
    await action();
  } catch (e) {
    if (!(e instanceof ResourceAccessError)) throw e;
    equal(e.status, status);
    return;
  }
  throw new Error("Expected denial");
}

type RecordRow = Record<string, unknown>;
function database(
  options: {
    role?: string;
    department?: string | null;
    status?: string;
    targetDepartment?: string;
    targetTenant?: string;
    resource?: WorkResource;
    error?: boolean;
  } = {},
) {
  const members: RecordRow[] = [
    {
      user_id: A,
      tenant_id: "tenant-a",
      role: options.role ?? "employee",
      department: options.department === undefined ? "Ops" : options.department,
      status: options.status ?? "active",
    },
    {
      user_id: B,
      tenant_id: options.targetTenant ?? "tenant-a",
      role: "employee",
      department: options.targetDepartment ?? "Ops",
      status: "active",
      full_name: "Synthetic",
    },
  ];
  const rows: Record<string, RecordRow[]> = {
    user_tenants: members,
    tenants: [{ id: "tenant-a", status: "active" }],
    tasks: [{ id: C, row_version: 0, ...options.resource ?? resource() }],
    documents: [{ id: C, row_version: 0, ...options.resource ?? resource() }],
  };
  return {
    from: (table: string) => {
      const filters: Record<string, unknown> = {};
      const query = {
        select: (_columns: string) => query,
        insert: (_row: unknown) =>
          Promise.resolve({
            error: options.error ? { message: "private error" } : null,
          }),
        eq: (key: string, value: unknown) => {
          filters[key] = value;
          return query;
        },
        maybeSingle: () =>
          Promise.resolve({
            data: (rows[table] ?? []).find((r) =>
              Object.entries(filters).every(([k, v]) => r[k] === v)
            ) ?? null,
            error: options.error ? { message: "private error" } : null,
          }),
      };
      return query;
    },
  } as unknown as SupabaseClient;
}

for (const kind of ["tasks", "documents"] as const) {
  Deno.test(`${kind}: foreign tenant is denied even for owner and tenant manager`, () => {
    for (const role of ["employee", "leader", "company_admin"]) {
      equal(
        canReadResource(
          actor(role),
          kind,
          resource({ tenant_id: "tenant-b", owner_id: A }),
        ),
        false,
      );
    }
  });
  Deno.test(`${kind}: unknown and global platform roles have no resource grant`, () => {
    for (const role of ["super_admin", "sub_admin", "unknown"]) {
      equal(
        canReadResource(actor(role), kind, resource({ owner_id: A })),
        false,
      );
    }
  });
  Deno.test(`${kind}: owner reads and manages; unrelated employee cannot`, () => {
    equal(canManageResource(actor(), kind, resource({ owner_id: A })), true);
    equal(canReadResource(actor(), kind, resource()), false);
  });
  Deno.test(`${kind}: ownerless legacy record never becomes employee-owned`, () =>
    equal(canReadResource(actor(), kind, resource({ owner_id: null })), false));
}

Deno.test("tasks: assignment grants read, not arbitrary management", () => {
  const task = resource({ assignee: { id: A } });
  equal(canReadResource(actor(), "tasks", task), true);
  equal(canManageResource(actor(), "tasks", task), false);
});
Deno.test("tasks: department manager scope requires exact nonempty canonical department", () => {
  equal(canManageResource(actor("manager"), "tasks", resource()), true);
  equal(
    canManageResource(actor("department_head", "Other"), "tasks", resource()),
    false,
  );
  equal(
    canManageResource(
      actor("manager", null),
      "tasks",
      resource({ department: null }),
    ),
    false,
  );
});
Deno.test("docs: shared/assigned users can read and export, not modify or delete", () => {
  for (
    const doc of [resource({ shared_with: [A] }), resource({ assignee_id: A })]
  ) {
    equal(canReadResource(actor(), "documents", doc), true);
    equal(canManageResource(actor(), "documents", doc), false);
  }
});
Deno.test("docs: department alone never grants a private document", () => {
  equal(
    canReadResource(
      actor("manager"),
      "documents",
      resource({ visibility: "private" }),
    ),
    false,
  );
  equal(
    canReadResource(
      actor(),
      "documents",
      resource({ visibility: "department" }),
    ),
    true,
  );
  equal(
    canManageResource(
      actor("manager"),
      "documents",
      resource({ visibility: "department" }),
    ),
    true,
  );
  equal(
    canReadResource(
      actor("manager", "Other"),
      "documents",
      resource({ visibility: "department" }),
    ),
    false,
  );
});
Deno.test("HR: own profile and authorized HR/owner retain full fields", () => {
  const profile = {
    salary: 123,
    passport_number: "SYNTHETIC",
    position: "Engineer",
  };
  for (const role of ["hr", "leader", "company_admin"]) {
    equal(
      projectEmployeeProfile(
        actor(role),
        { user_id: B, tenant_id: "tenant-a" },
        profile,
      ),
      profile,
    );
  }
  equal(
    projectEmployeeProfile(
      actor(),
      { user_id: A, tenant_id: "tenant-a" },
      profile,
    ),
    profile,
  );
});
Deno.test("HR: department projection excludes salary, IDs, contacts, notes and emergency data", () => {
  equal(employeeProfileColumns(actor("manager"), B).includes("salary"), false);
  equal(
    employeeProfileColumns(actor("manager"), B).includes("passport"),
    false,
  );
  equal(
    projectEmployeeProfile(actor("manager"), {
      user_id: B,
      tenant_id: "tenant-a",
      department: "Ops",
    }, {
      position: "Engineer",
      department: "Ops",
      salary: 123,
      passport_number: "x",
      jshshir: "x",
      notes: "x",
      phone: "x",
      emergency_phone: "x",
    }),
    { position: "Engineer", department: "Ops" },
  );
});
Deno.test("HR: unrelated employee, accounting and other department are denied", async () => {
  for (
    const current of [actor(), actor("accounting"), actor("manager", "Other")]
  ) {
    await denied(() =>
      projectEmployeeProfile(current, {
        user_id: B,
        tenant_id: "tenant-a",
        department: "Ops",
      }, {}), 404);
  }
});
Deno.test("task assignee may patch status only, not reassign or edit content", async () => {
  const task = resource({ assignee: { id: A } });
  await prepareTaskAccess(database(), actor(), { status: "done" }, task);
  for (
    const body of [{ assignee: { id: B } }, { title: "tampered" }, {
      due_date: "x",
    }, { status: "done", tags: [] }]
  ) await denied(() => prepareTaskAccess(database(), actor(), body, task));
});
Deno.test("task creator cannot forge owner/department/version or assign another tenant", async () => {
  for (
    const body of [{ owner_id: B }, { department: "Other" }, { row_version: 8 }]
  ) await denied(() => prepareTaskAccess(database(), actor(), body), 422);
  await denied(
    () =>
      prepareTaskAccess(
        database({ targetTenant: "tenant-b" }),
        actor("leader"),
        { assignee: { id: B } },
      ),
    422,
  );
});
Deno.test("task creation persists server owner and canonical assignee display/department", async () => {
  const access = await prepareTaskAccess(
    database({ targetDepartment: "Finance" }),
    actor("leader"),
    { assignee: { id: B, name: "FORGED" } },
  );
  equal(access, {
    owner_id: A,
    department: "Finance",
    assignee: { id: B, name: "Synthetic" },
  });
});
Deno.test("department manager cannot assign outside the department", async () => {
  await denied(() =>
    prepareTaskAccess(
      database({ targetDepartment: "Finance" }),
      actor("manager"),
      { assignee: { id: B } },
    )
  );
});
Deno.test("document metadata labels never become ACL authority", async () => {
  const access = await prepareDocumentAccess(database(), actor(), {
    metadata: { owner: "CEO" },
  });
  equal(access.owner_id, A);
  equal(access.visibility, "private");
  for (
    const metadata of [{ owner_id: B }, { binary_current: true }, {
      shared_with: [B],
    }]
  ) {
    await denied(
      () => prepareDocumentAccess(database(), actor(), { metadata }),
      422,
    );
  }
});
Deno.test("document grant recipients must be active same-tenant and within delegation scope", async () => {
  await denied(
    () =>
      prepareDocumentAccess(
        database({ targetTenant: "tenant-b" }),
        actor("leader"),
        { metadata: { assignee_id: B } },
      ),
    422,
  );
  await denied(() =>
    prepareDocumentAccess(
      database({ targetDepartment: "Finance" }),
      actor("manager"),
      { access: { shared_with: [B] } },
    )
  );
});
Deno.test("department editor cannot widen another owner's ACL", async () => {
  await denied(() =>
    prepareDocumentAccess(database(), actor("manager"), {
      access: { shared_with: [A] },
    }, resource({ visibility: "department" }))
  );
});
Deno.test("legacy owner stays null on management edit rather than being silently claimed", async () => {
  equal(
    (await prepareDocumentAccess(
      database(),
      actor("leader"),
      {},
      resource({ owner_id: null }),
    )).owner_id,
    null,
  );
});
Deno.test("database filters quote structural department characters and do not give HR tenant-wide tasks", () => {
  const filter = resourceReadFilter(
    actor("manager", 'Ops"),tenant_id.neq.x'),
    "tasks",
  );
  equal(filter.includes('department.eq."Ops\\"),tenant_id.neq.x"'), true);
  equal(
    resourceReadFilter(actor("hr"), "tasks").includes("department.eq"),
    false,
  );
});

function http(options: Parameters<typeof database>[0] = {}) {
  const app = new Hono<{ Variables: Record<string, unknown> }>();
  let executed = 0;
  app.onError((e, c) =>
    e instanceof ResourceAccessError
      ? c.json({ code: e.code }, e.status)
      : c.json({ code: "UNEXPECTED" }, 500)
  );
  app.use(
    "/v1/*",
    resourceAuthorization(
      database(options),
      "/v1",
      () => Promise.resolve({ tenantId: "tenant-a", userId: A }),
    ),
  );
  app.all("/v1/*", (c) => {
    executed++;
    return c.json({ access: c.get("resource_access") ?? null });
  });
  return { app, executed: () => executed };
}

for (const suffix of ["", "/export", "/polish"]) {
  Deno.test(`HTTP docs${suffix}: unauthorized request never reaches content/provider/storage handler`, async () => {
    const f = http();
    const r = await f.app.request(`/v1/docs/${C}${suffix}`, {
      method: suffix ? "POST" : "GET",
    });
    equal(r.status, 404);
    equal(f.executed(), 0);
  });
}
Deno.test("HTTP tasks: status-only patch allowed for assignee; delete/content denied", async () => {
  const f = http({ resource: resource({ assignee: { id: A } }) });
  equal(
    (await f.app.request(`/v1/tasks/${C}`, {
      method: "PATCH",
      body: JSON.stringify({ status: "done" }),
      headers: { "content-type": "application/json" },
    })).status,
    200,
  );
  equal(
    (await f.app.request(`/v1/tasks/${C}`, { method: "DELETE" })).status,
    404,
  );
  equal(
    (await f.app.request(`/v1/tasks/${C}`, {
      method: "PATCH",
      body: JSON.stringify({ title: "tampered" }),
      headers: { "content-type": "application/json" },
    })).status,
    403,
  );
  equal(f.executed(), 1);
});
Deno.test("HTTP HR: unrelated profile read and department-manager profile write denied", async () => {
  const f = http();
  equal((await f.app.request(`/v1/tenants/tenant-a/members/${B}`)).status, 404);
  equal(f.executed(), 0);
  const manager = http({ role: "manager" });
  equal(
    (await manager.app.request(`/v1/tenants/tenant-a/members/${B}/profile`, {
      method: "PATCH",
      body: "{}",
      headers: { "content-type": "application/json" },
    })).status,
    403,
  );
  equal(manager.executed(), 0);
});
Deno.test("HTTP fails closed on blocked membership, global admin and DB outage", async () => {
  for (
    const options of [{ status: "blocked" }, { role: "super_admin" }, {
      error: true,
    }]
  ) {
    const f = http(options);
    equal((await f.app.request("/v1/tasks")).status, options.error ? 500 : 403);
    equal(f.executed(), 0);
  }
});
Deno.test("HTTP document create keeps display owner separate from authoritative owner", async () => {
  const f = http();
  const r = await f.app.request("/v1/docs/index", {
    method: "POST",
    body: JSON.stringify({
      title: "Synthetic",
      content: "Synthetic",
      metadata: { owner: "CEO" },
    }),
    headers: { "content-type": "application/json" },
  });
  equal(r.status, 200);
  equal((await r.json()).access.owner_id, A);
});

Deno.test("legacy conflicting assignee aliases cannot widen list/detail access", () => {
  const task = resource({ assignee: { id: B, user_id: A } });
  equal(canReadResource(actor(), "tasks", task), false);
  equal(
    resourceReadFilter(actor(), "tasks").includes(
      "and(assignee->>id.is.null,assignee->>user_id.eq.",
    ),
    true,
  );
});

Deno.test("HTTP HR cannot transfer a member's authorization department; owner can", async () => {
  for (const [role, expected] of [["hr", 403], ["leader", 200]] as const) {
    const f = http({ role });
    const response = await f.app.request(
      `/v1/tenants/tenant-a/members/${B}/profile`,
      {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ department: "Finance" }),
      },
    );
    equal(response.status, expected);
    equal(f.executed(), expected === 200 ? 1 : 0);
  }
});

Deno.test("HTTP shared document permits read/export but not polishing/deletion", async () => {
  const f = http({ resource: resource({ shared_with: [A] }) });
  equal((await f.app.request(`/v1/docs/${C}`)).status, 200);
  equal(
    (await f.app.request(`/v1/docs/${C}/export`, { method: "POST" })).status,
    200,
  );
  equal(
    (await f.app.request(`/v1/docs/${C}/polish`, { method: "POST" })).status,
    404,
  );
  equal(
    (await f.app.request(`/v1/docs/${C}`, { method: "DELETE" })).status,
    404,
  );
  equal(f.executed(), 2);
});
