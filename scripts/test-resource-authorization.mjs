// Focused PostgreSQL 17 migration/RLS regression. No external database or user
// data is contacted. PGlite 0.3.14 is installed outside the repo by CI.
import assert from "node:assert/strict";
import process from "node:process";
import { readFile } from "node:fs/promises";
const { PGlite } = await import(process.argv[2] ?? "@electric-sql/pglite");

const db = new PGlite();
let checks = 0;
const check = (actual, expected, label) => {
  assert.deepEqual(actual, expected, label);
  checks++;
};
const migration = (name) =>
  readFile(new URL(`../supabase/migrations/${name}`, import.meta.url), "utf8");
const uid = (n) =>
  `${String(n).repeat(8)}-${String(n).repeat(4)}-4${String(n).repeat(3)}-8${
    String(n).repeat(3)
  }-${String(n).repeat(12)}`;
const [employee, colleague, manager, leader, admin, foreign] = [
  1,
  2,
  3,
  4,
  5,
  6,
].map(uid);

async function asUser(id, sql) {
  await db.exec("begin; set local role authenticated;");
  try {
    await db.query("select set_config('request.jwt.claim.sub', $1, true)", [
      id,
    ]);
    return (await db.query(sql)).rows;
  } finally {
    await db.exec("rollback;");
  }
}

try {
  await db.exec(`
    create role anon; create role authenticated; create role service_role bypassrls;
    create schema auth; create schema private;
    create table auth.users(id uuid primary key);
    create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
    grant usage on schema public, auth to authenticated, service_role;
  `);
  // PGlite provides PostgreSQL's built-in gen_random_uuid but not pgcrypto.
  // Omit only that unrelated extension declaration from the baseline fixture.
  await db.exec(
    (await migration("20250212000000_core_schema_baseline.sql")).replace(
      'create extension if not exists "pgcrypto";',
      "",
    ),
  );
  await db.exec(
    "alter table public.tenants add column status text not null default 'active';",
  );
  await db.exec(await migration("20250213000000_task_notifications.sql"));
  await db.exec(await migration("20260506220000_phase15_roles_update.sql"));
  await db.exec(
    await migration("20260506230000_phase15_employee_profiles.sql"),
  );
  // The new migration only revokes this table's browser grants. Its existing
  // binary/version columns are not used by these focused authorization tests.
  await db.exec(
    "create table public.doc_generated(id uuid primary key, tenant_id text, user_id uuid, document_id uuid);",
  );
  await db.exec(
    await migration("20260808014845_harden_realtime_tenant_authorization.sql"),
  );
  await db.exec(
    "grant select on public.employee_profiles, public.documents, public.doc_chunks, public.doc_generated to authenticated;",
  );
  await db.exec(
    "insert into public.tenants(id,name) values ('tenant-a','Synthetic A'),('tenant-b','Synthetic B');",
  );
  for (const id of [employee, colleague, manager, leader, admin, foreign]) {
    await db.query("insert into auth.users(id) values ($1)", [id]);
  }
  for (
    const [id, tenant, role, department] of [
      [employee, "tenant-a", "employee", "Ops"],
      [colleague, "tenant-a", "employee", "Finance"],
      [manager, "tenant-a", "manager", "Ops"],
      [leader, "tenant-a", "leader", null],
      [admin, "tenant-a", "super_admin", "Ops"],
      [foreign, "tenant-b", "employee", "Ops"],
    ]
  ) {
    await db.query(
      "insert into public.user_tenants(user_id,tenant_id,role,full_name,department) values ($1,$2,$3,'Synthetic',$4)",
      [id, tenant, role, department],
    );
  }
  await db.query(
    "insert into public.documents(id,tenant_id,title,content,metadata) values ($1,'tenant-a','Legacy','Synthetic','{\"owner\":\"CEO\"}')",
    [uid(7)],
  );
  await db.query(
    "insert into public.doc_generated(id,tenant_id,user_id,document_id) values ($1,'tenant-a',$2,$3)",
    [uid(8), employee, uid(7)],
  );
  await db.exec(
    await migration("20261229000000_resource_ownership_authorization.sql"),
  );
  check(
    (await db.query("select owner_id from public.documents")).rows[0].owner_id,
    null,
    "legacy exporter/display name must not become owner",
  );
  const task = async (id, tenant, owner, assignee, department) => {
    await db.query(
      "insert into public.tasks(id,tenant_id,title,owner_id,assignee,department) values ($1,$2,'Synthetic',$3,$4,$5)",
      [
        id,
        tenant,
        owner,
        assignee ? JSON.stringify({ id: assignee }) : null,
        department,
      ],
    );
  };
  await task(uid(1), "tenant-a", employee, null, "Ops");
  await task(uid(2), "tenant-a", colleague, employee, "Finance");
  await task(uid(3), "tenant-a", colleague, null, "Finance");
  await task(uid(4), "tenant-b", foreign, null, "Ops");
  await task(uid(5), "tenant-a", null, null, "Ops");
  const ids = (rows) => rows.map((r) => r.id).sort();
  check(
    ids(await asUser(employee, "select id from public.tasks order by id")),
    [uid(1), uid(2)],
    "employee: own/assigned only",
  );
  check(ids(await asUser(manager, "select id from public.tasks order by id")), [
    uid(1),
    uid(5),
  ], "manager: own department only");
  check(ids(await asUser(leader, "select id from public.tasks order by id")), [
    uid(1),
    uid(2),
    uid(3),
    uid(5),
  ], "leader: own tenant only");
  check(
    ids(await asUser(admin, "select id from public.tasks")),
    [],
    "global admin role is not a resource permission",
  );
  check(
    ids(await asUser(foreign, "select id from public.tasks")),
    [uid(4)],
    "foreign tenant remains isolated",
  );
  await db.query(
    "update public.user_tenants set status='blocked' where user_id=$1",
    [employee],
  );
  check(
    ids(await asUser(employee, "select id from public.tasks")),
    [],
    "blocked membership revokes task SELECT",
  );
  await db.query(
    "update public.user_tenants set status='active' where user_id=$1",
    [employee],
  );
  await db.query(
    "update public.user_tenants set department='Finance' where user_id=$1",
    [manager],
  );
  check(ids(await asUser(manager, "select id from public.tasks order by id")), [
    uid(2),
    uid(3),
  ], "department transfer immediately changes SELECT scope");
  for (
    const table of [
      "employee_profiles",
      "documents",
      "doc_chunks",
      "doc_generated",
    ]
  ) {
    for (const role of ["anon", "authenticated"]) {
      check(
        (await db.query(
          "select has_table_privilege($1,$2,'SELECT') as allowed",
          [role, `public.${table}`],
        )).rows[0].allowed,
        false,
        `${role} denied ${table}`,
      );
    }
  }
  await db.query(
    "insert into public.employee_profiles(user_id,tenant_id,last_name,first_name,position,department) values ($1,'tenant-a','Synthetic','Synthetic','Engineer','Ops')",
    [colleague],
  );
  check(
    (await db.query(
      "select department from public.user_tenants where user_id=$1",
      [colleague],
    )).rows[0].department,
    "Ops",
    "profile department and canonical membership sync atomically",
  );
  // A second broad policy must not bypass the restrictive resource boundary.
  await db.exec(
    'create policy "synthetic_broad_policy" on public.tasks for select to authenticated using (true);',
  );
  check(
    ids(await asUser(employee, "select id from public.tasks order by id")),
    [uid(1), uid(2)],
    "permissive policy cannot widen object scope",
  );
  await db.exec(
    "create table auth.sessions(id uuid primary key, user_id uuid not null);",
  );
  await db.exec(
    await migration("20261229010000_platform_jit_support_access.sql"),
  );
  const session = uid(1), ownerSession = uid(2), otherSession = uid(3);
  for (
    const [id, user] of [[session, admin], [ownerSession, leader], [
      otherSession,
      admin,
    ]]
  ) {
    await db.query("insert into auth.sessions values ($1,$2)", [id, user]);
  }
  const call = async (action, actor = admin, payload = {}, sid = session) =>
    (await db.query(
      "select public.support_access($1,$2,$3,$4::jsonb,gen_random_uuid()) as result",
      [action, actor, sid, JSON.stringify(payload)],
    )).rows[0].result;
  const request = (extra = {}) =>
    call("request", admin, {
      tenant_id: "tenant-a",
      resource_kind: "document",
      resource_id: uid(7),
      fields: ["title"],
      reason: "Synthetic support investigation",
      ttl_seconds: 1800,
      ...extra,
    });
  const approve = (id) =>
    call("decide", leader, { id, decision: "approve" }, ownerSession);
  let r = await request();
  const id = r.data.id;
  check(r.data.status, "pending", "JIT starts pending");
  check("session_id" in r.data, false, "session identifier never returned");
  check((await call("read", admin, { id })).ok, false, "pending cannot read");
  check(
    (await call("decide", admin, { id, decision: "approve" })).ok,
    false,
    "no self approval",
  );
  check(
    (await approve(id)).data.status,
    "approved",
    "independent tenant owner approves",
  );
  check(
    (await call("read", admin, { id })).data.data,
    { title: "Legacy" },
    "only explicit approved fields",
  );
  check(
    (await call("read", admin, { id }, otherSession)).ok,
    false,
    "grant bound to requesting session",
  );
  check(
    (await call("read", leader, { id }, ownerSession)).ok,
    false,
    "approver cannot use requester grant",
  );
  check((await call("list")).data.length, 1, "requester lists own grants");
  check(
    (await call("list", leader, { tenant_id: "tenant-a" }, ownerSession)).data
      .length,
    1,
    "owner lists own tenant grants",
  );
  await db.query(
    "update public.user_tenants set status='blocked' where user_id=$1",
    [leader],
  );
  check(
    (await call("read", admin, { id })).ok,
    false,
    "approver revocation immediately blocks grant",
  );
  await db.query(
    "update public.user_tenants set status='active' where user_id=$1",
    [leader],
  );
  await db.query(
    "update public.user_tenants set status='blocked' where user_id=$1",
    [admin],
  );
  check(
    (await call("read", admin, { id })).ok,
    false,
    "requester revocation immediately blocks grant",
  );
  await db.query(
    "update public.user_tenants set status='active' where user_id=$1",
    [admin],
  );
  await db.query(
    "update public.tenants set status='blocked' where id='tenant-a'",
  );
  check(
    (await call("read", admin, { id })).ok,
    false,
    "tenant suspension blocks grant",
  );
  await db.query(
    "update public.tenants set status='active' where id='tenant-a'",
  );
  await db.exec(
    "create function private.synthetic_audit_failure() returns trigger language plpgsql as $$ begin if new.event_type='read' then raise exception 'synthetic audit outage'; end if; return new; end $$; create trigger synthetic_audit_failure before insert on private.support_access_events for each row execute function private.synthetic_audit_failure();",
  );
  await assert.rejects(
    () => call("read", admin, { id }),
    /synthetic audit outage/,
  );
  checks++;
  await db.exec(
    "drop trigger synthetic_audit_failure on private.support_access_events;",
  );
  check(
    (await call("read", admin, { id })).ok,
    true,
    "read resumes only with transactional audit",
  );
  check(
    (await call("revoke", leader, { id }, ownerSession)).data.status,
    "revoked",
    "owner revokes",
  );
  check(
    (await call("read", admin, { id })).ok,
    false,
    "revoked grant cannot read",
  );
  r = await request();
  await approve(r.data.id);
  await db.query(
    "update private.support_access_requests set approved_at=now()-interval '2 hours',expires_at=now()-interval '1 hour 30 minutes' where id=$1",
    [r.data.id],
  );
  check(
    (await call("read", admin, { id: r.data.id })).ok,
    false,
    "expired grant cannot read",
  );
  r = await request();
  check(
    (await call(
      "decide",
      leader,
      { id: r.data.id, decision: "reject" },
      ownerSession,
    )).data.status,
    "rejected",
    "owner rejects",
  );
  check(
    (await call("read", admin, { id: r.data.id })).ok,
    false,
    "rejected grant cannot read",
  );
  r = await request();
  await approve(r.data.id);
  await db.query("delete from auth.sessions where id=$1", [session]);
  check(
    (await call("read", admin, { id: r.data.id })).ok,
    false,
    "deleted Auth session invalidates grant",
  );
  await db.query("insert into auth.sessions values ($1,$2)", [session, admin]);
  check(
    (await request({ tenant_id: "tenant-b" })).ok,
    false,
    "cross-tenant resource ID mismatch rejected",
  );
  for (
    const extra of [
      { fields: ["metadata"] },
      { fields: ["content"], ttl_seconds: 1801 },
      { fields: [] },
      { reason: 42 },
      { p_actor: leader },
    ]
  ) {
    await assert.rejects(() => request(extra), /SUPPORT_INVALID_REQUEST/);
    checks++;
  }
  await db.query(
    "update public.user_tenants set role='sub_admin' where user_id=$1",
    [admin],
  );
  check((await request()).ok, false, "sub admin cannot request JIT");
  await db.query(
    "update public.user_tenants set role='super_admin' where user_id=$1",
    [admin],
  );
  await db.query(
    "insert into public.user_tenants(user_id,tenant_id,role,full_name) values($1,'tenant-b','employee','Synthetic')",
    [admin],
  );
  await task(uid(6), "tenant-b", admin, null, "Ops");
  check(
    await asUser(admin, "select id from public.tasks"),
    [],
    "mixed platform/native identity cannot use browser data",
  );
  await db.query(
    "update public.user_tenants set role='super_admin' where user_id=$1",
    [leader],
  );
  check(
    (await call("read", admin, { id: r.data.id })).ok,
    false,
    "platform operator cannot remain independent approver",
  );
  await db.query(
    "update public.user_tenants set role='leader' where user_id=$1",
    [leader],
  );
  for (const role of ["anon", "authenticated"]) {
    check(
      (await db.query(
        "select has_function_privilege($1,'public.support_access(text,uuid,uuid,jsonb,uuid)','EXECUTE') as allowed",
        [role],
      )).rows[0].allowed,
      false,
      `${role} cannot spoof RPC actor`,
    );
    check(
      (await db.query(
        "select has_table_privilege($1,'public.user_tenants','SELECT') as allowed",
        [role],
      )).rows[0].allowed,
      false,
      `${role} cannot bypass API membership policy`,
    );
  }
  check(
    (await db.query(
      "select has_table_privilege('service_role','private.support_access_requests','SELECT') as allowed",
    )).rows[0].allowed,
    false,
    "service client cannot bypass audited RPC",
  );
  check(
    (await db.query(
      "select count(*)::int as n from private.support_access_events where event_type='read'",
    )).rows[0].n,
    2,
    "only successful committed reads audited",
  );
  check((await request()).data.status, "pending", "fifth request permitted");
  check((await request()).code, "SUPPORT_RATE_LIMITED", "request flood capped");
  // Reset synthetic rate window to exercise additional resource kinds.
  await db.exec(
    "update private.support_access_requests set created_at=now()-interval '2 minutes';",
  );
  for (
    const [kind, resourceId, fields, expected] of [
      ["task", uid(1), ["title", "status"], {
        title: "Synthetic",
        status: "todo",
      }],
      ["employee_profile", colleague, ["first_name", "position"], {
        first_name: "Synthetic",
        position: "Engineer",
      }],
    ]
  ) {
    const grant = await request({
      resource_kind: kind,
      resource_id: resourceId,
      fields,
    });
    check(grant.ok, true, `${kind} request validated`);
    await approve(grant.data.id);
    check(
      (await call("read", admin, { id: grant.data.id })).data.data,
      expected,
      `${kind} exact field projection`,
    );
  }
  const pending = await request();
  await db.query(
    "update private.support_access_requests set created_at=now()-interval '2 hours' where id=$1",
    [pending.data.id],
  );
  check(
    (await approve(pending.data.id)).code,
    "SUPPORT_STATE_CONFLICT",
    "pending approval expires after one hour",
  );
  await db.query("insert into auth.sessions values ($1,$2)", [uid(4), foreign]);
  await db.query(
    "update public.user_tenants set role='company_admin' where user_id=$1",
    [foreign],
  );
  check(
    (await call(
      "decide",
      foreign,
      { id: pending.data.id, decision: "approve" },
      uid(4),
    )).ok,
    false,
    "other tenant owner cannot approve",
  );
  check(
    (await call("list", foreign, { tenant_id: "tenant-a" }, uid(4))).ok,
    false,
    "other tenant owner cannot list reasons",
  );
  check(
    (await call("read", foreign, { id }, uid(4))).ok,
    false,
    "other tenant owner cannot use grant",
  );
  // Ownership review runs in the same focused PostgreSQL CI fixture.
  await db.exec(`
    alter table auth.sessions add column not_after timestamptz;
    alter table public.documents add column row_version bigint not null default 1, add column deleted_at timestamptz;
    alter table public.tasks add column deleted_at timestamptz;
    alter table public.inbox_items add column owner_id uuid, add column department text, add column deleted_at timestamptz;
  `);
  // Reuse exact production helper definitions; no substitute authorization policy.
  const realtimeSql = await migration(
    "20261229115358_realtime_invalidation_authorization.sql",
  );
  const auditSql = await migration(
    "20261229165113_audit_redaction_contract.sql",
  );
  await db.exec(
    realtimeSql.match(
      /create or replace function public\.native_session_active[\s\S]*?\$\$;/,
    )[0],
  );
  await db.exec(
    auditSql.match(
      /create or replace function private\.audit_append_only[\s\S]*?\$\$;/,
    )[0],
  );
  await db.exec(await migration("20261230025626_ownership_review.sql"));
  const review = async (
    action,
    payload = { kind: "document" },
    actor = leader,
    sid = ownerSession,
  ) =>
    (await db.query(
      "select public.review_resource_ownership($1,$2,$3,'tenant-a',$4::jsonb,gen_random_uuid()) as result",
      [action, actor, sid, JSON.stringify(payload)],
    )).rows[0].result;
  check((await review("list")).ok, true, "native leader lists unowned records");
  check(
    (await review("list")).data.items.map((x) => x.id),
    [uid(7)],
    "review scope excludes other resources",
  );
  check(
    (await review("list", { kind: "document" }, admin, session)).ok,
    false,
    "platform cannot review ownership",
  );
  check(
    (await db.query(
      "select has_function_privilege('authenticated','public.review_resource_ownership(text,uuid,uuid,text,jsonb,uuid)','EXECUTE') as allowed",
    )).rows[0].allowed,
    false,
    "browser cannot forge ownership actor",
  );
  const assign = {
    kind: "document",
    id: uid(7),
    owner_id: employee,
    confirmed: true,
  };
  check(
    (await review("assign", { ...assign, owner_id: foreign })).ok,
    false,
    "foreign member cannot receive ownership",
  );
  check(
    (await review("assign", assign)).ok,
    true,
    "explicit reviewed owner assigned",
  );
  check(
    (await review("assign", assign)).code,
    "OWNERSHIP_CONFLICT",
    "assignment replay cannot replace owner",
  );
  check(
    (await db.query("select owner_id from public.documents where id=$1", [
      uid(7),
    ])).rows[0].owner_id,
    employee,
    "review persists exact native owner",
  );
  check(
    (await db.query(
      "select count(*)::int as n from private.ownership_review_events where event_type='assigned'",
    )).rows[0].n,
    1,
    "ownership and canonical audit commit together",
  );
  await db.exec(
    `create function private.synthetic_review_failure() returns trigger language plpgsql as $$ begin raise exception 'Synthetic failure'; end $$; create trigger synthetic_review_failure before insert on private.ownership_review_events for each row execute function private.synthetic_review_failure();`,
  );
  try {
    await review("assign", {
      kind: "task",
      id: uid(5),
      owner_id: employee,
      confirmed: true,
    });
    throw new Error("Expected audit outage");
  } catch (error) {
    check(
      error.message,
      "Synthetic failure",
      "audit outage prevents assignment",
    );
  }
  check(
    (await db.query("select owner_id from public.tasks where id=$1", [uid(5)]))
      .rows[0].owner_id,
    null,
    "audit failure rolls owner back",
  );
  console.log(
    `PostgreSQL resource authorization: ${checks}/${checks} PASS (focused PGlite PostgreSQL 17; not full Supabase replay)`,
  );
} catch (error) {
  console.error(
    "Resource SQL regression failed:",
    error.message,
    error.code ?? "",
  );
  process.exitCode = 1;
} finally {
  await db.close();
}
