import { type Context, Hono } from "npm:hono@4.13.3";
import type { SupabaseClient } from "npm:@supabase/supabase-js@2.49.8";
import {
  PlatformAccessError,
  requirePrivilegedSession,
  supportAccess,
  type SupportAction,
} from "../services/platform-access.ts";

export function supportAccessRoutes(db: SupabaseClient) {
  const router = new Hono();
  const handle =
    (action: SupportAction, payload: (c: Context) => Promise<unknown>) =>
    async (c: Context) => {
      c.header("Cache-Control", "no-store");
      try {
        const session = await requirePrivilegedSession(
          db,
          c.req.header("authorization"),
        );
        c.set("verified_user_id", session.userId);
        if (
          c.req.header("content-length") &&
          Number(c.req.header("content-length")) > 8192
        ) throw new PlatformAccessError(422, "SUPPORT_INVALID_REQUEST");
        return c.json({
          data: await supportAccess(db, session, action, await payload(c)),
        });
      } catch (error) {
        if (error instanceof PlatformAccessError) {
          return c.json(
            { error: { code: error.code, message: error.code } },
            error.status,
          );
        }
        throw error;
      }
    };
  router.post(
    "/admin/support-access/requests",
    handle("request", (c) => readSupportBody(c)),
  );
  router.get(
    "/admin/support-access/requests",
    handle("list", () => Promise.resolve({})),
  );
  router.get(
    "/support-access/requests",
    handle(
      "list",
      (c) => Promise.resolve({ tenant_id: c.req.query("tenant_id") ?? "" }),
    ),
  );
  router.post(
    "/support-access/requests/:id/decision",
    handle(
      "decide",
      async (c) => ({ ...(await readSupportBody(c)), id: c.req.param("id") }),
    ),
  );
  router.post(
    "/support-access/requests/:id/revoke",
    handle("revoke", (c) => Promise.resolve({ id: c.req.param("id") })),
  );
  router.get(
    "/admin/support-access/requests/:id/resource",
    handle("read", (c) => Promise.resolve({ id: c.req.param("id") })),
  );
  return router;
}

async function readSupportBody(c: Context): Promise<Record<string, unknown>> {
  const reader = c.req.raw.body?.getReader();
  if (!reader) throw new PlatformAccessError(422, "SUPPORT_INVALID_REQUEST");
  let size = 0;
  const chunks: Uint8Array[] = [];
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > 8192) {
        await reader.cancel();
        throw new PlatformAccessError(422, "SUPPORT_INVALID_REQUEST");
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.length;
    }
    const parsed: unknown = JSON.parse(
      new TextDecoder("utf-8", { fatal: true }).decode(bytes),
    );
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error();
    }
    return parsed as Record<string, unknown>;
  } catch (error) {
    if (error instanceof PlatformAccessError) throw error;
    throw new PlatformAccessError(422, "SUPPORT_INVALID_REQUEST");
  } finally {
    reader.releaseLock();
  }
}
