import type { SupabaseClient } from "npm:@supabase/supabase-js@2.49.8";

export class PlatformAccessError extends Error {
  constructor(
    public status: 401 | 403 | 409 | 422 | 429 | 503,
    public code: string,
  ) {
    super(code);
  }
}
export type PrivilegedSession = { userId: string; sessionId: string };
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function platformOperator(
  db: SupabaseClient,
  userId: string,
): Promise<boolean> {
  const { data, error } = await db.from("user_tenants").select("tenant_id")
    .eq("user_id", userId).eq("status", "active").in("role", [
      "super_admin",
      "sub_admin",
    ]);
  if (error || !Array.isArray(data) || data.length >= 1000) {
    throw new PlatformAccessError(503, "ACCESS_UNAVAILABLE");
  }
  if (!data.length) return false;
  const { data: tenant, error: tenantError } = await db.from("tenants").select(
    "id",
  )
    .in("id", data.map((row) => row.tenant_id)).eq("status", "active").limit(1)
    .maybeSingle();
  if (tenantError) throw new PlatformAccessError(503, "ACCESS_UNAVAILABLE");
  return Boolean(tenant);
}

export function authorizePlatformRoute(
  role: "super_admin" | "sub_admin",
  method: string,
  path: string,
) {
  const allowed =
    /^(?:\/admin\/(?:companies|users|contacts|health|audit|kb)|\/admin\/contacts\/[^/]+\/status|\/admin\/tenants\/[^/]+\/status|\/admin\/kb\/[^/]+|\/admin\/support-access\/requests(?:\/[^/]+\/resource)?)$/;
  if (!allowed.test(path)) {
    throw new PlatformAccessError(403, "PLATFORM_SCOPE_DENIED");
  }
  if (
    path.startsWith("/admin/risk/") || path.startsWith("/admin/ai/") ||
    path === "/admin/ai-stats"
  ) throw new PlatformAccessError(403, "PLATFORM_SCOPE_DENIED");
  if (
    role === "sub_admin" &&
    !(method === "GET" && ["/admin/companies", "/admin/health"].includes(path))
  ) {
    throw new PlatformAccessError(403, "PLATFORM_SCOPE_DENIED");
  }
}

export async function authorizePlatformRequest(
  db: SupabaseClient,
  admin: { userId: string; role: "super_admin" | "sub_admin" },
  method: string,
  path: string,
  authorization: string | undefined,
) {
  authorizePlatformRoute(admin.role, method, path);
  if (method !== "GET") {
    const session = await requirePrivilegedSession(db, authorization);
    if (session.userId !== admin.userId) {
      throw new PlatformAccessError(403, "PLATFORM_SCOPE_DENIED");
    }
  }
}

export async function nativeTenantRole(
  db: SupabaseClient,
  userId: string,
  tenantId: string,
): Promise<string | null> {
  if (await platformOperator(db, userId)) return null;
  const [tenant, membership] = await Promise.all([
    db.from("tenants").select("id").eq("id", tenantId).eq("status", "active")
      .maybeSingle(),
    db.from("user_tenants").select("role").eq("user_id", userId).eq(
      "tenant_id",
      tenantId,
    ).eq("status", "active").maybeSingle(),
  ]);
  if (tenant.error || membership.error) {
    throw new PlatformAccessError(503, "ACCESS_UNAVAILABLE");
  }
  const role = membership.data?.role;
  return tenant.data &&
      [
        "leader",
        "company_admin",
        "hr",
        "accounting",
        "accountant",
        "manager",
        "department_head",
        "employee",
      ].includes(role)
    ? role
    : null;
}

async function verifiedSession(
  db: SupabaseClient,
  authorization: string | undefined,
  now: number,
  privileged: boolean,
): Promise<PrivilegedSession> {
  if (!authorization?.startsWith("Bearer ") || authorization.length > 16_384) {
    throw new PlatformAccessError(401, "UNAUTHORIZED");
  }
  const token = authorization.slice(7).trim();
  // Authentication happens before reading any JWT claim. User metadata,
  // request bodies and MFA-like headers never establish assurance or identity.
  let userId: string;
  try {
    const { data, error } = await db.auth.getUser(token);
    if (error || !data.user) throw new PlatformAccessError(401, "UNAUTHORIZED");
    userId = data.user.id;
  } catch (error) {
    if (error instanceof PlatformAccessError) throw error;
    throw new PlatformAccessError(503, "AUTH_UNAVAILABLE");
  }
  let claims: Record<string, unknown>;
  try {
    const parts = token.split(".");
    if (parts.length !== 3) throw new Error();
    const encoded = parts[1].replaceAll("-", "+").replaceAll("_", "/");
    claims = JSON.parse(
      atob(encoded.padEnd(Math.ceil(encoded.length / 4) * 4, "=")),
    );
    if (!claims || typeof claims !== "object" || Array.isArray(claims)) {
      throw new Error();
    }
  } catch {
    throw new PlatformAccessError(401, "UNAUTHORIZED");
  }
  const seconds = Math.floor(now / 1000);
  if (
    claims.sub !== userId || typeof claims.exp !== "number" ||
    claims.exp <= seconds ||
    typeof claims.session_id !== "string" || !UUID.test(claims.session_id)
  ) throw new PlatformAccessError(401, "UNAUTHORIZED");
  const recentMfa = Array.isArray(claims.amr) &&
    claims.amr.some((entry: unknown) => {
      if (!entry || typeof entry !== "object") return false;
      const amr = entry as Record<string, unknown>;
      return amr.method === "totp" && typeof amr.timestamp === "number" &&
        amr.timestamp <= seconds + 30 && amr.timestamp >= seconds - 300;
    });
  if (privileged && (claims.aal !== "aal2" || !recentMfa)) {
    throw new PlatformAccessError(403, "MFA_STEP_UP_REQUIRED");
  }
  return { userId, sessionId: claims.session_id };
}

export function requirePrivilegedSession(
  db: SupabaseClient,
  authorization: string | undefined,
  now = Date.now(),
) {
  return verifiedSession(db, authorization, now, true);
}
export function requireAuthenticatedSession(
  db: SupabaseClient,
  authorization: string | undefined,
  now = Date.now(),
) {
  return verifiedSession(db, authorization, now, false);
}

export type SupportAction = "request" | "list" | "decide" | "revoke" | "read";
export async function supportAccess(
  db: SupabaseClient,
  session: PrivilegedSession,
  action: SupportAction,
  payload: unknown,
) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    throw new PlatformAccessError(422, "SUPPORT_INVALID_REQUEST");
  }
  let response;
  try {
    response = await db.rpc("support_access", {
      p_action: action,
      p_actor: session.userId,
      p_session: session.sessionId,
      p_payload: payload,
      p_trace: crypto.randomUUID(),
    });
  } catch {
    throw new PlatformAccessError(503, "SUPPORT_ACCESS_UNAVAILABLE");
  }
  const { data, error } = response;
  if (error) {
    if (["22023", "22P02", "23514"].includes(error.code)) {
      throw new PlatformAccessError(422, "SUPPORT_INVALID_REQUEST");
    }
    throw new PlatformAccessError(503, "SUPPORT_ACCESS_UNAVAILABLE");
  }
  if (!data || typeof data !== "object" || typeof data.ok !== "boolean") {
    throw new PlatformAccessError(503, "SUPPORT_ACCESS_UNAVAILABLE");
  }
  if (!data.ok) {
    const code = data.code === "SUPPORT_STATE_CONFLICT"
      ? "SUPPORT_STATE_CONFLICT"
      : data.code === "SUPPORT_RATE_LIMITED"
      ? "SUPPORT_RATE_LIMITED"
      : "SUPPORT_ACCESS_DENIED";
    throw new PlatformAccessError(
      code === "SUPPORT_STATE_CONFLICT"
        ? 409
        : code === "SUPPORT_RATE_LIMITED"
        ? 429
        : 403,
      code,
    );
  }
  return data.data;
}

// Explicit projections: future DB columns never become platform metadata by
// being spread into a response. Contacts are onboarding records, not HR data.
export function platformCompany(row: Record<string, unknown>) {
  return Object.fromEntries(
    [
      "id",
      "name",
      "status",
      "plan",
      "employee_count_range",
      "blocked_at",
      "approved_at",
      "created_at",
      "updated_at",
      "member_count",
    ].map((key) => [key, row[key] ?? null]),
  );
}
export function platformUser(row: Record<string, unknown>) {
  return {
    ...Object.fromEntries(
      [
        "id",
        "user_id",
        "tenant_id",
        "tenant_name",
        "role",
        "status",
        "created_at",
      ].map((key) => [key, row[key] ?? null]),
    ),
    email: "",
    full_name: null,
    phone: null,
  };
}
export function platformAudit(row: Record<string, unknown>) {
  return {
    ...Object.fromEntries(
      [
        "id",
        "tenant_id",
        "user_id",
        "actor_kind",
        "source",
        "action",
        "event_type",
        "entity_type",
        "entity_id",
        "created_at",
      ].map((key) => [key, row[key] ?? null]),
    ),
    payload: null,
  };
}
