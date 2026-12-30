import { Hono } from "npm:hono@4.13.3";
import type { SupabaseClient } from "npm:@supabase/supabase-js@2.49.8";
import {
  appendAudit,
  auditRow,
  AuditUnavailable,
  requestRoute,
} from "./audit.ts";
import { formatLog } from "../../_shared/logging.ts";
import { resourceAuthorization } from "../middleware/resource-authorization.ts";
const A = "11111111-1111-4111-8111-111111111111";
const B = "22222222-2222-4222-8222-222222222222";
const actor = { tenantId: "tenant-a", userId: A };
const entry = {
  event_type: "document.read",
  entity_type: "documents",
  entity_id: B,
  trace_id: A,
  payload: {
    password: "synthetic-secret",
    content: "private document",
    before: { salary: 500 },
    email: "private@example.test",
    cached: true,
    latency_ms: 8,
  },
};
function equal(a: unknown, b: unknown) {
  if (JSON.stringify(a) !== JSON.stringify(b)) {
    throw new Error(`Mismatch: ${JSON.stringify(a)} vs ${JSON.stringify(b)}`);
  }
}
Deno.test("audit projection retains canonical actor and safe metadata only", () => {
  const row = auditRow(actor, entry);
  equal(row.user_id, A);
  equal(row.actor_kind, "user");
  equal(row.source, "application");
  equal(row.payload, { cached: true, latency_ms: 8 });
  equal(JSON.stringify(row).includes("synthetic-secret"), false);
});
Deno.test("audit missing/invalid human actor cannot be fabricated as system", () => {
  for (const userId of [undefined, "system", "spoofed@example.test"]) {
    let error;
    try {
      auditRow({ ...actor, userId }, entry);
    } catch (e) {
      error = e;
    }
    equal(error instanceof AuditUnavailable, true);
  }
});
Deno.test("audit arbitrary trace and non-UUID entity cannot carry user content", () => {
  const row = auditRow(actor, {
    ...entry,
    trace_id: "email@example.test",
    entity_id: "private title",
  });
  equal(row.entity_id, null);
  equal(row.trace_id.includes("@"), false);
});
Deno.test("audit detects resolved Supabase errors and thrown adapter errors", async () => {
  for (const thrown of [false, true]) {
    const db = {
      from: () => ({
        insert: () => {
          if (thrown) throw new Error("secret");
          return Promise.resolve({ error: { message: "secret" } });
        },
      }),
    } as unknown as SupabaseClient;
    let error;
    try {
      await appendAudit(db, actor, entry);
    } catch (e) {
      error = e;
    }
    equal(error instanceof AuditUnavailable, true);
    equal((error as Error).message, "AUDIT_UNAVAILABLE");
  }
});
Deno.test("request path strips token-bearing segments and query values", () => {
  equal(
    requestRoute(
      "/bright-api/make-server-6c2837d6/v1/register/private@example.test?token=secret",
    ),
    "/bright-api/make-server-6c2837d6/v1/:id/:id",
  );
  equal(requestRoute("/v1/docs/secret/export"), "/v1/docs/:id/export");
});
Deno.test("structured logging drops private error/prompt/payload/header fields", () => {
  const output = formatLog({
    message: "request_failed",
    data: {
      status: 503,
      duration_ms: 8,
      error: "private",
      err: "private",
      payload: { salary: 4 },
      authorization: "Bearer secret",
      prompt: "private",
    },
  });
  equal(output.includes("private"), false);
  equal(JSON.parse(output).data, { status: 503, duration_ms: 8 });
  equal(JSON.parse(output).level, "info");
});
for (
  const path of [
    "/v1/docs/" + B,
    "/v1/tasks/" + B,
    "/v1/tenants/tenant-a/members/" + B,
  ]
) {
  Deno.test(`mandatory read audit gates disclosure: ${path}`, async () => {
    let invoked = false;
    const written: unknown[] = [];
    let unavailable = false;
    const db = {
      from: (table: string) => {
        const q = {
          select: () => q,
          eq: () => q,
          maybeSingle: () =>
            Promise.resolve({
              data: table === "tenants"
                ? { id: "tenant-a" }
                : table === "user_tenants"
                ? {
                  user_id: B,
                  tenant_id: "tenant-a",
                  role: "leader",
                  department: "Ops",
                }
                : { id: B, row_version: 0, tenant_id: "tenant-a", owner_id: A },
              error: null,
            }),
          insert: (row: unknown) => {
            written.push(row);
            return Promise.resolve({
              error: unavailable ? { message: "private failure" } : null,
            });
          },
        };
        return q;
      },
    } as unknown as SupabaseClient;
    const app = new Hono();
    app.onError((e, c) =>
      c.json(
        { error: e instanceof AuditUnavailable ? e.message : "OTHER" },
        503,
      )
    );
    app.use(
      "/v1/*",
      resourceAuthorization(db, "/v1", () => Promise.resolve(actor)),
    );
    app.get(path, (c) => {
      invoked = true;
      return c.json({ content: "private" });
    });
    // ResolveResourceActor needs a native role; fake membership gives it employee.
    let r = await app.request(path);
    equal(r.status, 200);
    equal(invoked, true);
    equal(written.length, 1);
    invoked = false;
    unavailable = true;
    r = await app.request(path);
    equal(r.status, 503);
    equal(invoked, false);
    equal((await r.text()).includes('"content"'), false);
  });
}
