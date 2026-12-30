// Fast, isolated migration/integrity CI regression. No network or real users.
import assert from "node:assert/strict";
import process from "node:process";
import { readFile } from "node:fs/promises";
const { PGlite } = await import(process.argv[2] ?? "@electric-sql/pglite");
const db = new PGlite();
let checks = 0;
const uid = (n) => `11111111-1111-4111-8111-${String(n).padStart(12, "0")}`;
const check = (v, label) => {
  assert.ok(v, label);
  checks++;
};
async function call(action, payload = {}, actor = 3, id = null, key = uid(90)) {
  const r = await db.query(
    "select public.finance_accounts_command($1,$2,$3,'a',$4,$5::jsonb,$6,$7,$8) as r",
    [
      action,
      uid(actor),
      uid(actor + 100),
      id,
      JSON.stringify(payload),
      key,
      Math.floor(Date.now() / 1000) + 3600,
      uid(99),
    ],
  );
  return r.rows[0].r;
}
async function denied(fn, code) {
  let caught;
  try {
    await fn();
  } catch (e) {
    caught = e;
  }
  check(caught?.message === code, code);
}
try {
  await db.exec(
    `create role anon;create role authenticated;create role service_role bypassrls;create schema private;create schema auth;
 create table public.tenants(id text primary key,status text);
 create table public.user_tenants(user_id uuid,tenant_id text,role text,status text);
 create table auth.sessions(id uuid primary key,user_id uuid,aal text,factor_id uuid,not_after timestamptz);
 create table auth.mfa_amr_claims(session_id uuid,authentication_method text,updated_at timestamptz);
 create table auth.mfa_factors(id uuid,user_id uuid,factor_type text,status text);
 create function private.is_platform_operator(actor uuid) returns boolean language sql as $$select exists(select 1 from public.user_tenants m join public.tenants t on t.id=m.tenant_id where m.user_id=actor and m.status='active' and t.status='active' and m.role in ('super_admin','sub_admin'))$$;
 create function public.native_session_active(actor uuid,sid uuid) returns boolean language sql as $$select exists(select 1 from auth.sessions where id=sid and user_id=actor and (not_after is null or not_after>clock_timestamp()))$$;
 create function private.audit_append_only() returns trigger language plpgsql as $$begin raise exception 'Audit is append-only';end$$;
 insert into public.tenants values('a','active'),('b','active');`,
  );
  const sql = await readFile(
    new URL(
      "../supabase/migrations/20261230135852_finance_accounts_openings.sql",
      import.meta.url,
    ),
    "utf8",
  );
  await db.exec(sql);
  check(true, "fresh finance migration executes");
  for (
    const [n, role] of [
      [1, "leader"],
      [2, "company_admin"],
      [3, "accounting"],
      [4, "employee"],
      [5, "super_admin"],
    ]
  ) {
    await db.query(
      "insert into public.user_tenants values($1,'a',$2,'active')",
      [uid(n), role],
    );
    await db.query("insert into auth.sessions values($1,$2,'aal2',$3,null)", [
      uid(n + 100),
      uid(n),
      uid(n + 200),
    ]);
    await db.query(
      "insert into auth.mfa_factors values($1,$2,'totp','verified')",
      [uid(n + 200), uid(n)],
    );
    await db.query(
      "insert into auth.mfa_amr_claims values($1,'totp',clock_timestamp())",
      [uid(n + 100)],
    );
  }
  const created = await call("create", {
    code: "CASH",
    name: "Synthetic",
    kind: "cash",
    currency: "UZS",
    sourceAccountRef: "SAFE",
  });
  const id = created.data.id;
  check(created.data.version === 1, "draft version");
  check(
    (await call("create", {
      code: "CASH",
      name: "Synthetic",
      kind: "cash",
      currency: "UZS",
      sourceAccountRef: "SAFE",
    })).data.id === id,
    "create replay",
  );
  await denied(() => call("list", {}, 4), "FINANCE_DENIED");
  await denied(() => call("list", {}, 5), "FINANCE_DENIED");
  await denied(() => call("detail", {}, 1, uid(500)), "FINANCE_NOT_FOUND");
  await call(
    "opening",
    {
      expectedVersion: 1,
      amount: "0.00",
      cutoverDate: "2026-01-01",
      sourceType: "cash_count",
      sourceRef: "COUNT",
    },
    3,
    id,
    uid(91),
  );
  await call("submit", { expectedVersion: 2 }, 3, id, uid(92));
  await denied(
    () =>
      call(
        "approve",
        { expectedVersion: 3, sourceVerified: true },
        3,
        id,
        uid(93),
      ),
    "FINANCE_DENIED",
  );
  await db.exec(
    "create function private.test_failure() returns trigger language plpgsql as $$begin raise exception 'Synthetic audit outage';end$$;create trigger failure before insert on private.finance_events for each row execute function private.test_failure();",
  );
  await denied(
    () =>
      call(
        "approve",
        { expectedVersion: 3, sourceVerified: true },
        1,
        id,
        uid(93),
      ),
    "Synthetic audit outage",
  );
  check(
    (await db.query(
      "select count(*)::int n from private.finance_initial_balances",
    )).rows[0].n === 0,
    "audit failure no initial effect",
  );
  await db.exec("drop trigger failure on private.finance_events;");
  await call(
    "approve",
    { expectedVersion: 3, sourceVerified: true },
    1,
    id,
    uid(93),
  );
  await call(
    "approve",
    { expectedVersion: 3, sourceVerified: true },
    1,
    id,
    uid(93),
  );
  check(
    (await db.query(
      "select count(*)::int n from private.finance_initial_balances",
    )).rows[0].n === 1,
    "approval retry one effect",
  );
  await denied(
    () =>
      call(
        "approve",
        { expectedVersion: 4, sourceVerified: true },
        1,
        id,
        uid(93),
      ),
    "FINANCE_CONFLICT",
  );
  await denied(
    () => db.exec("update private.finance_initial_balances set amount=5"),
    "Audit is append-only",
  );
  for (const role of ["anon", "authenticated", "service_role"]) {
    check(
      !(await db.query(
        "select has_table_privilege($1,'private.finance_accounts','SELECT,INSERT,UPDATE,DELETE,TRUNCATE') as allowed",
        [role],
      )).rows[0].allowed,
      role + " table denied",
    );
  }
  for (const role of ["anon", "authenticated"]) {
    check(
      !(await db.query(
        "select has_function_privilege($1,'public.finance_accounts_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid)','EXECUTE') as allowed",
        [role],
      )).rows[0].allowed,
      role + " RPC denied",
    );
  }
  await db.query(
    "update public.user_tenants set status='blocked' where user_id=$1",
    [uid(1)],
  );
  await denied(() => call("receipt", {}, 1, null, uid(93)), "FINANCE_DENIED");
  console.log(
    `Finance migration/integrity: ${checks}/${checks} PASS (PGlite; real Auth separately)`,
  );
} finally {
  await db.close();
}
