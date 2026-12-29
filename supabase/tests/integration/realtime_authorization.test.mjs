// Real local WebSocket/PostgREST acceptance. Synthetic fixtures are retained.
import assert from "node:assert/strict";
import process from "node:process";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
const { createClient } = createRequire(
  new URL("../../../frontend/package.json", import.meta.url),
)("@supabase/supabase-js");
const root = process.argv[2];
assert.ok(root, "Local workdir required");
const cfg = JSON.parse(
  execFileSync("supabase", ["status", "--workdir", root, "-o", "json"], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  }),
);
const api = cfg.API_URL;
assert.ok(["127.0.0.1", "localhost"].includes(new URL(api).hostname));
const container = "supabase_db_g1-auth-acceptance-20261229";
assert.equal(
  execFileSync("/usr/local/bin/docker", [
    "inspect",
    "--format",
    '{{index .Config.Labels "com.supabase.cli.project"}}',
    container,
  ], { encoding: "utf8" }).trim(),
  "g1-auth-acceptance-20261229",
);
const key = cfg.PUBLISHABLE_KEY ?? cfg.ANON_KEY;
const admin = {
  apikey: cfg.SECRET_KEY ?? cfg.SERVICE_ROLE_KEY,
  Authorization: `Bearer ${cfg.SERVICE_ROLE_KEY}`,
  "Content-Type": "application/json",
};
const run = crypto.randomUUID(),
  tenant = `rt-a-${run}`,
  other = `rt-b-${run}`,
  password = `Synthetic-${crypto.randomUUID()}-Aa1!`;
let checks = 0;
const clients = [];
const delay = (ms) => new Promise((r) => setTimeout(r, ms));
function check(value, expected, label) {
  assert.deepEqual(value, expected, label);
  checks++;
  console.log(`PASS ${label}`);
}
const lit = (v) => "'" + String(v).replaceAll("'", "''") + "'";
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
    "-tA",
    "-v",
    "ON_ERROR_STOP=1",
  ], { input: query, encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] })
    .trim();
}
async function req(path, method = "GET", body, token, privileged = false) {
  const r = await fetch(api + path, {
    method,
    headers: privileged ? admin : {
      apikey: key,
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      "x-tenant-id": tenant,
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    signal: AbortSignal.timeout(12000),
  });
  const text = await r.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    data = null;
  }
  return { status: r.status, body: data };
}
async function fixture(table, body) {
  const r = await req("/rest/v1/" + table, "POST", body, undefined, true);
  assert.ok(
    r.status < 300,
    `Synthetic fixture ${table} failed ${r.status}/${r.body?.code}`,
  );
}
async function user(label) {
  const email = `rt-${label}-${run}@example.test`;
  const u = await req(
    "/auth/v1/admin/users",
    "POST",
    { email, password, email_confirm: true },
    undefined,
    true,
  );
  assert.equal(u.status, 200);
  const login = await req("/auth/v1/token?grant_type=password", "POST", {
    email,
    password,
  });
  assert.equal(login.status, 200);
  return { id: u.body.id, session: login.body };
}
const base = "/functions/v1/bright-api/make-server-6c2837d6/v1";
const apiCall = (u, path) =>
  req(base + path, "GET", undefined, u.session.access_token);
async function open(u, filterId = u.id) {
  const client = createClient(api, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
  clients.push(client);
  const signed = await client.auth.setSession({
    access_token: u.session.access_token,
    refresh_token: u.session.refresh_token,
  });
  assert.equal(signed.error, null, "SDK session initialization failed");
  await client.realtime.setAuth(u.session.access_token);
  const events = [];
  let postgresReady = false;
  const channel = client.channel("acceptance-" + crypto.randomUUID()).on(
    "system",
    {},
    (payload) => {
      if (
        payload.extension === "postgres_changes" && payload.status === "ok"
      ) postgresReady = true;
    },
  ).on(
    "postgres_changes",
    {
      event: "*",
      schema: "public",
      table: "realtime_invalidations",
      filter: `user_id=eq.${filterId}`,
    },
    (p) => events.push(p.new),
  );
  await new Promise((resolve, reject) => {
    const timeout = setTimeout(
      () => reject(new Error("Realtime join timed out")),
      10000,
    );
    channel.subscribe((status) => {
      if (status === "SUBSCRIBED") {
        clearTimeout(timeout);
        resolve();
      }
      if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
        clearTimeout(timeout);
        reject(new Error("Realtime join failed"));
      }
    });
  });
  // Channel join acknowledgement is earlier than the Postgres subscription.
  await until(() => postgresReady, "Postgres subscription ready");
  return { client, channel, events };
}
async function until(test, label) {
  for (let n = 0; n < 150; n++) {
    if (test()) return;
    await delay(100);
  }
  throw new Error(label + " timed out");
}
const hint = (userId, resource = "tasks") =>
  sql(
    `insert into public.realtime_invalidations(tenant_id,user_id,resource) values(${
      lit(tenant)
    },${lit(userId)},${
      lit(resource)
    }) on conflict(tenant_id,user_id,resource) do update set created_at=excluded.created_at`,
  );
try {
  const a = await user("a"), b = await user("b");
  await fixture("tenants", [{
    id: tenant,
    name: "Synthetic RT A",
    status: "active",
  }, { id: other, name: "Synthetic RT B", status: "active" }]);
  await fixture("user_tenants", [{
    user_id: a.id,
    tenant_id: tenant,
    role: "employee",
    full_name: "Synthetic A",
    status: "active",
    department: "Ops",
  }, {
    user_id: b.id,
    tenant_id: tenant,
    role: "employee",
    full_name: "Synthetic B",
    status: "active",
    department: "Finance",
  }]);
  const access = await apiCall(a, "/realtime/access");
  check(access.status, 200, "live Auth session can validate scope");
  const wa = await open(a), wb = await open(b), spy = await open(b, a.id);
  const task = crypto.randomUUID();
  await fixture("tasks", {
    id: task,
    tenant_id: tenant,
    title: "SECRET TASK SENTINEL",
    owner_id: a.id,
    department: "Ops",
  });
  await until(
    () => wa.events.some((e) => e.resource === "tasks"),
    "owner task hint",
  );
  check(
    wa.events.some((e) => e.resource === "tasks"),
    true,
    "real task INSERT delivers owner hint",
  );
  await delay(600);
  check(spy.events.length, 0, "other recipient cannot receive targeted hints");
  check(
    wb.events.length,
    0,
    "unrelated employee receives no private task change",
  );
  check(
    wa.events.every((e) =>
      Object.keys(e).sort().join(",") ===
        "created_at,id,resource,tenant_id,user_id"
    ),
    true,
    "wire record has only five minimal fields",
  );
  check(
    JSON.stringify(wa.events).includes("SECRET"),
    false,
    "no task title/body/resource ID on wire",
  );
  const inbox = crypto.randomUUID();
  await fixture("inbox_items", {
    id: inbox,
    tenant_id: tenant,
    source: "test",
    sender: { name: "SECRET SENDER" },
    subject: "SECRET INBOX",
    preview: "SECRET TEXT",
    timestamp: new Date().toISOString(),
    category: "General",
    priority: "low",
    source_message_id: run,
    owner_id: a.id,
  });
  await until(
    () => wa.events.some((e) => e.resource === "inbox"),
    "Inbox hint",
  );
  check(
    (await apiCall(a, "/inbox")).body.data.some((i) => i.id === inbox),
    true,
    "Inbox API owner sees item",
  );
  check(
    (await apiCall(b, "/inbox")).body.data.some((i) => i.id === inbox),
    false,
    "Inbox API denies unrelated same-tenant employee",
  );
  await fixture("notifications", {
    tenant_id: tenant,
    user_id: a.id,
    title: "SECRET NOTIFICATION",
    task_id: task,
  });
  await until(
    () => wa.events.filter((e) => e.resource === "notifications").length >= 2,
    "notification hint",
  );
  check(
    (await apiCall(a, "/notifications")).body.data.some((n) =>
      n.task_id === task
    ),
    true,
    "current task reader sees own notification",
  );
  sql(
    `update public.tasks set owner_id=${
      lit(b.id)
    },department='Finance' where id=${lit(task)}`,
  );
  await until(
    () => wa.events.filter((e) => e.resource === "tasks").length >= 2,
    "old ACL reader invalidation",
  );
  check(
    (await apiCall(a, "/notifications")).body.data.some((n) =>
      n.task_id === task
    ),
    false,
    "task ACL revoke hides old notification contents",
  );
  check(
    (await apiCall(a, "/tasks")).body.data.some((t) => t.id === task),
    false,
    "task ACL revoke reflected by API refetch",
  );
  const beforeDelete = wb.events.length;
  sql(`delete from public.tasks where id=${lit(task)}`);
  await until(() => wb.events.length > beforeDelete, "delete invalidation");
  check(
    wb.events.length > beforeDelete,
    true,
    "DELETE delivered only as minimal hint to prior reader",
  );
  check(
    JSON.stringify([...wa.events, ...wb.events]).includes("SECRET"),
    false,
    "DELETE cannot expose business old-row payload",
  );
  await wa.client.removeChannel(wa.channel);
  const missed = crypto.randomUUID();
  await fixture("tasks", {
    id: missed,
    tenant_id: tenant,
    title: "Synthetic offline",
    owner_id: a.id,
  });
  const resumed = await open(a);
  check(
    (await apiCall(a, "/tasks")).body.data.some((t) => t.id === missed),
    true,
    "reconnect plus authenticated snapshot recovers missed changes",
  );
  const refreshed = await req(
    "/auth/v1/token?grant_type=refresh_token",
    "POST",
    { refresh_token: a.session.refresh_token },
  );
  check(refreshed.status, 200, "real Auth refresh succeeds");
  a.session = refreshed.body;
  await resumed.client.realtime.setAuth(a.session.access_token);
  const count = resumed.events.length;
  hint(a.id);
  await until(() => resumed.events.length > count, "refreshed token hint");
  check(
    resumed.events.length > count,
    true,
    "refreshed token continues authorized stream",
  );
  sql(
    `update public.user_tenants set department='Finance' where user_id=${
      lit(a.id)
    } and tenant_id=${lit(tenant)}`,
  );
  check(
    (await apiCall(a, "/realtime/access")).body.data.scope,
    "employee:Finance",
    "scope check detects department changes",
  );
  sql(
    `update public.user_tenants set status='blocked' where user_id=${
      lit(a.id)
    } and tenant_id=${lit(tenant)}`,
  );
  const deniedCount = resumed.events.length;
  hint(a.id);
  const control = wb.events.length;
  hint(b.id);
  await until(() => wb.events.length > control, "control stream");
  await delay(600);
  check(
    resumed.events.length,
    deniedCount,
    "live socket RLS rejects hints after membership revoke",
  );
  check(
    (await apiCall(a, "/notifications")).status,
    401,
    "notification API denies revoked membership",
  );
  check(
    (await apiCall(a, "/realtime/access")).status,
    401,
    "revoked scope check denied",
  );
  sql(
    `update public.user_tenants set status='active' where user_id=${
      lit(a.id)
    } and tenant_id=${lit(tenant)}`,
  );
  const restored = resumed.events.length;
  hint(a.id);
  await until(() => resumed.events.length > restored, "restored stream");
  check(
    resumed.events.length > restored,
    true,
    "current grant restoration reevaluated on live socket",
  );
  sql(`update public.tenants set status='blocked' where id=${lit(tenant)}`);
  const suspended = resumed.events.length;
  hint(a.id);
  await delay(700);
  check(
    resumed.events.length,
    suspended,
    "tenant suspension blocks existing live channel",
  );
  sql(`update public.tenants set status='active' where id=${lit(tenant)}`);
  await fixture("user_tenants", {
    user_id: a.id,
    tenant_id: other,
    role: "super_admin",
    status: "active",
    full_name: "Synthetic Platform",
  });
  const mixed = resumed.events.length;
  hint(a.id);
  await delay(700);
  check(
    resumed.events.length,
    mixed,
    "mixed platform/native account receives no hints",
  );
  sql(
    `update public.user_tenants set status='blocked' where user_id=${
      lit(a.id)
    } and tenant_id=${lit(other)}`,
  );
  check(
    (await req(
      "/rest/v1/tasks?select=id",
      "GET",
      undefined,
      a.session.access_token,
    )).status,
    403,
    "direct browser business table access denied",
  );
  check(
    (await req("/rest/v1/realtime_invalidations", "POST", {
      tenant_id: tenant,
      user_id: a.id,
      resource: "tasks",
    }, a.session.access_token)).status,
    403,
    "browser cannot forge invalidation",
  );
  const logout = await req(
    "/auth/v1/logout?scope=local",
    "POST",
    undefined,
    a.session.access_token,
  );
  check(logout.status, 204, "real Auth logout revokes original session");
  const loggedOut = resumed.events.length;
  hint(a.id);
  await delay(700);
  check(
    resumed.events.length,
    loggedOut,
    "existing socket cannot receive hints after logout",
  );
  check(
    [401, 403].includes((await apiCall(a, "/tasks")).status),
    true,
    "old token cannot refetch private data after logout",
  );
  console.log(
    `Real Realtime acceptance: ${checks}/${checks} PASS (local WebSocket + Auth + Edge + PostgreSQL)`,
  );
} finally {
  await Promise.all(clients.map((client) => client.removeAllChannels()));
  for (const client of clients) client.realtime.disconnect();
}
