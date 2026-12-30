import { Hono } from "npm:hono@4.13.3";
import type { SupabaseClient } from "npm:@supabase/supabase-js@2.49.8";
import {
  nativeTenantRole,
  PlatformAccessError,
  requireAuthenticatedSession,
} from "../services/platform-access.ts";
import { appendAudit, AuditUnavailable } from "../services/audit.ts";
import {
  decimalAmount,
  estimateUzs,
  financeCurrency,
  FinanceValidationError,
} from "../services/finance/foundation.ts";
import { createCbuProvider, tashkentDate } from "../services/finance/cbu.ts";
export const financeEstimatorAllowed = (role: unknown) =>
  ["leader", "company_admin", "accounting", "accountant"].includes(
    String(role),
  );
async function body(request: Request): Promise<Record<string, unknown>> {
  if (
    !request.headers.get("content-type")?.includes("application/json") ||
    !request.body
  ) throw new FinanceValidationError("FINANCE_INVALID_INPUT");
  const reader = request.body.getReader();
  let text = "", bytes = 0;
  let expired = false;
  const timer = setTimeout(() => {
    expired = true;
    void reader.cancel();
  }, 3000);
  try {
    const decoder = new TextDecoder("utf-8", { fatal: true });
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.length;
      if (bytes > 1024) throw new Error();
      text += decoder.decode(value, { stream: true });
    }
    if (expired) throw new Error();
    text += decoder.decode();
    const value = JSON.parse(text);
    if (
      !value || typeof value !== "object" || Array.isArray(value) ||
      Object.keys(value).sort().join(",") !== "amount,currency"
    ) throw new Error();
    return value;
  } catch {
    throw new FinanceValidationError("FINANCE_INVALID_INPUT");
  } finally {
    clearTimeout(timer);
    await reader.cancel().catch(() => {});
  }
}
export function financeRoutes(
  db: SupabaseClient,
  provider = createCbuProvider(),
  clock = () => new Date(),
) {
  const router = new Hono<
    { Variables: { verified_user_id: string; trace_id: string } }
  >();
  router.post("/finance/estimate", async (c) => {
    c.header("Cache-Control", "private, no-store");
    try {
      const tenantId = c.req.header("x-tenant-id")?.trim();
      const authorize = async () => {
        const session = await requireAuthenticatedSession(
          db,
          c.req.header("authorization"),
        );
        c.set("verified_user_id", session.userId);
        const { data, error } = await db.rpc("native_session_active", {
          p_actor: session.userId,
          p_session: session.sessionId,
        });
        if (error) throw new PlatformAccessError(503, "ACCESS_UNAVAILABLE");
        if (!data) throw new PlatformAccessError(401, "UNAUTHORIZED");
        if (
          !tenantId || tenantId.length > 128 ||
          !financeEstimatorAllowed(
            await nativeTenantRole(db, session.userId, tenantId),
          )
        ) throw new PlatformAccessError(403, "FINANCE_DENIED");
        return { tenantId, userId: session.userId };
      };
      const actor = await authorize(), input = await body(c.req.raw);
      const amount = decimalAmount(input.amount),
        currency = financeCurrency(input.currency);
      await appendAudit(db, actor, {
        event_type: "finance.estimate_requested",
        entity_type: "finance_estimator",
        trace_id: c.get("trace_id") ?? crypto.randomUUID(),
      });
      const asOfDate = tashkentDate(clock());
      const rate = currency === "UZS"
        ? null
        : await provider(currency, asOfDate);
      await authorize(); // Role/session/tenant may have changed while the provider was pending.
      return c.json({
        data: {
          ...estimateUzs(amount, currency, rate, asOfDate),
          tenantId: actor.tenantId,
          contractVersion: "finance-estimator-v1",
        },
      });
    } catch (error) {
      const status = error instanceof PlatformAccessError
        ? error.status
        : error instanceof FinanceValidationError
        ? 422
        : 503;
      const code = error instanceof PlatformAccessError
        ? error.code
        : error instanceof FinanceValidationError
        ? error.code
        : error instanceof AuditUnavailable
        ? "AUDIT_UNAVAILABLE"
        : "CBU_UNAVAILABLE";
      return c.json({ error: { code, message: code } }, status);
    }
  });
  return router;
}
