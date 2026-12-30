import type { SupabaseClient } from "npm:@supabase/supabase-js@2.49.8";
import { ownershipRoutes } from "./ownership.ts";
const actor = "11111111-1111-4111-8111-111111111111";
const sid = "22222222-2222-4222-8222-222222222222";
function token(mfa = true) {
  const now = Date.now() / 1000;
  return `header.${
    btoa(
      JSON.stringify({
        sub: actor,
        session_id: sid,
        exp: now + 3600,
        aal: mfa ? "aal2" : "aal1",
        amr: [{ method: "totp", timestamp: now }],
      }),
    )
  }.signature`;
}
function equal(actual: unknown, expected: unknown) {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error(
      `Expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`,
    );
  }
}
function fixture(
  result: unknown = { data: { ok: true, data: [] }, error: null },
) {
  const calls: Record<string, unknown>[] = [];
  const db = {
    auth: {
      getUser: () =>
        Promise.resolve({ data: { user: { id: actor } }, error: null }),
    },
    rpc: (name: string, args: Record<string, unknown>) => {
      calls.push({ name, ...args });
      return Promise.resolve(result);
    },
  } as unknown as SupabaseClient;
  return { app: ownershipRoutes(db), calls };
}
Deno.test("ownership HTTP uses verified identity/session and tenant, ignores spoofed identity headers", async () => {
  const { app, calls } = fixture();
  const r = await app.request("/ownership/review?kind=document", {
    headers: {
      authorization: `Bearer ${token()}`,
      "x-user-id": sid,
      "x-tenant-id": "native-a",
      "x-trace-id": sid,
    },
  });
  equal(r.status, 200);
  equal(r.headers.get("cache-control"), "no-store");
  equal(calls[0].p_actor, actor);
  equal(calls[0].p_session, sid);
  equal(calls[0].p_tenant, "native-a");
  equal(calls[0].p_payload, { kind: "document", after: null });
  if (calls[0].p_trace === sid) throw new Error("spoofed trace accepted");
});
Deno.test("ownership denies aal1 before database RPC", async () => {
  const { app, calls } = fixture();
  const r = await app.request("/ownership/review?kind=document", {
    headers: { authorization: `Bearer ${token(false)}` },
  });
  equal(r.status, 403);
  equal((await r.json()).error.code, "MFA_STEP_UP_REQUIRED");
  equal(calls.length, 0);
});
Deno.test("ownership denies missing authentication", async () => {
  const { app, calls } = fixture();
  equal((await app.request("/ownership/review")).status, 401);
  equal(calls.length, 0);
});
Deno.test("ownership invalid and oversized body rejected before RPC", async () => {
  const { app, calls } = fixture();
  for (const body of ["{", "x".repeat(2049)]) {
    equal(
      (await app.request("/ownership/review", {
        method: "POST",
        headers: { authorization: `Bearer ${token()}` },
        body,
      })).status,
      422,
    );
  }
  equal(calls.length, 0);
});
for (
  const [name, result, status, code] of [
    [
      "DB policy",
      { data: { ok: false, code: "OWNERSHIP_DENIED" }, error: null },
      403,
      "OWNERSHIP_DENIED",
    ],
    [
      "concurrent owner",
      { data: { ok: false, code: "OWNERSHIP_CONFLICT" }, error: null },
      409,
      "OWNERSHIP_CONFLICT",
    ],
    [
      "invalid payload",
      { data: null, error: { code: "22023", message: "PRIVATE" } },
      422,
      "OWNERSHIP_INVALID_REQUEST",
    ],
    [
      "audit unavailable",
      { data: null, error: { code: "42501", message: "PRIVATE" } },
      503,
      "OWNERSHIP_UNAVAILABLE",
    ],
  ] as const
) {
  Deno.test(`ownership maps ${name} without raw details`, async () => {
    const { app } = fixture(result);
    const r = await app.request("/ownership/review?kind=document", {
      headers: { authorization: `Bearer ${token()}` },
    });
    equal(r.status, status);
    equal((await r.json()).error.code, code);
  });
}
Deno.test("ownership rejects unsupported methods", async () => {
  equal(
    (await fixture().app.request("/ownership/review", { method: "DELETE" }))
      .status,
    405,
  );
});
