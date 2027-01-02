import { Hono } from "npm:hono@4.13.3";
import type { SupabaseClient } from "npm:@supabase/supabase-js@2.49.8";
import {
  PlatformAccessError,
  requireAuthenticatedSession,
  requirePrivilegedSession,
} from "../services/platform-access.ts";
import { FinanceValidationError } from "../services/finance/foundation.ts";
import { reportQuery, reportsCsv } from "../services/finance/reports.ts";
export function financeReportRoutes(db: SupabaseClient) {
  const router = new Hono<{ Variables: { verified_user_id: string } }>();
  const uuid =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  router.on(["GET", "POST"], [
    "/finance/reports",
    "/finance/reports/:id",
    "/finance/reports/:id/export",
    "/finance/reports/:id/download",
  ], async (c) => {
    c.header("Cache-Control", "private, no-store");
    try {
      const id = c.req.param("id") ?? null;
      const action = c.req.path.endsWith("/export")
        ? "export"
        : c.req.path.endsWith("/download")
        ? "download"
        : id
        ? "read"
        : "generate";
      if (
        (action === "export") !== (c.req.method === "POST") ||
        id && !uuid.test(id)
      ) throw new FinanceValidationError("FINANCE_INVALID_INPUT");
      const authorization = c.req.header("authorization");
      const session = await (action === "export" || action === "download"
        ? requirePrivilegedSession
        : requireAuthenticatedSession)(db, authorization);
      c.set("verified_user_id", session.userId);
      const tenant = c.req.header("x-tenant-id");
      if (!tenant || tenant.length > 128) {
        throw new PlatformAccessError(403, "FINANCE_DENIED");
      }
      const payload = ["generate", "read"].includes(action)
        ? reportQuery(c.req.query(), action === "generate")
        : {};
      if (
        ["export", "download"].includes(action) &&
        Object.keys(c.req.query()).length
      ) {
        throw new FinanceValidationError("FINANCE_INVALID_INPUT");
      }
      const encoded = authorization!.slice(7).trim().split(".")[1].replaceAll(
        "-",
        "+",
      ).replaceAll("_", "/");
      const claims = JSON.parse(
        atob(encoded.padEnd(Math.ceil(encoded.length / 4) * 4, "=")),
      );
      const { data, error } = await db.rpc("finance_reports_command", {
        p_action: action,
        p_actor: session.userId,
        p_session: session.sessionId,
        p_tenant: tenant,
        p_id: id,
        p_payload: payload,
        p_exp: Math.floor(claims.exp),
        p_trace: crypto.randomUUID(),
      }).abortSignal(AbortSignal.timeout(15000));
      if (error) {
        const statuses: Record<string, number> = {
          FINANCE_UNAUTHORIZED: 401,
          FINANCE_DENIED: 403,
          MFA_STEP_UP_REQUIRED: 403,
          FINANCE_NOT_FOUND: 404,
          FINANCE_INVALID_INPUT: 422,
          FINANCE_REPORT_LIMIT: 422,
          FINANCE_REPORT_EXPIRED: 409,
          FINANCE_REPORT_STALE: 409,
        };
        const code = statuses[error.message]
          ? error.message
          : "FINANCE_UNAVAILABLE";
        return c.json(
          { error: { code, message: code } },
          (statuses[error.message] ?? 503) as 401 | 403 | 404 | 409 | 422 | 503,
        );
      }
      if (
        !data || data.contractVersion !== "finance-reports-v1" ||
        data.tenantId !== tenant || !data.data || !uuid.test(data.data.reportId)
      ) {
        throw new Error();
      }
      if (action === "download") {
        const csv = reportsCsv(data.data);
        c.header("Content-Type", "text/csv; charset=utf-8");
        c.header(
          "Content-Disposition",
          `attachment; filename="finance-${data.data.kind}-${data.data.month}.csv"`,
        );
        c.header("X-Content-Type-Options", "nosniff");
        return c.body(csv);
      }
      if (action === "export") {
        reportsCsv(data.data); // Preflight row/byte/type limits before issuing the actor-bound handle.
        return c.json({
          data: {
            contractVersion: data.contractVersion,
            tenantId: tenant,
            data: {
              reportId: data.data.reportId,
              expiresAt: data.data.expiresAt,
            },
          },
        });
      }
      return c.json({ data });
    } catch (error) {
      const code = error instanceof PlatformAccessError ||
          error instanceof FinanceValidationError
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
  });
  return router;
}
