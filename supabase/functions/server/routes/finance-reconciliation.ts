import { Hono } from "npm:hono@4.13.3";
import type { Context } from "npm:hono@4.13.3";
import type { SupabaseClient } from "npm:@supabase/supabase-js@2.49.8";
import {
  PlatformAccessError,
  requireAuthenticatedSession,
  requirePrivilegedSession,
} from "../services/platform-access.ts";
import { reconciliationPayload } from "../services/finance/reconciliation.ts";
import { FinanceValidationError } from "../services/finance/foundation.ts";

const uuid =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
async function readBody(request: Request) {
  const reader = request.body?.getReader();
  if (
    !reader ||
    !request.headers.get("content-type")?.includes("application/json")
  ) {
    throw new FinanceValidationError("FINANCE_INVALID_INPUT");
  }
  let expired = false, bytes = 0, text = "";
  const timer = setTimeout(() => {
    expired = true;
    void reader.cancel();
  }, 5000);
  try {
    const decoder = new TextDecoder("utf-8", { fatal: true });
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.length;
      if (bytes > 11 * 1024 * 1024) throw new Error();
      text += decoder.decode(value, { stream: true });
    }
    if (expired) throw new Error();
    return JSON.parse(text + decoder.decode());
  } catch {
    throw new FinanceValidationError("FINANCE_INVALID_INPUT");
  } finally {
    clearTimeout(timer);
    await reader.cancel().catch(() => {});
  }
}

export function financeReconciliationRoutes(db: SupabaseClient) {
  const router = new Hono<{ Variables: { verified_user_id: string } }>();
  async function command(
    c: Context<{ Variables: { verified_user_id: string } }>,
    action: string,
    id: string | null = null,
  ) {
    c.header("Cache-Control", "private, no-store");
    try {
      const auth = c.req.header("authorization");
      const session = await (["approve"].includes(action)
        ? requirePrivilegedSession
        : requireAuthenticatedSession)(db, auth);
      c.set("verified_user_id", session.userId);
      const tenant = c.req.header("x-tenant-id");
      if (!tenant || tenant.length > 128) {
        throw new PlatformAccessError(403, "FINANCE_DENIED");
      }
      if (id !== null && !uuid.test(id)) {
        throw new FinanceValidationError("FINANCE_INVALID_INPUT");
      }
      const mutation = ![
        "list",
        "detail",
        "receipt",
        "effects",
        "original",
      ].includes(action);
      const key = action === "receipt"
        ? c.req.param("key")
        : c.req.header("idempotency-key");
      if ((mutation || action === "receipt") && (!key || !uuid.test(key))) {
        throw new FinanceValidationError("FINANCE_INVALID_INPUT");
      }
      const payload = mutation
        ? await reconciliationPayload(action, await readBody(c.req.raw))
        : ["list", "detail", "effects"].includes(action)
        ? Object.fromEntries(
          ["after", "accountId", "batchId", "lineAfter"].flatMap(
            (k) => {
              const v = c.req.query(k);
              return v ? [[k, v]] : [];
            },
          ),
        )
        : {};
      // require*Session verified this exact token with Auth before decoding it.
      const encoded = auth!.slice(7).trim().split(".")[1].replaceAll("-", "+")
        .replaceAll("_", "/");
      const { exp } = JSON.parse(
        atob(encoded.padEnd(Math.ceil(encoded.length / 4) * 4, "=")),
      );
      const { data, error } = await db.rpc("finance_reconciliation_command", {
        p_action: action,
        p_actor: session.userId,
        p_session: session.sessionId,
        p_tenant: tenant,
        p_id: id,
        p_payload: payload,
        p_key: key ?? null,
        p_exp: Math.floor(exp),
        p_trace: crypto.randomUUID(),
      });
      if (error) {
        const codes: Record<string, number> = {
          FINANCE_INVALID_CSV: 422,
          FINANCE_RECONCILIATION_EXISTS: 409,
          FINANCE_DUPLICATE_STATEMENT: 409,
          FINANCE_MATCH_CONFLICT: 409,
          FINANCE_ALLOCATION_EXCEEDED: 409,
          FINANCE_LINK_CONFLICT: 409,
          FINANCE_PAYMENT_BLOCKED: 409,
          FINANCE_PARTY_BLOCKED: 409,
          FINANCE_INSUFFICIENT_FUNDS: 409,
          FINANCE_DATE_LOCKED: 409,
          FINANCE_ACCOUNT_BLOCKED: 409,
          FINANCE_DENIED: 403,
          FINANCE_UNAUTHORIZED: 401,
          MFA_STEP_UP_REQUIRED: 403,
          FINANCE_NOT_FOUND: 404,
          FINANCE_CONFLICT: 409,
          FINANCE_CUTOVER_CONFLICT: 409,
          FINANCE_INVALID_INPUT: 422,
          FINANCE_SOURCE_REQUIRED: 422,
          FINANCE_FX_DEFERRED: 422,
        };
        const code = String(error.message);
        return c.json({
          error: {
            code: codes[code] ? code : "FINANCE_UNAVAILABLE",
            message: codes[code] ? code : "FINANCE_UNAVAILABLE",
          },
        }, (codes[code] ?? 503) as 401 | 403 | 404 | 409 | 422 | 503);
      }
      if (
        !data || data.contractVersion !== "finance-reconciliation-v1" ||
        data.tenantId !== tenant || !data.data
      ) {
        throw new Error();
      }
      return c.json({ data });
    } catch (error) {
      const code = error instanceof PlatformAccessError
        ? error.code
        : error instanceof FinanceValidationError
        ? error.code
        : "FINANCE_UNAVAILABLE";
      return c.json(
        { error: { code, message: code } },
        error instanceof PlatformAccessError
          ? error.status
          : error instanceof FinanceValidationError
          ? 422
          : 503,
      );
    }
  }
  router.get("/finance/reconciliation", (c) => command(c, "list"));
  router.post("/finance/reconciliation", (c) => command(c, "upload"));
  router.get(
    "/finance/reconciliation/requests/:key",
    (c) => command(c, "receipt"),
  );
  router.get("/finance/reconciliation/effects", (c) => command(c, "effects"));
  router.get(
    "/finance/reconciliation/:id",
    (c) => command(c, "detail", c.req.param("id")),
  );
  router.get(
    "/finance/reconciliation/:id/original",
    (c) => command(c, "original", c.req.param("id")),
  );
  for (const action of ["submit", "approve", "withdraw", "reject"]) {
    router.post(
      `/finance/reconciliation/:id/${action}`,
      (c) => command(c, action, c.req.param("id")),
    );
  }
  for (const action of ["match", "unmatch"]) {
    router.post(`/finance/reconciliation/${action}`, (c) => command(c, action));
  }
  return router;
}
