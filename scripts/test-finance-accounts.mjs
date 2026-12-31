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
  check(caught?.message === code, `${code}; actual ${caught?.message}`);
}
try {
  await db.exec(
    `create role anon;create role authenticated;create role service_role bypassrls;create schema private;create schema auth;
 create table public.tenants(id text primary key,status text);
 create table public.user_tenants(user_id uuid,tenant_id text,role text,status text,full_name text);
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
  await db.exec(
    await readFile(
      new URL(
        "../supabase/migrations/20261230224758_opening_corrections_reversals.sql",
        import.meta.url,
      ),
      "utf8",
    ),
  );
  await db.exec(
    await readFile(
      new URL(
        "../supabase/migrations/20261231124455_finance_actor_display_names.sql",
        import.meta.url,
      ),
      "utf8",
    ),
  );
  check(true, "fresh finance migrations execute");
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
      "insert into public.user_tenants values($1,'a',$2,'active',$3)",
      [uid(n), role, "Actor " + n],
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
  let seq = 600;
  const mutation = (action, payload, actor = 3, key = uid(seq++)) =>
    call(action, payload, actor, id, key);
  const state = async () => (await call("detail", {}, 1, id)).data;
  await denied(
    () =>
      mutation("correction", {
        expectedVersion: 4,
        kind: "correction",
        amount: "12.50",
        sourceRef: "TEST",
        reason: "Synthetic",
      }),
    "FINANCE_CONFLICT",
  );
  await mutation(
    "freeze",
    { expectedVersion: 4, reason: "Synthetic error" },
    1,
  );
  await denied(
    () =>
      mutation("correction", {
        expectedVersion: 5,
        kind: "correction",
        amount: "12.501",
        sourceRef: "TEST",
        reason: "Synthetic",
      }),
    "FINANCE_INVALID_INPUT",
  );
  await mutation("correction", {
    expectedVersion: 5,
    kind: "correction",
    amount: "12.50",
    sourceRef: "TEST",
    reason: "Synthetic",
  });
  check(
    (await state()).account.correction.status === "submitted",
    "proposal submitted, frozen",
  );
  await denied(
    () =>
      mutation("correction", {
        expectedVersion: 6,
        kind: "reversal",
        sourceRef: "TEST",
        reason: "Synthetic",
      }),
    "FINANCE_CONFLICT",
  );
  await denied(
    () => mutation("archive", { expectedVersion: 6 }, 1),
    "FINANCE_CONFLICT",
  );
  await db.query(
    "update public.user_tenants set role='leader' where user_id=$1",
    [uid(3)],
  );
  await denied(
    () =>
      mutation("correction-approve", {
        expectedVersion: 6,
        sourceVerified: true,
      }, 3),
    "FINANCE_DENIED",
  );
  await db.query(
    "update auth.mfa_amr_claims set updated_at=clock_timestamp()-interval '301 seconds' where session_id=$1",
    [uid(101)],
  );
  await denied(
    () =>
      mutation("correction-approve", {
        expectedVersion: 6,
        sourceVerified: true,
      }, 1),
    "MFA_STEP_UP_REQUIRED",
  );
  await db.query(
    "update auth.mfa_amr_claims set updated_at=clock_timestamp() where session_id=$1",
    [uid(101)],
  );
  await denied(
    () =>
      mutation("correction-approve", {
        expectedVersion: 6,
        sourceVerified: false,
      }, 1),
    "FINANCE_SOURCE_REQUIRED",
  );
  await db.exec(
    "create trigger failure before insert on private.finance_events for each row execute function private.test_failure();",
  );
  await denied(
    () =>
      mutation("correction-approve", {
        expectedVersion: 6,
        sourceVerified: true,
      }, 1),
    "Synthetic audit outage",
  );
  await db.exec("drop trigger failure on private.finance_events;");
  check(
    (await state()).effects.length === 0 &&
      (await state()).account.version === 6,
    "audit rollback preserves version and no effect",
  );
  const approvalKey = uid(seq++);
  await mutation(
    "correction-approve",
    { expectedVersion: 6, sourceVerified: true },
    1,
    approvalKey,
  );
  await mutation(
    "correction-approve",
    { expectedVersion: 6, sourceVerified: true },
    1,
    approvalKey,
  );
  let d = await state();
  check(
    d.account.status === "active" &&
      d.account.effectiveBalance.amount === "12.50" && d.effects.length === 1,
    "correction effective, replay one effect",
  );
  check(
    d.account.initialBalance.amount === "0.00" &&
      d.effects[0].reversedAmount === "0.00",
    "original preserved and additive reversal linked",
  );
  await denied(
    () =>
      mutation("correction-approve", {
        expectedVersion: 6,
        sourceVerified: true,
      }, 2),
    "FINANCE_CONFLICT",
  );
  await denied(
    () => db.exec("update private.finance_balance_effects set amount=8"),
    "Audit is append-only",
  );
  await denied(
    () => db.exec("delete from private.finance_balance_effects"),
    "Audit is append-only",
  );
  await mutation(
    "freeze",
    { expectedVersion: 7, reason: "Synthetic reversal" },
    1,
  );
  await mutation("correction", {
    expectedVersion: 8,
    kind: "reversal",
    sourceRef: "TEST",
    reason: "Synthetic reversal",
  });
  await denied(
    () => mutation("correction-withdraw", { expectedVersion: 9 }, 2),
    "FINANCE_DENIED",
  );
  await mutation("correction-reject", {
    expectedVersion: 9,
    reason: "Check evidence",
  }, 2);
  check(
    (await state()).account.effectiveBalance.amount === "12.50",
    "rejection no effect",
  );
  await mutation("correction", {
    expectedVersion: 10,
    kind: "reversal",
    sourceRef: "TEST",
    reason: "Synthetic reversal",
  });
  await mutation("correction-withdraw", { expectedVersion: 11 });
  check(
    (await state()).account.correction.status === "withdrawn",
    "maker withdrawal retained",
  );
  await mutation("correction", {
    expectedVersion: 12,
    kind: "reversal",
    sourceRef: "TEST",
    reason: "Synthetic reversal",
  });
  await mutation("correction-approve", {
    expectedVersion: 13,
    sourceVerified: true,
  }, 2);
  d = await state();
  check(
    d.account.status === "frozen" &&
      d.account.effectiveBalance.status === "reversed" &&
      d.account.effectiveBalance.amount === null,
    "reversal is missing effective value, never zero",
  );
  check(
    d.effects.length === 2 && d.effects[1].reversedAmount === "12.50",
    "reversal links latest corrected amount",
  );
  await denied(
    () =>
      mutation("correction", {
        expectedVersion: 14,
        kind: "reversal",
        sourceRef: "TEST",
        reason: "Double reversal",
      }),
    "FINANCE_CONFLICT",
  );
  await mutation("correction", {
    expectedVersion: 14,
    kind: "correction",
    amount: "0.00",
    sourceRef: "TEST",
    reason: "Verified zero",
  });
  await mutation("correction-approve", {
    expectedVersion: 15,
    sourceVerified: true,
  }, 2);
  d = await state();
  check(
    d.account.effectiveBalance.amount === "0.00" &&
      d.account.status === "active" && d.effects.length === 3,
    "new verified zero after reversal distinguished",
  );
  check(
    (await db.query(
      "select count(*)::int n from private.finance_events where to_jsonb(finance_events) ?| array['amount','reason','sourceRef','payload']",
    )).rows[0].n === 0,
    "metadata audit redaction",
  );
  for (const table of ["finance_corrections", "finance_balance_effects"]) {
    for (const role of ["anon", "authenticated", "service_role"]) {
      check(
        !(await db.query(
          "select has_table_privilege($1,$2,'SELECT,INSERT,UPDATE,DELETE,TRUNCATE') allowed",
          [role, "private." + table],
        )).rows[0].allowed,
        role + " " + table + " default deny",
      );
    }
  }
  const names = (await state()).actorNames;
  check(
    names[uid(1)] === "Actor 1" && names[uid(2)] === "Actor 2" &&
      names[uid(3)] === "Actor 3",
    "actor labels resolve participants in the current tenant",
  );
  await db.query(
    "insert into public.user_tenants values($1,'a','employee','active','Unrelated member')",
    [uid(600)],
  );
  check(
    !(uid(600) in (await state()).actorNames),
    "directory members not participating are never exposed",
  );
  await db.query(
    "insert into public.user_tenants values($1,'b','leader','active','Foreign identity')",
    [uid(2)],
  );
  await db.query(
    "delete from public.user_tenants where user_id=$1 and tenant_id='a'",
    [uid(2)],
  );
  check(
    !(uid(2) in (await state()).actorNames),
    "deleted local membership cannot resolve through another tenant",
  );
  check(
    !(await db.query(
      "select has_function_privilege('service_role','private.finance_accounts_command_v1(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid)','EXECUTE') allowed",
    )).rows[0].allowed,
    "service cannot call the private implementation directly",
  );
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
