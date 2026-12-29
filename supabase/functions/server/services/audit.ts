import type { SupabaseClient } from "npm:@supabase/supabase-js@2.49.8";

export class AuditUnavailable extends Error {
  constructor() {
    super("AUDIT_UNAVAILABLE");
  }
}
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const TOKEN = /^[a-zA-Z0-9_.:-]{1,100}$/;
export function auditRow(
  actor: { tenantId: string; userId?: string },
  entry: {
    event_type: string;
    entity_type?: string;
    entity_id?: string;
    trace_id: string;
    payload?: Record<string, unknown>;
  },
) {
  if (
    !actor.userId || !UUID.test(actor.userId) || !TOKEN.test(entry.event_type)
  ) throw new AuditUnavailable();
  // Business text, names, prompts, identifiers in arbitrary payloads are never copied.
  const payload: Record<string, boolean | number> = {};
  for (
    const key of [
      "auth_user_deleted",
      "cached",
      "success",
      "invite_sent",
      "latency_ms",
    ]
  ) {
    const value = entry.payload?.[key];
    if (
      typeof value === "boolean" ||
      (typeof value === "number" && Number.isFinite(value))
    ) payload[key] = value;
  }
  return {
    tenant_id: actor.tenantId,
    user_id: actor.userId,
    actor_kind: "user",
    source: "application",
    action: entry.event_type,
    event_type: entry.event_type,
    entity_type: entry.entity_type && TOKEN.test(entry.entity_type)
      ? entry.entity_type
      : null,
    entity_id: entry.entity_id && UUID.test(entry.entity_id)
      ? entry.entity_id
      : null,
    trace_id: UUID.test(entry.trace_id) ? entry.trace_id : crypto.randomUUID(),
    payload,
  };
}
export async function appendAudit(
  db: SupabaseClient,
  actor: Parameters<typeof auditRow>[0],
  entry: Parameters<typeof auditRow>[1],
): Promise<void> {
  try {
    const { error } = await db.from("audit_logs").insert(
      auditRow(actor, entry),
    );
    if (error) throw new AuditUnavailable();
  } catch {
    throw new AuditUnavailable();
  }
}
// Never persist raw request URLs, opaque IDs, tokens, or customer text in paths.
export function requestRoute(path: string): string {
  const known = new Set([
    "bright-api",
    "make-server-6c2837d6",
    "v1",
    "health",
    "auth",
    "me",
    "tasks",
    "docs",
    "generate",
    "export",
    "polish",
    "index",
    "search",
    "api",
    "inbox",
    "ingest",
    "webhook",
    "resend",
    "tenants",
    "members",
    "profile",
    "notifications",
    "read",
    "read-all",
    "dashboard",
    "analytics",
    "admin",
    "companies",
    "users",
    "contacts",
    "status",
    "audit",
    "kb",
    "support-access",
    "requests",
    "resource",
    "decision",
    "revoke",
    "realtime",
    "access",
  ]);
  return path.split("?")[0].split("/").slice(0, 12).map((part) =>
    part === "" || known.has(part) ? part : ":id"
  ).join("/");
}
