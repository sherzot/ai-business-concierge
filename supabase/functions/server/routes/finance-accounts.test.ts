import type { SupabaseClient } from "npm:@supabase/supabase-js@2.49.8";
import { financeAccountRoutes } from "./finance-accounts.ts";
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
    contractVersion: "finance-accounts-v1",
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
  const app = financeAccountRoutes(db);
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
Deno.test("account read uses verified actor/session; no MFA for read", async () => {
  const f = fixture();
  eq((await f.request("/finance/accounts")).status, 200);
  eq(f.calls[0].p_actor, actor);
  eq(f.calls[0].p_session, sid);
  eq(f.calls[0].p_action, "list");
  eq(f.calls[0].p_trace === id, false);
});
Deno.test("account drafts require idempotency key and bounded JSON", async () => {
  const f = fixture();
  eq(
    (await f.request("/finance/accounts", {}, false, { "idempotency-key": "" }))
      .status,
    422,
  );
  eq((await f.request("/finance/accounts", "{")).status, 422);
  eq(
    (await f.request("/finance/accounts", { name: "x".repeat(9000) })).status,
    422,
  );
  eq(f.calls.length, 0);
});
for (const action of ["approve", "archive"]) {
  Deno.test(`account ${action} requires fresh MFA before RPC`, async () => {
    const f = fixture();
    eq(
      (await f.request(`/finance/accounts/${id}/${action}`, {
        expectedVersion: 1,
        ...(action === "approve" ? { sourceVerified: true } : {}),
      })).status,
      403,
    );
    eq(f.calls.length, 0);
    eq(
      (await f.request(`/finance/accounts/${id}/${action}`, {
        expectedVersion: 1,
        ...(action === "approve" ? { sourceVerified: true } : {}),
      }, true)).status,
      200,
    );
  });
}
Deno.test("draft edits and freeze do not silently require MFA", async () => {
  const f = fixture();
  eq(
    (await f.request(`/finance/accounts/${id}/freeze`, {
      expectedVersion: 1,
      reason: "review",
    })).status,
    200,
  );
  eq(
    (await f.request(`/finance/accounts/${id}/edit`, {
      expectedVersion: 1,
      name: "safe",
      code: "CASH",
      sourceAccountRef: "SAFE",
    })).status,
    200,
  );
});
Deno.test("authority fields, foreign IDs and source flags fail closed", async () => {
  const f = fixture();
  eq((await f.request("/finance/accounts", { role: "leader" })).status, 422);
  eq((await f.request("/finance/accounts/not-uuid")).status, 422);
  eq(
    (await f.request(`/finance/accounts/${id}/approve`, {
      expectedVersion: 1,
      sourceVerified: false,
    }, true)).status,
    422,
  );
  eq(f.calls.length, 0);
});
for (
  const [code, status] of [
    ["FINANCE_DENIED", 403],
    ["FINANCE_CONFLICT", 409],
    ["FINANCE_UNAUTHORIZED", 401],
    ["FINANCE_FX_DEFERRED", 422],
    ["FINANCE_NOT_FOUND", 404],
    ["raw secret failure", 503],
  ] as const
) {
  Deno.test(`account RPC ${code} maps safe response`, async () => {
    const f = fixture({ message: code });
    const r = await f.request("/finance/accounts");
    eq(r.status, status);
    const s = await r.text();
    eq(s.includes("raw secret"), false);
    eq(r.headers.get("cache-control"), "private, no-store");
  });
}
Deno.test("anonymous denied; missing provenance cannot be exposed", async () => {
  const f = fixture();
  eq((await f.app.request("/finance/accounts")).status, 401);
  eq(f.calls.length, 0);
  eq(
    (await fixture(null, { data: {} }).request("/finance/accounts")).status,
    503,
  );
});
Deno.test("correction approval enforces verified MFA before RPC", async () => {
  const f = fixture(),
    path = `/finance/accounts/${id}/correction-approve`,
    p = { expectedVersion: 1, sourceVerified: true };
  eq((await f.request(path, p)).status, 403);
  eq(f.calls.length, 0);
  eq((await f.request(path, p, true)).status, 200);
  eq(f.calls[0].p_action, "correction-approve");
});
Deno.test("correction source and reversal payloads cannot inject authority", async () => {
  const f = fixture(), path = `/finance/accounts/${id}/correction`;
  const p = {
    expectedVersion: 1,
    kind: "reversal",
    sourceRef: "SYNTHETIC",
    reason: "Error",
  };
  eq((await f.request(path, { ...p, approvedBy: actor })).status, 422);
  eq((await f.request(path, { ...p, amount: "0" })).status, 422);
  eq((await f.request(path, p)).status, 200);
  eq(f.calls[0].p_actor, actor);
});
