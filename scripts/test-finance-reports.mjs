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
  await db.exec(
    await readFile(
      new URL(
        "../supabase/migrations/20270101120000_finance_reports.sql",
        import.meta.url,
      ),
      "utf8",
    ),
  );
  const report = async (
    action = "generate",
    payload = { month: "2020-01-01", kind: "accounts", filters: {} },
    id = null,
    actor = 3,
    tenant = "a",
  ) =>
    (await db.query(
      "select public.finance_reports_command($1,$2,$3,$4,$5,$6::jsonb,$7,$8) r",
      [
        action,
        uid(actor),
        uid(actor + 100),
        tenant,
        id,
        JSON.stringify(payload),
        Math.floor(Date.now() / 1000) + 3600,
        uid(99),
      ],
    )).rows[0].r.data;
  const projection = (kind = "accounts", filters = {}, snapshotId) =>
    report("generate", {
      month: "2020-01-01",
      kind,
      filters,
      ...(snapshotId ? { snapshotId } : {}),
    });
  const empty = await projection();
  check(
    empty.metrics[0].value === null &&
      empty.reason === "source_not_initialized",
    "missing opening is unavailable, not zero",
  );
  await denied(
    () =>
      report("generate", { month: "2020-01-01", kind: "accounts" }, null, 4),
    "FINANCE_DENIED",
  );
  await denied(
    () =>
      report("generate", { month: "2020-01-01", kind: "accounts" }, null, 5),
    "FINANCE_DENIED",
  );
  await denied(
    () =>
      report(
        "generate",
        { month: "2020-01-01", kind: "accounts" },
        null,
        3,
        "b",
      ),
    "FINANCE_DENIED",
  );
  await denied(
    () => projection("budget", { accountId: uid(900) }),
    "FINANCE_INVALID_INPUT",
  );
  await db.query(
    "insert into private.finance_cutovers values('a','2020-01-01')",
  );
  for (let i = 0; i < 2; i++) {
    const id = uid(800 + i), o = uid(810 + i);
    await db.query(
      "insert into private.finance_accounts(id,tenant_id,code,name,kind,currency,source_account_ref,status,created_by,created_at) values($1,'a',$2,$3,'cash','UZS',$2,'active',$4,'2020-01-01')",
      [id, "CASH" + i, i ? "Cash B" : "Operational reserve", uid(3)],
    );
    await db.query(
      "insert into private.finance_openings(id,tenant_id,account_id,amount,cutover_date,source_type,source_ref,status,created_by) values($1,'a',$2,$3,'2020-01-01','cash_count','TEST','posted',$4)",
      [o, id, i ? "200000" : "1000000", uid(3)],
    );
    await db.query(
      "insert into private.finance_initial_balances(account_id,tenant_id,opening_id,amount,currency,cutover_date,source_type,source_ref,note,prepared_by,approved_by) values($1,'a',$2,$3,'UZS','2020-01-01','cash_count','TEST','',$4,$5)",
      [id, o, i ? "200000" : "1000000", uid(3), uid(1)],
    );
  }
  const tx = async function (
    n,
    kind,
    amount,
    date,
    original = null,
    to = null,
  ) {
    const id = uid(n);
    await db.query(
      "insert into private.finance_transactions(id,tenant_id,kind,account_id,to_account_id,original_id,amount,accounting_date,source_ref,category,counterparty,created_by,submitted_by,approved_by,status,posted_at) values($1,'a',$2,$3,$4,$5,$6,$7,$8,'TEST','Counterparty',$9,$9,$10,'posted',clock_timestamp())",
      [
        id,
        kind,
        uid(800),
        to,
        original,
        amount,
        date,
        "TX" + n,
        uid(3),
        uid(1),
      ],
    );
    return id;
  };
  const effect = async function (n, id, account, delta, date) {
    await db.query(
      "insert into private.finance_transaction_effects(id,tenant_id,transaction_id,account_id,delta,accounting_date) values($1,'a',$2,$3,$4,$5)",
      [uid(n), id, account, delta, date],
    );
  };
  await tx(900, "income", "500000", "2020-01-02");
  await effect(950, uid(900), uid(800), "500000", "2020-01-02");
  await tx(901, "expense", "300000", "2020-01-03");
  await effect(951, uid(901), uid(800), "-300000", "2020-01-03");
  await tx(902, "transfer", "100000", "2020-01-04", null, uid(801));
  await effect(952, uid(902), uid(800), "-100000", "2020-01-04");
  await effect(953, uid(902), uid(801), "100000", "2020-01-04");
  let r = await projection();
  check(
    r.metrics[0].value === "1400000.00" && r.complete,
    "two-account cash bridge exact",
  );
  check(
    r.rows[0].amount === "1100000.00" && r.rows[1].amount === "300000.00",
    "account balances include both transfer legs",
  );
  let cash = await projection("cash");
  const metric = (r, k) => r.metrics.find((m) => m.key === k);
  check(
    metric(cash, "net").value === "200000.00" &&
      metric(cash, "transferNet").value === "0.00",
    "company transfers do not inflate external cash",
  );
  check(
    metric(await projection("cash", { accountId: uid(800) }), "transferNet")
      .value === "-100000.00",
    "account filter retains transfer boundary",
  );
  check(
    (await projection("budget")).metrics.find((m) => m.key === "plan").value ===
      null,
    "missing budget is not zero",
  );
  check(
    (await projection("bank")).complete === false,
    "missing bank coverage incomplete",
  );
  const first = r;
  await tx(903, "reversal", "300000", "2020-01-05", uid(901));
  await effect(954, uid(903), uid(800), "300000", "2020-01-05");
  await denied(
    () => report("read", {}, first.reportId),
    "FINANCE_REPORT_STALE",
  );
  cash = await projection("cash");
  check(
    metric(cash, "net").value === "500000.00",
    "full expense reversal signed, no duplicate",
  );
  const stable = await projection();
  check(
    (await report("read", {}, stable.reportId)).metrics[0].value ===
      stable.metrics[0].value,
    "page is immutable same-source totals",
  );
  check(
    (await report("export", {}, stable.reportId)).rows.length === 2,
    "accounting can export with MFA, not approval grant",
  );
  await denied(
    () =>
      db.query(
        "select public.finance_budget_command('approve',$1,$2,'a',null,'{\"expectedVersion\":2,\"sourceVerified\":true}',null,$3,$4)",
        [uid(3), uid(103), Math.floor(Date.now() / 1000) + 3600, uid(99)],
      ),
    "FINANCE_DENIED",
  );
  await denied(
    () => report("read", {}, stable.reportId, 1),
    "FINANCE_NOT_FOUND",
  );
  await db.exec(
    "update auth.mfa_amr_claims set updated_at=clock_timestamp()-interval '301 seconds' where session_id='" +
      uid(103) + "'",
  );
  await denied(
    () => report("export", {}, stable.reportId),
    "MFA_STEP_UP_REQUIRED",
  );
  check(
    (await projection()).rows.length === 2,
    "ordinary read needs no fresh MFA",
  );
  await db.exec(
    "update auth.mfa_amr_claims set updated_at=clock_timestamp() where session_id='" +
      uid(103) + "'",
  );
  // Cross-domain figures use the same immutable report run; invoices do not post cash.
  const arProposal = async function (n, kind) {
    await db.query(
      "insert into private.finance_arap_proposals(id,tenant_id,kind,data,status,created_by,submitted_by,approved_by,approved_at) values($1,'a',$2,'{}','approved',$3,$3,$4,clock_timestamp())",
      [uid(n), kind, uid(3), uid(1)],
    );
  };
  await arProposal(1300, "party");
  await db.query(
    "insert into private.finance_counterparties values($1,'a','Customer','both','CUSTOMER',$2,'2020-01-01')",
    [uid(1300), uid(1)],
  );
  for (
    const [n, side, amount, due] of [[1301, "ar", "500000", "2020-01-01"], [
      1302,
      "ap",
      "150000",
      "2020-01-31",
    ]]
  ) {
    await arProposal(n, "invoice");
    await db.query(
      "insert into private.finance_obligations(id,tenant_id,side,party_id,reference,document_date,due_date,amount,source_ref,description,effective_date,approved_by) values($1,'a',$2,$3,$4,'2020-01-01',$5,$6,'SOURCE','TEST','2020-01-01',$7)",
      [uid(n), side, uid(1300), "INV" + n, due, amount, uid(1)],
    );
  }
  await arProposal(1303, "binding");
  await db.query(
    "insert into private.finance_payment_bindings(id,tenant_id,payment_id,party_id,classification,effective_date) values($1,'a',$2,$3,'trade_receipt','2020-01-02')",
    [uid(1303), uid(900), uid(1300)],
  );
  await arProposal(1304, "allocation");
  await db.query(
    "insert into private.finance_allocations(id,tenant_id,invoice_id,payment_id,binding_id,amount,effective_date) values($1,'a',$2,$3,$4,200000,'2020-01-02')",
    [uid(1304), uid(1301), uid(900), uid(1303)],
  );
  const debts = await projection("arap");
  check(
    metric(debts, "receivable").value === "300000.00" &&
      metric(debts, "payable").value === "150000.00",
    "AR AP independent exact balances",
  );
  check(
    metric(debts, "overdue").value === "300000.00" &&
      debts.rows.find((r) => r.sourceId === uid(1302)).aging === "not_due",
    "due-today not overdue",
  );
  check(
    metric(debts, "unallocatedReceipts").value === "300000.00" &&
      metric(debts, "unallocatedPayments").value === "0",
    "reversed expense excluded from payment availability",
  );
  check(
    metric(await projection(), "balance").value === "1700000.00",
    "invoice and allocation do not double cash",
  );
  await arProposal(1305, "unlink");
  await db.query(
    "insert into private.finance_allocation_unlinks(id,tenant_id,allocation_id,effective_date) values($1,'a',$2,'2020-01-03')",
    [uid(1305), uid(1304)],
  );
  check(
    metric(await projection("arap"), "receivable").value === "500000.00",
    "effective unlink restores debt",
  );
  const cat = uid(1400), budget = uid(1401), mapping = uid(1402);
  const bpProposal = async function (id, kind, data) {
    await db.query(
      "insert into private.finance_bp_proposals(id,tenant_id,kind,month,data,status,created_by,submitted_by,approved_by,approved_at) values($1,'a',$2,'2020-01-01',$3,'approved',$4,$4,$5,clock_timestamp())",
      [id, kind, JSON.stringify(data), uid(3), uid(1)],
    );
  };
  await bpProposal(cat, "category", { name: "Supplies" });
  await bpProposal(budget, "budget", {
    lines: [{ departmentId: null, categoryId: cat, amount: "400000" }],
  });
  await bpProposal(mapping, "mapping", {
    transactionId: uid(901),
    departmentId: null,
    categoryId: cat,
    classification: "operating",
  });
  const budgetReport = await projection("budget");
  check(
    metric(budgetReport, "actual").value === "0.00" &&
      metric(budgetReport, "remaining").value === "400000.00",
    "same-month full reversal yields zero reviewed actual",
  );
  await tx(1403, "expense", "100000", "2020-01-06");
  await effect(1404, uid(1403), uid(800), "-100000", "2020-01-06");
  const partialBudget = await projection("budget");
  check(
    metric(partialBudget, "actual").state === "partial" &&
      metric(partialBudget, "remaining").value === null,
    "unclassified expense makes full remaining unavailable",
  );
  const beforeAudit =
    (await db.query("select count(*) n from private.finance_report_runs"))
      .rows[0].n;
  await db.exec(
    "create function private.fail_report_audit() returns trigger language plpgsql as $$begin raise exception 'audit-unavailable';end$$;create trigger fail_audit before insert on private.finance_report_events for each row execute function private.fail_report_audit()",
  );
  await denied(() => projection(), "audit-unavailable");
  check(
    (await db.query("select count(*) n from private.finance_report_runs"))
      .rows[0].n === beforeAudit,
    "audit failure rolls back report delivery and projection",
  );
  await db.exec("drop trigger fail_audit on private.finance_report_events");
  const exp = uid(1450);
  await db.query(
    "insert into private.finance_report_runs(id,tenant_id,actor_id,expires_at,scope,projection,watermark) select $1,tenant_id,actor_id,clock_timestamp()-interval '1 second',scope,projection,watermark from private.finance_report_runs limit 1",
    [exp],
  );
  await denied(() => report("read", {}, exp), "FINANCE_REPORT_EXPIRED");

  for (let i = 0; i < 55; i++) {
    await db.query(
      "insert into private.finance_accounts(id,tenant_id,code,name,kind,currency,source_account_ref,status,created_by,created_at) values($1,'a',$2,'Missing opening','cash','UZS',$2,'draft',$3,'2020-01-01')",
      [uid(1000 + i), "EXTRA" + i, uid(3)],
    );
  }
  r = await projection();
  check(
    r.rows.length === 50 && r.totalRows === 57 && r.next === 50,
    "full-filter totals across pages",
  );
  check(
    (await report("read", { offset: 50 }, r.reportId)).rows.length === 7,
    "stable second page",
  );
  check(
    metric(r, "balance").state === "partial",
    "missing account opening makes total partial",
  );
  await denied(
    () => report("read", { offset: 1 }, r.reportId),
    "FINANCE_INVALID_INPUT",
  );
  await denied(
    () => projection("accounts", { accountId: uid(777) }),
    "FINANCE_NOT_FOUND",
  );
  await denied(() => projection("queue", {}, uid(777)), "FINANCE_NOT_FOUND");
  check(
    (await projection("queue")).source === "current_queue",
    "approval queue is explicitly current",
  );
  const setup = uid(1200), close = uid(1201), snapshot = uid(1202);
  await db.query(
    "insert into private.finance_bp_proposals(id,tenant_id,kind,month,data,status,created_by,submitted_by,approved_by,approved_at) values($1,'a','setup','2020-01-01',$2,'approved',$3,$3,$4,clock_timestamp())",
    [
      setup,
      JSON.stringify({ firstMonth: "2020-01-01", mode: "synthetic" }),
      uid(3),
      uid(1),
    ],
  );
  await db.query(
    "insert into private.finance_bp_proposals(id,tenant_id,kind,month,data,status,created_by,submitted_by,approved_by,approved_at) values($1,'a','close','2020-01-01','{}','approved',$2,$2,$3,clock_timestamp())",
    [close, uid(3), uid(1)],
  );
  const content = {
    mode: "synthetic",
    accounts: [{
      id: uid(800),
      name: "Frozen source name",
      opening: { amount: "999999999999.99" },
      effects: "0.02",
      latestOpeningCorrection: null,
    }],
    actual: { complete: true, lines: [] },
    budget: null,
    obligations: [],
    bankEvidence: [],
  };
  await db.query(
    "insert into private.finance_bp_snapshots(id,tenant_id,month,version,proposal_id,snapshot,digest,approved_by) values($1,'a','2020-01-01',1,$2,$3,'immutable-proof',$4)",
    [snapshot, close, JSON.stringify(content), uid(1)],
  );
  await db.query(
    "insert into private.finance_bp_periods(tenant_id,month,state,request_id) values('a','2020-01-01','closed',$1)",
    [close],
  );
  const closed = await projection();
  check(
    closed.source === "approved_snapshot" &&
      closed.metrics[0].value === "1000000000000.01",
    "closed exact decimal adapter, no live substitution",
  );
  check(
    closed.rows[0].opening === null &&
      closed.rows[0].label === "Frozen source name",
    "uncaptured movement unavailable, frozen name",
  );
  check(
    metric(await projection("cash"), "net").reason ===
      "snapshot_metric_not_captured",
    "old snapshot cash missing explicit",
  );
  await denied(() => report("read", {}, r.reportId), "FINANCE_REPORT_STALE");
  await db.exec(
    "update private.finance_bp_periods set state='reopened',deadline=clock_timestamp()+interval '24 hours' where tenant_id='a'",
  );
  check(
    (await projection()).periodState === "reopened",
    "reopened live report explicitly unfinished",
  );
  check(
    (await projection("accounts", {}, snapshot)).snapshotVersion === 1,
    "explicit old version remains readable",
  );
  const janContent = {
    ...content,
    policyVersion: "BP-D01-08-v1",
    actual: {
      complete: true,
      included: "100.00",
      currency: "UZS",
      timeZone: "Asia/Tashkent",
      calculationVersion: "BP-v1",
      unclassified: 0,
      excluded: 0,
      lines: [{ categoryId: cat, departmentId: null, actual: "100.00" }],
    },
    budget: {
      data: {
        lines: [{ categoryId: cat, departmentId: null, amount: "400.00" }],
      },
    },
  };
  const closedFixture = async function (n, month, version, body) {
    await db.query(
      "insert into private.finance_bp_proposals(id,tenant_id,kind,month,data,status,created_by,submitted_by,approved_by,approved_at) values($1,'a','close',$2,'{}','approved',$3,$3,$4,clock_timestamp())",
      [uid(n), month, uid(3), uid(1)],
    );
    await db.query(
      "insert into private.finance_bp_snapshots(id,tenant_id,month,version,proposal_id,snapshot,digest,approved_by) values($1,'a',$2,$3,$4,$5,'fixture',$6)",
      [uid(n + 1), month, version, uid(n), JSON.stringify(body), uid(1)],
    );
  };
  await closedFixture(1500, "2020-01-01", 2, janContent);
  await closedFixture(1510, "2020-02-01", 1, {
    ...janContent,
    actual: {
      ...janContent.actual,
      included: "150.00",
      lines: [{ categoryId: cat, departmentId: null, actual: "150.00" }],
    },
  });
  await db.exec(
    "update private.finance_bp_periods set state='closed' where tenant_id='a'",
  );
  await db.query(
    "insert into private.finance_bp_periods(tenant_id,month,state,request_id) values('a','2020-02-01','closed',$1)",
    [uid(1510)],
  );
  let trend = await report("generate", {
    kind: "budget",
    month: "2020-02-01",
    filters: {},
  });
  check(
    trend.comparison.absolute === "50.00" &&
      trend.comparison.percent === "50.00",
    "comparable complete closed periods exact trend",
  );
  await closedFixture(1520, "2020-01-01", 3, {
    ...janContent,
    actual: { ...janContent.actual, included: "0", lines: [] },
  });
  trend = await report("generate", {
    kind: "budget",
    month: "2020-02-01",
    filters: {},
  });
  check(
    trend.comparison.absolute === "150.00" &&
      trend.comparison.percent === null &&
      trend.comparison.reason === "zero_denominator",
    "zero denominator N/A with absolute difference",
  );
  check(
    (await report("generate", {
      kind: "budget",
      month: "2020-02-01",
      filters: { categoryId: cat },
    })).comparison.state === "unavailable",
    "incomparable filtered trends withheld",
  );

  await db.exec(
    "update public.user_tenants set status='blocked' where user_id='" + uid(3) +
      "' and tenant_id='a'",
  );
  await denied(() => report("read", {}, closed.reportId), "FINANCE_DENIED");
  for (const table of ["finance_report_runs", "finance_report_events"]) {
    const x = (await db.query(
      "select relrowsecurity,relforcerowsecurity,has_table_privilege('service_role',$1,'select') direct from pg_class where oid=$1::regclass",
      ["private." + table],
    )).rows[0];
    check(
      x.relrowsecurity && x.relforcerowsecurity && !x.direct,
      "private forced RLS " + table,
    );
  }
  check(
    !(await db.query(
      "select has_function_privilege('authenticated','public.finance_reports_command(text,uuid,uuid,text,uuid,jsonb,bigint,uuid)','execute') b",
    )).rows[0].b,
    "browser RPC denied",
  );
  console.log(`Finance reports: ${checks} checks PASS`);
} finally {
  await db.close();
}
