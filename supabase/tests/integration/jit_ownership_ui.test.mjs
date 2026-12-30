// Real browser + Auth + Edge + PostgreSQL acceptance. Local synthetic data only.
// Usage: node <script> <isolated-workdir> <playwright-module-path> [evidence-dir]
// Start Vite against the same loopback Supabase before running. No production URLs.
import assert from "node:assert/strict";
import process from "node:process";
import { execFileSync } from "node:child_process";
import { Buffer } from "node:buffer";
import { createHmac } from "node:crypto";
import { mkdir } from "node:fs/promises";
const workdir = process.argv[2];
assert.ok(workdir, "Isolated workdir required");
const { chromium } = await import(process.argv[3] ?? "playwright");
const evidence = process.argv[4];
const status = JSON.parse(
  execFileSync("supabase", ["status", "--workdir", workdir, "-o", "json"], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  }),
);
const api = status.API_URL;
assert.ok(["localhost", "127.0.0.1"].includes(new URL(api).hostname));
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
const key = status.PUBLISHABLE_KEY;
const service = status.SECRET_KEY ?? status.SERVICE_ROLE_KEY;
const run = crypto.randomUUID();
const tenant = `jit-ui-a-${run}`, other = `jit-ui-b-${run}`;
const password = `Synthetic-${crypto.randomUUID()}Aa1!`;
const resource = crypto.randomUUID();
const users = [];
const sessions = [];
let checks = 0, step = "setup";
function check(value, label) {
  assert.ok(value, label);
  checks++;
  console.log(`PASS ${label}`);
}
function sql(query) {
  return execFileSync("docker", [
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
  ], { input: query, encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] })
    .trim();
}
const lit = (v) => `'${String(v).replaceAll("'", "''")}'`;
async function request(
  path,
  { method = "GET", body, token, admin = false, tenantId } = {},
) {
  const r = await fetch(`${api}${path}`, {
    method,
    headers: {
      apikey: admin ? service : key,
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(tenantId ? { "X-Tenant-Id": tenantId } : {}),
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    signal: AbortSignal.timeout(15000),
  });
  return { status: r.status, data: await r.json().catch(() => null) };
}
async function create(label) {
  const email = `jit-ui-${label}-${run}@example.test`;
  const r = await request("/auth/v1/admin/users", {
    method: "POST",
    admin: true,
    body: { email, password, email_confirm: true },
  });
  assert.equal(r.status, 200, "Synthetic Auth provisioning failed");
  const user = { id: r.data.id, email };
  users.push(user);
  return user;
}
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
const browser = await chromium.launch({
  headless: true,
  ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
    ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH }
    : {}),
});
async function pageFor(user, admin = false) {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
  });
  await context.addInitScript(() => {
    localStorage.setItem("abc_locale", "en");
    localStorage.setItem("abc_tour_completed", "true");
  });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:5173/login");
  const signed = await page.evaluate(async ({ email, password }) => {
    const { supabase } = await import("/src/shared/lib/supabase.ts");
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { ok: !error, token: data.session?.access_token };
  }, { email: user.email, password });
  assert.ok(signed.ok, "Browser login failed");
  sessions.push(signed.token);
  await page.goto(`http://127.0.0.1:5173/${admin ? "admin/security" : "app"}`);
  if (!admin) {
    await page.getByText("Security and access", { exact: true }).first()
      .click();
  }
  await page.getByRole("heading", { name: "Multi-factor authentication (MFA)" })
    .waitFor();
  return page;
}
async function enroll(page) {
  await page.bringToFront();
  await page.getByRole("button", { name: "Connect authenticator" }).click();
  const secret = await page.locator("details code").textContent();
  check(Boolean(secret), "browser enrollment provides an ephemeral setup key");
  await page.getByLabel("6-digit code", { exact: true }).fill(totp(secret));
  await page.getByRole("button", { name: "Verify code", exact: true }).click();
  // MFA_VERIFY updates the real session; SecurityPage remount clears setup material.
  await page.locator("details code").waitFor({ state: "detached" });
  const session = await page.evaluate(async () => {
    const { supabase } = await import("/src/shared/lib/supabase.ts");
    return (await supabase.auth.getSession()).data.session;
  });
  sessions.push(session.access_token);
  check(
    JSON.parse(Buffer.from(session.access_token.split(".")[1], "base64url"))
      .aal === "aal2",
    "browser verification establishes real AAL2",
  );
  check(
    await page.getByRole("button", { name: "Connect authenticator" })
      .count() === 0,
    "verified factor is reused without enrollment material",
  );
  return session.access_token;
}
const prefix = "/functions/v1/bright-api/make-server-6c2837d6/v1";
try {
  const [owner, employee, admin, foreign] = await Promise.all(
    ["owner", "employee", "admin", "foreign"].map(create),
  );
  sql(
    `insert into public.tenants(id,name,status) values(${
      lit(tenant)
    },'Synthetic UI A','active'),(${lit(other)},'Synthetic UI B','active');
    insert into public.user_tenants(user_id,tenant_id,role,full_name,status) values(${
      lit(owner.id)
    },${lit(tenant)},'leader','Synthetic','active'),(${lit(employee.id)},${
      lit(tenant)
    },'employee','Synthetic','active'),(${lit(admin.id)},${
      lit(other)
    },'super_admin','Synthetic','active'),(${lit(foreign.id)},${
      lit(other)
    },'employee','Synthetic','active');
    insert into public.documents(id,tenant_id,title,content) values(${
      lit(resource)
    },${lit(tenant)},'Synthetic ownership document','SYNTHETIC JIT CONTENT');`,
  );
  step = "owner MFA and ownership";
  const ownerPage = await pageFor(owner);
  const ownerToken = await enroll(ownerPage);
  const ownership = ownerPage.getByRole("region", {
    name: "Review unowned records",
  });
  await ownership.getByRole("button", { name: "Load list", exact: true })
    .click();
  await ownership.getByRole("radio").check();
  check(
    await ownership.getByText(/Synthetic ownership document/).count() === 1,
    "review shows metadata label and UUID",
  );
  await ownership.getByLabel("New owner (member UUID)").selectOption(
    employee.id,
  );
  check(
    await ownership.getByRole("button", { name: "Assign owner" }).isDisabled(),
    "ownership requires explicit confirmation",
  );
  await ownership.getByRole("checkbox").check();
  await ownership.getByRole("button", { name: "Assign owner" }).click();
  await ownership.getByText("No unowned records on this page.").waitFor();
  check(
    sql(
      `select owner_id::text from public.documents where id=${lit(resource)}`,
    ) === employee.id,
    "browser owner assignment persisted",
  );
  check(
    sql(
      `select count(*) from private.ownership_review_events where resource_id=${
        lit(resource)
      } and event_type='assigned' and actor_id=${lit(owner.id)}`,
    ) === "1",
    "assignment has one canonical atomic audit event",
  );
  check(
    (await request(`${prefix}/ownership/review`, {
      method: "POST",
      token: ownerToken,
      tenantId: tenant,
      body: {
        kind: "document",
        id: resource,
        owner_id: owner.id,
        confirmed: true,
      },
    })).status === 409,
    "owner cannot be overwritten by replay",
  );
  check(
    (await request(`${prefix}/ownership/review`, {
      token: ownerToken,
      tenantId: other,
    })).status === 403,
    "foreign tenant ownership is denied",
  );
  step = "admin MFA and JIT request";
  const adminPage = await pageFor(admin, true);
  const adminToken = await enroll(adminPage);
  check(
    await adminPage.getByRole("heading", { name: "Review unowned records" })
      .count() === 0,
    "platform operator has no ownership panel",
  );
  await adminPage.getByLabel("Tenant ID", { exact: true }).fill(tenant);
  await adminPage.getByLabel("Resource UUID", { exact: true }).fill(resource);
  await adminPage.getByLabel("content", { exact: true }).check();
  await adminPage.getByLabel("Reason (10–500 characters)").fill(
    "Synthetic UI support review",
  );
  await adminPage.getByRole("button", { name: "Request access", exact: true })
    .click();
  await adminPage.getByText("Synthetic UI support review").waitFor();
  check(
    await adminPage.getByRole("button", { name: "Read with audit" }).count() ===
      0,
    "pending grant cannot read content",
  );
  step = "independent browser approval";
  await ownerPage.bringToFront();
  const approvals = ownerPage.getByRole("region", {
    name: "Temporary support access (JIT)",
  });
  await approvals.getByRole("button", { name: "Load list", exact: true })
    .click();
  await approvals.getByText("Synthetic UI support review").waitFor();
  await approvals.getByRole("button", { name: "Approve", exact: true }).click();
  await approvals.getByRole("button", { name: "Approve", exact: true }).waitFor(
    { state: "detached" },
  );
  check(
    sql(
      `select count(*) from private.support_access_requests where tenant_id=${
        lit(tenant)
      } and approved_by=${lit(owner.id)} and status='approved'`,
    ) === "1",
    "independent MFA owner approval persisted",
  );
  step = "audited browser read";
  await adminPage.bringToFront();
  await adminPage.getByRole("button", { name: "Load list", exact: true })
    .click();
  await adminPage.getByRole("button", { name: "Read with audit" }).click();
  await adminPage.locator("pre").filter({ hasText: "SYNTHETIC JIT CONTENT" })
    .waitFor();
  check(
    await adminPage.locator("pre").count() === 1,
    "approved scoped resource is displayed",
  );
  const requestId = sql(
    `select id::text from private.support_access_requests where tenant_id=${
      lit(tenant)
    }`,
  );
  check(
    sql(
      `select count(*) from private.support_access_events where request_id=${
        lit(requestId)
      } and event_type='read'`,
    ) === "1",
    "browser read is audited exactly once",
  );
  await adminPage.getByRole("button", { name: "Hide", exact: true }).click();
  check(
    await adminPage.locator("pre").count() === 0,
    "explicit hide clears confidential projection",
  );
  if (evidence) {
    await mkdir(evidence, { recursive: true });
    await adminPage.screenshot({
      path: `${evidence}/jit-desktop.png`,
      fullPage: true,
    });
  }
  await adminPage.setViewportSize({ width: 390, height: 844 });
  check(
    await adminPage.evaluate(() =>
      document.documentElement.scrollWidth <= innerWidth
    ),
    "mobile security screen has no horizontal overflow",
  );
  if (evidence) {
    await adminPage.screenshot({
      path: `${evidence}/jit-mobile.png`,
      fullPage: true,
    });
  }
  step = "revoke and reauthorize";
  await ownerPage.bringToFront();
  await approvals.getByRole("button", { name: "Revoke access", exact: true })
    .click();
  await approvals.getByRole("button", { name: "Revoke access", exact: true })
    .waitFor({ state: "detached" });
  check(
    (await request(
      `${prefix}/admin/support-access/requests/${requestId}/resource`,
      { token: adminToken },
    )).status === 403,
    "revoked grant denies another actual read",
  );
  await adminPage.bringToFront();
  await adminPage.getByRole("button", { name: "Load list", exact: true })
    .click();
  await adminPage.getByText(/^Revoked/).waitFor();
  check(
    await adminPage.getByRole("button", { name: "Read with audit" }).count() ===
      0,
    "browser refresh removes revoked read control",
  );
  step = "native employee restrictions";
  const employeePage = await pageFor(employee);
  check(
    await employeePage.getByRole("heading", {
      name: "Temporary support access (JIT)",
    }).count() === 0,
    "employee has no JIT approval panel",
  );
  check(
    await employeePage.getByRole("heading", { name: "Review unowned records" })
      .count() === 0,
    "employee has no ownership control",
  );
  console.log(
    `Local browser/Auth/Edge ownership + JIT: ${checks}/${checks} PASS`,
  );
} catch {
  // Playwright errors can contain DOM or filled values. Keep diagnostics secret-safe.
  console.error(`Local browser acceptance failed at: ${step}`);
  process.exitCode = 1;
} finally {
  await browser.close();
  for (const token of sessions.filter(Boolean)) {
    await request("/auth/v1/logout?scope=global", { method: "POST", token });
  }
  // Only fixtures created above. Keep immutable support/audit history; no audit purge.
  sql(
    `delete from public.documents where id=${lit(resource)} and tenant_id=${
      lit(tenant)
    };
    delete from public.user_tenants where tenant_id in (${lit(tenant)},${
      lit(other)
    });
    update public.tenants set status='blocked' where id=${lit(tenant)};
    delete from public.tenants where id=${lit(other)};`,
  );
  for (const user of users) {
    assert.ok(user.email.endsWith(`-${run}@example.test`));
    await request(`/auth/v1/admin/users/${user.id}`, {
      method: "DELETE",
      admin: true,
    });
  }
  console.log(
    "Synthetic accounts/business fixtures removed; blocked tenant and immutable JIT/audit metadata retained locally.",
  );
}
