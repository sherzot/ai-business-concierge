import type { SupabaseClient } from "npm:@supabase/supabase-js@2.49.8";
import { financeReconciliationRoutes } from "./finance-reconciliation.ts";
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
    contractVersion: "finance-reconciliation-v1",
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
  const app = financeReconciliationRoutes(db);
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

Deno.test("reconciliation verified identity and scoped RPC only", async () => {
  const f = fixture();
  const r = await f.request("/finance/reconciliation");
  eq(r.status, 200);
  eq(f.calls[0].name, "finance_reconciliation_command");
  eq(f.calls[0].p_actor, actor);
  eq(f.calls[0].p_session, sid);
  eq(f.calls[0].p_tenant, "a");
});
Deno.test("reconciliation upload malformed CSV never invokes RPC", async () => {
  const f = fixture();
  eq((await f.request("/finance/reconciliation", { csv: "bad" })).status, 422);
  eq(f.calls.length, 0);
});
Deno.test("reconciliation reject forged MFA and source", async () => {
  const f = fixture();
  eq(
    (await f.request("/finance/reconciliation/" + id + "/approve", {
      expectedVersion: 1,
      sourceVerified: true,
    })).status,
    403,
  );
  eq(
    (await f.request("/finance/reconciliation/" + id + "/approve", {
      expectedVersion: 1,
      sourceVerified: false,
    }, true)).status,
    422,
  );
  eq(f.calls.length, 0);
});
Deno.test("reconciliation known conflicts and unknown DB errors sanitized", async () => {
  const f = fixture({ message: "FINANCE_RECONCILIATION_EXISTS" });
  eq((await f.request("/finance/reconciliation")).status, 409);
  const bad = fixture({ message: "private bank account 1234" });
  const r = await bad.request("/finance/reconciliation");
  eq(r.status, 503);
  eq((await r.text()).includes("1234"), false);
});
Deno.test("reconciliation match requires idempotency and tenant", async () => {
  const f = fixture();
  const p = { batchId: id, lineId: id, effectId: id, reason: "Checked" };
  eq(
    (await f.request("/finance/reconciliation/match", p, false, {
      "idempotency-key": "",
    })).status,
    422,
  );
  eq(
    (await f.request("/finance/reconciliation/match", p, false, {
      "x-tenant-id": "",
    })).status,
    403,
  );
  eq(f.calls.length, 0);
});
Deno.test("reconciliation original goes through authenticated DB authorization", async () => {
  const f = fixture();
  eq(
    (await f.request("/finance/reconciliation/" + id + "/original")).status,
    200,
  );
  eq(f.calls[0].p_action, "original");
  eq(f.calls[0].p_id, id);
});
