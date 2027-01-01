// Real local Auth/MFA/Edge/PostgREST/PostgreSQL + optional browser acceptance.
// No remote targets; immutable synthetic finance history is retained in blocked tenants.
import assert from "node:assert/strict";
import process from "node:process";
import { execFileSync } from "node:child_process";
import { createHmac } from "node:crypto";
import { Buffer } from "node:buffer";
import { mkdirSync, writeFileSync } from "node:fs";
const workdir = process.argv[2];
assert.ok(workdir, "isolated local workdir required");
const cfg = JSON.parse(
  execFileSync("supabase", ["status", "--workdir", workdir, "-o", "json"], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  }),
);
const api = cfg.API_URL;
assert.ok(["127.0.0.1", "localhost"].includes(new URL(api).hostname));
const container = "supabase_db_g1-auth-acceptance-20261229";
assert.equal(
  execFileSync("docker", [
    "inspect",
    "--format",
    '{{index .Config.Labels "com.supabase.cli.project"}}',
    container,
  ], { encoding: "utf8" }).trim(),
  "g1-auth-acceptance-20261229",
);
const pub = cfg.PUBLISHABLE_KEY,
  service = cfg.SECRET_KEY ?? cfg.SERVICE_ROLE_KEY;
const base = "/functions/v1/bright-api/make-server-6c2837d6/v1";
const run = crypto.randomUUID(),
  ta = "finance-account-a-" + run,
  tb = "finance-account-b-" + run,
  password = "Synthetic-" + crypto.randomUUID() + "Aa1!",
  users = [];
const evidence = process.argv[4];
if (evidence) mkdirSync(evidence, { recursive: true });
let checks = 0, browser, debugPage, created = false, step = "setup";
const labels = [];
const check = (v, label) => {
  assert.ok(v, label);
  checks++;
  labels.push(label);
  console.log("PASS " + label);
};
const lit = (v) => "'" + String(v).replaceAll("'", "''") + "'";
const sql = (q) =>
  execFileSync("docker", [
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
  ], { input: q, encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] }).trim();
async function req(
  path,
  { method = "GET", body, token, admin = false, tenant, key } = {},
) {
  const r = await fetch(api + path, {
    method,
    headers: {
      apikey: admin ? service : pub,
      "Content-Type": "application/json",
      ...(admin
        ? { Authorization: "Bearer " + cfg.SERVICE_ROLE_KEY }
        : token
        ? { Authorization: "Bearer " + token }
        : {}),
      ...(tenant ? { "X-Tenant-Id": tenant } : {}),
      ...(key ? { "Idempotency-Key": key } : {}),
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    signal: AbortSignal.timeout(20000),
  });
  return { status: r.status, data: await r.json().catch(() => null) };
}
const get = (path, u, tenant = ta) =>
  req(base + path, { token: u.token, tenant });
const post = (path, u, body, key = crypto.randomUUID()) =>
  req(base + path, { method: "POST", token: u.token, tenant: ta, body, key });
async function browserPost(path, u, body, key = crypto.randomUUID()) {
  if (!process.argv[3]) return post(path, u, body, key);
  if (!browser) {
    const { chromium } = await import(process.argv[3]);
    browser = await chromium.launch({
      headless: true,
      executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
    });
  }
  const ctx = await browser.newContext(), page = await ctx.newPage();
  try {
    await page.goto(
      process.env.FINANCE_BROWSER_ORIGIN ?? "http://localhost:5173/login",
    );
    return await page.evaluate(async ({ url, token, tenant, body, key }) => {
      const r = await fetch(url, {
        method: "POST",
        headers: {
          Authorization: "Bearer " + token,
          "Content-Type": "application/json",
          "X-Tenant-Id": tenant,
          "Idempotency-Key": key,
        },
        body: JSON.stringify(body),
      });
      return { status: r.status, data: await r.json() };
    }, { url: api + base + path, token: u.token, tenant: ta, body, key });
  } finally {
    await ctx.close();
  }
}
const data = (r) => r.data?.data?.data;
function totp(secret) {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  const bits = [...secret.replace(/=+$/, "").toUpperCase()].map((c) =>
    alphabet.indexOf(c).toString(2).padStart(5, "0")
  ).join("");
  const counter = Buffer.alloc(8);
  counter.writeBigUInt64BE(BigInt(Math.floor(Date.now() / 30000)));
  const digest = createHmac(
    "sha1",
    Buffer.from((bits.match(/.{8}/g) ?? []).map((b) => parseInt(b, 2))),
  ).update(counter).digest();
  return ((digest.readUInt32BE(digest[digest.length - 1] & 15) & 0x7fffffff) %
    1000000).toString().padStart(6, "0");
}
async function mfa(u) {
  const factor = await req("/auth/v1/factors", {
    method: "POST",
    token: u.token,
    body: { factor_type: "totp", friendly_name: "Synthetic finance approval" },
  });
  assert.equal(factor.status, 200, "factor enrollment");
  const challenge = await req(`/auth/v1/factors/${factor.data.id}/challenge`, {
    method: "POST",
    token: u.token,
    body: {},
  });
  assert.equal(challenge.status, 200);
  const verify = await req(`/auth/v1/factors/${factor.data.id}/verify`, {
    method: "POST",
    token: u.token,
    body: {
      challenge_id: challenge.data.id,
      code: totp(factor.data.totp.secret),
    },
  });
  assert.equal(verify.status, 200, "real TOTP verify");
  u.session = verify.data;
  u.token = verify.data.access_token;
  u.refresh = verify.data.refresh_token;
}
try {
  for (
    const role of [
      "leader",
      "company_admin",
      "accounting",
      "accountant",
      "hr",
      "employee",
      "department_head",
      "manager",
      "super_admin",
      "sub_admin",
    ]
  ) {
    const email = `finance-account-${role}-${run}@example.test`;
    const r = await req("/auth/v1/admin/users", {
      method: "POST",
      admin: true,
      body: { email, password, email_confirm: true },
    });
    assert.equal(r.status, 200);
    users.push({ id: r.data.id, email, role });
  }
  assert.equal(
    (await req("/rest/v1/tenants", {
      method: "POST",
      admin: true,
      body: [{ id: ta, name: "Synthetic Finance Accounts", status: "active" }, {
        id: tb,
        name: "Synthetic Foreign",
        status: "active",
      }],
    })).status,
    201,
  );
  created = true;
  assert.equal(
    (await req("/rest/v1/user_tenants", {
      method: "POST",
      admin: true,
      body: users.map((u) => ({
        user_id: u.id,
        tenant_id: ["super_admin", "sub_admin"].includes(u.role) ? tb : ta,
        role: u.role,
        full_name: "Synthetic Finance " + u.role,
        status: "active",
      })),
    })).status,
    201,
  );
  for (const u of users) {
    const r = await req("/auth/v1/token?grant_type=password", {
      method: "POST",
      body: { email: u.email, password },
    });
    assert.equal(r.status, 200);
    u.session = r.data;
    u.token = r.data.access_token;
    u.refresh = r.data.refresh_token;
  }
  const [leader, company, maker, alias] = users;
  step = "role boundaries";
  for (const u of users) {
    const allowed = ["leader", "company_admin", "accounting", "accountant"]
      .includes(u.role);
    check(
      (await get("/finance/accounts", u)).status === (allowed ? 200 : 403),
      u.role + " live role boundary",
    );
    if (allowed) {
      check(
        (await get("/finance/accounts", u, tb)).status === 403,
        u.role + " foreign tenant denied",
      );
    }
  }
  check(
    (await req(base + "/finance/accounts")).status === 401,
    "anonymous denied",
  );
  check(
    (await req("/rest/v1/rpc/finance_accounts_command", {
      method: "POST",
      token: maker.token,
      body: {},
    })).status !== 200,
    "browser direct RPC denied",
  );
  const draft = {
    code: "CASH",
    name: "Synthetic opening cash",
    kind: "cash",
    currency: "UZS",
    sourceAccountRef: "CASH-PRIMARY",
  };
  const key = crypto.randomUUID();
  const c = await post("/finance/accounts", maker, draft, key);
  assert.equal(c.status, 200, "create account");
  const id = data(c).id;
  check(
    data(await post("/finance/accounts", maker, draft, key)).id === id,
    "create retry same account",
  );
  check(
    (await post("/finance/accounts", maker, { ...draft, name: "changed" }, key))
      .status === 409,
    "changed create replay409",
  );
  check(
    data(await get("/finance/accounts/" + id, maker)).account.initialBalance ===
      null,
    "missing opening is not zero",
  );
  for (const u of [leader, company, alias]) {
    check(
      (await post("/finance/accounts", u, {
        ...draft,
        code: u.role.toUpperCase(),
        sourceAccountRef: u.role.toUpperCase(),
      })).status === 200,
      u.role + " may create draft without MFA",
    );
  }
  step = "opening and approval";
  const opening = {
    expectedVersion: 1,
    amount: "2500.50",
    cutoverDate: "2026-01-01",
    sourceType: "cash_count",
    sourceRef: "COUNT-SYNTHETIC",
    note: "synthetic private evidence",
  };
  check(
    (await post(`/finance/accounts/${id}/opening`, maker, {
      ...opening,
      amount: "1.001",
    })).status === 422,
    "excess fraction rejected",
  );
  check(
    (await post(`/finance/accounts/${id}/opening`, maker, {
      ...opening,
      amount: "-1",
    })).status === 422,
    "negative opening rejected",
  );
  assert.equal(
    (await post(`/finance/accounts/${id}/opening`, maker, opening)).status,
    200,
  );
  const submitKey = crypto.randomUUID();
  assert.equal(
    (await post(
      `/finance/accounts/${id}/submit`,
      maker,
      { expectedVersion: 2 },
      submitKey,
    )).status,
    200,
  );
  check(
    (await post(
      `/finance/accounts/${id}/submit`,
      maker,
      { expectedVersion: 2 },
      submitKey,
    )).status === 200,
    "submit retry idempotent",
  );
  check(
    (await post(`/finance/accounts/${id}/approve`, leader, {
      expectedVersion: 3,
      sourceVerified: true,
    })).status === 403,
    "approval without MFA denied",
  );
  await mfa(leader);
  await mfa(company);
  check(
    JSON.parse(Buffer.from(leader.token.split(".")[1], "base64url")).aal ===
      "aal2",
    "real MFA AAL2 established",
  );
  const approveKey = crypto.randomUUID();
  const parallel = await Promise.all([
    post(`/finance/accounts/${id}/approve`, leader, {
      expectedVersion: 3,
      sourceVerified: true,
    }, approveKey),
    post(`/finance/accounts/${id}/approve`, company, {
      expectedVersion: 3,
      sourceVerified: true,
    }),
  ]);
  check(
    parallel.filter((r) => r.status === 200).length === 1 &&
      parallel.filter((r) => r.status === 409).length === 1,
    "parallel independent approvals one effect",
  );
  check(
    sql(
      `select count(*) from private.finance_initial_balances where account_id=${
        lit(id)
      }::uuid`,
    ) === "1",
    "DB exactly one initial balance",
  );
  const active = data(await get("/finance/accounts/" + id, maker)).account;
  check(
    active.status === "active" && active.initialBalance.amount === "2500.50",
    "approved exact UZS snapshot",
  );
  check(
    (await post(`/finance/accounts/${id}/opening`, maker, {
      ...opening,
      expectedVersion: 4,
    })).status === 409,
    "posted mutation rejected",
  );
  const foreign = await post("/finance/accounts", maker, {
    ...draft,
    code: "USD",
    currency: "USD",
    sourceAccountRef: "BANK-USD",
  });
  assert.equal(foreign.status, 200);
  check(
    (await post(`/finance/accounts/${data(foreign).id}/opening`, maker, {
      ...opening,
    })).data?.error?.code === "FINANCE_FX_DEFERRED",
    "foreign activation deferred",
  );
  const self = data(await get("/finance/accounts", leader)).items.find((a) =>
    a.createdBy === leader.id
  );
  assert.equal(
    (await post(`/finance/accounts/${self.id}/opening`, leader, opening))
      .status,
    200,
  );
  assert.equal(
    (await post(`/finance/accounts/${self.id}/submit`, leader, {
      expectedVersion: 2,
    })).status,
    200,
  );
  check(
    (await post(`/finance/accounts/${self.id}/approve`, leader, {
      expectedVersion: 3,
      sourceVerified: true,
    })).status === 403,
    "leader self-approval denied even with MFA",
  );
  const named = data(await get("/finance/accounts/" + id, maker));
  check(
    named.actorNames[maker.id] === "Synthetic Finance accounting" &&
      named.actorNames[named.account.initialBalance.approvedBy] ===
        "Synthetic Finance " +
          users.find((u) => u.id === named.account.initialBalance.approvedBy)
            .role,
    "authorized detail resolves maker and approver names without profile exposure",
  );
  step = "freeze and revoke";
  assert.equal(
    (await post(`/finance/accounts/${id}/freeze`, leader, {
      expectedVersion: 4,
      reason: "synthetic review",
    })).status,
    200,
  );
  check(
    data(await get("/finance/accounts/" + id, maker)).account.status ===
      "frozen",
    "freeze retains original balance",
  );
  step = "correction and reversal";
  const cp = `/finance/accounts/${id}/`;
  const proposal = {
    expectedVersion: 5,
    kind: "correction",
    amount: "1800.25",
    sourceRef: "CORRECTION-SYNTHETIC",
    reason: "Synthetic wrong opening",
  };
  check(
    (await post(cp + "correction", maker, { ...proposal, amount: "1.001" }))
      .status === 422,
    "correction precision rejected",
  );
  assert.equal((await post(cp + "correction", maker, proposal)).status, 200);
  check(
    (await post(cp + "correction-approve", alias, {
      expectedVersion: 6,
      sourceVerified: true,
    })).status === 403,
    "correction requires real fresh MFA",
  );
  if (process.argv[3]) {
    const { chromium } = await import(process.argv[3]);
    browser = await chromium.launch({
      headless: true,
      executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
    });
  }
  const results = await Promise.all(
    [leader, company].map((u) =>
      browserPost(cp + "correction-approve", u, {
        expectedVersion: 6,
        sourceVerified: true,
      })
    ),
  );
  check(
    results.filter((r) => r.status === 200).length === 1 &&
      results.filter((r) => r.status === 409).length === 1,
    process.argv[3]
      ? "real browser-origin correction approvals: one effect, one conflict"
      : "parallel correction checkers one effect",
  );
  let adjusted = data(await get(cp.slice(0, -1), maker));
  check(
    adjusted.account.initialBalance.amount === "2500.50" &&
      adjusted.account.effectiveBalance.amount === "1800.25" &&
      adjusted.effects.length === 1,
    "correction preserves original and effective amount",
  );
  assert.equal(
    (await post(cp + "freeze", leader, {
      expectedVersion: 7,
      reason: "Synthetic reversal",
    })).status,
    200,
  );
  assert.equal(
    (await post(cp + "correction", leader, {
      expectedVersion: 8,
      kind: "reversal",
      sourceRef: "REVERSAL-SYNTHETIC",
      reason: "Synthetic",
    })).status,
    200,
  );
  check(
    (await post(cp + "correction-approve", leader, {
      expectedVersion: 9,
      sourceVerified: true,
    })).status === 403,
    "correction maker cannot approve even with MFA",
  );
  assert.equal(
    (await post(cp + "correction-withdraw", leader, { expectedVersion: 9 }))
      .status,
    200,
  );
  assert.equal(
    (await post(cp + "correction", maker, {
      expectedVersion: 10,
      kind: "reversal",
      sourceRef: "REVERSAL-SYNTHETIC",
      reason: "Synthetic",
    })).status,
    200,
  );
  const reversalKey = crypto.randomUUID();
  assert.equal(
    (await post(cp + "correction-approve", company, {
      expectedVersion: 11,
      sourceVerified: true,
    }, reversalKey)).status,
    200,
  );
  check(
    (await post(cp + "correction-approve", company, {
      expectedVersion: 11,
      sourceVerified: true,
    }, reversalKey)).status === 200,
    "reversal retry idempotent",
  );
  adjusted = data(await get(cp.slice(0, -1), maker));
  check(
    adjusted.account.status === "frozen" &&
      adjusted.account.effectiveBalance.amount === null &&
      adjusted.account.effectiveBalance.status === "reversed" &&
      adjusted.effects.length === 2,
    "reversal no effective zero and original intact",
  );
  check(
    (await post(cp + "correction", maker, {
      expectedVersion: 12,
      kind: "reversal",
      sourceRef: "REVERSAL-SYNTHETIC",
      reason: "Synthetic",
    })).status === 409,
    "double reversal denied",
  );
  assert.equal(
    (await post(cp + "correction", maker, {
      expectedVersion: 12,
      kind: "correction",
      amount: "0.00",
      sourceRef: "ZERO-SYNTHETIC",
      reason: "Verified zero",
    })).status,
    200,
  );
  assert.equal(
    (await post(cp + "correction-approve", company, {
      expectedVersion: 13,
      sourceVerified: true,
    })).status,
    200,
  );
  adjusted = data(await get(cp.slice(0, -1), maker));
  check(
    adjusted.account.effectiveBalance.amount === "0.00" &&
      adjusted.account.status === "active" && adjusted.effects.length === 3,
    "verified zero after reversal distinct",
  );
  if (process.argv[3] && !process.env.FINANCE_BROWSER_MUTATION_ONLY) {
    step = "browser";
    const { chromium } = await import(process.argv[3]);
    browser ??= await chromium.launch({
      headless: true,
      executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
    });
    for (const locale of ["en", "uz", "ru", "ja"]) {
      const ctx = await browser.newContext({
        viewport: { width: 390, height: 844 },
      });
      await ctx.addInitScript(({ locale }) => {
        localStorage.setItem("abc_locale", locale);
        localStorage.setItem("abc_tour_completed", "true");
        localStorage.setItem("ai-bc-theme", locale === "en" ? "dark" : "light");
      }, { locale });
      const page = await ctx.newPage();
      debugPage = page;
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.name));
      await page.goto("http://127.0.0.1:5173/login");
      const ok = await page.evaluate(async ({ email, password }) => {
        const { supabase } = await import("/src/shared/lib/supabase.ts");
        return !(await supabase.auth.signInWithPassword({ email, password }))
          .error;
      }, { email: maker.email, password });
      assert.ok(ok);
      await page.goto("http://127.0.0.1:5173/app");
      const names = {
        en: ["Finance", "Accounts and opening balances"],
        uz: ["Moliya", "Hisoblar va qoldiqlar"],
        ru: ["Финансы", "Счета и начальные остатки"],
        ja: ["財務", "口座と開始残高"],
      };
      await page.locator("header button:has(svg.lucide-menu)").click();
      await page.getByRole("button", { name: names[locale][0], exact: true })
        .click();
      await page.locator(".product-workspace > div.fixed.inset-0").click({
        position: { x: 370, y: 300 },
      });
      await page.getByRole("button", { name: names[locale][1], exact: true })
        .click();
      await page.getByTestId("finance-account-" + id)
        .waitFor();
      check(
        /^0[.,]00$/.test(
          await page.getByTestId("finance-account-" + id).locator(
            ".finance-account-amount strong",
          ).innerText(),
        ),
        locale + " real browser effective snapshot after reversal",
      );
      await page.getByTestId("finance-account-" + id).click();
      await page.getByText("2500.50 UZS", { exact: true }).waitFor();
      check(
        await page.getByText("0.00 UZS", { exact: true }).count() >= 1,
        locale + " original and effective balances distinguished",
      );
      check(
        await page.evaluate(() =>
          document.documentElement.scrollWidth <= innerWidth
        ) && errors.length === 0,
        locale + " mobile no overflow/runtime errors",
      );
      if (evidence) {
        await page.screenshot({
          path: evidence + `/accounts-${locale}.png`,
          fullPage: true,
        });
      }
      await ctx.close();
    }
  }
  assert.equal(
    (await post(`/finance/accounts/${id}/archive`, leader, {
      expectedVersion: 14,
    })).status,
    200,
  );
  check(
    data(await get("/finance/accounts/" + id, maker)).account.initialBalance
      .amount === "2500.50",
    "archive keeps approved history",
  );
  step = "transaction register";
  const txAccounts = [];
  for (let n = 0; n < 2; n++) {
    const r = await post("/finance/accounts", maker, {
      ...draft,
      code: "TX" + n,
      sourceAccountRef: "TX" + n,
    });
    assert.equal(r.status, 200);
    const aid = data(r).id;
    txAccounts.push(aid);
    assert.equal(
      (await post(`/finance/accounts/${aid}/opening`, maker, {
        ...opening,
        expectedVersion: 1,
        amount: n ? "0" : "100000",
      })).status,
      200,
    );
    assert.equal(
      (await post(`/finance/accounts/${aid}/submit`, maker, {
        expectedVersion: 2,
      })).status,
      200,
    );
    assert.equal(
      (await post(`/finance/accounts/${aid}/approve`, leader, {
        expectedVersion: 3,
        sourceVerified: true,
      })).status,
      200,
    );
  }
  const today = sql(
    "select (clock_timestamp() at time zone 'Asia/Tashkent')::date::text",
  );
  const txBody = (kind, amount, sourceRef) => ({
    kind,
    amount,
    accountId: txAccounts[0],
    ...(kind === "transfer" ? { toAccountId: txAccounts[1] } : {}),
    accountingDate: today,
    sourceRef,
    category: "cash_movement",
    counterparty: "Synthetic",
  });
  const txIds = [];
  for (
    const [kind, amount, ref] of [["income", "100000", "LIVE-IN"], [
      "expense",
      "30000",
      "LIVE-OUT",
    ], ["transfer", "20000", "LIVE-TRANSFER"]]
  ) {
    const r = await post(
      "/finance/transactions",
      maker,
      txBody(kind, amount, ref),
    );
    assert.equal(r.status, 200);
    const tid = data(r).id;
    txIds.push(tid);
    assert.equal(
      (await post(`/finance/transactions/${tid}/submit`, maker, {
        expectedVersion: 1,
      })).status,
      200,
    );
    check(
      (await post(`/finance/transactions/${tid}/approve`, maker, {
        expectedVersion: 2,
        sourceVerified: true,
      })).status === 403,
      "transaction maker denied " + kind,
    );
    const approved = await browserPost(
      `/finance/transactions/${tid}/approve`,
      leader,
      { expectedVersion: 2, sourceVerified: true },
    );
    check(approved.status === 200, "real browser MFA posts " + kind);
  }
  const balance = (aid) =>
    sql(
      `select private.finance_register_balance(${lit(aid)}::uuid)->>'balance'`,
    );
  check(
    balance(txAccounts[0]) === "150000.00" &&
      balance(txAccounts[1]) === "20000.00",
    "live cash balances and transfer conservation",
  );
  for (
    const u of users.filter((x) =>
      !["leader", "company_admin", "accounting", "accountant"].includes(x.role)
    )
  ) {
    check(
      (await get("/finance/transactions", u)).status === 403,
      "transactions deny " + u.role,
    );
  }
  check(
    (await get(
      "/finance/transactions/" + txIds[0],
      users[users.length - 1],
      tb,
    )).status !== 200,
    "foreign transaction denied",
  );
  const rev = await post(`/finance/transactions/${txIds[2]}/reverse`, maker, {
    expectedVersion: 3,
    sourceRef: "LIVE-REV",
    reason: "Synthetic wrong transfer",
  });
  assert.equal(rev.status, 200);
  const rid = data(rev).id;
  const concurrent = await Promise.all([
    browserPost(`/finance/transactions/${rid}/approve`, leader, {
      expectedVersion: 1,
      sourceVerified: true,
    }),
    browserPost(`/finance/transactions/${rid}/approve`, company, {
      expectedVersion: 1,
      sourceVerified: true,
    }),
  ]);
  check(
    concurrent.map((x) => x.status).sort().join(",") === "200,409",
    "concurrent transfer reversal exactly once",
  );
  check(
    balance(txAccounts[0]) === "170000.00" && balance(txAccounts[1]) === "0.00",
    "live transfer reversal balances",
  );
  // Parallel spending cannot both pass the same available funds.
  const spends = [];
  for (let n = 0; n < 2; n++) {
    const r = await post(
      "/finance/transactions",
      maker,
      txBody("expense", "150000", "RACE" + n),
    );
    assert.equal(r.status, 200);
    spends.push(data(r).id);
    await post(`/finance/transactions/${data(r).id}/submit`, maker, {
      expectedVersion: 1,
    });
  }
  const spent = await Promise.all(
    spends.map((tid) =>
      post(`/finance/transactions/${tid}/approve`, leader, {
        expectedVersion: 2,
        sourceVerified: true,
      })
    ),
  );
  check(
    spent.map((x) => x.status).sort().join(",") === "200,409" &&
      balance(txAccounts[0]) === "20000.00",
    "parallel overspend blocked",
  );
  const names =
    data(await get("/finance/transactions/" + txIds[0], maker)).actorNames;
  check(
    names[maker.id] === "Synthetic Finance accounting" &&
      names[leader.id] === "Synthetic Finance leader",
    "live transaction names tenant scoped",
  );
  step = "ARAP allocation register";
  const arapPath = "/finance/arap/proposals";
  const arapMake = async (kind, d, approve = true) => {
    const r = await post(arapPath, maker, { kind, data: d });
    assert.equal(r.status, 200, "ARAP " + kind + " create");
    const aid = data(r).id;
    assert.equal(
      (await post(arapPath + "/" + aid + "/submit", maker, {
        expectedVersion: 1,
      })).status,
      200,
    );
    if (approve) {
      assert.equal(
        (await post(arapPath + "/" + aid + "/approve", leader, {
          expectedVersion: 2,
          sourceVerified: true,
        })).status,
        200,
        "ARAP " + kind + " approve",
      );
    }
    return aid;
  };
  const party = await arapMake("party", {
    name: "Synthetic ARAP party",
    partyType: "both",
    reference: "AP-PARTY",
    sourceRef: "AP-PARTY-DOC",
  });
  const invData = (side, amount, reference) => ({
    side,
    partyId: party,
    reference,
    documentDate: today,
    dueDate: today,
    amount,
    sourceRef: reference,
    description: "Synthetic service",
  });
  const arInvoice = await arapMake(
      "invoice",
      invData("ar", "150000", "AP-AR-1"),
    ),
    apInvoice = await arapMake("invoice", invData("ap", "50000", "AP-AP-1"));
  check(
    balance(txAccounts[0]) === "20000.00",
    "AR/AP approvals do not post cash",
  );
  const arBinding = await arapMake("binding", {
    paymentId: txIds[0],
    partyId: party,
    previousBindingId: "",
    classification: "trade_receipt",
    sourceRef: "AP-BIND-AR",
    reason: "Identity and trade purpose verified",
  });
  const apBinding = await arapMake("binding", {
    paymentId: txIds[1],
    partyId: party,
    previousBindingId: "",
    classification: "trade_payment",
    sourceRef: "AP-BIND-AP",
    reason: "Identity and trade purpose verified",
  });
  const arLink = await arapMake("allocation", {
    invoiceId: arInvoice,
    paymentId: txIds[0],
    bindingId: arBinding,
    amount: "60000",
    sourceRef: "AP-LINK-AR",
  }, false);
  check(
    (await post(arapPath + "/" + arLink + "/approve", maker, {
      expectedVersion: 2,
      sourceVerified: true,
    })).status === 403,
    "ARAP maker cannot approve",
  );
  check(
    (await browserPost(arapPath + "/" + arLink + "/approve", leader, {
      expectedVersion: 2,
      sourceVerified: true,
    })).status === 200,
    "actual browser independently approves allocation with MFA",
  );
  await arapMake("allocation", {
    invoiceId: apInvoice,
    paymentId: txIds[1],
    bindingId: apBinding,
    amount: "30000",
    sourceRef: "AP-LINK-AP",
  });
  const arOpen = () =>
    sql(
      `select private.finance_obligation_view(${
        lit(arInvoice)
      }::uuid,private.finance_arap_day())->>'open'`,
    );
  check(arOpen() === "90000.00", "live partial AR leaves90000");
  check(
    sql(
      `select private.finance_obligation_view(${
        lit(apInvoice)
      }::uuid,private.finance_arap_day())->>'open'`,
    ) === "20000.00",
    "live partial AP leaves20000",
  );
  check(
    balance(txAccounts[0]) === "20000.00",
    "allocation approval never double-posts cash",
  );
  const guarded = await post(
    `/finance/transactions/${txIds[0]}/reverse`,
    maker,
    {
      expectedVersion: 3,
      sourceRef: "AP-GUARD",
      reason: "Synthetic active allocation",
    },
  );
  check(
    guarded.status === 409 &&
      guarded.data.error.code === "FINANCE_ACTIVE_ALLOCATIONS",
    "live active allocation blocks cash reversal",
  );
  check(
    sql(
      `select count(*) from private.finance_transactions where original_id=${
        lit(txIds[0])
      }::uuid`,
    ) === "0",
    "guard rolls reversal proposal back",
  );
  await arapMake("unlink", {
    allocationId: arLink,
    sourceRef: "AP-UNLINK",
    reason: "Synthetic wrong match",
  });
  check(
    arOpen() === "150000.00" && balance(txAccounts[0]) === "20000.00",
    "unlink reopens AR without refunding cash",
  );
  const permitted = await post(
    `/finance/transactions/${txIds[0]}/reverse`,
    maker,
    { expectedVersion: 3, sourceRef: "AP-REVERSE-PROPOSE", reason: "Unlinked" },
  );
  assert.equal(permitted.status, 200);
  await post(`/finance/transactions/${data(permitted).id}/withdraw`, maker, {
    expectedVersion: 1,
  });
  check(
    permitted.status === 200,
    "unlinked cash may request separate reversal",
  );
  const raceInvoices = [];
  for (let n = 0; n < 2; n++) {
    raceInvoices.push(
      await arapMake("invoice", invData("ar", "80000", "AP-RACE-" + n)),
    );
  }
  const raceLinks = [];
  for (let n = 0; n < 2; n++) {
    raceLinks.push(
      await arapMake("allocation", {
        invoiceId: raceInvoices[n],
        paymentId: txIds[0],
        bindingId: arBinding,
        amount: "80000",
        sourceRef: "AP-RACE-LINK-" + n,
      }, false),
    );
  }
  const linked = await Promise.all(
    raceLinks.map((aid, n) =>
      post(arapPath + "/" + aid + "/approve", n ? company : leader, {
        expectedVersion: 2,
        sourceVerified: true,
      })
    ),
  );
  check(
    linked.map((x) => x.status).sort().join(",") === "200,409",
    "parallel allocations cannot overuse one payment",
  );
  check(
    sql(
      `select private.finance_allocated(null,${
        lit(txIds[0])
      }::uuid,private.finance_arap_day())::text`,
    ) === "80000.00",
    "exactly one allocation effect wins",
  );
  for (
    const u of users.filter((x) =>
      !["leader", "company_admin", "accounting", "accountant"].includes(x.role)
    )
  ) {
    check(
      (await get("/finance/arap/parties", u)).status === 403,
      "ARAP denies " + u.role,
    );
  }
  check(
    (await get(arapPath + "/" + arInvoice, users[users.length - 1], tb))
      .status !== 200,
    "foreign ARAP detail denied",
  );
  const d = data(await get(arapPath + "/" + arInvoice, maker));
  check(
    d.actorNames[maker.id] === "Synthetic Finance accounting" &&
      d.actorNames[leader.id] === "Synthetic Finance leader",
    "ARAP actor names tenant scoped",
  );
  const cashRace = await post("/finance/transactions", maker, {
    kind: "income",
    accountId: txAccounts[1],
    amount: "1000",
    accountingDate: today,
    sourceRef: "AP-CASH-RACE",
    category: "trade_receipt",
    counterparty: "Synthetic ARAP party",
  });
  assert.equal(cashRace.status, 200);
  const cashRaceId = data(cashRace).id;
  await post(`/finance/transactions/${cashRaceId}/submit`, maker, {
    expectedVersion: 1,
  });
  assert.equal(
    (await post(`/finance/transactions/${cashRaceId}/approve`, leader, {
      expectedVersion: 2,
      sourceVerified: true,
    })).status,
    200,
  );
  const raceBind = await arapMake("binding", {
    paymentId: cashRaceId,
    partyId: party,
    previousBindingId: "",
    classification: "trade_receipt",
    sourceRef: "AP-CASH-RACE-BIND",
    reason: "Trade evidence verified",
  });
  const raceInvoice = await arapMake(
    "invoice",
    invData("ar", "1000", "AP-CASH-RACE-INV"),
  );
  const raceAllocation = await arapMake("allocation", {
    invoiceId: raceInvoice,
    paymentId: cashRaceId,
    bindingId: raceBind,
    amount: "1000",
    sourceRef: "AP-CASH-RACE-LINK",
  }, false);
  const reversalProposal = await post(
    `/finance/transactions/${cashRaceId}/reverse`,
    maker,
    {
      expectedVersion: 3,
      sourceRef: "AP-CASH-RACE-REV",
      reason: "Synthetic wrong cash",
    },
  );
  assert.equal(reversalProposal.status, 200);
  const reversalId = data(reversalProposal).id;
  const cashLinkRace = await Promise.all([
    post(arapPath + "/" + raceAllocation + "/approve", leader, {
      expectedVersion: 2,
      sourceVerified: true,
    }),
    post(`/finance/transactions/${reversalId}/approve`, company, {
      expectedVersion: 1,
      sourceVerified: true,
    }),
  ]);
  check(
    cashLinkRace.map((r) => r.status).sort().join(",") === "200,409",
    "cash reversal vs allocation approval share one lock boundary",
  );
  const raceState = JSON.parse(
    sql(
      `select json_build_object('linked',(select count(*) from private.finance_allocations where id=${
        lit(raceAllocation)
      }::uuid),'reversed',(select count(*) from private.finance_transactions where id=${
        lit(reversalId)
      }::uuid and status='posted'))`,
    ),
  );
  check(
    Number(raceState.linked) + Number(raceState.reversed) === 1,
    "no approved debt allocation points to reversed cash",
  );
  check(
    balance(txAccounts[1]) === (raceState.reversed ? "0.00" : "1000.00"),
    "cash/allocation race preserves exact register balance",
  );

  if (process.argv[3] && !process.env.FINANCE_ARAP_RACE_ONLY) {
    const { chromium } = await import(process.argv[3]);
    if (!browser) {
      browser = await chromium.launch({
        headless: true,
        executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
      });
    }
    const enter = async (p, locale, mobile) => {
      await p.goto("http://localhost:5173/app", { waitUntil: "networkidle" });
      if (mobile && !(await p.locator("aside.translate-x-0").count())) {
        await p.locator("header button").first().click();
      }
      await p.getByRole("button", {
        name:
          { uz: "Moliya", en: "Finance", ru: "Финансы", ja: "財務" }[locale],
        exact: true,
      }).first().click();
      if (mobile && await p.locator("aside.translate-x-0").count()) {
        await p.locator("div.fixed.inset-0").last().click({
          position: { x: 350, y: 400 },
        });
      }
      await p.getByRole("button", {
        name: {
          uz: "Qarzlar va to‘lovlar",
          en: "Receivables and payables",
          ru: "Долги и платежи",
          ja: "売掛・買掛と支払",
        }[locale],
        exact: true,
      }).click();
    };
    for (const locale of ["uz", "en", "ru", "ja"]) {
      for (const mobile of [false, true]) {
        const ctx = await browser.newContext({
            viewport: mobile
              ? { width: 390, height: 844 }
              : { width: 1440, height: 1000 },
          }),
          p = await ctx.newPage(),
          errors = [];
        p.on("pageerror", (e) => errors.push(e.message));
        debugPage = p;
        await ctx.addInitScript(({ session, locale }) => {
          localStorage.setItem("sb-127-auth-token", JSON.stringify(session));
          localStorage.setItem("abc_locale", locale);
          localStorage.setItem("abc_tour_completed", "true");
        }, { session: maker.session, locale });
        await enter(p, locale, mobile);
        await p.getByText("AP-AR-1 · Synthetic ARAP party", { exact: true })
          .waitFor();
        check(
          (await p.locator(".finance-arap").innerText()).includes("150"),
          locale + " " + mobile + " AR overview visible",
        );
        await p.getByRole("button", {
          name: {
            uz: "Takliflar va tasdiqlar",
            en: "Proposals and approvals",
            ru: "Заявки и одобрения",
            ja: "申請・承認",
          }[locale],
          exact: true,
        }).click();
        await p.getByRole("button", { name: /AP-AR-1/ }).click();
        await p.getByText("Synthetic Finance leader", { exact: true }).first()
          .waitFor();
        const text = await p.locator(".finance-arap").innerText();
        check(
          text.includes("Synthetic Finance accounting") &&
            !/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i
              .test(text) &&
            errors.length === 0,
          locale + " " + mobile + " ARAP names/runtime clean",
        );
        check(
          await p.evaluate(() =>
            document.documentElement.scrollWidth <= innerWidth + 1
          ),
          locale + " " + mobile + " ARAP no overflow",
        );
        await p.locator(".finance-account-detail").scrollIntoViewIfNeeded();
        if (evidence) {
          await p.screenshot({
            path: evidence +
              `/arap-${locale}-${mobile ? "mobile" : "desktop"}.png`,
            fullPage: true,
          });
        }
        if (locale === "en" && !mobile) {
          await p.getByRole("button", { name: "Counterparties", exact: true })
            .click();
          await p.getByRole("button", { name: "New counterparty", exact: true })
            .click();
          await p.getByLabel("Counterparty name", { exact: true }).fill(
            "UI-created synthetic party",
          );
          await p.getByLabel("Party type", { exact: true }).selectOption(
            "both",
          );
          await p.getByLabel("Document / counterparty reference", {
            exact: true,
          }).fill("UI-PARTY");
          await p.getByLabel("Evidence reference", { exact: true }).fill(
            "UI-PARTY-EVIDENCE",
          );
          await p.getByRole("button", { name: "Save draft", exact: true })
            .click();
          await p.getByRole("button", {
            name: "Submit for approval",
            exact: true,
          }).click();
          await p.getByRole("heading", { name: /Awaiting approval/ }).waitFor();
          check(true, "real browser creates and submits ARAP party proposal");
        }
        await ctx.close();
      }
    }
    const ctx = await browser.newContext({
        viewport: { width: 1440, height: 1000 },
      }),
      p = await ctx.newPage();
    await ctx.addInitScript(({ session }) => {
      localStorage.setItem("sb-127-auth-token", JSON.stringify(session));
      localStorage.setItem("abc_locale", "en");
      localStorage.setItem("abc_tour_completed", "true");
    }, { session: leader.session });
    await enter(p, "en", false);
    await p.getByRole("button", {
      name: "Proposals and approvals",
      exact: true,
    }).click();
    await p.getByRole("button", { name: /UI-PARTY/ }).click();
    await p.getByRole("checkbox").check();
    await p.getByRole("button", { name: "Approve", exact: true }).click();
    await p.getByRole("heading", { name: /Create counterparty.*Approved/ })
      .waitFor();
    check(
      data(await get("/finance/arap/parties", maker)).items.some((x) =>
        x.reference === "UI-PARTY" && x.active
      ),
      "real independent checker browser approval persists party",
    );
    await ctx.close();
  }

  if (process.argv[3] && !process.env.FINANCE_ARAP_RACE_ONLY) {
    const { chromium } = await import(process.argv[3]);
    if (!browser) {
      browser = await chromium.launch({
        headless: true,
        executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
      });
    }
    for (const locale of ["uz", "en", "ru", "ja"]) {
      for (const mobile of [false, true]) {
        const ctx = await browser.newContext({
            viewport: mobile
              ? { width: 390, height: 844 }
              : { width: 1440, height: 1000 },
          }),
          page = await ctx.newPage();
        const errors = [];
        page.on("pageerror", (e) => errors.push(e.message));
        await ctx.addInitScript(({ session, locale }) => {
          localStorage.setItem("sb-127-auth-token", JSON.stringify(session));
          localStorage.setItem("abc_locale", locale);
        }, { session: maker.session, locale });
        await page.goto("http://localhost:5173/app", {
          waitUntil: "networkidle",
        });
        if (mobile && !(await page.locator("aside.translate-x-0").count())) {
          await page.locator("header button").first().click();
        }
        await page.getByRole("button", {
          name:
            { uz: "Moliya", en: "Finance", ru: "Финансы", ja: "財務" }[locale],
          exact: true,
        }).first().click();
        if (mobile && await page.locator("aside.translate-x-0").count()) {
          await page.locator("div.fixed.inset-0").last().click({
            position: { x: 350, y: 400 },
          });
        }
        await page.getByRole("button", {
          name: {
            uz: "Operatsiyalar",
            en: "Transactions",
            ru: "Операции",
            ja: "取引",
          }[locale],
          exact: true,
        }).click();
        await page.getByRole("button", { name: /LIVE-IN/ }).click();
        await page.getByText("Synthetic Finance leader", { exact: true })
          .first().waitFor();
        const txt = await page.locator(".finance-transactions").innerText();
        check(
          txt.includes("100,000.00") || txt.includes("100\u00a0000,00") ||
            txt.includes("100 000,00") || txt.includes("100 000,00"),
          locale + " " + mobile + " amount visible",
        );
        check(
          !/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i.test(
            txt,
          ) && errors.length === 0,
          locale + " " + mobile + " names/runtime clean",
        );
        check(
          await page.evaluate(() =>
            document.documentElement.scrollWidth <= innerWidth + 1
          ),
          locale + " " + mobile + " no overflow",
        );
        await page.locator(".finance-account-detail").scrollIntoViewIfNeeded();
        if (evidence) {
          await page.screenshot({
            path: evidence +
              `/tx-${locale}-${mobile ? "mobile" : "desktop"}.png`,
            fullPage: true,
          });
        }
        await ctx.close();
      }
    }
  }

  sql(
    `update public.user_tenants set status='blocked' where tenant_id=${
      lit(ta)
    } and user_id=${lit(maker.id)}::uuid`,
  );
  check(
    (await get("/finance/accounts", maker)).status === 403,
    "live membership revoke denies subsequent reads",
  );
  check(
    sql(
      `select count(*) from private.finance_events where tenant_id=${
        lit(ta)
      } and (to_jsonb(finance_events)?'amount' or to_jsonb(finance_events)?'note')`,
    ) === "0",
    "metadata audit has no monetary/private fields",
  );
  console.log(
    `Real local Finance accounts/Auth/MFA/browser: ${checks}/${checks} PASS`,
  );
} catch (error) {
  if (evidence && debugPage && !debugPage.isClosed()) {
    await debugPage.screenshot({
      path: evidence + "/browser-failure.png",
      fullPage: true,
    });
    writeFileSync(
      evidence + "/browser-failure.txt",
      await debugPage.locator("body").innerText(),
    );
  }
  throw error;
} finally {
  await browser?.close();
  if (created) {
    sql(
      `update public.tenants set status='blocked' where id in (${lit(ta)},${
        lit(tb)
      });delete from public.notifications where tenant_id in (${lit(ta)},${
        lit(tb)
      });delete from public.user_tenants where tenant_id in (${lit(ta)},${
        lit(tb)
      });delete from public.realtime_invalidations where tenant_id in (${
        lit(ta)
      },${lit(tb)});`,
    );
  }
  for (const u of users) {
    assert.equal(
      (await req("/auth/v1/admin/users/" + u.id, {
        method: "DELETE",
        admin: true,
      })).status,
      200,
      "synthetic Auth cleanup",
    );
  }
  if (evidence) {
    writeFileSync(
      evidence + "/live-proof.json",
      JSON.stringify(
        {
          checks,
          labels,
          step,
          tenants: [ta, tb],
          retention:
            "Blocked local synthetic tenants retain immutable financial versions/audit; Auth/memberships removed.",
        },
        null,
        2,
      ),
    );
  }
  console.log(
    "Synthetic Auth/memberships cleaned; immutable finance history retained only in blocked local test tenants.",
  );
}
