import { appendAudit } from "../services/audit.ts";
import type { Context, Next } from "npm:hono@4.13.3";
import type { SupabaseClient } from "npm:@supabase/supabase-js@2.49.8";
import {
  canManageResource,
  isTenantManager,
  prepareDocumentAccess,
  prepareTaskAccess,
  projectEmployeeProfile,
  rejectResource,
  requireWorkResource,
  resolveResourceActor,
  safeDocumentMetadata,
} from "../services/resource-access.ts";

export function resourceAuthorization(
  db: SupabaseClient,
  prefix: string,
  tenantContext: (
    c: Context,
  ) => Promise<{ tenantId: string; userId?: string } | Response>,
) {
  return async (c: Context, next: Next) => {
    const path = c.req.path.slice(prefix.length);
    const hr = /^\/tenants\/([^/]+)\/members\/([^/]+)(\/profile)?$/.exec(path);
    const selectedHr = hr &&
      ((c.req.method === "GET" && !hr[3]) ||
        (c.req.method === "PATCH" && hr[3]));
    const selected = /^\/(tasks|docs)(\/|$)/.test(path) && path !== "/docs/api";
    const directory = /^\/tenants\/[^/]+\/members$/.test(path) &&
      c.req.method === "GET";
    if (
      !["/inbox", "/inbox/ingest"].includes(path) && !selectedHr && !selected &&
      !directory &&
      !["/dashboard", "/analytics"].includes(path)
    ) return await next();
    const ctx = await tenantContext(c);
    if (ctx instanceof Response) return ctx;
    const actor = await resolveResourceActor(db, ctx);
    c.set("resource_actor", actor);

    if (selectedHr) {
      if (decodeURIComponent(hr![1]) !== actor.tenantId) rejectResource(404);
      const { data: member, error } = await db.from("user_tenants")
        .select("user_id, tenant_id, role, department, status")
        .eq("tenant_id", actor.tenantId).eq(
          "user_id",
          decodeURIComponent(hr![2]),
        ).maybeSingle();
      if (error || !member) rejectResource(404);
      projectEmployeeProfile(actor, member, null);
      if (c.req.method === "PATCH") {
        if (
          (!isTenantManager(actor) && actor.role !== "hr") ||
          member.user_id === actor.userId ||
          ["leader", "company_admin", "super_admin", "sub_admin"].includes(
            member.role,
          )
        ) rejectResource();
        const body = await c.req.json<Record<string, unknown>>().catch(() =>
          null
        );
        if (!body || typeof body !== "object" || Array.isArray(body)) {
          rejectResource(422);
        }
        if (
          "department" in body && !isTenantManager(actor) &&
          body.department !== member.department
        ) rejectResource();
      }
      c.set("resource_member", member);
    }

    const detail = /^\/(tasks|docs)\/([^/]+)(?:\/(acknowledge|export|polish))?$/
      .exec(path);
    if (detail && !["generate", "index", "search", "api"].includes(detail[2])) {
      const kind = detail[1] === "tasks" ? "tasks" : "documents";
      const manage = c.req.method === "DELETE" ||
        (kind === "documents" &&
          (c.req.method === "PATCH" || detail[3] === "polish"));
      const resource = await requireWorkResource(
        db,
        actor,
        kind,
        decodeURIComponent(detail[2]),
        manage,
      );
      c.set("authorized_resource", resource);
      if (kind === "tasks" && c.req.method === "PATCH") {
        const body = await c.req.json<Record<string, unknown>>().catch(() =>
          null
        );
        if (!body || typeof body !== "object" || Array.isArray(body)) {
          rejectResource(422);
        }
        // Assignees may update status; only owner/manager may edit other fields.
        c.set(
          "resource_access",
          await prepareTaskAccess(db, actor, body, resource),
        );
      }
      if (kind === "documents" && c.req.method === "PATCH") {
        const body = await c.req.json<Record<string, unknown>>().catch(() =>
          null
        );
        if (!body || typeof body !== "object" || Array.isArray(body)) {
          rejectResource(422);
        }
        c.set(
          "resource_access",
          await prepareDocumentAccess(db, actor, body, resource),
        );
        c.set("safe_doc_metadata", safeDocumentMetadata(body.metadata));
      }
      if (
        detail[3] === "acknowledge" &&
        !canManageResource(actor, "tasks", resource) &&
        resource.assignee?.id !== actor.userId &&
        resource.assignee?.user_id !== actor.userId
      ) rejectResource();
    }

    if (
      c.req.method === "POST" &&
      ["/tasks", "/docs/index", "/docs/generate"].includes(path)
    ) {
      const body = await c.req.json<Record<string, unknown>>().catch(() =>
        null
      );
      if (!body || typeof body !== "object" || Array.isArray(body)) {
        rejectResource(422);
      }
      c.set(
        "resource_access",
        path === "/tasks"
          ? await prepareTaskAccess(db, actor, body)
          : await prepareDocumentAccess(db, actor, body),
      );
      if (path === "/docs/index") {
        c.set("safe_doc_metadata", safeDocumentMetadata(body.metadata));
      }
    }
    if (
      !["GET", "HEAD", "OPTIONS"].includes(c.req.method) &&
      (selected || Boolean(selectedHr) || path === "/inbox/ingest")
    ) {
      await appendAudit(db, actor, {
        event_type: "resource.mutation_authorized",
        entity_type: selectedHr
          ? "employee_profile"
          : path.startsWith("/tasks")
          ? "tasks"
          : path.startsWith("/inbox")
          ? "inbox_items"
          : "documents",
        entity_id: detail?.[2],
        trace_id: c.get("trace_id") ?? crypto.randomUUID(),
      });
    }
    const sensitiveRead = c.req.method === "GET" &&
      (Boolean(selectedHr) || Boolean(directory) ||
        selected && path !== "/docs/api");
    const sensitiveExport = c.req.method === "POST" &&
      /^\/docs\/[^/]+\/export$/.test(path);
    if (
      sensitiveRead || sensitiveExport ||
      c.req.method === "POST" &&
        (path === "/docs/search" || detail?.[3] === "polish")
    ) {
      await appendAudit(db, actor, {
        event_type: sensitiveExport
          ? "resource.export_authorized"
          : "resource.read_authorized",
        entity_type: selectedHr || directory
          ? "employee_profile"
          : path.startsWith("/tasks")
          ? "tasks"
          : "documents",
        entity_id: detail?.[2],
        trace_id: c.get("trace_id") ?? crypto.randomUUID(),
      });
    }
    await next();
  };
}
