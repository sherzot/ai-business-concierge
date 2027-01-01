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
  const rc = (...args) => command("finance_reconciliation_command", ...args),
    cash = (...args) => command("finance_transactions_command", ...args),
    acct = (...args) => command("finance_accounts_command", ...args);
  const today =
    (await db.query("select private.finance_arap_day()::text d")).rows[0].d;
  const made = await acct("create", {
    code: "XB1",
    name: "Synthetic bank",
    kind: "bank",
    currency: "UZS",
    sourceAccountRef: "XB-1",
    bankLast4: "1234",
  });
  const aid = made.id;
  await acct(
    "opening",
    {
      expectedVersion: 1,
      amount: "1000",
      cutoverDate: today,
      sourceType: "bank_statement",
      sourceRef: "OPEN",
    },
    3,
    aid,
  );
  await acct("submit", { expectedVersion: 2 }, 3, aid);
  await acct("approve", { expectedVersion: 3, sourceVerified: true }, 1, aid);
  const posted = [];
  for (
    const [kind, amount, ref] of [["income", "100", "IN"], [
      "expense",
      "30",
      "OUT",
    ]]
  ) {
    const t = await cash("create", {
      kind,
      amount,
      accountId: aid,
      accountingDate: today,
      sourceRef: ref,
      category: "trade_" + kind,
      counterparty: "Synthetic party",
    });
    await cash("submit", { expectedVersion: 1 }, 3, t.id);
    await cash(
      "approve",
      { expectedVersion: 2, sourceVerified: true },
      1,
      t.id,
    );
    posted.push(t.id);
  }
  const balance = async () => ((await db.query(
    "select private.finance_register_balance($1) r",
    [aid],
  )).rows[0].r.balance);
  const line = (ordinal, externalId, direction, amount, reference) => ({
    ordinal,
    externalId,
    bookDate: today,
    valueDate: today,
    direction,
    amount,
    currency: "UZS",
    reference,
  });
  const lines = [
    line(1, "XB-1", "credit", "100.00", "IN"),
    line(2, "XB-2", "debit", "30.00", "OUT"),
  ];
  const raw =
    "external_id,book_date,value_date,direction,amount,currency,reference\n" +
    lines.map((x) =>
      [
        x.externalId,
        x.bookDate,
        x.valueDate,
        x.direction,
        x.amount,
        x.currency,
        x.reference,
      ].join(",")
    ).join("\n");
  const payload = {
    accountId: aid,
    bank: "Xalq banki",
    statementRef: "XB-S1",
    accountRef: "XB-1",
    dateFrom: today,
    dateTo: today,
    opening: "1000",
    closing: "1070",
    csv: raw,
    lines,
    adapter: "synthetic-csv-v1",
    distinctRows: [],
    duplicateReason: "",
  };
  const batch = await rc("upload", payload);
  check(await balance() === "1070.00", "upload never posts cash");
  let detail = await rc("detail", {}, 3, batch.id);
  check(
    detail.lines.length === 2 && detail.batch.status === "draft",
    "bounded preview has original normalized rows",
  );
  await denied(() => rc("upload", payload, 4), "FINANCE_DENIED");
  await denied(() => rc("upload", payload, 5), "FINANCE_DENIED");
  await denied(
    () => rc("detail", {}, 1, batch.id, uid(++seq), "b"),
    "FINANCE_DENIED",
  );
  await rc("submit", { expectedVersion: 1 }, 3, batch.id);
  await denied(
    () =>
      rc("approve", { expectedVersion: 2, sourceVerified: true }, 3, batch.id),
    "FINANCE_DENIED",
  );
  await db.query(
    "update auth.mfa_amr_claims set updated_at=clock_timestamp()-interval '301 seconds' where session_id=$1",
    [uid(101)],
  );
  await denied(
    () =>
      rc("approve", { expectedVersion: 2, sourceVerified: true }, 1, batch.id),
    "MFA_STEP_UP_REQUIRED",
  );
  await db.query(
    "update auth.mfa_amr_claims set updated_at=clock_timestamp() where session_id=$1",
    [uid(101)],
  );
  await denied(
    () =>
      rc("approve", { expectedVersion: 2, sourceVerified: false }, 1, batch.id),
    "FINANCE_SOURCE_REQUIRED",
  );
  const approveKey = uid(++seq);
  await rc(
    "approve",
    { expectedVersion: 2, sourceVerified: true },
    1,
    batch.id,
    approveKey,
  );
  await rc(
    "approve",
    { expectedVersion: 2, sourceVerified: true },
    1,
    batch.id,
    approveKey,
  );
  check(
    (await rc("receipt", {}, 1, null, approveKey)).id === batch.id,
    "approval idempotency/receipt",
  );
  await denied(
    () =>
      rc(
        "approve",
        { expectedVersion: 3, sourceVerified: true },
        1,
        batch.id,
        approveKey,
      ),
    "FINANCE_CONFLICT",
  );
  detail = await rc("detail", {}, 3, batch.id);
  check(
    detail.batch.status === "partial" && detail.batch.unmatchedLines === 2 &&
      detail.batch.unmatchedEffects === 2,
    "accepted is not reconciled",
  );
  check(
    detail.proposal.makerName === "Actor 3" &&
      detail.proposal.checkerName === "Actor 1",
    "participant names scoped",
  );
  check(
    (await rc("original", {}, 3, batch.id)).csv === raw,
    "private original only authorized",
  );
  const effects = (await rc("effects", { batchId: batch.id })).items;
  const matchIds = [];
  for (const row of detail.lines) {
    const effect = effects.find((x) => x.sourceRef === row.reference);
    const m = await rc("match", {
      batchId: batch.id,
      lineId: row.id,
      effectId: effect.id,
      reason: "Source/date verified",
    });
    matchIds.push(m.id);
    await rc("approve", { expectedVersion: 1, sourceVerified: true }, 1, m.id);
  }
  detail = await rc("detail", {}, 3, batch.id);
  check(
    detail.batch.status === "reconciled" && detail.batch.difference === "0.00",
    "both-side full reconciliation and opening/closing verified",
  );
  check(await balance() === "1070.00", "matching never double posts cash");
  await denied(
    () =>
      cash(
        "reverse",
        { expectedVersion: 3, sourceRef: "REV", reason: "Matched original" },
        3,
        posted[0],
      ),
    "FINANCE_RECONCILIATION_EXISTS",
  );
  check(
    (await db.query(
      "select count(*)::int n from private.finance_transactions where original_id=$1",
      [posted[0]],
    )).rows[0].n === 0,
    "blocked reversal rolls proposal back",
  );
  const duplicate = await rc("upload", { ...payload, statementRef: "S2" });
  await rc("submit", { expectedVersion: 1 }, 3, duplicate.id);
  await denied(
    () =>
      rc(
        "approve",
        { expectedVersion: 2, sourceVerified: true },
        1,
        duplicate.id,
      ),
    "FINANCE_DUPLICATE_STATEMENT",
  );
  const un = await rc("unmatch", {
    matchId: matchIds[0],
    reason: "Wrong match",
  });
  await rc("approve", { expectedVersion: 1, sourceVerified: true }, 1, un.id);
  check(
    (await rc("detail", {}, 3, batch.id)).batch.status === "partial" &&
      await balance() === "1070.00",
    "unmatch returns availability not cash",
  );
  await denied(
    () =>
      rc("unmatch", { matchId: matchIds[0], reason: "Twice" }).then((x) =>
        rc("approve", { expectedVersion: 1, sourceVerified: true }, 1, x.id)
      ),
    "FINANCE_MATCH_CONFLICT",
  );
  const reversal = await cash(
    "reverse",
    { expectedVersion: 3, sourceRef: "REV2", reason: "Unmatched original" },
    3,
    posted[0],
  );
  check(!!reversal.id, "unmatched cash allows reversal proposal");
  await cash("withdraw", { expectedVersion: 1 }, 3, reversal.id);
  const wrong = await rc("match", {
    batchId: batch.id,
    lineId: detail.lines[0].id,
    effectId: effects.find((x) => x.sourceRef === "OUT").id,
    reason: "Invalid direction",
  });
  await denied(
    () =>
      rc("approve", { expectedVersion: 1, sourceVerified: true }, 1, wrong.id),
    "FINANCE_MATCH_CONFLICT",
  );
  await db.exec(
    "insert into private.finance_locked_periods values('a',date_trunc('month',private.finance_arap_day())::date)",
  );
  await denied(
    () => rc("unmatch", { matchId: matchIds[1], reason: "Closed" }),
    "FINANCE_DATE_LOCKED",
  );
  await db.exec("delete from private.finance_locked_periods");
  await denied(
    () =>
      db.query(
        "update private.finance_bank_batches set csv='changed' where id=$1",
        [batch.id],
      ),
    "FINANCE_CONFLICT",
  );
  await denied(
    () =>
      db.query("delete from private.finance_bank_matches where id=$1", [
        matchIds[1],
      ]),
    "FINANCE_CONFLICT",
  );
  for (const role of ["anon", "authenticated", "service_role"]) {
    check(
      !(await db.query(
        "select has_table_privilege($1,'private.finance_bank_batches','SELECT') v",
        [role],
      )).rows[0].v,
      role + " direct evidence read denied",
    );
  }
  check(
    (await db.query(
      "select count(*)::int n from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname='private' and c.relname like 'finance_bank_%' and c.relkind='r' and c.relrowsecurity and c.relforcerowsecurity",
    )).rows[0].n === 7,
    "seven forced-RLS private tables",
  );
  for (
    const name of [
      "finance_accounts_command_rc_v1",
      "finance_transactions_command_rc_v1",
    ]
  ) {
    check(
      !(await db.query(
        "select has_function_privilege('service_role',$1,'EXECUTE') v",
        [
          "private." + name +
          "(text,uuid,uuid,text,uuid,jsonb,uuid,bigint,uuid)",
        ],
      )).rows[0].v,
      "old core not exposed",
    );
  }
  check(
    !(await db.query(
      "select exists(select 1 from private.finance_bank_events where to_jsonb(finance_bank_events)?'csv' or to_jsonb(finance_bank_events)?'amount') v",
    )).rows[0].v,
    "metadata audit has no bank values",
  );

  await denied(
    () => rc("approve", { sourceVerified: true }, 1, wrong.id),
    "FINANCE_INVALID_INPUT",
  );
  await db.query(
    "insert into public.user_tenants values($1,'b','leader','active','Foreign')",
    [uid(1)],
  );
  await denied(
    () => rc("detail", {}, 1, batch.id, uid(++seq), "b"),
    "FINANCE_NOT_FOUND",
  );
  await denied(
    () => rc("upload", payload, 1, null, uid(++seq), "b"),
    "FINANCE_NOT_FOUND",
  );
  await db.query(
    "insert into public.user_tenants values($1,'a','accountant','active','Other accountant')",
    [uid(6)],
  );
  await db.query("insert into auth.sessions values($1,$2,'aal1',null,null)", [
    uid(106),
    uid(6),
  ]);
  await denied(() => rc("original", {}, 6, batch.id), "FINANCE_DENIED");
  const valid = await rc("match", {
    batchId: batch.id,
    lineId: detail.lines[0].id,
    effectId: effects.find((x) => x.sourceRef === "IN").id,
    reason: "Audit rollback",
  });
  await db.exec(
    "create function private.fail_rc_audit() returns trigger language plpgsql as $$begin if new.action='approve' then raise exception 'SYNTHETIC_AUDIT_FAILURE';end if;return new;end$$;create trigger fail_rc before insert on private.finance_bank_events for each row execute function private.fail_rc_audit()",
  );
  await denied(
    () =>
      rc("approve", { expectedVersion: 1, sourceVerified: true }, 1, valid.id),
    "SYNTHETIC_AUDIT_FAILURE",
  );
  check(
    (await db.query(
      "select count(*)::int n from private.finance_bank_matches where id=$1",
      [valid.id],
    )).rows[0].n === 0,
    "audit failure rolls back approved match",
  );
  await db.exec("drop trigger fail_rc on private.finance_bank_events");
  await rc(
    "approve",
    { expectedVersion: 1, sourceVerified: true },
    1,
    valid.id,
  );
  check(
    (await rc("detail", {}, 1, valid.id)).target.lineReference === "IN",
    "checker sees exact proposed line/effect outside paging",
  );
  const conflicting = await rc("match", {
    batchId: batch.id,
    lineId: detail.lines[0].id,
    effectId: effects.find((x) => x.sourceRef === "IN").id,
    reason: "Already matched",
  });
  await denied(
    () =>
      rc(
        "approve",
        { expectedVersion: 1, sourceVerified: true },
        1,
        conflicting.id,
      ),
    "FINANCE_MATCH_CONFLICT",
  );
  const noIdLines = [
    line(1, "", "credit", "1.00", "Same"),
    line(2, "", "credit", "1.00", "Same"),
  ];
  const noIdRaw =
    "external_id,book_date,value_date,direction,amount,currency,reference\n" +
    noIdLines.map((x) =>
      [
        x.externalId,
        x.bookDate,
        x.valueDate,
        x.direction,
        x.amount,
        x.currency,
        x.reference,
      ].join(",")
    ).join("\n");
  const possible = {
    ...payload,
    statementRef: "LEGIT-SAME",
    csv: noIdRaw,
    lines: noIdLines,
    closing: "1002",
  };
  const without = await rc("upload", possible);
  await rc("submit", { expectedVersion: 1 }, 3, without.id);
  await denied(
    () =>
      rc(
        "approve",
        { expectedVersion: 2, sourceVerified: true },
        1,
        without.id,
      ),
    "FINANCE_DUPLICATE_STATEMENT",
  );
  const reviewed = await rc("upload", {
    ...possible,
    distinctRows: [1, 2],
    duplicateReason: "Two genuine separate receipts verified",
  });
  await rc("submit", { expectedVersion: 1 }, 3, reviewed.id);
  await rc(
    "approve",
    { expectedVersion: 2, sourceVerified: true },
    1,
    reviewed.id,
  );
  check(
    (await rc("detail", {}, 3, reviewed.id)).lines.length === 2,
    "distinct genuine duplicate-looking occurrences retained",
  );
  check(
    (await rc("detail", {}, 3, batch.id)).batch.overlappingBatches === 1,
    "overlap prevents false fully-reconciled claim",
  );
  check(
    await balance() === "1070.00",
    "duplicate review/acceptance never adds cash",
  );
  console.log(`Finance reconciliation: ${checks}/${checks} PASS`);
} finally {
  await db.close();
}
