import { Buffer } from "node:buffer";
// Local-only synthetic Auth/MFA/browser acceptance. Hosted targets are forbidden.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { createHmac } from "node:crypto";
import process from "node:process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
if (!process.argv[2] || !process.argv[3]) {
  throw Error(
    "Usage: finance_reports.test.mjs LOCAL_SUPABASE_WORKDIR PLAYWRIGHT_MODULE",
  );
}
const { chromium } = await import(process.argv[3]);
const dir = process.env.FINANCE_EVIDENCE_DIR ??
    mkdtempSync(tmpdir() + "/finance-reports-"),
  url = "http://127.0.0.1:54321",
  site = "http://127.0.0.1:5175",
  edge = "/functions/v1/bright-api/make-server-6c2837d6/v1";
const local = JSON.parse(
  execFileSync("supabase", [
    "status",
    "--workdir",
    process.argv[2],
    "-o",
    "json",
  ], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }),
);
assert.equal(local.API_URL, url);
const service = local.SERVICE_ROLE_KEY, pub = local.ANON_KEY;
const run = crypto.randomUUID(),
  tenant = "smoke-rp-" + run,
  foreign = "smoke-rp-foreign-" + run,
  password = "Synthetic-" + crypto.randomUUID() + "Aa1!",
  users = [],
  labels = [];
let browser, created = false;
const check = (v, label) => {
  assert.ok(v, label);
  labels.push(label);
  console.log("PASS " + label);
};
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
  return {
    status: r.status,
    body: await r.text(),
    type: r.headers.get("content-type"),
  };
}
const json = (r) => JSON.parse(r.body), data = (r) => json(r).data?.data;
const get = (path, u, scope = tenant) =>
    req(edge + path, { token: u.token, scope }),
  post = (path, u, body, key = crypto.randomUUID()) =>
    req(edge + path, { method: "POST", token: u.token, body, key });
async function must(path, u, body) {
  const r = await post(path, u, body);
  assert.equal(r.status, 200, path + " HTTP " + r.status);
  return data(r);
}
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
async function mfa(u) {
  const factor = json(
    await req("/auth/v1/factors", {
      method: "POST",
      token: u.token,
      body: { factor_type: "totp", friendly_name: "RP synthetic only" },
    }),
  );
  const ch = json(
    await req(`/auth/v1/factors/${factor.id}/challenge`, {
      method: "POST",
      token: u.token,
      body: {},
    }),
  );
  const r = await req(`/auth/v1/factors/${factor.id}/verify`, {
    method: "POST",
    token: u.token,
    body: { challenge_id: ch.id, code: totp(factor.totp.secret) },
  });
  assert.equal(r.status, 200);
  u.session = json(r);
  u.token = u.session.access_token;
}
try {
  check((await req(edge + "/health")).status === 200, "local Edge health");
  check(
    (await req(edge + "/finance/reports?kind=accounts&month=2020-01-01"))
      .status === 401,
    "anonymous denied",
  );
  for (
    const role of [
      "accounting",
      "leader",
      "accountant",
      "company_admin",
      "employee",
    ]
  ) {
    const email = `rp-${role}-${run}@example.test`;
    const r = await req("/auth/v1/admin/users", {
      method: "POST",
      admin: true,
      body: { email, password, email_confirm: true },
    });
    assert.equal(r.status, 200);
    users.push({ id: json(r).id, email, role });
  }
  assert.equal(
    (await req("/rest/v1/tenants", {
      method: "POST",
      admin: true,
      body: [{ id: tenant, name: "SMOKE reports", status: "active" }, {
        id: foreign,
        name: "SMOKE foreign reports",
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
        tenant_id: tenant,
        user_id: u.id,
        role: u.role,
        status: "active",
        full_name: "SMOKE " + u.role,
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
    u.session = json(r);
    u.token = u.session.access_token;
  }
  const [maker, leader, accountant, admin, employee] = users;
  await mfa(leader);
  const parts = new Intl.DateTimeFormat("en", {
      timeZone: "Asia/Tashkent",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(new Date()),
    part = (t) => parts.find((p) => p.type === t).value,
    today = `${part("year")}-${part("month")}-${part("day")}`,
    month = today.slice(0, 7) + "-01",
    query = "/finance/reports?kind=accounts&month=" + month;
  const account = await must("/finance/accounts", maker, {
    code: "RESERVE",
    name: "SMOKE Operational reserve",
    kind: "cash",
    currency: "UZS",
    sourceAccountRef: "RESERVE",
  });
  await must(`/finance/accounts/${account.id}/opening`, maker, {
    expectedVersion: 1,
    amount: "1000000.01",
    cutoverDate: month,
    sourceType: "cash_count",
    sourceRef: "SYNTHETIC",
  });
  await must(`/finance/accounts/${account.id}/submit`, maker, {
    expectedVersion: 2,
  });
  await must(`/finance/accounts/${account.id}/approve`, leader, {
    expectedVersion: 3,
    sourceVerified: true,
  });
  for (const u of [maker, leader, accountant, admin]) {
    check(
      (await get(query, u)).status === 200,
      "native " + u.role + " reports without step-up",
    );
  }
  check((await get(query, employee)).status === 403, "employee denied");
  check(
    (await get(query, maker, foreign)).status === 403,
    "foreign tenant denied",
  );
  let r = data(await get(query, maker));
  check(
    r.metrics[0].value === "1000000.01" &&
      r.rows[0].label === "SMOKE Operational reserve",
    "real Auth report exact opening and name",
  );
  check(
    (await post(`/finance/reports/${r.reportId}/export`, maker, {})).status ===
      403,
    "AAL1 accountant export denied",
  );
  await mfa(maker);
  r = data(await get(query, maker));
  check(
    (await post(`/finance/reports/${r.reportId}/export`, maker, {})).status ===
      200,
    "accounting fresh MFA export allowed",
  );
  const csv = await get(`/finance/reports/${r.reportId}/download`, maker);
  check(
    csv.status === 200 && csv.type.startsWith("text/csv") &&
      csv.body.includes("1000000.01"),
    "authenticated CSV matches exact report",
  );
  check(
    (await get(`/finance/reports/${r.reportId}`, leader)).status === 404,
    "foreign actor run denied",
  );
  const cash = await must("/finance/transactions", maker, {
    kind: "income",
    accountId: account.id,
    amount: "500000.02",
    accountingDate: today,
    sourceRef: "SYNTHETIC-INCOME",
    category: "TEST",
    counterparty: "SMOKE client",
    department: "",
    costCenter: "",
    note: "",
  });
  await must(`/finance/transactions/${cash.id}/submit`, maker, {
    expectedVersion: 1,
  });
  await must(`/finance/transactions/${cash.id}/approve`, leader, {
    expectedVersion: 2,
    sourceVerified: true,
  });
  check(
    (await get(`/finance/reports/${r.reportId}`, maker)).status === 409,
    "concurrent source change makes old run stale",
  );
  r = data(await get(query, maker));
  check(
    r.metrics[0].value === "1500000.03",
    "posted income updates exact account total",
  );
  for (const kind of ["cash", "arap", "budget", "bank", "history", "queue"]) {
    const response = await get(
      "/finance/reports?month=" + month + "&kind=" + kind,
      maker,
    );
    check(response.status === 200, "native " + kind + " report");
  }
  check(
    (await get(
      "/finance/reports?month=" + month + "&kind=budget&accountId=" +
        account.id,
      maker,
    )).status === 422,
    "invalid budget account scope denied",
  );
  // Browser uses the running Vite app with the same local Auth and Edge server.
  browser = await chromium.launch({
    headless: true,
    ...(process.env.PLAYWRIGHT_EXECUTABLE_PATH
      ? { executablePath: process.env.PLAYWRIGHT_EXECUTABLE_PATH }
      : {}),
  });
  const ctx = await browser.newContext({
      viewport: { width: 1440, height: 1000 },
    }),
    page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  // Local Kong accepts its legacy anon key; do not change application/provider credentials.
  await ctx.route(
    url + "/**",
    (route) =>
      route.continue({
        headers: { ...route.request().headers(), apikey: pub },
      }),
  );
  await page.addInitScript(({ session, tenant }) => {
    localStorage.setItem("sb-127-auth-token", JSON.stringify(session));
    localStorage.setItem(
      "abc_locale",
      new URL(location.href).searchParams.get("rpLocale") ?? "en",
    );
    localStorage.setItem("abc_tour_completed", "true");
    localStorage.setItem("currentTenantId", tenant);
  }, { session: maker.session, tenant });
  await page.goto(site + "/app");
  await page.waitForTimeout(1800);
  await page.getByRole("button", { name: "Finance", exact: true }).first()
    .click();
  await page.getByRole("button", { name: "Reports and KPIs", exact: true })
    .click();
  await page.getByRole("cell", {
    name: "SMOKE Operational reserve",
    exact: true,
  }).waitFor();
  check(
    (await page.locator("body").innerText()).includes("1,500,000.03"),
    "actual Finance reports UI exact source balance",
  );
  check(
    !(await page.locator("body").innerText()).includes(account.id),
    "UI does not render source UUID",
  );
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download CSV", exact: true }).click();
  const download = await downloadPromise;
  await download.saveAs(dir + "/browser-export.csv");
  check(
    (await download.failure()) === null,
    "actual browser CSV export after MFA",
  );
  for (const locale of ["uz", "en", "ru", "ja"]) {
    for (const mobile of [false, true]) {
      await page.evaluate((locale) => {
        localStorage.setItem("abc_locale", locale);
      }, locale);
      await page.setViewportSize(
        mobile ? { width: 390, height: 844 } : { width: 1440, height: 1000 },
      );
      await page.goto(site + "/app?rpLocale=" + locale, {
        waitUntil: "networkidle",
      });
      if (mobile && !(await page.locator("aside.translate-x-0").count())) {
        await page.locator("header button").first().click();
      }
      const finance =
        { uz: "Moliya", en: "Finance", ru: "Финансы", ja: "財務" }[locale];
      await page.getByRole("button", { name: finance, exact: true }).first()
        .click();
      if (mobile && await page.locator("aside.translate-x-0").count()) {
        await page.locator("div.fixed.inset-0").last().click({
          position: { x: 350, y: 400 },
        });
      }
      const title = {
        uz: "Hisobotlar va KPI",
        en: "Reports and KPIs",
        ru: "Отчёты и KPI",
        ja: "財務レポートとKPI",
      }[locale];
      await page.getByRole("button", { name: title, exact: true }).click();
      await page.getByRole("cell", {
        name: "SMOKE Operational reserve",
        exact: true,
      }).waitFor();
      check(
        !await page.evaluate(() =>
          document.documentElement.scrollWidth > innerWidth + 1
        ),
        "locale " + locale + " " + (mobile ? "mobile" : "desktop") +
          " no viewport overflow",
      );
      await page.screenshot({
        path: dir + "/reports-" + locale + "-" +
          (mobile ? "mobile" : "desktop") + ".png",
        fullPage: true,
      });
    }
  }
  writeFileSync(dir + "/browser-errors.json", JSON.stringify(errors));
  check(!errors.length, "browser runtime has no errors");
  await page.screenshot({
    path: dir + "/reports-browser-initial.png",
    fullPage: true,
  });
  await ctx.close();
  // Revocation applies to existing report handles and cannot be bypassed by current MFA.
  await req(
    "/rest/v1/user_tenants?tenant_id=eq." + tenant + "&user_id=eq." + maker.id,
    { method: "PATCH", admin: true, body: { status: "blocked" } },
  );
  check(
    (await get(`/finance/reports/${r.reportId}`, maker)).status === 403,
    "revoked membership denies prior run",
  );
  check(
    (await get(`/finance/reports/${r.reportId}/download`, maker)).status ===
      403,
    "revoked membership denies download",
  );
  writeFileSync(
    dir + "/local-proof.json",
    JSON.stringify({ checks: labels.length, labels }, null, 2),
  );
  console.log("Reports local Auth: " + labels.length + " checks PASS");
} finally {
  if (browser) await browser.close();
  for (const u of users) {
    await req("/rest/v1/user_tenants?user_id=eq." + u.id, {
      method: "DELETE",
      admin: true,
    });
    await req("/auth/v1/admin/users/" + u.id, {
      method: "DELETE",
      admin: true,
    });
  }
  if (created) {
    await req("/rest/v1/tenants?id=in.(" + tenant + "," + foreign + ")", {
      method: "PATCH",
      admin: true,
      body: { status: "blocked" },
    });
  }
}
