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

  await db.exec(
    await readFile(
      new URL(
        "../supabase/migrations/20261231154821_finance_ar_ap.sql",
        import.meta.url,
      ),
      "utf8",
    ),
  );
  await db.exec(
    await readFile(
      new URL(
        "../supabase/migrations/20270101052714_finance_bank_reconciliation.sql",
        import.meta.url,
      ),
      "utf8",
    ),
  );
  await db.exec(
    await readFile(
      new URL(
        "../supabase/migrations/20270101080000_finance_budget_periods.sql",
        import.meta.url,
      ),
      "utf8",
    ),
  );
  let seq = 5000;
  const command = async (
    name,
    action,
    payload = {},
    actor = 3,
    id = null,
    key = uid(++seq),
    tenant = "a",
  ) => {
    const r = await db.query(
      `select public.${name}($1,$2,$3,$4,$5,$6::jsonb,$7,$8,$9) r`,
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
    return r.rows[0].r.data;
  };

  const bp = (...args) => command("finance_budget_command", ...args);
  const month = "2020-01-01";
  const setup = await bp("create", {
    kind: "setup",
    month,
    data: {
      firstMonth: month,
      mode: "synthetic",
      sourceRef: "SYNTHETIC",
      reason: "Isolated test",
    },
  });
  const submitted = await bp(
    "submit",
    { expectedVersion: setup.version },
    3,
    setup.id,
  );
  await denied(
    () =>
      bp(
        "approve",
        { expectedVersion: submitted.version, sourceVerified: true },
        3,
        setup.id,
      ),
    "FINANCE_DENIED",
  );
  await bp(
    "approve",
    { expectedVersion: submitted.version, sourceVerified: true },
    1,
    setup.id,
  );
  check(true, "independent setup approved");
  await denied(() => bp("list", { month }, 4), "FINANCE_DENIED");
  await denied(() => bp("list", { month }, 5), "FINANCE_DENIED");
  await denied(
    () => bp("list", { month }, 3, null, uid(++seq), "b"),
    "FINANCE_DENIED",
  );
  const dimension = await bp("create", {
    kind: "category",
    month,
    data: { name: "Operating supplies", sourceRef: "FIXTURE" },
  });
  const ds = await bp("submit", { expectedVersion: 1 }, 3, dimension.id);
  await bp(
    "approve",
    { expectedVersion: ds.version, sourceVerified: true },
    1,
    dimension.id,
  );
  const data = {
    previousId: null,
    lines: [{
      departmentId: null,
      categoryId: dimension.id,
      amount: "1000000.00",
    }],
    sourceRef: "BUDGET",
    reason: "Monthly plan",
  };
  const budget = await bp("create", { kind: "budget", month, data });
  const bs = await bp("submit", { expectedVersion: 1 }, 3, budget.id);
  await denied(
    () =>
      bp("approve", { expectedVersion: 1, sourceVerified: true }, 1, budget.id),
    "FINANCE_CONFLICT",
  );
  await denied(
    () =>
      bp(
        "approve",
        { expectedVersion: bs.version, sourceVerified: false },
        1,
        budget.id,
      ),
    "FINANCE_SOURCE_REQUIRED",
  );
  const key = uid(++seq);
  await bp(
    "approve",
    { expectedVersion: bs.version, sourceVerified: true },
    1,
    budget.id,
    key,
  );
  const replay = await bp(
    "approve",
    { expectedVersion: bs.version, sourceVerified: true },
    1,
    budget.id,
    key,
  );
  check(replay.id === budget.id, "idempotent approval replay");
  await denied(
    () =>
      bp(
        "approve",
        { expectedVersion: bs.version + 1, sourceVerified: true },
        1,
        budget.id,
        key,
      ),
    "FINANCE_CONFLICT",
  );
  const r = await bp("receipt", {}, 1, null, key);
  check(r.id === budget.id, "receipt recovery");
  const list = await bp("list", { month });
  check(
    list.budget.id === budget.id && list.actual.complete,
    "budget and truthful empty actual",
  );
  const preview = await bp("preview", { month });
  check(
    preview.blockers.includes("source_readiness"),
    "missing cutover blocks close",
  );
  check(
    !preview.blockers.includes("budget_missing"),
    "approved budget preflight",
  );
  // Cutover fixture is synthetic and bypasses no application rule.
  await db.query("insert into private.finance_cutovers values('a',$1)", [
    month,
  ]);
  const cl = await bp("create", {
    kind: "close",
    month,
    data: {
      sourceRef: "CASH-REVIEW",
      reason: "No accounts in isolated fixture",
    },
  });
  const cs = await bp("submit", { expectedVersion: 1 }, 3, cl.id);
  await denied(
    () => bp("create", { kind: "budget", month, data }),
    "FINANCE_DATE_LOCKED",
  );
  await bp(
    "approve",
    { expectedVersion: cs.version, sourceVerified: true },
    1,
    cl.id,
  );
  const closed = await bp("list", { month });
  check(
    closed.period.state === "closed" && closed.snapshots.length === 1,
    "atomic close and immutable snapshot",
  );
  const re = await bp("create", {
    kind: "reopen",
    month,
    data: {
      snapshotId: closed.snapshots[0].id,
      actions: ["budget"],
      sourceRef: "CORRECTION",
      reason: "Reviewed correction",
    },
  });
  const editedReopen = await bp(
    "edit",
    {
      expectedVersion: 1,
      data: {
        snapshotId: closed.snapshots[0].id,
        actions: ["budget"],
        sourceRef: "CORRECTION-EDITED",
        reason: "Reviewed draft edit while closed",
      },
    },
    3,
    re.id,
  );
  check(
    editedReopen.version === 2,
    "own reopen draft can be edited without unlocking financial writes",
  );
  const rs = await bp("submit", { expectedVersion: 2 }, 3, re.id);
  await bp(
    "approve",
    { expectedVersion: rs.version, sourceVerified: true },
    1,
    re.id,
  );
  const open = await bp("list", { month });
  check(
    open.period.state === "reopened" &&
      Date.parse(open.period.deadline) > Date.now() + 23 * 3600000,
    "24h reopen",
  );
  const reclose = await bp("create", {
    kind: "close",
    month,
    data: { sourceRef: "RECLOSE", reason: "Reviewed again" },
  });
  const rc = await bp("submit", { expectedVersion: 1 }, 3, reclose.id);
  await bp(
    "approve",
    { expectedVersion: rc.version, sourceVerified: true },
    1,
    reclose.id,
  );
  const v2 = await bp("list", { month });
  check(
    v2.snapshots.length === 2 &&
      v2.snapshots[1].previousId === closed.snapshots[0].id,
    "reclose v2 retains v1",
  );
  const archivedReview = await bp("detail", {}, 3, cl.id);
  check(
    typeof archivedReview.review.knowledgeAsOf === "string",
    "approved close detail uses its stored historical snapshot",
  );
  const privileges = await db.query(
    "select has_function_privilege('authenticated','public.finance_budget_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid)','execute') browser,has_function_privilege('service_role','public.finance_budget_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid)','execute') service",
  );
  check(
    !privileges.rows[0].browser && privileges.rows[0].service,
    "service-only RPC",
  );
  // A second isolated tenant exercises real postings/projections instead of mocked totals.
  await db.query(
    "insert into public.user_tenants values($1,'b','accounting','active','Synthetic maker'),($2,'b','leader','active','Synthetic checker')",
    [uid(3), uid(1)],
  );
  const bp2 = (action, payload = {}, actor = 3, id = null, key = uid(++seq)) =>
    command("finance_budget_command", action, payload, actor, id, key, "b");
  const ac2 = (action, payload = {}, actor = 3, id = null) =>
    command(
      "finance_accounts_command",
      action,
      payload,
      actor,
      id,
      uid(++seq),
      "b",
    );
  const tx2 = (action, payload = {}, actor = 3, id = null) =>
    command(
      "finance_transactions_command",
      action,
      payload,
      actor,
      id,
      uid(++seq),
      "b",
    );
  const today =
    (await db.query("select private.finance_arap_day()::text d")).rows[0].d;
  const current = today.slice(0, 7) + "-01";
  const approve = async (kind, data, month = current) => {
    const p = await bp2("create", { kind, month, data });
    const s = await bp2("submit", { expectedVersion: 1 }, 3, p.id);
    return {
      ...await bp2(
        "approve",
        { expectedVersion: s.version, sourceVerified: true },
        1,
        p.id,
      ),
      data,
    };
  };
  const acc = await ac2("create", {
    code: "CASH1",
    name: "Synthetic reserve",
    kind: "cash",
    currency: "UZS",
    sourceAccountRef: "CASH1",
  });
  await ac2(
    "opening",
    {
      expectedVersion: 1,
      amount: "2000000",
      cutoverDate: current,
      sourceType: "cash_count",
      sourceRef: "COUNT",
    },
    3,
    acc.id,
  );
  await ac2("submit", { expectedVersion: 2 }, 3, acc.id);
  await ac2("approve", { expectedVersion: 3, sourceVerified: true }, 1, acc.id);
  const expense = async (amount, ref) => {
    const p = await tx2("create", {
      kind: "expense",
      amount,
      accountId: acc.id,
      accountingDate: today,
      sourceRef: ref,
      category: "untrusted-text",
      counterparty: "Synthetic",
    });
    await tx2("submit", { expectedVersion: 1 }, 3, p.id);
    await tx2("approve", { expectedVersion: 2, sourceVerified: true }, 1, p.id);
    return p.id;
  };
  const expenseId = await expense("800000", "EXPENSE-1");
  let v = await bp2("list", { month: current });
  check(
    !v.actual.complete && v.actual.included === "0",
    "unclassified posted expense is partial, not zero actual",
  );
  const category = await approve("category", {
    name: "Supplies",
    sourceRef: "CAT",
  });
  await approve("setup", {
    firstMonth: current,
    mode: "synthetic",
    sourceRef: "PILOT",
    reason: "Synthetic fixture",
  });
  const map = {
    transactionId: expenseId,
    previousId: null,
    classification: "operating",
    departmentId: null,
    categoryId: category.id,
    sourceRef: "SOURCE",
    reason: "Reviewed original expense",
  };
  const originalMapping = await approve("mapping", map);
  const plan = {
    previousId: null,
    lines: [{ departmentId: null, categoryId: category.id, amount: "1000000" }],
    sourceRef: "PLAN",
    reason: "Reviewed plan",
  };
  const p1 = await approve("budget", plan);
  v = await bp2("list", { month: current });
  check(
    v.actual.complete && v.actual.included === "800000.00",
    "reviewed actual 800000",
  );
  check(
    v.actual.lines.length === 1 && v.actual.lines[0].actual === "800000.00",
    "department/category exact aggregation",
  );
  const excludedMapping = await approve("mapping", {
    ...map,
    previousId: originalMapping.id,
    classification: "excluded",
    categoryId: null,
  });
  check(
    (await bp2("list", { month: current })).actual.included === "0",
    "approved mapping revision excludes rather than double-counts original",
  );
  await approve("mapping", { ...map, previousId: excludedMapping.id });
  check(
    (await bp2("list", { month: current })).actual.included === "800000.00",
    "latest reviewed mapping restores actual exactly once",
  );
  await denied(() => approve("mapping", map), "FINANCE_CONFLICT");
  const duplicateMapping = (await bp2("list", { month: current })).items.find(
    (p) => p.kind === "mapping" && p.status === "submitted",
  );
  await bp2(
    "withdraw",
    { expectedVersion: duplicateMapping.version },
    3,
    duplicateMapping.id,
  );
  const bad = await bp2("create", {
    kind: "budget",
    month: current,
    data: plan,
  });
  await bp2("submit", { expectedVersion: 1 }, 3, bad.id);
  await denied(
    () =>
      bp2("approve", { expectedVersion: 2, sourceVerified: true }, 1, bad.id),
    "FINANCE_CONFLICT",
  );
  await bp2("withdraw", { expectedVersion: 2 }, 3, bad.id);
  const p2 = await approve("budget", {
    ...plan,
    previousId: p1.id,
    lines: [{ departmentId: null, categoryId: category.id, amount: "0" }],
  });
  v = await bp2("list", { month: current });
  check(
    v.budget.id === p2.id && v.baseline.id === p1.id,
    "revision retains original baseline and approved zero",
  );
  const reverse = await tx2(
    "reverse",
    { expectedVersion: 3, sourceRef: "REVERSAL", reason: "Synthetic reversal" },
    3,
    expenseId,
  );
  await tx2(
    "approve",
    { expectedVersion: reverse.version, sourceVerified: true },
    1,
    reverse.id,
  );
  v = await bp2("list", { month: current });
  check(
    v.actual.included === "0.00" && v.actual.complete,
    "same-month linked reversal nets exactly once",
  );
  const second = await expense("50000", "EXPENSE-2");
  await approve("mapping", {
    ...map,
    transactionId: second,
    classification: "excluded",
    categoryId: null,
    departmentId: null,
    reason: "Reviewed non-operating financing fixture",
  });
  v = await bp2("list", { month: current });
  check(
    v.actual.included === "0.00" && v.actual.excluded === 1,
    "reviewed non-operating outflow excluded",
  );
  // Approver expiry/revocation are DB checks even when transport claims are fresh.
  const draft = await bp2("create", {
    kind: "category",
    month: current,
    data: { name: "MFA fixture", sourceRef: "MFA" },
  });
  await bp2("submit", { expectedVersion: 1 }, 3, draft.id);
  await db.query(
    "update auth.mfa_amr_claims set updated_at=clock_timestamp()-interval '6 minutes' where session_id=$1",
    [uid(101)],
  );
  await denied(
    () =>
      bp2("approve", { expectedVersion: 2, sourceVerified: true }, 1, draft.id),
    "MFA_STEP_UP_REQUIRED",
  );
  await db.query(
    "update auth.mfa_amr_claims set updated_at=clock_timestamp() where session_id=$1",
    [uid(101)],
  );
  await db.query(
    "update auth.mfa_factors set status='unverified' where id=$1",
    [uid(201)],
  );
  await denied(
    () =>
      bp2("approve", { expectedVersion: 2, sourceVerified: true }, 1, draft.id),
    "MFA_STEP_UP_REQUIRED",
  );
  await db.query("update auth.mfa_factors set status='verified' where id=$1", [
    uid(201),
  ]);
  await bp2("withdraw", { expectedVersion: 2 }, 3, draft.id);
  const ap2 = (action, payload = {}, actor = 3, id = null) =>
    command(
      "finance_arap_command",
      action,
      payload,
      actor,
      id,
      uid(++seq),
      "b",
    );
  const apApproved = async (kind, data) => {
    const p = await ap2("create", { kind, data });
    await ap2("submit", { expectedVersion: 1 }, 3, p.id);
    await ap2("approve", { expectedVersion: 2, sourceVerified: true }, 1, p.id);
    return p.id;
  };
  const unpaidParty = await apApproved("party", {
    name: "Synthetic supplier",
    partyType: "supplier",
    reference: "UNPAID-PARTY",
    sourceRef: "SYNTHETIC",
  });
  await apApproved("invoice", {
    side: "ap",
    partyId: unpaidParty,
    reference: "UNPAID",
    documentDate: today,
    dueDate: today,
    amount: "300000",
    sourceRef: "UNPAID-DOC",
    description: "Synthetic unpaid service",
  });
  check(
    (await bp2("list", { month: current })).actual.included === "0.00",
    "unpaid AP does not become cash/payment-budget actual",
  );
  let flight = await bp2("preview", { month: current });
  check(
    flight.blockers.includes("month_not_finished"),
    "current month cannot close",
  );
  const next =
    (await db.query("select ($1::date+interval '1 month')::date::text d", [
      current,
    ])).rows[0].d;
  // Controlled DB clock projection only in the isolated test database; production today-only function is not changed.
  await db.exec(
    `create or replace function private.finance_arap_day() returns date language sql stable as $$select '${next}'::date$$`,
  );
  flight = await bp2("preview", { month: current });
  check(
    flight.blockers.length === 0,
    "completed synthetic cash-only preflight: " + flight.blockers.join(","),
  );
  const closing = await bp2("create", {
    kind: "close",
    month: current,
    data: {
      sourceRef: "COUNT-END",
      reason: "Reviewed cash and source evidence",
    },
  });
  const closingSubmitted = await bp2(
    "submit",
    { expectedVersion: 1 },
    3,
    closing.id,
  );
  await denied(
    () =>
      tx2("create", {
        kind: "expense",
        amount: "1",
        accountId: acc.id,
        accountingDate: today,
        sourceRef: "LOCKED",
        category: "test",
        counterparty: "Synthetic",
      }),
    "FINANCE_DATE_LOCKED",
  );
  await denied(
    () =>
      ac2(
        "opening",
        {
          expectedVersion: 4,
          amount: "1",
          cutoverDate: current,
          sourceType: "cash_count",
          sourceRef: "LOCKED",
        },
        3,
        acc.id,
      ),
    "FINANCE_DATE_LOCKED",
  );
  await denied(
    () => approve("budget", { ...plan, previousId: p2.id }),
    "FINANCE_DATE_LOCKED",
  );
  // Force audit persistence failure; neither snapshot nor close may survive.
  await db.exec(
    "create function private.bp_test_audit_failure() returns trigger language plpgsql as $$begin if new.action='approve' then raise exception 'TEST_AUDIT_FAILURE';end if;return new;end$$;create trigger bp_test_failure before insert on private.finance_bp_events for each row execute function private.bp_test_audit_failure()",
  );
  await denied(
    () =>
      bp2(
        "approve",
        { expectedVersion: closingSubmitted.version, sourceVerified: true },
        1,
        closing.id,
      ),
    "TEST_AUDIT_FAILURE",
  );
  v = await bp2("list", { month: current });
  check(
    v.period.state === "close_requested" && v.snapshots.length === 0,
    "audit failure rolls back close/snapshot",
  );
  await db.exec("drop trigger bp_test_failure on private.finance_bp_events");
  await bp2(
    "approve",
    { expectedVersion: closingSubmitted.version, sourceVerified: true },
    1,
    closing.id,
  );
  v = await bp2("list", { month: current });
  check(
    v.period.state === "closed" && v.snapshots.length === 1,
    "closed fixture with real API cash effects",
  );
  const debtSnapshot = await bp2("detail", {}, 3, closing.id);
  check(
    debtSnapshot.snapshots[0].snapshot.obligations[0].open === "300000.00",
    "approved open/overdue debt is retained in close snapshot without blocking close",
  );
  const digest = v.snapshots[0].digest;
  await db.query(
    "update public.user_tenants set full_name='Updated synthetic display name' where user_id=$1 and tenant_id='b'",
    [uid(1)],
  );
  const detail = await bp2("detail", {}, 3, closing.id);
  check(
    detail.proposal.checkerName === "Updated synthetic display name" &&
      detail.snapshots[0].digest === digest,
    "live checker name does not rewrite closed evidence",
  );
  await denied(
    () =>
      db.query(
        "update private.finance_bp_snapshots set digest='tamper' where id=$1",
        [v.snapshots[0].id],
      ),
    "Audit is append-only",
  );
  const reopen = await bp2("create", {
    kind: "reopen",
    month: current,
    data: {
      snapshotId: v.snapshots[0].id,
      actions: ["budget"],
      sourceRef: "FIX",
      reason: "Budget correction only",
    },
  });
  await bp2("submit", { expectedVersion: 1 }, 3, reopen.id);
  await bp2(
    "approve",
    { expectedVersion: 2, sourceVerified: true },
    1,
    reopen.id,
  );
  await db.query(
    "update private.finance_bp_periods set deadline=clock_timestamp()-interval '1 second' where tenant_id='b' and month=$1",
    [current],
  );
  v = await bp2("list", { month: current });
  check(
    v.period.state === "reopen_expired_locked",
    "expiry shown as incomplete locked, never auto closed",
  );
  await denied(
    () => approve("budget", { ...plan, previousId: p2.id }),
    "FINANCE_DATE_LOCKED",
  );
  const renew = await bp2("create", {
    kind: "reopen",
    month: current,
    data: {
      snapshotId: v.snapshots[0].id,
      actions: ["budget"],
      sourceRef: "RENEW",
      reason: "Independent new window",
    },
  });
  await bp2("submit", { expectedVersion: 1 }, 3, renew.id);
  const renewKey = uid(++seq);
  await bp2(
    "approve",
    { expectedVersion: 2, sourceVerified: true },
    1,
    renew.id,
    renewKey,
  );
  await denied(
    () =>
      db.query("select private.finance_bp_scope('b',$1,'transactions')", [
        current,
      ]),
    "FINANCE_DENIED",
  );
  await denied(
    () =>
      tx2(
        "reverse",
        {
          expectedVersion: 3,
          sourceRef: "SCOPE-DENIED",
          reason: "Not in approved budget-only scope",
        },
        3,
        second,
      ),
    "FINANCE_DENIED",
  );
  const renewed = (await bp2("list", { month: current })).period.deadline;
  await bp2(
    "approve",
    { expectedVersion: 2, sourceVerified: true },
    1,
    renew.id,
    renewKey,
  );
  check(
    (await bp2("list", { month: current })).period.deadline === renewed,
    "retry does not extend reopen deadline",
  );
  // Isolated projection fixture: a later-month reversal must remain signed in its own month.
  const signedOriginal = uid(++seq),
    signedReversal = uid(++seq),
    signedMapping = uid(++seq);
  await db.query(
    `insert into private.finance_transactions(id,tenant_id,kind,account_id,amount,accounting_date,source_ref,category,counterparty,created_by,submitted_by,approved_by,status,posted_at)
    values($1,'b','expense',$2,100000,$3,'SIGNED-ORIGINAL','reviewed','Synthetic',$4,$4,$5,'posted',clock_timestamp())`,
    [signedOriginal, acc.id, current, uid(3), uid(1)],
  );
  await db.query(
    `insert into private.finance_transactions(id,tenant_id,kind,account_id,original_id,amount,accounting_date,source_ref,category,counterparty,created_by,submitted_by,approved_by,status,posted_at)
    values($1,'b','reversal',$2,$3,100000,$4,'SIGNED-REVERSAL','reviewed','Synthetic',$5,$5,$6,'posted',clock_timestamp())`,
    [signedReversal, acc.id, signedOriginal, next, uid(3), uid(1)],
  );
  await db.query(
    `insert into private.finance_transaction_effects(tenant_id,transaction_id,account_id,delta,accounting_date) values('b',$1,$3,-100000,$4),('b',$2,$3,100000,$5)`,
    [signedOriginal, signedReversal, acc.id, current, next],
  );
  await db.query(
    `insert into private.finance_bp_proposals(id,tenant_id,kind,month,data,status,created_by,submitted_by,approved_by,approved_at) values($1,'b','mapping',$2,$3::jsonb,'approved',$4,$4,$5,clock_timestamp())`,
    [
      signedMapping,
      current,
      JSON.stringify({ ...map, transactionId: signedOriginal }),
      uid(3),
      uid(1),
    ],
  );
  const signed =
    (await db.query("select private.finance_bp_actual('b',$1) a", [next]))
      .rows[0].a;
  check(
    signed.included === "-100000.00" && signed.complete,
    "cross-month reversal is negative in its own effect month, not clamped",
  );
  for (
    const table of [
      "finance_bp_proposals",
      "finance_bp_periods",
      "finance_bp_snapshots",
      "finance_bp_receipts",
      "finance_bp_events",
    ]
  ) {
    const r = await db.query(
      "select relrowsecurity,relforcerowsecurity,has_table_privilege('service_role',$1,'insert') write from pg_class where oid=$1::regclass",
      ["private." + table],
    );
    check(
      r.rows[0].relrowsecurity && r.rows[0].relforcerowsecurity &&
        !r.rows[0].write,
      "forced RLS, no direct service write " + table,
    );
  }
  console.log(`Finance budget/period: ${checks} checks PASS`);
} finally {
  await db.close();
}
