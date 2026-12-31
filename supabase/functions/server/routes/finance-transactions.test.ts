import type { SupabaseClient } from "npm:@supabase/supabase-js@2.49.8";
import { financeTransactionRoutes } from "./finance-transactions.ts";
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
    contractVersion: "finance-transactions-v1",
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
  const app = financeTransactionRoutes(db);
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
Deno.test("transaction verified identity and list filters", async () => {
  const f = fixture();
  eq(
    (await f.request("/finance/transactions?kind=transfer&date=2026-12-31"))
      .status,
    200,
  );
  eq(f.calls[0].p_actor, actor);
  eq(f.calls[0].name, "finance_transactions_command");
  eq(f.calls[0].p_payload, { kind: "transfer", date: "2026-12-31" });
});
Deno.test("transaction approval requires fresh MFA before RPC", async () => {
  const f = fixture();
  eq(
    (await f.request("/finance/transactions/" + id + "/approve", {
      expectedVersion: 2,
      sourceVerified: true,
    })).status,
    403,
  );
  eq(f.calls.length, 0);
  eq(
    (await f.request("/finance/transactions/" + id + "/approve", {
      expectedVersion: 2,
      sourceVerified: true,
    }, true)).status,
    200,
  );
});
Deno.test("transaction validates bounded JSON and idempotency", async () => {
  const f = fixture();
  eq(
    (await f.request("/finance/transactions", {}, false, {
      "idempotency-key": "",
    })).status,
    422,
  );
  eq((await f.request("/finance/transactions", "{")).status, 422);
  eq(
    (await f.request("/finance/transactions", { note: "x".repeat(9000) }))
      .status,
    422,
  );
  eq(f.calls.length, 0);
});
for (
  const [code, status] of [
    ["FINANCE_DENIED", 403],
    ["FINANCE_INSUFFICIENT_FUNDS", 409],
    ["FINANCE_ACCOUNT_BLOCKED", 409],
    ["FINANCE_DATE_LOCKED", 409],
    ["private details", 503],
  ]
) {
  Deno.test("transaction sanitized " + code, async () => {
    const f = fixture({ message: code });
    const r = await f.request("/finance/transactions");
    eq(r.status, status);
    eq(
      (await r.json()).error.code,
      status === 503 ? "FINANCE_UNAVAILABLE" : code,
    );
  });
}
Deno.test("transaction scope and contract checked", async () => {
  const f = fixture(null, {
    tenantId: "b",
    contractVersion: "finance-transactions-v1",
    data: {},
  });
  eq((await f.request("/finance/transactions")).status, 503);
});
