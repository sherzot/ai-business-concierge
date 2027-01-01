import type { SupabaseClient } from "npm:@supabase/supabase-js@2.49.8";
import { financeArapRoutes } from "./finance-arap.ts";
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
    contractVersion: "finance-arap-v1",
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
  const app = financeArapRoutes(db);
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

Deno.test("ARAP list uses verified actor/session and explicit read filters", async () => {
  const f = fixture();
  eq(
    (await f.request("/finance/arap/obligations?side=ar&asOf=2026-12-31"))
      .status,
    200,
  );
  eq(f.calls[0].name, "finance_arap_command");
  eq(f.calls[0].p_actor, actor);
  eq(f.calls[0].p_session, sid);
  eq(f.calls[0].p_payload, { side: "ar", asOf: "2026-12-31" });
});
Deno.test("ARAP approval requires fresh MFA before RPC", async () => {
  const f = fixture();
  eq(
    (await f.request("/finance/arap/proposals/" + id + "/approve", {
      expectedVersion: 2,
      sourceVerified: true,
    })).status,
    403,
  );
  eq(f.calls.length, 0);
  eq(
    (await f.request("/finance/arap/proposals/" + id + "/approve", {
      expectedVersion: 2,
      sourceVerified: true,
    }, true)).status,
    200,
  );
});
Deno.test("ARAP bounded input and mutation keys fail before RPC", async () => {
  const f = fixture();
  eq(
    (await f.request("/finance/arap/proposals", {}, false, {
      "idempotency-key": "",
    })).status,
    422,
  );
  eq((await f.request("/finance/arap/proposals", "{")).status, 422);
  eq(
    (await f.request("/finance/arap/proposals", {
      kind: "party",
      data: { name: "x".repeat(9000) },
    })).status,
    422,
  );
  eq(f.calls.length, 0);
});
for (
  const code of [
    "FINANCE_ALLOCATION_EXCEEDED",
    "FINANCE_LINK_CONFLICT",
    "FINANCE_PAYMENT_BLOCKED",
    "FINANCE_PARTY_BLOCKED",
    "FINANCE_DATE_LOCKED",
  ]
) {
  Deno.test("ARAP maps " + code, async () => {
    const f = fixture({ message: code });
    const r = await f.request("/finance/arap/parties");
    eq(r.status, 409);
    eq((await r.json()).error.code, code);
  });
}
Deno.test("ARAP hides private DB errors and mismatched envelopes", async () => {
  const f = fixture({ message: "secret field" });
  const r = await f.request("/finance/arap/parties");
  eq(r.status, 503);
  eq((await r.json()).error.code, "FINANCE_UNAVAILABLE");
  eq(
    (await fixture(null, {
      tenantId: "b",
      contractVersion: "finance-arap-v1",
      data: {},
    }).request("/finance/arap/parties")).status,
    503,
  );
});
