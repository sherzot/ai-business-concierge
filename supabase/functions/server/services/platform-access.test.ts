import type { SupabaseClient } from "npm:@supabase/supabase-js@2.49.8";
import { supportAccessRoutes } from "../routes/support-access.ts";
import {
  authorizePlatformRequest,
  authorizePlatformRoute,
  nativeTenantRole,
  PlatformAccessError,
  platformAudit,
  platformCompany,
  platformOperator,
  platformUser,
  requireAuthenticatedSession,
  requirePrivilegedSession,
  supportAccess,
} from "./platform-access.ts";
const actor = "11111111-1111-4111-8111-111111111111";
const sid = "22222222-2222-4222-8222-222222222222";
const now = 1800000000000;
function equal(a: unknown, b: unknown) {
  if (JSON.stringify(a) !== JSON.stringify(b)) {
    throw new Error(`Expected ${JSON.stringify(b)}, got ${JSON.stringify(a)}`);
  }
}
function token(extra: Record<string, unknown> = {}) {
  return `header.${
    btoa(
      JSON.stringify({
        sub: actor,
        session_id: sid,
        exp: now / 1000 + 3600,
        aal: "aal2",
        amr: [{ method: "totp", timestamp: now / 1000 }],
        ...extra,
      }),
    )
  }.signature`;
}
function fixture() {
  const calls: Record<string, unknown>[] = [];
  const db = {
    auth: {
      getUser: (_token: string) =>
        Promise.resolve({ data: { user: { id: actor } }, error: null }),
    },
    rpc: (name: string, args: Record<string, unknown>) => {
      calls.push({ name, ...args });
      return Promise.resolve({
        data: { ok: true, data: { accepted: true } },
        error: null,
      });
    },
  };
  return { db: db as unknown as SupabaseClient, raw: db, calls };
}
async function denied(fn: () => unknown | Promise<unknown>, code: string) {
  try {
    await fn();
  } catch (e) {
    if (e instanceof PlatformAccessError) {
      equal(e.code, code);
      return;
    }
    throw e;
  }
  throw new Error("Expected denial");
}
Deno.test("verified Auth identity and recent TOTP establish privileged session", async () => {
  equal(
    await requirePrivilegedSession(fixture().db, `Bearer ${token()}`, now),
    { userId: actor, sessionId: sid },
  );
});
for (
  const [name, claims, code] of [
    ["no MFA", { aal: "aal1" }, "MFA_STEP_UP_REQUIRED"],
    ["metadata assurance ignored", {
      aal: "aal1",
      user_metadata: { aal: "aal2" },
    }, "MFA_STEP_UP_REQUIRED"],
    ["password AMR ignored", {
      amr: [{ method: "password", timestamp: now / 1000 }],
    }, "MFA_STEP_UP_REQUIRED"],
    [
      "stale MFA",
      { amr: [{ method: "totp", timestamp: now / 1000 - 301 }] },
      "MFA_STEP_UP_REQUIRED",
    ],
    [
      "future MFA",
      { amr: [{ method: "totp", timestamp: now / 1000 + 31 }] },
      "MFA_STEP_UP_REQUIRED",
    ],
    ["wrong subject", { sub: sid }, "UNAUTHORIZED"],
    ["expired JWT", { exp: now / 1000 }, "UNAUTHORIZED"],
    ["missing session", { session_id: null }, "UNAUTHORIZED"],
  ] as const
) {
  Deno.test(name, () =>
    denied(
      () =>
        requirePrivilegedSession(fixture().db, `Bearer ${token(claims)}`, now),
      code,
    ));
}
Deno.test("forged claims cannot bypass Auth validation", async () => {
  const f = fixture();
  f.raw.auth.getUser = () =>
    Promise.resolve({
      data: { user: null },
      error: { message: "secret" },
    }) as never;
  await denied(
    () => requirePrivilegedSession(f.db, `Bearer ${token()}`, now),
    "UNAUTHORIZED",
  );
});
Deno.test("Auth outage fails closed with no internal details", async () => {
  const f = fixture();
  f.raw.auth.getUser = () => {
    throw new Error("private connection");
  };
  await denied(
    () => requirePrivilegedSession(f.db, `Bearer ${token()}`, now),
    "AUTH_UNAVAILABLE",
  );
});
Deno.test("subadmin has metadata scope only; admin AI/risk cannot read tenant data", () => {
  for (const path of ["/admin/companies", "/admin/health"]) {
    authorizePlatformRoute("sub_admin", "GET", path);
  }
  for (
    const [role, method, path] of [
      ["sub_admin", "PATCH", "/admin/tenants/x/status"],
      ["sub_admin", "GET", "/admin/users"],
      ["super_admin", "POST", "/admin/ai/chat"],
      ["super_admin", "GET", "/admin/ai-stats"],
      ["super_admin", "GET", "/admin/risk/scans"],
    ] as const
  ) {
    try {
      authorizePlatformRoute(role, method, path);
    } catch (e) {
      if (e instanceof PlatformAccessError) continue;
      throw e;
    }
    throw new Error("scope bypass");
  }
});
Deno.test("explicit projections remove bank details HR PII and audit content", () => {
  const row = {
    id: "x",
    bank_account: "secret",
    email: "private",
    full_name: "private",
    phone: "private",
    content: "secret",
    payload: { secret: true },
  };
  equal(platformCompany(row).bank_account, undefined);
  equal(platformUser(row).email, "");
  equal(platformUser(row).full_name, null);
  equal(platformAudit(row).payload, null);
  for (const project of [platformCompany, platformUser, platformAudit]) {
    equal(JSON.stringify(project(row)).includes("secret"), false);
  }
});
Deno.test("RPC actor and session come from verified context not payload", async () => {
  const f = fixture();
  await supportAccess(f.db, { userId: actor, sessionId: sid }, "request", {
    p_actor: sid,
  });
  equal(f.calls[0].p_actor, actor);
  equal(f.calls[0].p_session, sid);
  equal(typeof f.calls[0].p_trace, "string");
});
Deno.test("RPC failure cannot expose data or database errors", async () => {
  const f = fixture();
  f.raw.rpc = () =>
    Promise.resolve({
      data: null,
      error: { code: "XX000", message: "private" },
    }) as never;
  await denied(
    () => supportAccess(f.db, { userId: actor, sessionId: sid }, "read", {}),
    "SUPPORT_ACCESS_UNAVAILABLE",
  );
});
Deno.test("malformed RPC envelope fails closed", async () => {
  const f = fixture();
  f.raw.rpc = () =>
    Promise.resolve({ data: { data: { secret: true } }, error: null }) as never;
  await denied(
    () => supportAccess(f.db, { userId: actor, sessionId: sid }, "read", {}),
    "SUPPORT_ACCESS_UNAVAILABLE",
  );
});
Deno.test("SQL denial is mapped without passing through arbitrary errors", async () => {
  const f = fixture();
  f.raw.rpc = () =>
    Promise.resolve({
      data: { ok: false, code: "PRIVATE" },
      error: null,
    }) as never;
  await denied(
    () => supportAccess(f.db, { userId: actor, sessionId: sid }, "read", {}),
    "SUPPORT_ACCESS_DENIED",
  );
});
Deno.test("platform membership lookup uses active roles and active tenant fail closed", async () => {
  for (
    const [members, tenant, error, expected] of [[[], null, null, false], [
      [{ tenant_id: "a" }],
      { id: "a" },
      null,
      true,
    ], [[{ tenant_id: "a" }], null, null, false]] as const
  ) {
    const seen: string[] = [];
    const db = {
      from: (table: string) => {
        const q = {
          select: () => q,
          eq: () => q,
          in: (column: string, values: unknown) => {
            seen.push(`${column}:${JSON.stringify(values)}`);
            return q;
          },
          limit: () => q,
          maybeSingle: () => Promise.resolve({ data: tenant, error }),
          then: (resolve: (v: unknown) => unknown) =>
            Promise.resolve({ data: members, error }).then(resolve),
        };
        seen.push(table);
        return q;
      },
    } as unknown as SupabaseClient;
    equal(await platformOperator(db, actor), expected);
    equal(seen.includes('role:["super_admin","sub_admin"]'), true);
  }
  const db = {
    from: () => ({
      select: () => ({
        eq: () => ({
          eq: () => ({
            in: () =>
              Promise.resolve({ data: null, error: { message: "private" } }),
          }),
        }),
      }),
    }),
  } as unknown as SupabaseClient;
  await denied(() => platformOperator(db, actor), "ACCESS_UNAVAILABLE");
});
function httpFixture() {
  const f = fixture();
  const app = supportAccessRoutes(f.db);
  const claims = {
    exp: Date.now() / 1000 + 3600,
    amr: [{ method: "totp", timestamp: Math.floor(Date.now() / 1000) }],
  };
  const headers = {
    authorization: `Bearer ${token(claims)}`,
    "content-type": "application/json",
  };
  return { ...f, app, headers };
}
Deno.test("HTTP request route delegates one bounded object to audited RPC", async () => {
  const f = httpFixture();
  const res = await f.app.request("/admin/support-access/requests", {
    method: "POST",
    headers: f.headers,
    body: JSON.stringify({ tenant_id: "a", resource_id: sid }),
  });
  equal(res.status, 200);
  equal(f.calls[0].p_action, "request");
  equal(f.calls[0].p_actor, actor);
});
Deno.test("HTTP approval route binds resource ID to URL", async () => {
  const f = httpFixture();
  const res = await f.app.request(`/support-access/requests/${sid}/decision`, {
    method: "POST",
    headers: f.headers,
    body: JSON.stringify({ id: actor, decision: "approve" }),
  });
  equal(res.status, 200);
  equal(f.calls[0].p_payload, { id: sid, decision: "approve" });
});
Deno.test("HTTP invalid, array and oversized JSON never reaches RPC", async () => {
  for (
    const body of ["bad", "[]", JSON.stringify({ reason: "x".repeat(8192) })]
  ) {
    const f = httpFixture();
    const res = await f.app.request("/admin/support-access/requests", {
      method: "POST",
      headers: f.headers,
      body,
    });
    equal(res.status, 422);
    equal(f.calls.length, 0);
  }
});
Deno.test("HTTP AAL1 cannot use spoofed MFA headers", async () => {
  const f = httpFixture();
  const res = await f.app.request("/admin/support-access/requests", {
    method: "POST",
    headers: {
      authorization: `Bearer ${token({ aal: "aal1" })}`,
      "x-mfa": "aal2",
    },
    body: "{}",
  });
  equal(res.status, 403);
  equal(f.calls.length, 0);
});
Deno.test("JIT resource route provides no write or export endpoint", async () => {
  const f = httpFixture();
  for (
    const path of [
      `/admin/support-access/requests/${sid}/resource`,
      `/admin/support-access/requests/${sid}/export`,
    ]
  ) {
    const res = await f.app.request(path, {
      method: "PATCH",
      headers: f.headers,
      body: "{}",
    });
    equal(res.status, 404);
  }
  equal(f.calls.length, 0);
});

Deno.test("platform writes require step-up while metadata GET does not", async () => {
  const f = httpFixture();
  await authorizePlatformRequest(
    f.db,
    { userId: actor, role: "super_admin" },
    "GET",
    "/admin/companies",
    undefined,
  );
  await denied(
    () =>
      authorizePlatformRequest(
        f.db,
        { userId: actor, role: "super_admin" },
        "PATCH",
        "/admin/tenants/a/status",
        undefined,
      ),
    "UNAUTHORIZED",
  );
  await authorizePlatformRequest(
    f.db,
    { userId: actor, role: "super_admin" },
    "PATCH",
    "/admin/tenants/a/status",
    f.headers.authorization,
  );
  await denied(
    () =>
      authorizePlatformRequest(
        f.db,
        { userId: sid, role: "super_admin" },
        "PATCH",
        "/admin/tenants/a/status",
        f.headers.authorization,
      ),
    "PLATFORM_SCOPE_DENIED",
  );
  await denied(
    () =>
      authorizePlatformRequest(
        f.db,
        { userId: actor, role: "sub_admin" },
        "PATCH",
        "/admin/tenants/a/status",
        f.headers.authorization,
      ),
    "PLATFORM_SCOPE_DENIED",
  );
  await denied(
    () =>
      authorizePlatformRequest(
        f.db,
        { userId: actor, role: "super_admin" },
        "GET",
        "/admin/future-secret",
        f.headers.authorization,
      ),
    "PLATFORM_SCOPE_DENIED",
  );
});
Deno.test("native tenant roles never combine platform and business authority", async () => {
  for (const platform of [false, true]) {
    for (const role of ["employee", "super_admin", "leader", null]) {
      let membershipRead = false;
      const db = {
        from: (table: string) => {
          let operator = false;
          const q = {
            select: () => q,
            eq: () => q,
            in: () => {
              operator = true;
              return q;
            },
            limit: () => q,
            maybeSingle: () =>
              Promise.resolve({
                data: table === "tenants"
                  ? { id: "a" }
                  : (membershipRead = true, role ? { role } : null),
                error: null,
              }),
            then: (resolve: (v: unknown) => unknown) =>
              Promise.resolve({
                data: operator && platform ? [{ tenant_id: "a" }] : [],
                error: null,
              }).then(resolve),
          };
          return q;
        },
      } as unknown as SupabaseClient;
      equal(
        await nativeTenantRole(db, actor, "a"),
        platform || role === "super_admin" ? null : role,
      );
      if (platform) {
        equal(membershipRead, false);
      }
    }
  }
});

Deno.test("RPC transport exception is sanitized", async () => {
  const f = fixture();
  f.raw.rpc = () => {
    throw new Error("private transport details");
  };
  await denied(
    () => supportAccess(f.db, { userId: actor, sessionId: sid }, "read", {}),
    "SUPPORT_ACCESS_UNAVAILABLE",
  );
});

Deno.test("native sessions verify Auth subject/session/expiry without requiring MFA", async () => {
  equal(
    await requireAuthenticatedSession(
      fixture().db,
      `Bearer ${token({ aal: "aal1", amr: [] })}`,
      now,
    ),
    { userId: actor, sessionId: sid },
  );
  await denied(
    () =>
      requireAuthenticatedSession(
        fixture().db,
        `Bearer ${token({ session_id: null })}`,
        now,
      ),
    "UNAUTHORIZED",
  );
});
