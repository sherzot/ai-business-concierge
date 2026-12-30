// Real local Auth/MFA/Edge/PostgREST/PostgreSQL + optional browser acceptance.
// No remote targets; immutable synthetic finance history is retained in blocked tenants.
import assert from "node:assert/strict";
import process from "node:process";
import { execFileSync } from "node:child_process";
import { createHash, createHmac } from "node:crypto";
import { Buffer } from "node:buffer";
import { chmodSync, existsSync, readFileSync, writeFileSync } from "node:fs";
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
// Explicit local-only sample dataset; NEVER included in migration/automatic seed.
const ta = "local-business-demo-v1";
const secretPath = process.argv[3];
assert.ok(
  secretPath?.startsWith("/tmp/"),
  "private /tmp credentials path required",
);
const vault = existsSync(secretPath)
  ? JSON.parse(readFileSync(secretPath, "utf8"))
  : { password: "Synthetic-" + crypto.randomUUID() + "Aa1!", users: [] };
const persist = () => {
  writeFileSync(secretPath, JSON.stringify(vault), { mode: 0o600 });
  chmodSync(secretPath, 0o600);
};
const uid = (kind, n) => {
  const h = createHash("sha256").update(`local-business-demo-v1:${kind}:${n}`)
    .digest("hex");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-8${
    h.slice(17, 20)
  }-${h.slice(20, 32)}`;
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
const post = (path, u, body, key = crypto.randomUUID()) =>
  req(base + path, { method: "POST", token: u.token, tenant: ta, body, key });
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
  const factor = u.factor
    ? { status: 200, data: u.factor }
    : await req("/auth/v1/factors", {
      method: "POST",
      token: u.token,
      body: {
        factor_type: "totp",
        friendly_name: "Synthetic finance approval",
      },
    });
  assert.equal(factor.status, 200, "factor enrollment");
  u.factor = factor.data;
  persist();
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
  u.token = verify.data.access_token;
  u.refresh = verify.data.refresh_token;
}

for (
  const [i, role] of [
    "accounting",
    "leader",
    "hr",
    "department_head",
    "employee",
  ].entries()
) {
  let u = vault.users.find((x) => x.role === role);
  if (!u) {
    const email = `local-business-demo-${i + 1}@example.test`;
    const r = await req("/auth/v1/admin/users", {
      method: "POST",
      admin: true,
      body: { email, password: vault.password, email_confirm: true },
    });
    assert.equal(r.status, 200, "synthetic local user creation");
    u = { id: r.data.id, email, role };
    vault.users.push(u);
    persist();
  }
}
const q = (v) => lit(v),
  tenant = q(ta),
  maker = vault.users[0],
  checker = vault.users[1];
// One atomic business fixture transaction; ids are stable and inserts never overwrite user data.
const statements = ["begin;"];
for (let i = 1; i <= 5; i++) {
  statements.push(
    `insert into public.tenants(id,name,status) values(${
      q(i === 1 ? ta : ta + "-" + i)
    },${
      q("SYNTHETIC Demo company " + i)
    },'active') on conflict(id) do nothing;`,
  );
}
for (const u of vault.users) {
  statements.push(
    `insert into public.user_tenants(user_id,tenant_id,role,full_name,status,department) values(${
      q(u.id)
    },${tenant},${q(u.role)},${
      q("SYNTHETIC " + u.role)
    },'active','Demo') on conflict(user_id,tenant_id) do nothing;`,
  );
}
for (let i = 1; i <= 5; i++) {
  const u = vault.users[i - 1],
    id = (k) => q(uid(k, i)),
    title = q("SYNTHETIC sample " + i),
    user = q(u.id),
    owner = q(maker.id),
    meta = q(
      JSON.stringify({ synthetic: true, seed: "local-business-demo-v1" }),
    );
  statements.push(
    `insert into public.employee_profiles(id,user_id,tenant_id,last_name,first_name,position,department,notes,created_by) values(${
      id("hr")
    },${user},${tenant},'SYNTHETIC',${
      q("Person " + i)
    },'Demo role','Demo','Synthetic test profile; no real PII',${owner}) on conflict(id) do nothing;`,
    `insert into public.tasks(id,tenant_id,title,status,priority,owner_id,department,assignee,tags) values(${
      id("task")
    },${tenant},${title},'todo','medium',${owner},'Demo',${
      q(JSON.stringify({ id: u.id, name: "SYNTHETIC " + i }))
    }::jsonb,array['synthetic']) on conflict(id) do nothing;`,
    `insert into public.inbox_items(id,tenant_id,source,sender,subject,preview,timestamp,category,priority,source_message_id,owner_id,department) values(${
      id("inbox")
    },${tenant},'email','{"name":"SYNTHETIC","email":"sender@example.test"}',${title},'Synthetic native inbox sample',now(),'general','medium',${
      q("local-demo-" + i)
    },${user},'Demo') on conflict(id) do nothing;`,
    `insert into public.documents(id,tenant_id,title,content,metadata,owner_id,department) values(${
      id("document")
    },${tenant},${title},'Synthetic test document. Not legal advice.',${meta}::jsonb,${user},'Demo') on conflict(id) do nothing;`,
    `insert into public.doc_templates(id,slug,category,title_uz,template_uz,fields) values(${
      id("template")
    },${
      q("local-demo-" + i)
    },'boshqa',${title},'SYNTHETIC {{name}}','[{"name":"name","label_uz":"Ism","type":"text","required":true}]') on conflict(id) do nothing;`,
    `insert into public.doc_generated(id,tenant_id,user_id,template_id,title,document_id,fields_data) values(${
      id("generated")
    },${tenant},${user},${id("template")},${title},${
      id("document")
    },'{"name":"SYNTHETIC"}') on conflict(id) do nothing;`,
    `insert into public.notifications(id,tenant_id,user_id,title,message,task_id) values(${
      id("notification")
    },${tenant},${user},${title},'Synthetic test notification',${
      id("task")
    }) on conflict(id) do nothing;`,
    `insert into public.ai_conversations(id,tenant_id,user_id,platform,topic,total_messages) values(${
      id("conversation")
    },${tenant},${user},'web','biznes',1) on conflict(id) do nothing;`,
    `insert into public.ai_messages(id,conversation_id,tenant_id,role,content) values(${
      id("message")
    },${
      id("conversation")
    },${tenant},'user','SYNTHETIC test question; no provider call') on conflict(id) do nothing;`,
    `insert into public.ai_feedback(id,message_id,tenant_id,user_id,rating,comment) values(${
      id("feedback")
    },${
      id("message")
    },${tenant},${user},1,'SYNTHETIC fixture rating') on conflict(id) do nothing;`,
    `insert into public.knowledge_base(id,tenant_id,category,question,answer,tags) values(${
      id("knowledge")
    },${tenant},'boshqa',${title},'SYNTHETIC sample; not verified knowledge',array['synthetic']) on conflict(id) do nothing;`,
    `insert into public.catalogs(id,tenant_id,name,description,price,metadata) values(${
      id("catalog")
    },${tenant},${title},'SYNTHETIC service',${
      i * 100000
    },${meta}::jsonb) on conflict(id) do nothing;`,
    `insert into public.orders(id,tenant_id,telegram_chat_id,status,total_amount,items,notes) values(${
      id("order")
    },${tenant},0,'cancelled',${i * 100000},${
      q(JSON.stringify([{
        catalog_id: uid("catalog", i),
        name: "SYNTHETIC",
        price: i * 100000,
        qty: 1,
      }]))
    }::jsonb,'SYNTHETIC inert order; no bot or delivery') on conflict(id) do nothing;`,
    `insert into public.subscriptions(id,tenant_id,plan,status,metadata) values(${
      id("subscription")
    },${
      q(i === 1 ? ta : ta + "-" + i)
    },'free','expired',${meta}::jsonb) on conflict(id) do nothing;`,
    `insert into public.payments(id,tenant_id,subscription_id,provider,provider_payment_id,amount,status,metadata) values(${
      id("payment")
    },${q(i === 1 ? ta : ta + "-" + i)},${id("subscription")},'click',${
      q("SYNTHETIC-LOCAL-" + i)
    },${i * 10000},'cancelled',${meta}::jsonb) on conflict(id) do nothing;`,
    `insert into public.contact_requests(id,full_name,company_name,phone,email,business_type,message,source,status,tenant_id) values(${
      id("contact")
    },'SYNTHETIC Person',${title},'SYNTHETIC-NO-PHONE',${
      q("local-demo-" + i + "@example.test")
    },'llc','SYNTHETIC request','other','rejected',${tenant}) on conflict(id) do nothing;`,
  );
}
statements.push("commit;");
sql(statements.join("\n"));
for (const u of [maker, checker]) {
  const r = await req("/auth/v1/token?grant_type=password", {
    method: "POST",
    body: { email: u.email, password: vault.password },
  });
  assert.equal(r.status, 200, "local login");
  u.token = r.data.access_token;
}
await mfa(checker);
for (let i = 1; i <= 5; i++) {
  const mutation = async (action, u, payload, id) => {
    const r = await post(
      action === "create"
        ? "/finance/accounts"
        : `/finance/accounts/${id}/${action}`,
      u,
      payload,
      uid("finance-" + action, i),
    );
    assert.equal(r.status, 200, `local sample ${i} ${action}`);
    return data(r);
  };
  const a = await mutation("create", maker, {
    code: "DEMO_" + i,
    name: "SYNTHETIC UZS " + i,
    kind: "cash",
    currency: "UZS",
    sourceAccountRef: "DEMO_" + i,
  });
  await mutation("opening", maker, {
    expectedVersion: 1,
    amount: String(i * 100000) + ".00",
    cutoverDate: "2026-01-01",
    sourceType: "cash_count",
    sourceRef: "SYNTHETIC-COUNT-" + i,
    note: "Synthetic only; not a real pilot balance",
  }, a.id);
  await mutation("submit", maker, { expectedVersion: 2 }, a.id);
  await mutation("approve", checker, {
    expectedVersion: 3,
    sourceVerified: true,
  }, a.id);
  await mutation("freeze", checker, {
    expectedVersion: 4,
    reason: "Synthetic correction demo",
  }, a.id);
  await mutation("correction", maker, {
    expectedVersion: 5,
    kind: i <= 3 ? "correction" : "reversal",
    ...(i <= 3 ? { amount: String(i * 120000) + ".00" } : {}),
    sourceRef: "SYNTHETIC-CORRECTION-" + i,
    reason: "Synthetic demonstration",
  }, a.id);
  await mutation("correction-approve", checker, {
    expectedVersion: 6,
    sourceVerified: true,
  }, a.id);
}
persist();
const tables = [
  "user_tenants",
  "employee_profiles",
  "tasks",
  "inbox_items",
  "documents",
  "doc_generated",
  "notifications",
  "ai_conversations",
  "ai_messages",
  "ai_feedback",
  "knowledge_base",
  "catalogs",
  "orders",
  "subscriptions",
  "payments",
  "contact_requests",
];
const proof = { tenant: ta, localOnly: true, records: {} };
for (const table of tables) {
  const n = Number(
    sql(
      `select count(*) from public.${table} where ${
        ["subscriptions", "payments"].includes(table)
          ? `tenant_id in (${
            [1, 2, 3, 4, 5].map((i) => q(i === 1 ? ta : ta + "-" + i)).join(",")
          })`
          : `tenant_id=${tenant}`
      }`,
    ),
  );
  assert.equal(n, 5, table);
  proof.records[table] = n;
}
assert.equal(
  Number(
    sql(
      "select count(*) from public.doc_templates where slug like 'local-demo-%'",
    ),
  ),
  5,
);
proof.records.doc_templates = 5;
for (
  const table of [
    "finance_accounts",
    "finance_openings",
    "finance_initial_balances",
    "finance_corrections",
    "finance_balance_effects",
  ]
) {
  const n = Number(
    sql(`select count(*) from private.${table} where tenant_id=${tenant}`),
  );
  assert.equal(n, 5, table);
  proof.records[table] = n;
}
console.log(JSON.stringify(proof));
