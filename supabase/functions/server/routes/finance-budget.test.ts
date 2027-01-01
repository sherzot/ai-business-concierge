import type { SupabaseClient } from "npm:@supabase/supabase-js@2.49.8";
import { financeBudgetRoutes } from "./finance-budget.ts";
const actor = "11111111-1111-4111-8111-111111111111",
  sid = "22222222-2222-4222-8222-222222222222",
  id = "33333333-3333-4333-8333-333333333333",
  key = "44444444-4444-4444-8444-444444444444";
function eq(a: unknown, b: unknown) {
  if (JSON.stringify(a) !== JSON.stringify(b)) {
    throw new Error(`Expected ${b}, got ${a}`);
  }
}
function fixture(
  error: unknown = null,
  result: unknown = {
    tenantId: "a",
    contractVersion: "finance-budget-v1",
    data: { id, version: 1 },
  },
) {
  const calls: Record<string, unknown>[] = [];
  const db = {
    auth: {
      getUser: () =>
        Promise.resolve({ data: { user: { id: actor } }, error: null }),
    },
    rpc: (name: string, p: Record<string, unknown>) => {
      calls.push({ name, ...p });
      return Promise.resolve({ data: result, error });
    },
  } as unknown as SupabaseClient;
  const app = financeBudgetRoutes(db);
  function request(
    path: string,
    body?: unknown,
    mfa = false,
    headers: Record<string, string> = {},
  ) {
    const now = Math.floor(Date.now() / 1000);
    const token = `h.${
      btoa(
        JSON.stringify({
          sub: actor,
          session_id: sid,
          exp: now + 3600,
          aal: mfa ? "aal2" : "aal1",
          amr: [{ method: "totp", timestamp: now }],
        }),
      )
    }.s`;
    return app.request(path, {
      method: body === undefined ? "GET" : "POST",
      headers: {
        authorization: `Bearer ${token}`,
        "content-type": "application/json",
        "x-tenant-id": "a",
        "x-user-id": id,
        "x-trace-id": id,
        "idempotency-key": key,
        ...headers,
      },
      ...(body === undefined
        ? {}
        : { body: typeof body === "string" ? body : JSON.stringify(body) }),
    });
  }
  return { request, calls, app };
}

Deno.test("budget read verifies Auth and tenant before RPC; private no-store", async () => {
  const f = fixture();
  const r = await f.request("/finance/budgets?month=2026-01-01");
  eq(r.status, 200);
  eq(r.headers.get("cache-control"), "private, no-store");
  eq(f.calls[0].name, "finance_budget_command");
  eq(f.calls[0].p_actor, actor);
  eq(f.calls[0].p_tenant, "a");
});
Deno.test("budget approval requires fresh transport MFA", async () => {
  const f = fixture();
  const r = await f.request("/finance/budgets/" + id + "/approve", {
    expectedVersion: 2,
    sourceVerified: true,
  });
  eq(r.status, 403);
  eq(f.calls.length, 0);
});
Deno.test("budget approval forwards verified session and expected version", async () => {
  const f = fixture();
  const r = await f.request("/finance/budgets/" + id + "/approve", {
    expectedVersion: 2,
    sourceVerified: true,
  }, true);
  eq(r.status, 200);
  eq(f.calls[0].p_session, sid);
  eq(f.calls[0].p_id, id);
});
Deno.test("budget draft rejects identity spoof and oversized body", async () => {
  const f = fixture();
  const r = await f.request("/finance/budgets", {
    kind: "close",
    month: "2026-01-01",
    data: { sourceRef: "TEST", reason: "Review" },
    tenantId: "b",
  });
  eq(r.status, 422);
  eq(f.calls.length, 0);
  const big = await f.request("/finance/budgets", " ".repeat(74000));
  eq(big.status, 422);
});
Deno.test("budget checks resource UUID and request key", async () => {
  const f = fixture();
  eq((await f.request("/finance/budgets/not-uuid")).status, 422);
  eq(
    (await f.request(
      "/finance/budgets/" + id + "/submit",
      { expectedVersion: 1 },
      false,
      { "idempotency-key": "bad" },
    )).status,
    422,
  );
  eq(f.calls.length, 0);
});
Deno.test("budget maps preflight lock and redacts unrecognized database errors", async () => {
  for (
    const [message, status, code] of [[
      "FINANCE_CLOSE_BLOCKED",
      409,
      "FINANCE_CLOSE_BLOCKED",
    ], ["secret detail", 503, "FINANCE_UNAVAILABLE"]] as const
  ) {
    const f = fixture({ message });
    const r = await f.request("/finance/budgets?month=2026-01-01");
    eq(r.status, status);
    eq((await r.json()).error.code, code);
  }
});
Deno.test("budget rejects cross-tenant and wrong-version responses", async () => {
  for (
    const result of [{
      tenantId: "b",
      contractVersion: "finance-budget-v1",
      data: {},
    }, { tenantId: "a", contractVersion: "other", data: {} }]
  ) {
    const f = fixture(null, result);
    eq((await f.request("/finance/budgets?month=2026-01-01")).status, 503);
  }
});
