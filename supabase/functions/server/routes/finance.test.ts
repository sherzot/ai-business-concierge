import { Hono } from "npm:hono@4.13.3";
import { financeRoutes } from "./finance.ts";
import type { SupabaseClient } from "npm:@supabase/supabase-js@2.49.8";
const user = "11111111-1111-4111-8111-111111111111",
  sid = "22222222-2222-4222-8222-222222222222";
function equal(a: unknown, b: unknown) {
  if (JSON.stringify(a) !== JSON.stringify(b)) {
    throw new Error(`Expected ${JSON.stringify(b)} got ${JSON.stringify(a)}`);
  }
}
function fixture(initial = "leader", beforeResponse?: () => void) {
  const state = {
    role: initial,
    live: true,
    active: true,
    platform: false,
    authenticated: true,
    audit: true,
    calls: 0,
  };
  const audits: unknown[] = [];
  const db = {
    auth: {
      getUser: () =>
        Promise.resolve({
          data: { user: state.authenticated ? { id: user } : null },
          error: null,
        }),
    },
    rpc: () => Promise.resolve({ data: state.live, error: null }),
    from: (table: string) => {
      const filters: Record<string, unknown> = {};
      let platform = false;
      const q = {
        select: () => q,
        eq: (k: string, v: unknown) => {
          filters[k] = v;
          return q;
        },
        in: (k: string, _v: unknown) => {
          if (k === "role") platform = true;
          return q;
        },
        limit: () => q,
        maybeSingle: () =>
          Promise.resolve({
            data: table === "tenants"
              ? state.active ? { id: "a" } : null
              : filters.tenant_id === "a"
              ? { role: state.role }
              : null,
            error: null,
          }),
        insert: (r: unknown) => {
          audits.push(r);
          return Promise.resolve({
            error: state.audit ? null : { code: "outage" },
          });
        },
        then: (resolve: (v: unknown) => unknown) =>
          Promise.resolve({
            data: platform && state.platform ? [{ tenant_id: "a" }] : [],
            error: null,
          }).then(resolve),
      };
      return q;
    },
  } as unknown as SupabaseClient;
  const provider = () => {
    state.calls++;
    beforeResponse?.();
    return Promise.resolve({
      source: "CBU" as const,
      currency: "USD",
      rate: "12000",
      nominal: "1",
      effectiveDate: "2026-12-30",
      fetchedAt: "2026-12-30T03:00:00Z",
      applicability: "confirmed_for_valuation_date" as const,
    });
  };
  const app = financeRoutes(
    db,
    provider,
    () => new Date("2026-12-30T04:00:00Z"),
  );
  const token = `header.${
    btoa(
      JSON.stringify({
        sub: user,
        session_id: sid,
        exp: Date.now() / 1000 + 3600,
        aal: "aal1",
      }),
    )
  }.signature`;
  const request = (
    input: unknown = { amount: "100", currency: "USD" },
    tenant = "a",
    auth = true,
  ) =>
    app.request("/finance/estimate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Tenant-Id": tenant,
        "X-User-Id": "spoofed",
        ...(auth ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: typeof input === "string" ? input : JSON.stringify(input),
    });
  return { state, request, audits, app };
}
for (const role of ["leader", "company_admin", "accounting", "accountant"]) {
  Deno.test(`finance HTTP ${role} estimates using verified actor and tenant`, async () => {
    const f = fixture(role);
    const r = await f.request();
    equal(r.status, 200);
    const body = await r.json();
    equal([body.data.tenantId, body.data.uzsAmount, body.data.source], [
      "a",
      "1200000",
      "CBU",
    ]);
    equal(r.headers.get("cache-control"), "private, no-store");
    const audit = JSON.stringify(f.audits);
    equal(audit.includes("spoofed") || audit.includes("1200000"), false);
  });
}
for (
  const role of [
    "hr",
    "employee",
    "department_head",
    "manager",
    "super_admin",
    "sub_admin",
    "unknown",
  ]
) {
  Deno.test(`finance HTTP denies ${role} before provider`, async () => {
    const f = fixture(role);
    equal((await f.request()).status, 403);
    equal(f.state.calls, 0);
  });
}
Deno.test("finance denies anonymous, foreign tenant, expired session, inactive tenant and mixed platform identity", async () => {
  const f = fixture();
  equal((await f.request(undefined, "a", false)).status, 401);
  equal((await f.request(undefined, "b")).status, 403);
  f.state.live = false;
  equal((await f.request()).status, 401);
  f.state.live = true;
  f.state.active = false;
  equal((await f.request()).status, 403);
  f.state.active = true;
  f.state.platform = true;
  equal((await f.request()).status, 403);
  equal(f.state.calls, 0);
});
Deno.test("finance rejects malformed/oversized/spoofed rate body before provider", async () => {
  const f = fixture();
  for (
    const b of [
      { amount: 100, currency: "USD" },
      { amount: "100", currency: "CNY" },
      { amount: "100", currency: "USD", rate: "1" },
      { amount: "1".repeat(2000), currency: "USD" },
      "not JSON",
    ]
  ) equal((await f.request(b)).status, 422);
  equal(f.state.calls, 0);
});
Deno.test("finance fails closed on audit outage and rechecks role after provider", async () => {
  const f = fixture();
  f.state.audit = false;
  equal((await f.request()).status, 503);
  equal(f.state.calls, 0);
  const g = fixture("leader", () => {
    g.state.role = "employee";
  });
  equal((await g.request()).status, 403);
  equal(g.state.calls, 1);
});
Deno.test("finance UZS identity never calls CBU", async () => {
  const f = fixture();
  const r = await f.request({ amount: "100.25", currency: "UZS" });
  equal(r.status, 200);
  equal(f.state.calls, 0);
  equal((await r.json()).data.source, "identity");
});

Deno.test("finance preserves server trace in redacted audit", async () => {
  const f = fixture();
  const trace = "33333333-3333-4333-8333-333333333333";
  const wrapper = new Hono<{ Variables: { trace_id: string } }>();
  wrapper.use("*", async (c, next) => {
    c.set("trace_id", trace);
    await next();
  });
  wrapper.route("/", f.app);
  const token = `header.${
    btoa(
      JSON.stringify({
        sub: user,
        session_id: sid,
        exp: Date.now() / 1000 + 3600,
      }),
    )
  }.signature`;
  const response = await wrapper.request("/finance/estimate", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "X-Tenant-Id": "a",
    },
    body: JSON.stringify({ amount: "100", currency: "USD" }),
  });
  equal(response.status, 200);
  equal((f.audits[0] as { trace_id: string }).trace_id, trace);
});
