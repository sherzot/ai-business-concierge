import { Hono } from "npm:hono@4.13.3";
import type { SupabaseClient } from "npm:@supabase/supabase-js@2.49.8";
import {
  PlatformAccessError,
  requirePrivilegedSession,
} from "../services/platform-access.ts";

// Service-only RPC rechecks native role, tenant, session and target membership.
export function ownershipRoutes(db: SupabaseClient) {
  const router = new Hono<{ Variables: { verified_user_id: string } }>();
  router.all("/ownership/review", async (c) => {
    c.header("Cache-Control", "no-store");
    try {
      if (!["GET", "POST"].includes(c.req.method)) return c.body(null, 405);
      const session = await requirePrivilegedSession(
        db,
        c.req.header("authorization"),
      );
      c.set("verified_user_id", session.userId);
      const payload = c.req.method === "GET"
        ? { kind: c.req.query("kind"), after: c.req.query("after") ?? null }
        : await readOwnershipBody(c.req.raw);
      const { data, error } = await db.rpc("review_resource_ownership", {
        p_action: c.req.method === "GET" ? "list" : "assign",
        p_actor: session.userId,
        p_session: session.sessionId,
        p_tenant: c.req.header("x-tenant-id") ?? "",
        p_payload: payload,
        p_trace: crypto.randomUUID(),
      });
      if (error) {
        throw new PlatformAccessError(
          ["22023", "22P02"].includes(error.code) ? 422 : 503,
          ["22023", "22P02"].includes(error.code)
            ? "OWNERSHIP_INVALID_REQUEST"
            : "OWNERSHIP_UNAVAILABLE",
        );
      }
      if (!data?.ok) {
        throw new PlatformAccessError(
          data?.code === "OWNERSHIP_CONFLICT" ? 409 : 403,
          data?.code === "OWNERSHIP_CONFLICT"
            ? "OWNERSHIP_CONFLICT"
            : "OWNERSHIP_DENIED",
        );
      }
      return c.json({ data: data.data });
    } catch (error) {
      if (error instanceof PlatformAccessError) {
        return c.json(
          { error: { code: error.code, message: error.code } },
          error.status,
        );
      }
      return c.json({
        error: {
          code: "OWNERSHIP_UNAVAILABLE",
          message: "OWNERSHIP_UNAVAILABLE",
        },
      }, 503);
    }
  });
  return router;
}

async function readOwnershipBody(request: Request): Promise<unknown> {
  // Bounded read, including chunked requests. No raw request in logs.
  const reader = request.body?.getReader();
  if (!reader) throw new PlatformAccessError(422, "OWNERSHIP_INVALID_REQUEST");
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > 2048) {
        await reader.cancel();
        throw new Error();
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.length;
    }
    return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
  } catch {
    throw new PlatformAccessError(422, "OWNERSHIP_INVALID_REQUEST");
  } finally {
    reader.releaseLock();
  }
}
