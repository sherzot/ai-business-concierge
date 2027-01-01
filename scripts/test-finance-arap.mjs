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
  const cash = async (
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
        cutoverDate: "2026-01-01",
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
  const [a] = accounts;
  const balance = async (id) =>
    (await db.query("select private.finance_register_balance($1) b", [id]))
      .rows[0].b;

  await db.exec(
    await readFile(
      new URL(
        "../supabase/migrations/20261231154821_finance_ar_ap.sql",
        import.meta.url,
      ),
      "utf8",
    ),
  );
  const ap = async (
    action,
    payload = {},
    actor = 3,
    id = null,
    key = uid(++seq),
    tenant = "a",
  ) =>
    (await db.query(
      "select public.finance_arap_command($1,$2,$3,$4,$5,$6::jsonb,$7,$8,$9) r",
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
    )).rows[0].r;
  const approved = async (kind, data, actor = 3, checker = 1) => {
    const r = await ap("create", { kind, data }, actor);
    await ap("submit", { expectedVersion: 1 }, actor, r.data.id);
    await ap(
      "approve",
      { expectedVersion: 2, sourceVerified: true },
      checker,
      r.data.id,
    );
    return r.data.id;
  };
  check(true, "fresh AR/AP migration loads");
  const party = await approved("party", {
    name: "Synthetic Company",
    partyType: "both",
    reference: "PARTY1",
    sourceRef: "SOURCE",
  });
  const invoice = await approved("invoice", {
    side: "ar",
    partyId: party,
    reference: "INV1",
    documentDate: today,
    dueDate: today,
    amount: "1000000",
    sourceRef: "DOC1",
    description: "Synthetic service",
  });
  const ar = await ap("obligations", { side: "ar" });
  check(
    ar.data.items[0].open === "1000000.00" &&
      ar.data.items[0].status === "unpaid",
    "AR approved open",
  );
  check(
    (await balance(a)).balance === "100000.00",
    "invoice does not post cash",
  );
  const income = (await cash("create", {
    kind: "income",
    accountId: a,
    amount: "400000",
    accountingDate: today,
    sourceRef: "CASH-IN",
    category: "trade_receipt",
    counterparty: "Unverified label",
  })).data.id;
  await cash("submit", { expectedVersion: 1 }, 3, income);
  await cash(
    "approve",
    { expectedVersion: 2, sourceVerified: true },
    1,
    income,
  );
  const binding = await approved("binding", {
    paymentId: income,
    partyId: party,
    previousBindingId: "",
    classification: "trade_receipt",
    sourceRef: "BIND",
    reason: "Evidence verified",
  });
  const allocation = await approved("allocation", {
    invoiceId: invoice,
    paymentId: income,
    bindingId: binding,
    amount: "400000",
    sourceRef: "MATCH",
  });
  const inv = (await ap("obligations", { side: "ar" })).data.items[0];
  check(
    inv.open === "600000.00" && inv.allocated === "400000.00" &&
      inv.status === "partially_paid",
    "partial AR allocation",
  );
  check(
    (await balance(a)).balance === "500000.00",
    "allocation does not repost cash",
  );
  await denied(
    () =>
      cash(
        "reverse",
        { expectedVersion: 3, sourceRef: "CASHREV", reason: "Wrong" },
        3,
        income,
      ),
    "FINANCE_ACTIVE_ALLOCATIONS",
  );
  await approved("unlink", {
    allocationId: allocation,
    sourceRef: "UNLINK",
    reason: "Wrong match",
  });
  check(
    (await ap("obligations", { side: "ar" })).data.items[0].open ===
      "1000000.00",
    "unlink reopens debt",
  );
  check(
    (await ap("payments", {})).data.items[0].available === "400000.00",
    "unlink restores available payment",
  );
  check(
    (await balance(a)).balance === "500000.00",
    "unlink does not reverse cash",
  );
  const reverse = await cash(
    "reverse",
    { expectedVersion: 3, sourceRef: "CASHREV", reason: "Wrong" },
    3,
    income,
  );
  await cash(
    "approve",
    { expectedVersion: 1, sourceVerified: true },
    1,
    reverse.data.id,
  );
  check(
    (await balance(a)).balance === "100000.00",
    "separate cash reversal after unlink",
  );
  await approved("void", {
    invoiceId: invoice,
    sourceRef: "VOID",
    reason: "Wrong invoice",
  });
  check(
    (await ap("obligations", { side: "ar" })).data.items[0].status === "voided",
    "void retains invoice",
  );
  const proposed = async (kind, data, actor = 3) => {
    const r = await ap("create", { kind, data }, actor);
    await ap("submit", { expectedVersion: 1 }, actor, r.data.id);
    return r.data.id;
  };
  const approve = (id) =>
    ap("approve", { expectedVersion: 2, sourceVerified: true }, 1, id);
  const invData = (
    side = "ar",
    amount = "1000",
    reference = "DOC-" + (++seq),
  ) => ({
    side,
    partyId: party,
    reference,
    documentDate: today,
    dueDate: today,
    amount,
    sourceRef: "SOURCE-" + seq,
    description: "Synthetic",
  });
  const pay = async (
    kind,
    amount,
    category = kind === "income" ? "trade_receipt" : "trade_payment",
  ) => {
    const r = await cash("create", {
      kind,
      accountId: a,
      amount,
      accountingDate: today,
      sourceRef: "PAY-" + (++seq),
      category,
      counterparty: "Same display label",
    });
    await cash("submit", { expectedVersion: 1 }, 3, r.data.id);
    await cash(
      "approve",
      { expectedVersion: 2, sourceVerified: true },
      1,
      r.data.id,
    );
    return r.data.id;
  };
  const bind = (
    paymentId,
    partyId = party,
    previousBindingId = "",
    classification = "trade_receipt",
  ) =>
    approved("binding", {
      paymentId,
      partyId,
      previousBindingId,
      classification,
      sourceRef: "BIND-" + (++seq),
      reason: "Source checked",
    });
  const link = (invoiceId, paymentId, bindingId, amount) =>
    approved("allocation", {
      invoiceId,
      paymentId,
      bindingId,
      amount,
      sourceRef: "LINK-" + (++seq),
    });
  const unlink = (allocationId) =>
    approved("unlink", {
      allocationId,
      sourceRef: "UNLINK-" + (++seq),
      reason: "Wrong link",
    });
  const open = async (id) =>
    (await ap("obligations", { side: "ar" })).data.items.find((i) =>
      i.id === id
    )?.open;
  await denied(() => ap("list", {}, 4), "FINANCE_DENIED");
  await denied(() => ap("list", {}, 5), "FINANCE_DENIED");
  await denied(
    () => ap("list", {}, 3, null, uid(++seq), "b"),
    "FINANCE_DENIED",
  );
  await denied(() => ap("detail", {}, 3, uid(999999)), "FINANCE_NOT_FOUND");
  await denied(
    () =>
      ap("create", {
        kind: "invoice",
        data: { ...invData(), partyId: uid(999999) },
      }),
    "FINANCE_NOT_FOUND",
  );
  for (const amount of ["0", "-1", "1.001", "1e3", "1000000000000"]) {
    await denied(
      () => ap("create", { kind: "invoice", data: invData("ar", amount) }),
      "FINANCE_INVALID_INPUT",
    );
  }
  await denied(
    () =>
      ap("create", {
        kind: "invoice",
        data: { ...invData(), dueDate: "2000-01-01" },
      }),
    "FINANCE_DATE_LOCKED",
  );
  await denied(
    () =>
      ap("create", { kind: "invoice", data: { ...invData(), sourceRef: "" } }),
    "FINANCE_INVALID_INPUT",
  );
  await denied(
    () =>
      ap("create", {
        kind: "invoice",
        data: { ...invData(), approvedBy: uid(1) },
      }),
    "FINANCE_INVALID_INPUT",
  );
  const self = await proposed("party", {
    name: "Leader party",
    partyType: "both",
    reference: "SELF",
    sourceRef: "SELF",
  }, 1);
  await denied(() => approve(self), "FINANCE_DENIED");
  await ap("approve", { expectedVersion: 2, sourceVerified: true }, 2, self);
  const pending = await proposed("invoice", invData());
  await denied(
    () =>
      ap("approve", { expectedVersion: 2, sourceVerified: false }, 1, pending),
    "FINANCE_SOURCE_REQUIRED",
  );
  await db.query(
    "update auth.mfa_amr_claims set updated_at=clock_timestamp()-interval '6 minutes' where session_id=$1",
    [uid(101)],
  );
  await denied(() => approve(pending), "MFA_STEP_UP_REQUIRED");
  await db.query(
    "update auth.mfa_amr_claims set updated_at=clock_timestamp() where session_id=$1",
    [uid(101)],
  );
  await db.query(
    "update auth.mfa_factors set status='unverified' where user_id=$1",
    [uid(1)],
  );
  await denied(() => approve(pending), "MFA_STEP_UP_REQUIRED");
  await db.query(
    "update auth.mfa_factors set status='verified' where user_id=$1",
    [uid(1)],
  );
  await ap(
    "reject",
    { expectedVersion: 2, reason: "Wrong source" },
    1,
    pending,
  );
  await ap("edit", { expectedVersion: 3, data: invData() }, 3, pending);
  await ap("submit", { expectedVersion: 4 }, 3, pending);
  await denied(
    () =>
      ap("approve", { expectedVersion: 2, sourceVerified: true }, 1, pending),
    "FINANCE_CONFLICT",
  );
  await ap("withdraw", { expectedVersion: 5 }, 3, pending);
  const overInv = await approved("invoice", invData()),
    overPay = await pay("income", "1200"),
    overBind = await bind(overPay);
  const beforeBalance = (await balance(a)).balance;
  const tooMuch = await proposed("allocation", {
    invoiceId: overInv,
    paymentId: overPay,
    bindingId: overBind,
    amount: "1000.01",
    sourceRef: "OVER",
  });
  await denied(() => approve(tooMuch), "FINANCE_ALLOCATION_EXCEEDED");
  await ap("withdraw", { expectedVersion: 2 }, 3, tooMuch);
  const overLink = await link(overInv, overPay, overBind, "1000");
  check(await open(overInv) === "0.00", "fully paid derived from allocations");
  check(
    (await ap("payments", {})).data.items.find((x) => x.id === overPay)
      .available === "200.00",
    "overpayment stays unallocated",
  );
  check(
    (await balance(a)).balance === beforeBalance,
    "link does not alter cash",
  );
  const duplicatePair = await proposed("allocation", {
    invoiceId: overInv,
    paymentId: overPay,
    bindingId: overBind,
    amount: "1",
    sourceRef: "DUP",
  });
  await denied(() => approve(duplicatePair), "FINANCE_ALLOCATION_EXCEEDED");
  await ap("withdraw", { expectedVersion: 2 }, 3, duplicatePair);
  const secondInv = await approved("invoice", invData("ar", "200")),
    secondLink = await link(secondInv, overPay, overBind, "200");
  check(
    (await ap("payments", {})).data.items.find((x) => x.id === overPay)
      .available === "0.00",
    "one payment pays multiple invoices",
  );
  const voidLinked = await proposed("void", {
    invoiceId: overInv,
    sourceRef: "VOID-LINK",
    reason: "Wrong",
  });
  await denied(() => approve(voidLinked), "FINANCE_LINK_CONFLICT");
  await ap("withdraw", { expectedVersion: 2 }, 3, voidLinked);
  const rebind = await proposed("binding", {
    paymentId: overPay,
    partyId: party,
    previousBindingId: overBind,
    classification: "trade_receipt",
    sourceRef: "REBIND",
    reason: "Review",
  });
  await denied(() => approve(rebind), "FINANCE_LINK_CONFLICT");
  await ap("withdraw", { expectedVersion: 2 }, 3, rebind);
  await unlink(overLink);
  await denied(
    () =>
      cash(
        "reverse",
        { expectedVersion: 3, sourceRef: "PARTIAL-REV", reason: "Wrong" },
        3,
        overPay,
      ),
    "FINANCE_ACTIVE_ALLOCATIONS",
  );
  await unlink(secondLink);
  const twice = await proposed("unlink", {
    allocationId: overLink,
    sourceRef: "TWICE",
    reason: "Again",
  });
  await denied(() => approve(twice), "FINANCE_LINK_CONFLICT");
  await ap("withdraw", { expectedVersion: 2 }, 3, twice);
  check(
    await open(overInv) === "1000.00",
    "full unlink restores original debt",
  );
  const wrongParty = await approved("party", {
    name: "Same display label",
    partyType: "both",
    reference: "OTHER-PARTY",
    sourceRef: "PARTY2",
  });
  const otherPay = await pay("income", "500"),
    otherBind = await bind(otherPay, wrongParty);
  const mismatch = await proposed("allocation", {
    invoiceId: overInv,
    paymentId: otherPay,
    bindingId: otherBind,
    amount: "100",
    sourceRef: "MISMATCH",
  });
  await denied(() => approve(mismatch), "FINANCE_LINK_CONFLICT");
  await ap("withdraw", { expectedVersion: 2 }, 3, mismatch);
  const stale = await proposed("binding", {
    paymentId: otherPay,
    partyId: party,
    previousBindingId: "",
    classification: "trade_receipt",
    sourceRef: "STALE",
    reason: "Stale view",
  });
  await denied(() => approve(stale), "FINANCE_LINK_CONFLICT");
  await ap("withdraw", { expectedVersion: 2 }, 3, stale);
  const correctlyRebound = await bind(otherPay, party, otherBind);
  const inc2 = await pay("income", "500"), inc2Bind = await bind(inc2);
  await link(overInv, otherPay, correctlyRebound, "500");
  await link(overInv, inc2, inc2Bind, "500");
  check(await open(overInv) === "0.00", "multiple payments pay one invoice");
  const apInvoice = await approved("invoice", invData("ap", "8000")),
    out = await pay("expense", "3000"),
    outBinding = await bind(out, party, "", "trade_payment");
  const wrongDirection = await proposed("allocation", {
    invoiceId: apInvoice,
    paymentId: inc2,
    bindingId: inc2Bind,
    amount: "1",
    sourceRef: "DIRECTION",
  });
  await denied(() => approve(wrongDirection), "FINANCE_PAYMENT_BLOCKED");
  await ap("withdraw", { expectedVersion: 2 }, 3, wrongDirection);
  const balanceBeforeAP = (await balance(a)).balance;
  await link(apInvoice, out, outBinding, "3000");
  const apView = (await ap("obligations", { side: "ap" })).data.items.find(
    (x) => x.id === apInvoice,
  );
  check(
    apView.open === "5000.00" && apView.status === "partially_paid",
    "AP partial settlement",
  );
  check(
    (await balance(a)).balance === balanceBeforeAP,
    "AP allocation no second disbursement",
  );
  const unbound = await pay("income", "10");
  const blockedBinding = await proposed("binding", {
    paymentId: unbound,
    partyId: party,
    previousBindingId: "",
    classification: "trade_payment",
    sourceRef: "WRONGCLASS",
    reason: "Wrong direction",
  });
  await denied(() => approve(blockedBinding), "FINANCE_PAYMENT_BLOCKED");
  await ap("withdraw", { expectedVersion: 2 }, 3, blockedBinding);
  const loan = await pay("income", "10", "loan");
  const loanProposal = await proposed("binding", {
    paymentId: loan,
    partyId: party,
    previousBindingId: "",
    classification: "trade_receipt",
    sourceRef: "LOAN",
    reason: "Loan is not settlement",
  });
  await denied(() => approve(loanProposal), "FINANCE_PAYMENT_BLOCKED");
  await ap("withdraw", { expectedVersion: 2 }, 3, loanProposal);
  const archived = await proposed("party-archive", {
    partyId: party,
    sourceRef: "ARCHIVE",
    reason: "Review",
  });
  await denied(() => approve(archived), "FINANCE_LINK_CONFLICT");
  await ap("withdraw", { expectedVersion: 2 }, 3, archived);
  await approved("party-update", {
    partyId: party,
    name: "New display name",
    sourceRef: "RENAME",
    reason: "Name changed",
  });
  check(
    (await ap("parties", {})).data.items.find((x) => x.id === party).name ===
      "New display name",
    "stable identity survives approved name change",
  );
  const key = uid(++seq),
    create = {
      kind: "party",
      data: {
        name: "Replay",
        partyType: "customer",
        reference: "REPLAY",
        sourceRef: "REPLAY",
      },
    };
  const replay = await ap("create", create, 3, null, key);
  check(
    (await ap("create", create, 3, null, key)).data.id === replay.data.id,
    "create receipt replay",
  );
  await denied(
    () =>
      ap(
        "create",
        { ...create, data: { ...create.data, name: "Changed" } },
        3,
        null,
        key,
      ),
    "FINANCE_CONFLICT",
  );
  const priorDay =
    (await db.query("select (private.finance_arap_day()-1)::text d")).rows[0].d;
  check(
    (await ap("obligations", { side: "ar", asOf: priorDay })).data.items
      .length === 0,
    "as-of excludes obligations not yet approved",
  );
  const aged = (await db.query(
    "select (private.finance_arap_day()-31)::text issue,(private.finance_arap_day()-30)::text due",
  )).rows[0];
  const agedInv = await approved("invoice", {
    ...invData("ar", "10"),
    documentDate: aged.issue,
    dueDate: aged.due,
  });
  const aging = (await ap("obligations", { side: "ar" })).data.items.find((x) =>
    x.id === agedInv
  );
  check(aging.aging === "1-30" && aging.overdue, "aging30 boundary");
  const noOverdue = (await ap("obligations", { side: "ap" })).data.items.find(
    (x) => x.id === apInvoice,
  );
  check(
    !noOverdue.overdue && noOverdue.aging === "not_due",
    "due today is not overdue",
  );
  await db.query(
    "insert into private.finance_locked_periods values('a',date_trunc('month',private.finance_arap_day())::date)",
  );
  const locked = await proposed("invoice", invData());
  await denied(() => approve(locked), "FINANCE_DATE_LOCKED");
  await db.query(
    "delete from private.finance_locked_periods where tenant_id='a'",
  );
  await db.query(
    "update auth.sessions set not_after=clock_timestamp()-interval '1 second' where id=$1",
    [uid(103)],
  );
  await denied(() => ap("list"), "FINANCE_UNAUTHORIZED");
  await db.query("update auth.sessions set not_after=null where id=$1", [
    uid(103),
  ]);
  await db.query(
    "update public.user_tenants set status='blocked' where tenant_id='a' and user_id=$1",
    [uid(3)],
  );
  await denied(() => ap("list"), "FINANCE_DENIED");
  await db.query(
    "update public.user_tenants set status='active' where tenant_id='a' and user_id=$1",
    [uid(3)],
  );
  const perms = (await db.query(
    "select has_function_privilege('authenticated','public.finance_arap_command(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid)','EXECUTE') browser,has_function_privilege('service_role','private.finance_transactions_command_v1(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid)','EXECUTE') bypass,has_table_privilege('service_role','private.finance_allocations','INSERT') direct",
  )).rows[0];
  check(
    !perms.browser && !perms.bypass && !perms.direct,
    "no browser RPC/direct service/core bypass",
  );
  const detail = await ap("detail", {}, 1, allocation);
  check(
    detail.data.actorNames[uid(3)] === "Actor 3" &&
      detail.data.actorNames[uid(1)] === "Actor 1" &&
      detail.data.allocation.unlinked,
    "scoped names and unlink status",
  );
  check(
    !(await db.query(
      "select exists(select 1 from private.finance_arap_events where to_jsonb(finance_arap_events)?'amount' or to_jsonb(finance_arap_events)?'sourceRef') e",
    )).rows[0].e,
    "metadata audit redaction",
  );

  await account(
    "freeze",
    { expectedVersion: 4, reason: "Synthetic frozen history" },
    1,
    a,
    uid(++seq),
  );
  const frozenBinding = await bind(unbound),
    frozenInvoice = await approved("invoice", invData("ar", "10"));
  const frozenCash = (await balance(a)).balance;
  await link(frozenInvoice, unbound, frozenBinding, "10");
  check(
    await open(frozenInvoice) === "0.00" &&
      (await balance(a)).balance === frozenCash,
    "non-cash allocation of historical frozen-account payment",
  );
  await account("archive", { expectedVersion: 5 }, 1, a, uid(++seq));
  const archivedInvoice = await approved("invoice", invData("ar", "100"));
  await link(archivedInvoice, overPay, overBind, "100");
  check(
    await open(archivedInvoice) === "0.00" &&
      (await balance(a)).balance === frozenCash,
    "non-cash allocation of historical archived-account payment",
  );
  const archiveParty = await approved("party", {
    name: "Closed entity",
    partyType: "customer",
    reference: "ARCHIVE-CP",
    sourceRef: "ARCHIVE-CP",
  });
  await approved("party-archive", {
    partyId: archiveParty,
    sourceRef: "ARCHIVE-REVIEW",
    reason: "No outstanding work",
  });
  check(
    !(await ap("parties", {})).data.items.find((x) => x.id === archiveParty)
      .active,
    "reviewed party archive retains history",
  );
  const duplicateArchive = await proposed("party", {
    name: "Duplicate archived",
    partyType: "customer",
    reference: "ARCHIVE-CP",
    sourceRef: "NEW-REF",
  });
  await denied(() => approve(duplicateArchive), "FINANCE_CONFLICT");
  const invoiceLinks = (await ap("detail", {}, 1, invoice)).data.links;
  check(
    invoiceLinks.length === 1 && invoiceLinks[0].paymentId === income &&
      invoiceLinks[0].unlinked,
    "invoice drilldown retains linked cash and unlink history",
  );
  const canonical = (await ap("create", {
    kind: "invoice",
    data: { ...invData("ar", "1"), partyId: party.toUpperCase() },
  })).data.id;
  check(
    (await ap("detail", {}, 1, canonical)).data.proposal.data.partyId === party,
    "UUID identity canonicalization preserves pending dependency guards",
  );
  console.log(`Finance AR/AP: ${checks}/${checks} PASS`);
} catch (error) {
  console.error(error.message);
  console.error(error.where ?? "");
  console.error("position", error.position, error.internalPosition);
  if (error.internalQuery) console.error(error.internalQuery.slice(-1600));
  process.exitCode = 1;
} finally {
  await db.close();
}
