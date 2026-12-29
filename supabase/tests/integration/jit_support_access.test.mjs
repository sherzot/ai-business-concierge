// Local Docker/Supabase only. Creates synthetic fixtures; never accepts remote
// credentials or URLs. Fixtures remain in the isolated DB for review.
import assert from "node:assert/strict";
import process from "node:process";
import { Buffer } from "node:buffer";
import { execFileSync } from "node:child_process";
import { createHmac } from "node:crypto";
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
const run = crypto.randomUUID();
const tenant = `jit-a-${run}`, other = `jit-b-${run}`;
const password = `Acceptance-${crypto.randomUUID()}-Aa1!`;
let checks = 0;
function check(actual, expected, label) {
  assert.deepEqual(actual, expected, label);
  checks++;
  console.log(`PASS ${label}`);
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
  const res = await fetch(`${api}${path}`, {
    method,
    headers: {
      apikey: key,
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    signal: AbortSignal.timeout(15000),
  });
  const text = await res.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    data = null;
  }
  return { status: res.status, body: data };
}
async function auth(path, opts) {
  const r = await call(`/auth/v1${path}`, opts);
  assert.equal(
    r.status,
    200,
    `Auth ${path} failed (${r.status}; ${
      r.body?.error_code ?? r.body?.code ?? "no code"
    })`,
  );
  return r.body;
}
async function create(label) {
  const email = `jit-${label}-${run}@example.test`;
  const u = await auth("/admin/users", {
    method: "POST",
    headers: serviceHeaders,
    body: { email, password, email_confirm: true },
  });
  return { ...u, email };
}
function signIn(u) {
  return auth("/token?grant_type=password", {
    method: "POST",
    body: { email: u.email, password },
  });
}
async function rest(table, method, body) {
  const r = await call(`/rest/v1/${table}`, {
    method,
    body,
    headers: serviceHeaders,
  });
  assert.ok(
    r.status >= 200 && r.status < 300,
    `Fixture ${table} failed (${r.status}; ${r.body?.code ?? "no code"})`,
  );
  return r.body;
}
// RFC 6238 provisioning for a synthetic factor, verified by the real Auth API.
function totp(secret) {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  let bits = "";
  for (const c of secret.replace(/=+$/, "").toUpperCase()) {
    bits += alphabet.indexOf(c).toString(2).padStart(5, "0");
  }
  const bytes = Buffer.from(
    (bits.match(/.{8}/g) ?? []).map((b) => parseInt(b, 2)),
  );
  const counter = Buffer.alloc(8);
  counter.writeBigUInt64BE(BigInt(Math.floor(Date.now() / 30000)));
  const digest = createHmac("sha1", bytes).update(counter).digest();
  const offset = digest[digest.length - 1] & 15;
  return ((digest.readUInt32BE(offset) & 0x7fffffff) % 1000000).toString()
    .padStart(6, "0");
}
async function step(session, factor) {
  const challenge = await auth(`/factors/${factor.id}/challenge`, {
    method: "POST",
    token: session.access_token,
    body: {},
  });
  return auth(`/factors/${factor.id}/verify`, {
    method: "POST",
    token: session.access_token,
    body: { challenge_id: challenge.id, code: totp(factor.totp.secret) },
  });
}
async function mfa(session) {
  const factor = await auth("/factors", {
    method: "POST",
    token: session.access_token,
    body: { factor_type: "totp", friendly_name: `Synthetic ${run}` },
  });
  return { factor, session: await step(session, factor) };
}
async function apiCall(session, path, method = "GET", body) {
  const r = await call(
    `/functions/v1/bright-api/make-server-6c2837d6/v1${path}`,
    {
      token: session.access_token,
      method,
      body,
      headers: { "x-tenant-id": tenant },
    },
  );
  return r;
}
const requester = await create("requester"),
  owner = await create("owner"),
  employee = await create("employee"),
  otherOwner = await create("other-owner"),
  sub = await create("sub");
await rest("tenants", "POST", [{
  id: tenant,
  name: "Synthetic JIT A",
  status: "active",
  bank_account: "SYNTHETIC BANK PRIVATE",
}, {
  id: other,
  name: "Synthetic JIT B",
  status: "active",
  bank_account: null,
}]);
await rest("user_tenants", "POST", [
  {
    user_id: requester.id,
    tenant_id: tenant,
    role: "super_admin",
    status: "active",
    full_name: "Synthetic Platform",
  },
  {
    user_id: requester.id,
    tenant_id: other,
    role: "employee",
    status: "active",
    full_name: "Synthetic Mixed",
  },
  {
    user_id: owner.id,
    tenant_id: tenant,
    role: "leader",
    status: "active",
    full_name: "Synthetic Owner",
  },
  {
    user_id: employee.id,
    tenant_id: tenant,
    role: "employee",
    status: "active",
    full_name: "Synthetic Employee",
  },
  {
    user_id: otherOwner.id,
    tenant_id: other,
    role: "company_admin",
    status: "active",
    full_name: "Synthetic Other Owner",
  },
  {
    user_id: sub.id,
    tenant_id: tenant,
    role: "sub_admin",
    status: "active",
    full_name: "Synthetic Sub",
  },
]);
const doc = crypto.randomUUID(), task = crypto.randomUUID();
await rest("documents", "POST", {
  id: doc,
  tenant_id: tenant,
  title: "Synthetic title",
  content: "Synthetic confidential content",
  owner_id: employee.id,
});
await rest("tasks", "POST", {
  id: task,
  tenant_id: tenant,
  title: "Synthetic task",
  owner_id: employee.id,
});
await rest("employee_profiles", "POST", {
  user_id: employee.id,
  tenant_id: tenant,
  first_name: "Synthetic",
  last_name: "Fixture",
  position: "Engineer",
  salary: 12345,
  passport_number: "SYNTHETIC-ONLY",
});
const low = await signIn(requester);
const ownerLow = await signIn(owner);
const otherLow = await signIn(otherOwner);
const subLow = await signIn(sub);
const emp = await signIn(employee);
// Verify the real PostgREST embedded document filter, not only an adapter.
const hidden = crypto.randomUUID();
await rest("documents", "POST", {
  id: hidden,
  tenant_id: tenant,
  title: "Synthetic hidden",
  content: "needle",
  owner_id: owner.id,
});
await rest("doc_chunks", "POST", [
  {
    document_id: doc,
    tenant_id: tenant,
    section: "test",
    content: "synthetic needle",
  },
  {
    document_id: hidden,
    tenant_id: tenant,
    section: "test",
    content: "synthetic needle hidden",
  },
]);
const search = await apiCall(emp, "/docs/search", "POST", { query: "needle" });
check(search.status, 200, "real PostgREST embedded search filter parses");
check(
  search.body.data.results.map((r) => r.document_id),
  [doc],
  "search excludes unowned same-tenant document",
);
check(
  (await apiCall(emp, `/docs/${hidden}`)).status,
  404,
  "unowned document detail denied",
);
check(
  (await apiCall(emp, `/tenants/${tenant}/members/${owner.id}`)).status,
  404,
  "employee cannot read another HR profile",
);
check(
  (await apiCall(low, "/admin/support-access/requests", "POST", {})).status,
  403,
  "AAL1 JIT denied",
);
const reqMfa = await mfa(low);
const req = reqMfa.session;
const own = (await mfa(ownerLow)).session;
const foreign = (await mfa(otherLow)).session;
const subMfa = (await mfa(subLow)).session;
check(
  JSON.parse(Buffer.from(req.access_token.split(".")[1], "base64url")).aal,
  "aal2",
  "real Auth TOTP yields AAL2",
);
check(
  (await apiCall(req, "/tasks")).status,
  401,
  "platform own tenant data denied",
);
const cross = await call(
  "/functions/v1/bright-api/make-server-6c2837d6/v1/tasks",
  { token: req.access_token, headers: { "x-tenant-id": other } },
);
check(cross.status, 401, "mixed platform/native identity data denied");
const profile = await apiCall(req, "/auth/me");
check(
  profile.body.data.tenants.every((t) =>
    ["super_admin", "sub_admin"].includes(t.role) &&
    JSON.stringify(t.permissions) === '["admin"]'
  ),
  true,
  "auth profile has only actual platform assignments",
);
const companies = await apiCall(req, "/admin/companies");
check(companies.status, 200, "platform metadata available");
check(
  JSON.stringify(companies.body).includes("SYNTHETIC BANK PRIVATE"),
  false,
  "bank data excluded",
);
check(
  (await apiCall(subMfa, "/admin/users")).status,
  403,
  "subadmin confidential metadata route denied",
);
check(
  (await apiCall(req, "/admin/ai/chat", "POST", { message: "test" })).status,
  403,
  "legacy platform AI route denied",
);
const createGrant = async (extra = {}) => {
  const r = await apiCall(req, "/admin/support-access/requests", "POST", {
    tenant_id: tenant,
    resource_kind: "document",
    resource_id: doc,
    fields: ["title"],
    reason: "Synthetic local support verification",
    ttl_seconds: 60,
    ...extra,
  });
  assert.equal(
    r.status,
    200,
    `JIT request failed (${r.status}; ${r.body?.error?.code})`,
  );
  return r.body.data;
};
const approve = (id) =>
  apiCall(own, `/support-access/requests/${id}/decision`, "POST", {
    decision: "approve",
  });
const read = (id) =>
  apiCall(req, `/admin/support-access/requests/${id}/resource`);
const grant = await createGrant();
check(grant.status, "pending", "request persisted pending");
check((await read(grant.id)).status, 403, "pending grant denies read");
check(
  (await apiCall(req, `/support-access/requests/${grant.id}/decision`, "POST", {
    decision: "approve",
  })).status,
  403,
  "self approval denied",
);
check(
  (await apiCall(
    foreign,
    `/support-access/requests/${grant.id}/decision`,
    "POST",
    { decision: "approve" },
  )).status,
  403,
  "other tenant owner cannot approve",
);
check(
  (await apiCall(
    ownerLow,
    `/support-access/requests/${grant.id}/decision`,
    "POST",
    { decision: "approve" },
  )).status,
  403,
  "approver requires real MFA",
);
check(
  (await apiCall(own, `/support-access/requests?tenant_id=${tenant}`)).body.data
    .some((g) => g.id === grant.id),
  true,
  "tenant owner can list pending request",
);
check(
  (await approve(grant.id)).body.data.status,
  "approved",
  "independent real MFA approval",
);
check(
  (await read(grant.id)).body.data.data,
  { title: "Synthetic title" },
  "read projects only approved fields",
);
check(
  Number(
    sql(
      `select count(*) from private.support_access_events where request_id=${
        lit(grant.id)
      } and event_type='read'`,
    ),
  ),
  1,
  "successful read audit committed",
);
const second = await step(await signIn(requester), reqMfa.factor);
check(
  (await apiCall(second, `/admin/support-access/requests/${grant.id}/resource`))
    .status,
  403,
  "second AAL2 Auth session cannot use grant",
);
const rpc = await call("/rest/v1/rpc/support_access", {
  token: emp.access_token,
  method: "POST",
  body: {
    p_action: "read",
    p_actor: requester.id,
    p_session:
      JSON.parse(Buffer.from(req.access_token.split(".")[1], "base64url"))
        .session_id,
    p_payload: { id: grant.id },
    p_trace: crypto.randomUUID(),
  },
});
check(rpc.status, 403, "browser cannot spoof RPC actor");
check(
  (await call("/rest/v1/documents?select=id", { token: req.access_token }))
    .status,
  403,
  "browser direct tenant table denied",
);
check(
  (await call("/rest/v1/tasks?select=id", { token: req.access_token })).status,
  403,
  "browser Realtime SELECT excludes platform identity",
);
const revoked = await apiCall(
  own,
  `/support-access/requests/${grant.id}/revoke`,
  "POST",
  {},
);
check(revoked.body.data.status, "revoked", "tenant owner revokes grant");
check((await read(grant.id)).status, 403, "revoked grant cannot read");
const profileGrant = await createGrant({
  resource_kind: "employee_profile",
  resource_id: employee.id,
  fields: ["position"],
});
await approve(profileGrant.id);
check(
  (await read(profileGrant.id)).body.data.data,
  { position: "Engineer" },
  "HR projection excludes salary/passport",
);
sql(
  `update private.support_access_requests set approved_at=now()-interval '2 minutes',expires_at=now()-interval '1 minute' where id=${
    lit(profileGrant.id)
  }`,
);
check(
  (await read(profileGrant.id)).status,
  403,
  "expired grant denied against actual DB clock",
);
const taskGrant = await createGrant({
  resource_kind: "task",
  resource_id: task,
  fields: ["title"],
});
await approve(taskGrant.id);
sql(
  `update public.user_tenants set status='blocked' where user_id=${
    lit(owner.id)
  } and tenant_id=${lit(tenant)}`,
);
check(
  (await read(taskGrant.id)).status,
  403,
  "approver role revocation effective",
);
sql(
  `update public.user_tenants set status='active' where user_id=${
    lit(owner.id)
  } and tenant_id=${lit(tenant)}`,
);
// A real concurrent read holds the grant lock while the audit trigger waits.
const functionName = `synthetic_jit_${run.replaceAll("-", "")}`;
sql(
  `create function private.${functionName}() returns trigger language plpgsql as $$ begin if new.request_id=${
    lit(taskGrant.id)
  } and new.event_type='read' then perform pg_sleep(1.5); end if; return new; end $$; create trigger ${functionName} before insert on private.support_access_events for each row execute function private.${functionName}();`,
);
try {
  const reading = read(taskGrant.id);
  let entered = false;
  for (let n = 0; n < 20; n++) {
    if (
      Number(
        sql(
          "select count(*) from pg_stat_activity where wait_event='PgSleep' and query like '%support_access%'",
        ),
      ) > 0
    ) {
      entered = true;
      break;
    }
    await new Promise((r) => setTimeout(r, 50));
  }
  assert.ok(entered, "Read did not enter the audit transaction");
  let finished = false;
  const revoking = apiCall(
    own,
    `/support-access/requests/${taskGrant.id}/revoke`,
    "POST",
    {},
  ).then((r) => {
    finished = true;
    return r;
  });
  await new Promise((r) => setTimeout(r, 150));
  check(finished, false, "concurrent revoke waits for read/audit grant lock");
  check(
    (await reading).status,
    200,
    "in-flight audited read completes before revoke",
  );
  check((await revoking).body.data.status, "revoked", "queued revoke commits");
  check(
    (await read(taskGrant.id)).status,
    403,
    "no new read after revoke response",
  );
} finally {
  sql(
    `drop trigger ${functionName} on private.support_access_events; drop function private.${functionName}();`,
  );
}
const auditGrant = await createGrant();
await approve(auditGrant.id);
sql(
  `create function private.${functionName}() returns trigger language plpgsql as $$ begin if new.request_id=${
    lit(auditGrant.id)
  } and new.event_type='read' then raise exception 'synthetic audit outage'; end if; return new; end $$; create trigger ${functionName} before insert on private.support_access_events for each row execute function private.${functionName}();`,
);
try {
  const denied = await read(auditGrant.id);
  check(denied.status, 503, "audit outage fails closed through real PostgREST");
  check("data" in denied.body, false, "audit outage returns no resource data");
} finally {
  sql(
    `drop trigger ${functionName} on private.support_access_events; drop function private.${functionName}();`,
  );
}
const logout = await call("/auth/v1/logout?scope=local", {
  token: req.access_token,
  method: "POST",
});
check(logout.status, 204, "real Auth logout succeeds");
check(
  [401, 403].includes((await read(auditGrant.id)).status),
  true,
  "logged-out original token cannot use approved JIT",
);
check(
  Number(
    sql(
      `select count(*) from private.support_access_events where request_id=${
        lit(auditGrant.id)
      } and event_type='read'`,
    ),
  ),
  0,
  "failed/logout reads never commit successful read audit",
);
console.log(
  `Real Supabase Auth/MFA/JIT acceptance: ${checks}/${checks} PASS; synthetic fixtures retained in isolated DB`,
);
