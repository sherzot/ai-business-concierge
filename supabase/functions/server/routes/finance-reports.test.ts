import type { SupabaseClient } from "npm:@supabase/supabase-js@2.49.8";
import { financeReportRoutes } from "./finance-reports.ts";
const actor = "11111111-1111-4111-8111-111111111111",
  session = "22222222-2222-4222-8222-222222222222",
  id = "33333333-3333-4333-8333-333333333333";
function eq(a: unknown, b: unknown) {
  if (a !== b) throw new Error(`Expected ${b}, got ${a}`);
}
function fixture(error: unknown = null, tenant = "a") {
  const calls: Record<string, unknown>[] = [];
  const db = {
    auth: {
      getUser: () =>
        Promise.resolve({ data: { user: { id: actor } }, error: null }),
    },
    rpc: (_name: string, p: Record<string, unknown>) => {
      calls.push(p);
      return {
        abortSignal: () =>
          Promise.resolve({
            error,
            data: {
              contractVersion: "finance-reports-v1",
              tenantId: tenant,
              data: {
                reportId: id,
                kind: "accounts",
                month: "2020-01-01",
                expiresAt: new Date(Date.now() + 300000).toISOString(),
                rows: [{ label: "Account", amount: "-0.01" }],
                metrics: [],
              },
            },
          }),
      };
    },
  } as unknown as SupabaseClient;
  const router = financeReportRoutes(db);
  const req = (
    path: string,
    mfa = false,
    method = "GET",
    headers: Record<string, string> = {},
  ) => {
    const now = Math.floor(Date.now() / 1000);
    const token = "h." +
      btoa(
        JSON.stringify({
          sub: actor,
          session_id: session,
          exp: now + 3600,
          aal: mfa ? "aal2" : "aal1",
          amr: mfa ? [{ method: "totp", timestamp: now }] : [],
        }),
      ) + ".s";
    return router.request(path, {
      method,
      headers: {
        authorization: "Bearer " + token,
        "x-tenant-id": "a",
        ...headers,
      },
    });
  };
  return { calls, req, router };
}
Deno.test("finance report ordinary read verifies Auth identity, not request actor", async () => {
  const f = fixture();
  const r = await f.req(
    "/finance/reports?kind=accounts&month=2020-01-01",
    false,
    "GET",
    { "X-User-Id": "spoofed" },
  );
  eq(r.status, 200);
  eq(f.calls[0].p_actor, actor);
  eq(f.calls[0].p_session, session);
  eq(r.headers.get("cache-control"), "private, no-store");
});
Deno.test("finance report requires bearer and tenant", async () => {
  const f = fixture();
  eq((await f.router.request("/finance/reports")).status, 401);
  eq(
    (await f.req("/finance/reports?kind=cash&month=2020-01-01", false, "GET", {
      "x-tenant-id": "",
    })).status,
    403,
  );
  eq(f.calls.length, 0);
});
Deno.test("finance export and download require fresh verified token MFA", async () => {
  const f = fixture();
  eq((await f.req(`/finance/reports/${id}/export`, false, "POST")).status, 403);
  eq((await f.req(`/finance/reports/${id}/download`)).status, 403);
  eq(f.calls.length, 0);
  eq((await f.req(`/finance/reports/${id}/export`, true, "POST")).status, 200);
  eq(f.calls[0].p_action, "export");
});
Deno.test("finance download emits safe CSV without cached private output", async () => {
  const f = fixture();
  const r = await f.req(`/finance/reports/${id}/download`, true);
  eq(r.status, 200);
  eq(r.headers.get("content-type"), "text/csv; charset=utf-8");
  eq(r.headers.get("x-content-type-options"), "nosniff");
  eq((await r.text()).includes('"-0.01"'), true);
});
Deno.test("finance report invalid filters or methods never reach RPC", async () => {
  const f = fixture();
  eq(
    (await f.req(
      "/finance/reports?kind=budget&month=2020-01-01&accountId=" + id,
    )).status,
    422,
  );
  eq((await f.req(`/finance/reports/${id}/export`, true)).status, 422);
  eq((await f.req(`/finance/reports/${id}`, true, "POST")).status, 422);
  eq(f.calls.length, 0);
});
Deno.test("finance report known DB errors are bounded and unknown failures redacted", async () => {
  for (
    const [code, status] of [
      ["FINANCE_NOT_FOUND", 404],
      ["FINANCE_REPORT_STALE", 409],
      ["FINANCE_REPORT_LIMIT", 422],
      ["private-secret", 503],
    ] as const
  ) {
    const f = fixture({ message: code });
    const r = await f.req("/finance/reports?kind=accounts&month=2020-01-01");
    eq(r.status, status);
    eq(JSON.stringify(await r.json()).includes("private-secret"), false);
  }
});
Deno.test("finance report foreign envelope fails closed", async () => {
  const f = fixture(null, "foreign");
  eq(
    (await f.req("/finance/reports?kind=accounts&month=2020-01-01")).status,
    503,
  );
});
