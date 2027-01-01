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
    "Usage: node finance_budget_periods.test.mjs LOCAL_SUPABASE_WORKDIR PLAYWRIGHT_MODULE",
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
  tenant = "smoke-finance-bp-" + run,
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
    executablePath:
      "/Users/sher_developer/Library/Caches/ms-playwright/chromium-1243/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing",
  });
  const parts = new Intl.DateTimeFormat("en", {
      timeZone: "Asia/Tashkent",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(new Date()),
    part = (t) => parts.find((p) => p.type === t).value,
    today = `${part("year")}-${part("month")}-${part("day")}`;
  const bp = "/finance/budgets";
  const month = new Date(
    Date.UTC(Number(today.slice(0, 4)), Number(today.slice(5, 7)) - 2, 1),
  ).toISOString().slice(0, 10);
  const p = await mustPost("/finance/accounts", maker, {
    code: "CASH",
    name: "SMOKE operational reserve",
    kind: "cash",
    currency: "UZS",
    sourceAccountRef: "CASH",
  });
  await mustPost("/finance/accounts/" + p.id + "/opening", maker, {
    expectedVersion: 1,
    amount: "200000",
    cutoverDate: month,
    sourceType: "cash_count",
    sourceRef: "SYNTHETIC-OPEN",
  });
  await mustPost("/finance/accounts/" + p.id + "/submit", maker, {
    expectedVersion: 2,
  });
  await mustPost("/finance/accounts/" + p.id + "/approve", leader, {
    expectedVersion: 3,
    sourceVerified: true,
  });
  const draft = (kind, body) =>
    mustPost(bp, maker, { kind, month, data: body });
  const approve = async (kind, body) => {
    const p = await draft(kind, body);
    await mustPost(bp + "/" + p.id + "/submit", maker, { expectedVersion: 1 });
    await mustPost(bp + "/" + p.id + "/approve", leader, {
      expectedVersion: 2,
      sourceVerified: true,
    });
    return p;
  };
  await approve("setup", {
    firstMonth: month,
    mode: "synthetic",
    sourceRef: "PILOT",
    reason: "Synthetic local acceptance only",
  });
  const category = await approve("category", {
    name: "SMOKE operating supplies",
    sourceRef: "CAT",
  });
  const budgetData = {
    previousId: null,
    lines: [{
      departmentId: null,
      categoryId: category.id,
      amount: "1000000.00",
    }],
    sourceRef: "PLAN",
    reason: "Reviewed synthetic budget",
  };
  const budget = await draft("budget", budgetData);
  await mustPost(bp + "/" + budget.id + "/submit", maker, {
    expectedVersion: 1,
  });
  check(
    (await post(bp + "/" + budget.id + "/approve", maker, {
      expectedVersion: 2,
      sourceVerified: true,
    })).status === 403,
    "maker cannot approve own budget",
  );
  check(
    (await post(bp + "/" + budget.id + "/approve", leaderAal1, {
      expectedVersion: 2,
      sourceVerified: true,
    })).status === 403,
    "fresh real Auth MFA required",
  );
  const key = crypto.randomUUID();
  check(
    (await browserPost(bp + "/" + budget.id + "/approve", leader, {
      expectedVersion: 2,
      sourceVerified: true,
    }, key)).status === 200,
    "browser independent MFA budget approval",
  );
  check(
    (await post(bp + "/" + budget.id + "/approve", leader, {
      expectedVersion: 2,
      sourceVerified: true,
    }, key)).status === 200,
    "budget idempotent replay",
  );
  check(
    data(await get(bp + "/requests/" + key, leader)).id === budget.id,
    "receipt recovery",
  );
  check(
    (await get(bp + "?month=" + month, employee)).status === 403,
    "employee denied budget",
  );
  check(
    (await get(bp + "/" + budget.id, leader, foreign)).status === 404,
    "cross tenant detail denied",
  );
  let view = data(await get(bp + "?month=" + month, leader));
  check(
    view.budget.id === budget.id && view.actual.included === "0" &&
      view.actual.complete,
    "approved plan and truthful zero actual",
  );
  check(
    data(await get(bp + "/preview?month=" + month, leader)).blockers.length ===
      0,
    "real local synthetic cash-only preflight",
  );
  const closing = await draft("close", {
    sourceRef: "CASH-REVIEW",
    reason: "Reviewed sources and synthetic cash evidence",
  });
  await mustPost(bp + "/" + closing.id + "/submit", maker, {
    expectedVersion: 1,
  });
  check(
    (await post(bp, maker, {
      kind: "budget",
      month,
      data: { ...budgetData, previousId: budget.id },
    })).status === 409,
    "pending close freezes budget mutations",
  );
  const closeRace = await Promise.all([
    post(bp + "/" + closing.id + "/approve", leader, {
      expectedVersion: 2,
      sourceVerified: true,
    }),
    post(bp + "/" + closing.id + "/approve", leader, {
      expectedVersion: 2,
      sourceVerified: true,
    }),
  ]);
  check(
    closeRace.map((x) => x.status).sort().join(",") === "200,409",
    "parallel close commits exactly once",
  );
  view = data(await get(bp + "?month=" + month, leader));
  check(
    view.period.state === "closed" && view.snapshots.length === 1,
    "closed snapshot persisted",
  );
  const first = view.snapshots[0];
  const reopen = await draft("reopen", {
    snapshotId: first.id,
    actions: ["budget"],
    sourceRef: "REOPEN",
    reason: "Scoped budget correction",
  });
  await mustPost(bp + "/" + reopen.id + "/submit", maker, {
    expectedVersion: 1,
  });
  check(
    (await post(bp + "/" + reopen.id + "/approve", maker, {
      expectedVersion: 2,
      sourceVerified: true,
    })).status === 403,
    "reopen is independent",
  );
  await mustPost(bp + "/" + reopen.id + "/approve", leader, {
    expectedVersion: 2,
    sourceVerified: true,
  });
  view = data(await get(bp + "?month=" + month, leader));
  check(
    view.period.state === "reopened" &&
      Date.parse(view.period.deadline) > Date.now() + 23 * 3600000,
    "24h scoped reopen persisted",
  );
  const revision = await approve("budget", {
    ...budgetData,
    previousId: budget.id,
    lines: [{ departmentId: null, categoryId: category.id, amount: "1200000" }],
  });
  view = data(await get(bp + "?month=" + month, leader));
  check(
    view.budget.id === revision.id && view.baseline.id === budget.id,
    "budget revision retains original baseline",
  );
  const reclose = await draft("close", {
    sourceRef: "RECLOSE",
    reason: "Rechecked budget correction",
  });
  await mustPost(bp + "/" + reclose.id + "/submit", maker, {
    expectedVersion: 1,
  });
  await mustPost(bp + "/" + reclose.id + "/approve", leader, {
    expectedVersion: 2,
    sourceVerified: true,
  });
  view = data(await get(bp + "?month=" + month, leader));
  check(
    view.snapshots.length === 2 && view.snapshots[1].previousId === first.id &&
      view.snapshots[0].digest === first.digest,
    "reclose v2 retains immutable v1",
  );
  const proof = data(await get(bp + "/" + closing.id, leader));
  check(
    proof.proposal.checkerName === "SMOKE leader",
    "checker full name projection",
  );
  const upcoming = new Date(
    Date.UTC(Number(today.slice(0, 4)), Number(today.slice(5, 7)), 1),
  ).toISOString().slice(0, 10);
  check(
    data(await get(bp + "/preview?month=" + upcoming, leader)).blockers
      .includes("month_not_finished"),
    "future month closing denied",
  );
  // Revoke one membership, preserving the active maker/checker for UI checks.
  assert.equal(
    (await req(
      "/rest/v1/user_tenants?tenant_id=eq." + foreign + "&user_id=eq." +
        leader.id,
      { method: "DELETE", admin: true },
    )).status,
    204,
  );
  check(
    (await get(bp + "?month=" + month, leader, foreign)).status === 403,
    "revoked membership denies live session",
  );
  for (const locale of ["uz", "en", "ru", "ja"]) {
    for (const mobile of [false, true]) {
      const ctx = await browser.newContext({
          viewport: mobile
            ? { width: 390, height: 844 }
            : { width: 1440, height: 1000 },
        }),
        page = await ctx.newPage(),
        errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await ctx.addInitScript(({ session, locale }) => {
        localStorage.setItem("sb-127-auth-token", JSON.stringify(session));
        localStorage.setItem("abc_locale", locale);
        localStorage.setItem("abc_tour_completed", "true");
      }, { session: leader.session, locale });
      await page.goto(site + "/app", { waitUntil: "networkidle" });
      await page.screenshot({ path: dir + `/before-${locale}-${mobile}.png` });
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
          uz: "Budjet va hisob davrlari",
          en: "Budgets and periods",
          ru: "Бюджеты и периоды",
          ja: "予算と会計期間",
        }[locale],
        exact: true,
      }).click();
      await page.locator("input[type=month]").fill(month.slice(0, 7));
      await page.getByText(
        {
          uz: "Davr yopilgan",
          en: "Period closed",
          ru: "Период закрыт",
          ja: "期間締め済み",
        }[locale],
        { exact: true },
      ).waitFor();
      const text = await page.locator(".finance-workspace").innerText();
      check(
        text.includes("SMOKE accounting") &&
          !/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i.test(
            text,
          ),
        locale + " " + mobile + " budget names/no UUID",
      );
      check(
        errors.length === 0 &&
          await page.evaluate(() =>
            document.documentElement.scrollWidth <= innerWidth + 1
          ),
        locale + " " + mobile + " runtime/overflow",
      );
      await page.screenshot({
        path: dir + `/budget-${locale}-${mobile ? "mobile" : "desktop"}.png`,
        fullPage: true,
      });
      await ctx.close();
    }
  }
  // Actual draft-submit-approve UI, separate native roles and an existing verified factor.
  const budgetPage = async (user) => {
    const ctx = await browser.newContext({
        viewport: { width: 1440, height: 1000 },
      }),
      page = await ctx.newPage();
    await ctx.addInitScript((session) => {
      localStorage.setItem("sb-127-auth-token", JSON.stringify(session));
      localStorage.setItem("abc_locale", "en");
      localStorage.setItem("abc_tour_completed", "true");
    }, user.session);
    await page.goto(site + "/app", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Finance", exact: true }).first()
      .click();
    await page.getByRole("button", { name: "Budgets and periods", exact: true })
      .click();
    return { ctx, page };
  };
  const makerUI = await budgetPage(maker);
  let page = makerUI.page;
  await page.getByRole("button", { name: "New proposal", exact: true }).click();
  await page.screenshot({ path: dir + "/ui-draft-form.png", fullPage: true });
  await page.locator("form select").nth(2).selectOption(
    category.id,
  );
  await page.getByLabel("Amount (UZS)", { exact: true }).fill("500000");
  await page.getByLabel("Source document reference", { exact: true }).fill(
    "UI-BUDGET",
  );
  await page.getByLabel("Reason / review evidence", { exact: true }).fill(
    "Actual local form test",
  );
  await page.getByRole("button", { name: "Save draft", exact: true }).click();
  await page.getByRole("button", { name: /Budget revision.*Draft/ }).click();
  await page.getByRole("button", { name: "Submit for review", exact: true })
    .click();
  await page.getByRole("heading", {
    name: "Budget revision · Awaiting independent approval",
    exact: true,
  }).waitFor();
  await makerUI.ctx.close();
  check(true, "actual maker UI creates and submits budget");
  const freshChallenge = await req(
    `/auth/v1/factors/${factor.data.id}/challenge`,
    { method: "POST", token: leader.token, body: {} },
  );
  assert.equal(freshChallenge.status, 200);
  const freshVerified = await req(`/auth/v1/factors/${factor.data.id}/verify`, {
    method: "POST",
    token: leader.token,
    body: {
      challenge_id: freshChallenge.data.id,
      code: totp(factor.data.totp.secret),
    },
  });
  assert.equal(freshVerified.status, 200);
  leader.session = freshVerified.data;
  leader.token = freshVerified.data.access_token;
  const checkerUI = await budgetPage(leader);
  page = checkerUI.page;
  await page.getByRole("button", {
    name: /Budget revision.*Awaiting independent approval/,
  }).click();
  await page.getByLabel("I verified the source, period and amounts", {
    exact: true,
  }).check();
  await page.getByRole("button", { name: "Approve with MFA", exact: true })
    .click();
  await page.getByRole("heading", {
    name: "Budget revision · Approved",
    exact: true,
  }).waitFor();
  const currentMonth = today.slice(0, 7) + "-01";
  view = data(await get(bp + "?month=" + currentMonth, leader));
  check(
    view.budget.data.sourceRef === "UI-BUDGET" &&
      view.budget.approvedBy === leader.id,
    "actual independent checker UI approval persists",
  );
  await checkerUI.ctx.close();

  console.log(`Real local budget/period: ${checks}/${checks} PASS`);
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
    dir + "/local-proof.json",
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
