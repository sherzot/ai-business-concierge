// Local-only real Auth/MFA/Edge/browser acceptance. Never targets hosted Supabase.
import assert from "node:assert/strict";
import process from "node:process";
import { Buffer } from "node:buffer";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { createHmac } from "node:crypto";
if (!process.argv[2] || !process.argv[3]) {
  throw Error(
    "Usage: node finance_reconciliation.test.mjs LOCAL_SUPABASE_WORKDIR PLAYWRIGHT_MODULE",
  );
}
const { chromium } = await import(process.argv[3]);
const dir = process.env.FINANCE_EVIDENCE_DIR ??
    mkdtempSync(tmpdir() + "/finance-reconciliation-"),
  url = "http://127.0.0.1:54321",
  site = "http://localhost:5173",
  edge = "/functions/v1/bright-api/make-server-6c2837d6/v1";
mkdirSync(dir, { recursive: true, mode: 0o700 });
const local = JSON.parse(
  execFileSync("supabase", [
    "status",
    "--workdir",
    process.argv[2],
    "-o",
    "json",
  ], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }),
);
const service = local.SERVICE_ROLE_KEY, pub = local.ANON_KEY;
assert(service && pub && local.API_URL === url);
const run = crypto.randomUUID(),
  tenant = "smoke-finance-rc-" + run,
  foreign = "smoke-finance-foreign-" + run,
  password = "Synthetic-" + crypto.randomUUID() + "Aa1!",
  users = [];
let browser, created = false, checks = 0;
const labels = [];
function check(v, label) {
  assert.ok(v, label);
  checks++;
  labels.push(label);
  console.log("PASS " + label);
}
async function req(
  path,
  { method = "GET", body, token, admin = false, scope = tenant, key } = {},
) {
  const r = await fetch(url + path, {
    method,
    headers: {
      apikey: admin ? service : pub,
      Authorization: "Bearer " + (admin ? service : token ?? pub),
      "Content-Type": "application/json",
      "X-Tenant-Id": scope,
      ...(key ? { "Idempotency-Key": key } : {}),
    },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    signal: AbortSignal.timeout(25000),
  });
  return { status: r.status, data: await r.json().catch(() => null) };
}
const post = (path, user, body, key = crypto.randomUUID(), scope = tenant) =>
  req(edge + path, { method: "POST", token: user.token, body, key, scope });
const get = (path, user, scope = tenant) =>
  req(edge + path, { token: user.token, scope });
const data = (r) => r.data?.data?.data;
function totp(secret) {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567",
    bits = [...secret.toUpperCase().replace(/=+$/, "")].map((c) =>
      alphabet.indexOf(c).toString(2).padStart(5, "0")
    ).join("");
  const ctr = Buffer.alloc(8);
  ctr.writeBigUInt64BE(BigInt(Math.floor(Date.now() / 30000)));
  const h = createHmac(
    "sha1",
    Buffer.from((bits.match(/.{8}/g) ?? []).map((x) => parseInt(x, 2))),
  ).update(ctr).digest();
  return String((h.readUInt32BE(h[h.length - 1] & 15) & 0x7fffffff) % 1000000)
    .padStart(6, "0");
}
async function browserPost(path, u, body, key = crypto.randomUUID()) {
  const ctx = await browser.newContext(), p = await ctx.newPage();
  try {
    await p.goto(site + "/login");
    return await p.evaluate(async ({ url, token, scope, body, key }) => {
      const r = await fetch(url, {
        method: "POST",
        headers: {
          Authorization: "Bearer " + token,
          "Content-Type": "application/json",
          "X-Tenant-Id": scope,
          "Idempotency-Key": key,
        },
        body: JSON.stringify(body),
      });
      return { status: r.status, data: await r.json() };
    }, { url: url + edge + path, token: u.token, scope: tenant, body, key });
  } finally {
    await ctx.close();
  }
}
async function mustPost(path, u, p) {
  const r = await post(path, u, p);
  assert.equal(r.status, 200, path + " HTTP" + r.status);
  return data(r);
}
try {
  check((await req(edge + "/health")).status === 200, "Edge health");
  check(
    (await req(edge + "/finance/transactions")).status === 401,
    "anonymous transaction deny",
  );
  for (const role of ["accounting", "leader", "employee"]) {
    const email = `tx-smoke-${role}-${run}@example.test`;
    const r = await req("/auth/v1/admin/users", {
      method: "POST",
      admin: true,
      body: { email, password, email_confirm: true },
    });
    assert.equal(r.status, 200);
    users.push({ id: r.data.id, email, role });
  }
  const made = await req("/rest/v1/tenants", {
    method: "POST",
    admin: true,
    body: [{
      id: tenant,
      name: "SMOKE — Finance transactions",
      status: "active",
    }, { id: foreign, name: "SMOKE — Foreign isolation", status: "active" }],
  });
  assert.equal(made.status, 201);
  created = true;
  const memberships = users.map((u) => ({
    tenant_id: tenant,
    user_id: u.id,
    role: u.role,
    status: "active",
    full_name: "SMOKE " + u.role,
  }));
  memberships.push({
    tenant_id: foreign,
    user_id: users[1].id,
    role: "leader",
    status: "active",
    full_name: "SMOKE Foreign leader",
  });
  assert.equal(
    (await req("/rest/v1/user_tenants", {
      method: "POST",
      admin: true,
      body: memberships,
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
  }
  const [maker, leader, employee] = users, leaderAal1 = { ...leader };
  check(
    (await get("/finance/transactions", employee)).status === 403,
    "employee deny",
  );
  const factor = await req("/auth/v1/factors", {
    method: "POST",
    token: leader.token,
    body: { factor_type: "totp", friendly_name: "SMOKE finance only" },
  });
  assert.equal(factor.status, 200);
  const challenge = await req(`/auth/v1/factors/${factor.data.id}/challenge`, {
    method: "POST",
    token: leader.token,
    body: {},
  });
  assert.equal(challenge.status, 200);
  const verified = await req(`/auth/v1/factors/${factor.data.id}/verify`, {
    method: "POST",
    token: leader.token,
    body: {
      challenge_id: challenge.data.id,
      code: totp(factor.data.totp.secret),
    },
  });
  assert.equal(verified.status, 200);
  leader.session = verified.data;
  leader.token = verified.data.access_token;
  browser = await chromium.launch({
    headless: true,
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
  });
  const parts = new Intl.DateTimeFormat("en", {
      timeZone: "Asia/Tashkent",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(new Date()),
    part = (t) => parts.find((p) => p.type === t).value,
    today = `${part("year")}-${part("month")}-${part("day")}`;
  const accounts = [];
  for (let n = 0; n < 2; n++) {
    const a = await mustPost("/finance/accounts", maker, {
      code: "SMOKE" + n,
      name: n ? "SMOKE destination" : "SMOKE source",
      kind: "bank",
      currency: "UZS",
      sourceAccountRef: "SMOKE" + n,
    });
    accounts.push(a.id);
    await mustPost(`/finance/accounts/${a.id}/opening`, maker, {
      expectedVersion: 1,
      amount: n ? "0" : "1000",
      cutoverDate: today,
      sourceType: "bank_statement",
      sourceRef: "SMOKE opening " + n,
    });
    await mustPost(`/finance/accounts/${a.id}/submit`, maker, {
      expectedVersion: 2,
    });
    await mustPost(`/finance/accounts/${a.id}/approve`, leader, {
      expectedVersion: 3,
      sourceVerified: true,
    });
  }
  // Fixture resource exists in its real tenant; no authorization bypass.
  const fa = await post(
    "/finance/accounts",
    leader,
    {
      code: "FOREIGN",
      name: "SMOKE foreign account",
      kind: "bank",
      currency: "UZS",
      sourceAccountRef: "FOREIGN",
    },
    crypto.randomUUID(),
    foreign,
  );
  assert.equal(fa.status, 200);
  const rc = "/finance/reconciliation";
  const cashIds = [];
  for (
    const [kind, amount, ref] of [["income", "100", "RC-IN"], [
      "expense",
      "30",
      "RC-OUT",
    ]]
  ) {
    const r = await mustPost("/finance/transactions", maker, {
      kind,
      amount,
      accountId: accounts[0],
      accountingDate: today,
      sourceRef: ref,
      category: "trade_" + kind,
      counterparty: "Synthetic",
    });
    await mustPost("/finance/transactions/" + r.id + "/submit", maker, {
      expectedVersion: 1,
    });
    await mustPost("/finance/transactions/" + r.id + "/approve", leader, {
      expectedVersion: 2,
      sourceVerified: true,
    });
    cashIds.push(r.id);
  }
  const header =
    "external_id,book_date,value_date,direction,amount,currency,reference";
  const csv = header + "\nXB-ID-1," + today + "," + today +
    ",credit,100.00,UZS,RC-IN\nXB-ID-2," + today + "," + today +
    ",debit,30.00,UZS,RC-OUT\n";
  const payload = {
    accountId: accounts[0],
    bank: "Xalq banki",
    statementRef: "RC-S1",
    accountRef: "SMOKE0",
    dateFrom: today,
    dateTo: today,
    opening: "1000",
    closing: "1070",
    csv,
    distinctRows: [],
    duplicateReason: "",
  };
  const uploaded = await browserPost(rc, maker, payload);
  check(uploaded.status === 200, "actual local browser uploads CSV");
  const batch = data(uploaded).id;
  await mustPost(rc + "/" + batch + "/submit", maker, { expectedVersion: 1 });
  check(
    (await post(rc + "/" + batch + "/approve", maker, {
      expectedVersion: 2,
      sourceVerified: true,
    })).status === 403,
    "maker cannot accept own CSV",
  );
  check(
    (await post(rc + "/" + batch + "/approve", leaderAal1, {
      expectedVersion: 2,
      sourceVerified: true,
    })).status === 403,
    "batch acceptance needs fresh MFA",
  );
  check(
    (await browserPost(rc + "/" + batch + "/approve", leader, {
      expectedVersion: 2,
      sourceVerified: true,
    })).status === 200,
    "independent MFA accepts CSV in actual browser",
  );
  check(
    (await get(rc, employee)).status === 403,
    "employee denied reconciliation",
  );
  check(
    (await get(rc + "/" + batch, leader, foreign)).status === 404,
    "foreign tenant batch denied",
  );
  check(
    data(await get(rc + "/" + batch + "/original", maker)).csv === csv,
    "authorized private original download",
  );
  check(
    (await get(rc + "/" + batch + "/original", employee)).status === 403,
    "unauthorized original download denied",
  );
  let detail = data(await get(rc + "/" + batch, maker));
  check(
    detail.batch.status === "partial" && detail.batch.unmatchedLines === 2,
    "accepted batch remains partial",
  );
  const effects =
      data(await get(rc + "/effects?batchId=" + batch, maker)).items,
    matchIds = [];
  for (const row of detail.lines) {
    const effect = effects.find((x) => x.sourceRef === row.reference);
    const match = await mustPost(rc + "/match", maker, {
      batchId: batch,
      lineId: row.id,
      effectId: effect.id,
      reason: "Original date, amount, direction and source verified",
    });
    matchIds.push(match.id);
    const target = data(await get(rc + "/" + match.id, leader)).target;
    check(
      target.lineReference === row.reference &&
        target.sourceRef === row.reference,
      "checker sees exact proposed line/effect",
    );
    const key = crypto.randomUUID();
    check(
      (await browserPost(rc + "/" + match.id + "/approve", leader, {
        expectedVersion: 1,
        sourceVerified: true,
      }, key)).status === 200,
      "actual browser independent match approval",
    );
    check(
      (await post(rc + "/" + match.id + "/approve", leader, {
        expectedVersion: 1,
        sourceVerified: true,
      }, key)).status === 200,
      "idempotent match approval replay",
    );
    check(
      data(await get(rc + "/requests/" + key, leader)).id === match.id,
      "receipt resolves exact approved request",
    );
  }
  const bal = () =>
    get("/finance/accounts/" + accounts[0], maker).then((x) =>
      data(x).account.registerBalance.balance
    );
  detail = data(await get(rc + "/" + batch, maker));
  check(
    detail.batch.status === "reconciled" &&
      detail.batch.difference === "0.00" && await bal() === "1070.00",
    "full both-side reconciliation leaves cash unchanged",
  );
  const guarded = await post(
    "/finance/transactions/" + cashIds[0] + "/reverse",
    maker,
    { expectedVersion: 3, sourceRef: "RC-REV", reason: "Matched transaction" },
  );
  check(
    guarded.status === 409 &&
      guarded.data.error.code === "FINANCE_RECONCILIATION_EXISTS",
    "matched cash reversal blocked",
  );
  const un = await mustPost(rc + "/unmatch", maker, {
    matchId: matchIds[0],
    reason: "Synthetic incorrect matching",
  });
  await mustPost(rc + "/" + un.id + "/approve", leader, {
    expectedVersion: 1,
    sourceVerified: true,
  });
  check(
    data(await get(rc + "/" + batch, maker)).batch.status === "partial" &&
      await bal() === "1070.00",
    "unmatch restores availability not cash",
  );
  const firstLine = detail.lines.find((x) => x.reference === "RC-IN"),
    firstEffect = effects.find((x) => x.sourceRef === "RC-IN"),
    races = [];
  for (let n = 0; n < 2; n++) {
    races.push(
      await mustPost(rc + "/match", maker, {
        batchId: batch,
        lineId: firstLine.id,
        effectId: firstEffect.id,
        reason: "Concurrency fixture " + n,
      }),
    );
  }
  const race = await Promise.all(
    races.map((x) =>
      post(rc + "/" + x.id + "/approve", leader, {
        expectedVersion: 1,
        sourceVerified: true,
      })
    ),
  );
  check(
    race.map((x) => x.status).sort().join(",") === "200,409",
    "parallel match exactly once",
  );
  check(await bal() === "1070.00", "race never changes cash");
  assert.equal(
    (await req(
      "/rest/v1/user_tenants?tenant_id=eq." + foreign + "&user_id=eq." +
        leader.id,
      { method: "DELETE", admin: true },
    )).status,
    204,
  );
  check(
    (await get(rc, leader, foreign)).status === 403,
    "revoked membership denies existing Auth session",
  );
  let uiBatch;
  const expenseUnmatch = await mustPost(rc + "/unmatch", maker, {
    matchId: matchIds[1],
    reason: "Synthetic reversal race",
  });
  await mustPost(rc + "/" + expenseUnmatch.id + "/approve", leader, {
    expectedVersion: 1,
    sourceVerified: true,
  });
  const expenseLine = detail.lines.find((x) => x.reference === "RC-OUT"),
    expenseEffect = effects.find((x) => x.sourceRef === "RC-OUT");
  const racingMatch = await mustPost(rc + "/match", maker, {
    batchId: batch,
    lineId: expenseLine.id,
    effectId: expenseEffect.id,
    reason: "Match versus cash reversal",
  });
  const racingReverse = await mustPost(
    "/finance/transactions/" + cashIds[1] + "/reverse",
    maker,
    {
      expectedVersion: 3,
      sourceRef: "RC-CASH-RACE",
      reason: "Concurrent reversal fixture",
    },
  );
  const crossRace = await Promise.all([
    post(rc + "/" + racingMatch.id + "/approve", leader, {
      expectedVersion: 1,
      sourceVerified: true,
    }),
    post("/finance/transactions/" + racingReverse.id + "/approve", leader, {
      expectedVersion: 1,
      sourceVerified: true,
    }),
  ]);
  check(
    crossRace.map((x) => x.status).sort().join(",") === "200,409",
    "cash reversal versus bank match serializes exactly once",
  );
  const reversed = crossRace[1].status === 200;
  check(
    await bal() === (reversed ? "1100.00" : "1070.00"),
    "reversal versus match preserves exact cash balance",
  );
  check(
    data(await get(rc + "/" + racingMatch.id, maker)).proposal.status ===
      (reversed ? "submitted" : "approved"),
    "no approved bank match points at reversed cash",
  );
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
      await ctx.addInitScript(({ session, locale }) => {
        localStorage.setItem("sb-127-auth-token", JSON.stringify(session));
        localStorage.setItem("abc_locale", locale);
        localStorage.setItem("abc_tour_completed", "true");
      }, { session: maker.session, locale });
      await p.goto(site + "/app", { waitUntil: "networkidle" });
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
          uz: "Bank bilan solishtirish",
          en: "Bank reconciliation",
          ru: "Сверка с банком",
          ja: "銀行照合",
        }[locale],
        exact: true,
      }).click();
      await p.getByRole("button", { name: /RC-S1.*SMOKE source/ }).first()
        .click();
      await p.getByText(/RC-IN/).first().waitFor();
      const text = await p.locator(".finance-reconciliation").innerText();
      check(
        text.includes("SMOKE accounting") &&
          !/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i.test(
            text,
          ),
        locale + " " + mobile + " bank detail/names without UUID",
      );
      check(
        errors.length === 0 &&
          await p.evaluate(() =>
            document.documentElement.scrollWidth <= innerWidth + 1
          ),
        locale + " " + mobile + " runtime/overflow clean",
      );
      await p.screenshot({
        path: dir + `/bank-${locale}-${mobile ? "mobile" : "desktop"}.png`,
        fullPage: true,
      });
      if (locale === "en" && !mobile) {
        await p.getByRole("button", { name: "Import CSV", exact: true })
          .click();
        await p.getByLabel("Bank account", { exact: true }).selectOption(
          accounts[1],
        );
        await p.getByLabel("Statement reference", { exact: true }).fill(
          "UI-CSV",
        );
        await p.getByLabel("Statement opening balance", { exact: true }).fill(
          "0",
        );
        await p.getByLabel("Statement closing balance", { exact: true }).fill(
          "1",
        );
        const uiCsv = "\uFEFF" + header + "\nUI-XB," + today + "," + today +
          ",credit,1.00,UZS,UI-IN\n";
        await p.getByLabel("CSV file (UTF-8, 5 MiB / 10,000 rows)", {
          exact: true,
        }).setInputFiles({
          name: "ui-bank.csv",
          mimeType: "text/csv",
          buffer: Buffer.from(uiCsv),
        });
        await p.getByRole("button", {
          name: "Validate and save draft",
          exact: true,
        }).click();
        await p.getByRole("heading", {
          name: "UI-CSV · Statement · Draft",
          exact: true,
        }).waitFor();
        await p.getByRole("button", {
          name: "Submit for approval",
          exact: true,
        }).click();
        await p.getByRole("heading", {
          name: "UI-CSV · Statement · Awaiting approval",
          exact: true,
        }).waitFor();
        uiBatch = data(await get(rc, maker)).items.find((x) =>
          x.statementRef === "UI-CSV" && x.kind === "batch"
        ).id;
        check(!!uiBatch, "actual UI file upload and submit");
        check(
          data(await get(rc + "/" + uiBatch + "/original", maker)).csv ===
            uiCsv,
          "private evidence preserves original UTF8 BOM bytes",
        );
      }
      await ctx.close();
    }
  }
  const checkerContext = await browser.newContext(),
    checkerPage = await checkerContext.newPage();
  await checkerContext.addInitScript(({ session }) => {
    localStorage.setItem("sb-127-auth-token", JSON.stringify(session));
    localStorage.setItem("abc_locale", "en");
    localStorage.setItem("abc_tour_completed", "true");
  }, { session: leader.session });
  await checkerPage.goto(site + "/app", { waitUntil: "networkidle" });
  await checkerPage.getByRole("button", { name: "Finance", exact: true })
    .first().click();
  await checkerPage.getByRole("button", {
    name: "Bank reconciliation",
    exact: true,
  }).click();
  await checkerPage.getByRole("button", { name: /UI-CSV/ }).first().click();
  await checkerPage.getByRole("checkbox").check();
  await checkerPage.getByRole("button", { name: "Approve", exact: true })
    .click();
  await checkerPage.getByRole("heading", {
    name: "UI-CSV · Statement · Approved",
    exact: true,
  }).waitFor();
  check(
    data(await get(rc + "/" + uiBatch, maker)).proposal.approvedBy ===
      leader.id,
    "actual independent checker UI approval persists",
  );
  await checkerContext.close();
  console.log(`Real local bank reconciliation: ${checks}/${checks} PASS`);
} finally {
  await browser?.close();
  if (created) {
    assert.equal(
      (await req("/rest/v1/tenants?id=in.(" + tenant + "," + foreign + ")", {
        method: "PATCH",
        admin: true,
        body: { status: "blocked" },
      })).status,
      204,
    );
    assert.equal(
      (await req(
        "/rest/v1/user_tenants?tenant_id=in.(" + tenant + "," + foreign + ")",
        { method: "DELETE", admin: true },
      )).status,
      204,
    );
    await req(
      "/rest/v1/realtime_invalidations?tenant_id=in.(" + tenant + "," +
        foreign + ")",
      { method: "DELETE", admin: true },
    );
  }
  for (const u of users) {
    assert.equal(
      (await req("/auth/v1/admin/users/" + u.id, {
        method: "DELETE",
        admin: true,
      })).status,
      200,
      "synthetic user cleanup",
    );
  }
  writeFileSync(
    dir + "/production-proof.json",
    JSON.stringify(
      {
        at: new Date().toISOString(),
        checks,
        labels,
        tenants: [tenant, foreign],
        usersCleaned: users.length,
        blockedSyntheticTenants: created,
        immutableHistoryRetained: true,
      },
      null,
      2,
    ),
  );
  console.log(
    "Synthetic Auth/memberships removed; blocked smoke history retained.",
  );
}
