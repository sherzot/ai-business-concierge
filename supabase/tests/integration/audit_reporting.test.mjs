// G1-07 local-only real Auth/Edge/DB acceptance. Synthetic fixtures retained.
import assert from "node:assert/strict";
import process from "node:process";
import { Buffer } from "node:buffer";
import { execFileSync } from "node:child_process";
const workdir = process.argv[2];
assert.ok(workdir, "Pass the isolated Supabase workdir");
const status = JSON.parse(
  execFileSync("supabase", ["status", "--workdir", workdir, "-o", "json"], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  }),
);
const api = status.API_URL;
const url = new URL(api);
assert.ok(
  ["127.0.0.1", "localhost"].includes(url.hostname),
  "Refusing non-local Supabase",
);
const container = "supabase_db_g1-auth-acceptance-20261229";
const project = execFileSync("/usr/local/bin/docker", [
  "inspect",
  "--format",
  '{{index .Config.Labels "com.supabase.cli.project"}}',
  container,
], { encoding: "utf8" }).trim();
assert.equal(
  project,
  "g1-auth-acceptance-20261229",
  "Refusing unrelated database",
);
const key = status.PUBLISHABLE_KEY ?? status.ANON_KEY;
const service = status.SECRET_KEY ?? status.SERVICE_ROLE_KEY;
const serviceHeaders = {
  apikey: service,
  "Content-Type": "application/json",
  ...(status.SERVICE_ROLE_KEY?.split(".").length === 3
    ? { Authorization: `Bearer ${status.SERVICE_ROLE_KEY}` }
    : {}),
};
const run = crypto.randomUUID(),
  tenant = `audit-${run}`,
  other = `audit-other-${run}`;
const password = `Acceptance-${crypto.randomUUID()}-Aa1!`;
const base = "/functions/v1/bright-api/make-server-6c2837d6/v1";
let checks = 0;
function check(actual, expected, label) {
  assert.deepEqual(actual, expected, label);
  checks++;
  console.log("PASS " + label);
}
const lit = (v) => `'${String(v).replaceAll("'", "''")}'`;
function sql(query) {
  return execFileSync("/usr/local/bin/docker", [
    "exec",
    "-i",
    container,
    "psql",
    "-X",
    "-U",
    "postgres",
    "-d",
    "postgres",
    "-v",
    "ON_ERROR_STOP=1",
    "-tA",
  ], { input: query, encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] })
    .trim();
}
async function call(path, { token, method = "GET", body, headers = {} } = {}) {
  const response = await fetch(api + path, {
    method,
    headers: {
      apikey: key,
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    signal: AbortSignal.timeout(30000),
  });
  let result;
  try {
    result = await response.json();
  } catch {
    result = null;
  }
  return { status: response.status, body: result };
}
async function create(label, role) {
  const email = `g1-07-${label}-${run}@example.test`;
  const created = await call("/auth/v1/admin/users", {
    method: "POST",
    body: { email, password, email_confirm: true },
    headers: serviceHeaders,
  });
  assert.equal(created.status, 200, "Synthetic user creation");
  const id = created.body.id;
  sql(
    `insert into public.user_tenants(user_id,tenant_id,role,status,full_name,department) values(${
      lit(id)
    },${lit(tenant)},${lit(role)},'active','Synthetic','Ops');`,
  );
  const login = await call("/auth/v1/token?grant_type=password", {
    method: "POST",
    body: { email, password },
  });
  assert.equal(login.status, 200, "Synthetic login");
  return { id, token: login.body.access_token };
}
sql(
  `insert into public.tenants(id,name,status) values(${
    lit(tenant)
  },'G1-07 Synthetic','active'),(${lit(other)},'G1-07 Other','active');`,
);
const owner = await create("owner", "leader"),
  employee = await create("employee", "employee"),
  colleague = await create("other", "employee");
const doc = crypto.randomUUID(), foreignDoc = crypto.randomUUID();
sql(
  `insert into public.documents(id,tenant_id,title,content,metadata,owner_id) values(${
    lit(doc)
  },${
    lit(tenant)
  },'PRIVATE G1-07 TITLE','PRIVATE G1-07 CONTENT','{"status":"review"}',${
    lit(employee.id)
  }),(${lit(foreignDoc)},${
    lit(tenant)
  },'PRIVATE OTHER TITLE','PRIVATE OTHER CONTENT','{}',${lit(colleague.id)});
insert into public.tasks(tenant_id,title,status,owner_id,due_date) select ${
    lit(tenant)
  },'PRIVATE G1-07 TASK',case when n=1 then 'done' else 'todo' end,${
    lit(employee.id)
  },case when n<=2 then now()-interval '1 day' else null end from generate_series(1,1001) n;
insert into public.tasks(tenant_id,title,status,owner_id) values(${
    lit(tenant)
  },'PRIVATE OTHER TASK','todo',${lit(colleague.id)});
insert into public.tasks(tenant_id,title,status,owner_id,deleted_at) values(${
    lit(tenant)
  },'PRIVATE DELETED TASK','todo',${lit(employee.id)},now());`,
);
const edge = (path, user = employee, opts = {}) =>
  call(base + path, {
    ...opts,
    token: user.token,
    headers: { "X-Tenant-Id": tenant, ...opts.headers },
  });
const dashboard = await edge("/dashboard");
check(dashboard.status, 200, "real dashboard available");
check(
  dashboard.body.data.counts.activeTasks,
  1000,
  "more than 1000 scoped tasks counted without API truncation",
);
check(
  dashboard.body.data.tasksOverdue,
  1,
  "completed and soft-deleted tasks excluded from overdue",
);
check(
  dashboard.body.data.counts.docsReview,
  1,
  "document review count uses current scoped metadata",
);
check(
  dashboard.body.data.monthlyRevenue,
  null,
  "finance source absent is null",
);
check(
  dashboard.body.data.pendingApprovals,
  null,
  "no approval count inferred from tags",
);
check(dashboard.body.data.healthScore, null, "no fabricated health score");
check(
  dashboard.body.data.insights,
  [],
  "no fabricated cash or burnout insights",
);
const analytics = await edge("/analytics");
check(analytics.status, 200, "real analytics available");
check(
  analytics.body.data.employeeStats.total,
  1,
  "employee aggregate restricted to self",
);
check(
  analytics.body.data.taskStats.total,
  1001,
  "analytics ignores hidden and deleted tasks",
);
check(
  analytics.body.data.taskTrend.every((p) => p.done === null),
  true,
  "no creation-date completion history",
);
const leader = await edge("/analytics", owner);
check(
  leader.body.data.employeeStats.total,
  3,
  "leader sees actual native tenant memberships",
);
const read = await edge("/docs/" + doc, employee, {
  headers: { "X-User-Id": colleague.id, "X-Trace-Id": "PRIVATE-SPOOF-TRACE" },
});
check(read.status, 200, "authorized document read");
const trace = read.body.meta.trace_id;
check(
  /^[0-9a-f-]{36}$/i.test(trace),
  true,
  "request trace generated by server",
);
const attribution = JSON.parse(
  sql(
    `select json_build_object('user_id',user_id,'actor_kind',actor_kind,'source',source,'payload',payload) from public.audit_logs where trace_id=${
      lit(trace)
    } and event_type='resource.read_authorized';`,
  ),
);
check(
  attribution.user_id,
  employee.id,
  "forged header cannot replace authenticated audit actor",
);
check(attribution.actor_kind, "user", "human actor explicitly classified");
check(
  attribution.payload,
  {},
  "privileged read audit contains no document content",
);
const request = JSON.parse(
  sql(
    `select json_build_object('user_id',user_id,'path',path,'ip',ip,'user_agent',user_agent) from public.request_logs where trace_id=${
      lit(trace)
    };`,
  ),
);
check(request.user_id, employee.id, "request log uses verified context");
check(
  request.path.endsWith("/docs/:id"),
  true,
  "request route has no raw resource identifier",
);
check(request.ip, null, "request log does not retain raw client IP");
check(
  request.user_agent,
  null,
  "request log does not retain arbitrary user agent",
);
check(
  (await edge("/docs/" + foreignDoc)).status,
  404,
  "unrelated document remains denied",
);
check(
  Number(
    sql(
      `select count(*) from public.audit_logs where tenant_id=${
        lit(tenant)
      } and payload::text like '%PRIVATE%';`,
    ),
  ),
  0,
  "new DB and application audits have no private row text",
);
sql("revoke insert on public.audit_logs from service_role;");
try {
  const denied = await edge("/docs/" + doc);
  check(denied.status, 503, "audit outage closes sensitive read");
  check(
    JSON.stringify(denied.body).includes("PRIVATE"),
    false,
    "audit outage discloses no private data",
  );
  check(
    (await edge(`/tenants/${tenant}/members/${employee.id}`, owner, {
      method: "PATCH",
      body: { role: "hr" },
    })).status,
    503,
    "audit outage closes role mutation",
  );
  check(
    sql(
      `select role from public.user_tenants where tenant_id=${
        lit(tenant)
      } and user_id=${lit(employee.id)};`,
    ),
    "employee",
    "role unchanged after audit failure",
  );
  check(
    (await edge(
      `/tenants/${tenant}/members/${employee.id}/reset-password`,
      owner,
      {
        method: "POST",
        body: { mode: "set", new_password: "Synthetic-replacement-123!" },
      },
    )).status,
    503,
    "audit outage closes password side effect",
  );
} finally {
  sql("grant insert on public.audit_logs to service_role;");
}
check(
  (await edge("/docs/" + doc)).status,
  200,
  "read restored after audit availability returns",
);
const platform = await create("platform", "super_admin");
const platformHealth = await edge("/admin/health", platform);
check(platformHealth.status, 200, "platform metadata health available");
check(
  platformHealth.body.data.notifications,
  { total: null, unread: null },
  "platform health excludes tenant notification counts",
);
check(
  platformHealth.body.data.users.total,
  Number(sql("select count(*) from public.user_tenants;")),
  "platform users metric counts actual membership rows",
);
check(
  platformHealth.body.data.provenance.users.definition.includes("not distinct"),
  true,
  "membership semantics explicit",
);
const ai = await edge("/ai/chat", employee, {
  method: "POST",
  body: { message: "What are our January expenses?", locale: "en" },
});
check(ai.status, 200, "provider-free fallback response");
check(ai.body.data.provider, "fallback", "fallback labelled as fallback");
check(
  /[0-9$%]/.test(ai.body.data.reply),
  false,
  "fallback has no invented financial or task figures",
);
check(
  sql(
    `select input_excerpt || output_excerpt from public.ai_interactions where trace_id=${
      lit(ai.body.meta.trace_id)
    };`,
  ),
  "",
  "real AI interaction stores no input/output excerpt",
);
check(
  sql(
    `select success_flag from public.ai_interactions where trace_id=${
      lit(ai.body.meta.trace_id)
    };`,
  ),
  "f",
  "provider-free fallback is not logged as AI execution success",
);
const foreignSelection = await edge("/dashboard", employee, {
  headers: { "X-Tenant-Id": other, "X-User-Id": colleague.id },
});
check(foreignSelection.status, 401, "foreign tenant selection denied");
const deniedRequest = JSON.parse(
  sql(
    `select json_build_object('user_id',user_id,'tenant_id',tenant_id) from public.request_logs where trace_id=${
      lit(foreignSelection.body.meta.trace_id)
    };`,
  ),
);
check(
  deniedRequest.user_id,
  employee.id,
  "denied request retains verified Auth subject",
);
check(
  deniedRequest.tenant_id,
  null,
  "denied tenant header is never canonical log scope",
);
console.log(
  `Local audit/reporting acceptance: ${checks}/${checks} PASS; synthetic fixtures retained in isolated DB only.`,
);
