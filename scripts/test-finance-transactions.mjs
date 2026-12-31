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
async function account(
  action,
  payload = {},
  actor = 3,
  id = null,
  key = uid(90),
) {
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
  await db.exec(
    await readFile(
      new URL(
        "../supabase/migrations/20261231133601_finance_transactions.sql",
        import.meta.url,
      ),
      "utf8",
    ),
  );
  let seq = 1000;
  const call = async (
    action,
    payload = {},
    actor = 3,
    id = null,
    key = uid(++seq),
    tenant = "a",
  ) => {
    const r = await db.query(
      "select public.finance_transactions_command($1,$2,$3,$4,$5,$6::jsonb,$7,$8,$9) r",
      [
        action,
        uid(actor),
        uid(actor + 100),
        tenant,
        id,
        JSON.stringify(payload),
        key,
        Math.floor(Date.now() / 1000) + 3600,
        uid(99),
      ],
    );
    return r.rows[0].r;
  };
  const today = (await db.query(
    "select (clock_timestamp() at time zone 'Asia/Tashkent')::date::text d",
  )).rows[0].d;
  const accounts = [];
  for (let i = 0; i < 2; i++) {
    const a = await account(
      "create",
      {
        code: "CASH" + i,
        name: "Synthetic " + i,
        kind: "cash",
        currency: "UZS",
        sourceAccountRef: "SAFE" + i,
      },
      3,
      null,
      uid(++seq),
    );
    accounts.push(a.data.id);
    await account(
      "opening",
      {
        expectedVersion: 1,
        amount: i ? "0" : "100000",
        cutoverDate: today,
        sourceType: "cash_count",
        sourceRef: "COUNT",
      },
      3,
      a.data.id,
      uid(++seq),
    );
    await account("submit", { expectedVersion: 2 }, 3, a.data.id, uid(++seq));
    await account(
      "approve",
      { expectedVersion: 3, sourceVerified: true },
      1,
      a.data.id,
      uid(++seq),
    );
  }
  const [a, b] = accounts;
  const balance = async (id) =>
    (await db.query("select private.finance_register_balance($1) b", [id]))
      .rows[0].b;
  const payload = (kind = "income", amount = "100000") => ({
    kind,
    amount,
    accountId: a,
    accountingDate: today,
    sourceRef: "REF" + (++seq),
    category: "cash_movement",
    counterparty: "Synthetic",
    ...(kind === "transfer" ? { toAccountId: b } : {}),
  });
  const post = async (p, actor = 3) => {
    const x = await call("create", p, actor);
    await call("submit", { expectedVersion: 1 }, actor, x.data.id);
    await call(
      "approve",
      { expectedVersion: 2, sourceVerified: true },
      1,
      x.data.id,
    );
    return x.data.id;
  };
  check(true, "migration executes");
  await denied(() => call("list", {}, 4), "FINANCE_DENIED");
  await denied(() => call("list", {}, 5), "FINANCE_DENIED");
  await denied(
    () => call("list", {}, 3, null, uid(++seq), "b"),
    "FINANCE_DENIED",
  );
  await denied(() => call("detail", {}, 3, uid(999)), "FINANCE_NOT_FOUND");
  for (const amount of ["0", "-1", "1.001", "1e3", "1000000000000"]) {
    await denied(
      () => call("create", payload("income", amount)),
      "FINANCE_INVALID_INPUT",
    );
  }
  await denied(
    () => call("create", { ...payload(), accountingDate: "2000-01-01" }),
    "FINANCE_DATE_LOCKED",
  );
  await denied(
    () => call("create", { ...payload(), sourceRef: "" }),
    "FINANCE_INVALID_INPUT",
  );
  await denied(
    () => call("create", { ...payload("transfer"), toAccountId: a }),
    "FINANCE_INVALID_INPUT",
  );
  await denied(
    () => call("create", { ...payload(), accountId: uid(999) }),
    "FINANCE_NOT_FOUND",
  );
  const income = await post(payload());
  check((await balance(a)).balance === "200000.00", "income effect");
  const expense = await post(payload("expense", "30000"));
  check((await balance(a)).balance === "170000.00", "expense effect");
  const transfer = await post(payload("transfer", "20000"));
  check(
    (await balance(a)).balance === "150000.00" &&
      (await balance(b)).balance === "20000.00",
    "transfer conservation",
  );
  const rev = await call(
    "reverse",
    { expectedVersion: 3, sourceRef: "R1", reason: "Wrong record" },
    3,
    transfer,
  );
  check(
    (await balance(a)).balance === "150000.00",
    "pending reversal no effect",
  );
  await denied(
    () =>
      call(
        "approve",
        { expectedVersion: 1, sourceVerified: true },
        3,
        rev.data.id,
      ),
    "FINANCE_DENIED",
  );
  await call(
    "approve",
    { expectedVersion: 1, sourceVerified: true },
    1,
    rev.data.id,
  );
  check(
    (await balance(a)).balance === "170000.00" &&
      (await balance(b)).balance === "0.00",
    "paired reversal",
  );
  await denied(
    () =>
      call(
        "reverse",
        { expectedVersion: 3, sourceRef: "R2", reason: "Twice" },
        3,
        transfer,
      ),
    "FINANCE_CONFLICT",
  );
  const expenseRev = await call(
    "reverse",
    { expectedVersion: 3, sourceRef: "R3", reason: "Wrong expense" },
    3,
    expense,
  );
  await call(
    "approve",
    { expectedVersion: 1, sourceVerified: true },
    1,
    expenseRev.data.id,
  );
  check((await balance(a)).balance === "200000.00", "expense reversal");
  const x = await call("create", payload("expense", "999999"));
  await call("submit", { expectedVersion: 1 }, 3, x.data.id);
  await denied(
    () =>
      call(
        "approve",
        { expectedVersion: 2, sourceVerified: true },
        1,
        x.data.id,
      ),
    "FINANCE_INSUFFICIENT_FUNDS",
  );
  check((await balance(a)).balance === "200000.00", "overdraft rollback");
  const self = await call("create", payload(), 1);
  await call("submit", { expectedVersion: 1 }, 1, self.data.id);
  await denied(
    () =>
      call(
        "approve",
        { expectedVersion: 2, sourceVerified: true },
        1,
        self.data.id,
      ),
    "FINANCE_DENIED",
  );
  await denied(
    () =>
      call(
        "approve",
        { expectedVersion: 2, sourceVerified: false },
        2,
        self.data.id,
      ),
    "FINANCE_SOURCE_REQUIRED",
  );
  await db.exec(
    "update auth.mfa_amr_claims set updated_at=clock_timestamp()-interval '6 minutes' where session_id='" +
      uid(102) + "'",
  );
  await denied(
    () =>
      call(
        "approve",
        { expectedVersion: 2, sourceVerified: true },
        2,
        self.data.id,
      ),
    "MFA_STEP_UP_REQUIRED",
  );
  await db.exec("update auth.mfa_amr_claims set updated_at=clock_timestamp()");
  await call(
    "approve",
    { expectedVersion: 2, sourceVerified: true },
    2,
    self.data.id,
  );
  const key = uid(++seq), p = payload();
  const replay = await call("create", p, 3, null, key);
  check(
    (await call("create", p, 3, null, key)).data.id === replay.data.id,
    "same key replay",
  );
  await denied(
    () => call("create", { ...p, amount: "1" }, 3, null, key),
    "FINANCE_CONFLICT",
  );
  await denied(
    () => call("edit", { ...p, expectedVersion: 9 }, 3, replay.data.id),
    "FINANCE_CONFLICT",
  );
  await denied(
    () => call("edit", { ...p, expectedVersion: 1 }, 2, replay.data.id),
    "FINANCE_DENIED",
  );
  await call("submit", { expectedVersion: 1 }, 3, replay.data.id);
  await call(
    "reject",
    { expectedVersion: 2, reason: "Review" },
    1,
    replay.data.id,
  );
  await call(
    "edit",
    { ...p, amount: "7", expectedVersion: 3 },
    3,
    replay.data.id,
  );
  await call("submit", { expectedVersion: 4 }, 3, replay.data.id);
  await denied(
    () =>
      call(
        "approve",
        { expectedVersion: 2, sourceVerified: true },
        1,
        replay.data.id,
      ),
    "FINANCE_CONFLICT",
  );
  const d = await call("detail", {}, 1, income);
  check(
    d.data.actorNames[uid(3)] === "Actor 3" &&
      d.data.actorNames[uid(1)] === "Actor 1",
    "tenant names",
  );
  const dupPayload = payload("income", "9");
  await post(dupPayload);
  const dup2 = await call("create", dupPayload);
  await call("submit", { expectedVersion: 1 }, 3, dup2.data.id);
  await denied(
    () =>
      call(
        "approve",
        { expectedVersion: 2, sourceVerified: true },
        1,
        dup2.data.id,
      ),
    "FINANCE_CONFLICT",
  );
  check(
    (await balance(a)).balance === "300009.00",
    "duplicate source reference rolls back",
  );
  const foreign = await db.query(
    "insert into private.finance_accounts(tenant_id,code,name,kind,currency,source_account_ref,created_by) values('b','F','Foreign','cash','UZS','F',$1) returning id",
    [uid(3)],
  );
  await denied(
    () =>
      call("create", {
        ...payload("transfer", "1"),
        toAccountId: foreign.rows[0].id,
      }),
    "FINANCE_NOT_FOUND",
  );
  await db.query(
    "update auth.sessions set not_after=clock_timestamp()-interval '1 second' where id=$1",
    [uid(103)],
  );
  await denied(() => call("list"), "FINANCE_UNAUTHORIZED");
  await db.query("update auth.sessions set not_after=null where id=$1", [
    uid(103),
  ]);
  const mf = await call("create", payload());
  await call("submit", { expectedVersion: 1 }, 3, mf.data.id);
  await db.query(
    "update auth.mfa_factors set status='unverified' where user_id=$1",
    [uid(1)],
  );
  await denied(
    () =>
      call(
        "approve",
        { expectedVersion: 2, sourceVerified: true },
        1,
        mf.data.id,
      ),
    "MFA_STEP_UP_REQUIRED",
  );
  await db.query(
    "update auth.mfa_factors set status='verified' where user_id=$1",
    [uid(1)],
  );
  await db.query(
    "update public.user_tenants set status='blocked' where tenant_id='a' and user_id=$1",
    [uid(3)],
  );
  await denied(() => call("list"), "FINANCE_DENIED");
  await db.query(
    "update public.user_tenants set status='active' where tenant_id='a' and user_id=$1",
    [uid(3)],
  );
  await account(
    "freeze",
    { expectedVersion: 4, reason: "Review" },
    1,
    a,
    uid(++seq),
  );
  await denied(
    () =>
      account(
        "correction",
        { expectedVersion: 5, kind: "reversal", sourceRef: "X", reason: "X" },
        3,
        a,
        uid(++seq),
      ),
    "FINANCE_TRANSACTION_EXISTS",
  );
  await denied(() => call("create", payload()), "FINANCE_ACCOUNT_BLOCKED");
  const reg = await account("detail", {}, 1, a);
  check(
    reg.data.account.registerBalance.balance === "300009.00",
    "account UI register projection",
  );
  const perms = await db.query(
    "select has_function_privilege('authenticated','public.finance_transactions_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid)','EXECUTE') p,has_table_privilege('service_role','private.finance_transaction_effects','INSERT') t",
  );
  check(
    !perms.rows[0].p && !perms.rows[0].t,
    "browser RPC and service tables denied",
  );
  check(
    !(await db.query(
      "select exists(select 1 from private.finance_transaction_events where to_jsonb(finance_transaction_events)::text like '%REF%') e",
    )).rows[0].e,
    "metadata redaction",
  );
  console.log(`Finance transactions: ${checks}/${checks} PASS`);
} finally {
  await db.close();
}
