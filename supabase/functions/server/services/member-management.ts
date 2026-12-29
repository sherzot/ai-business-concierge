import type { SupabaseClient } from "npm:@supabase/supabase-js@2.49.8";

export type MemberActor = { tenantId: string; userId?: string };
type Membership = { tenant_id: string; role: string; status: string };
type MemberUpdate = { role?: string; full_name?: string };

const STAFF_ROLES = [
  "hr",
  "accounting",
  "accountant",
  "department_head",
  "manager",
  "employee",
];
const MANAGERS = ["leader", "company_admin"];

export class MemberManagementError extends Error {
  constructor(
    public status: 401 | 403 | 404 | 409 | 422 | 500,
    public code: string,
    message: string,
  ) {
    super(message);
  }
}

function deny(message = "Bu amal uchun ruxsat yo'q."): never {
  throw new MemberManagementError(403, "FORBIDDEN_ROLE", message);
}

async function memberships(db: SupabaseClient, userId: string) {
  const { data, error } = await db.from("user_tenants")
    .select("tenant_id, role, status").eq("user_id", userId);
  if (error || !Array.isArray(data)) {
    throw new MemberManagementError(
      500,
      "DB_ERROR",
      "Ruxsat tekshiruvi bajarilmadi.",
    );
  }
  return data as Membership[];
}

async function callerRole(db: SupabaseClient, actor: MemberActor) {
  if (!actor.userId) {
    throw new MemberManagementError(401, "UNAUTHORIZED", "User ID yo'q.");
  }
  // Read the actual assignment: a global super-admin tenant context is not
  // a delegated tenant membership or a JIT support grant.
  const rows = await memberships(db, actor.userId);
  const caller = rows.find((row) => row.tenant_id === actor.tenantId);
  if (!caller || caller.status !== "active") deny();
  if (!MANAGERS.includes(caller.role) && caller.role !== "hr") deny();
  return caller.role;
}

function canManage(caller: string, role: string) {
  return caller === "hr" ? role === "employee" : STAFF_ROLES.includes(role);
}

async function targetMember(
  db: SupabaseClient,
  actor: MemberActor,
  targetId: string,
  caller: string,
) {
  if (actor.userId === targetId) {
    throw new MemberManagementError(
      403,
      "SELF_EDIT_FORBIDDEN",
      "O'zingizni bu yo'lda boshqara olmaysiz.",
    );
  }
  const rows = await memberships(db, targetId);
  const target = rows.find((row) => row.tenant_id === actor.tenantId);
  if (!target) {
    throw new MemberManagementError(404, "NOT_FOUND", "Xodim topilmadi.");
  }
  if (rows.some((row) => ["super_admin", "sub_admin"].includes(row.role))) {
    deny();
  }
  if (!canManage(caller, target.role)) deny();
  if (!["active", "password_pending", "password_set"].includes(target.status)) {
    deny();
  }
  return { target, rows };
}

export async function authorizeMemberCreation(
  db: SupabaseClient,
  actor: MemberActor,
  role: unknown,
) {
  const caller = await callerRole(db, actor);
  if (typeof role !== "string" || !canManage(caller, role)) deny();
}

export async function updateManagedMember(
  db: SupabaseClient,
  actor: MemberActor,
  targetId: string,
  input: unknown,
  beforeWrite?: () => Promise<void>,
) {
  const caller = await callerRole(db, actor);
  const { target } = await targetMember(db, actor, targetId, caller);
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new MemberManagementError(422, "VALIDATION_ERROR", "Body yaroqsiz.");
  }
  const { role, full_name } = input as Record<string, unknown>;
  const updates: MemberUpdate = {};
  if (role !== undefined) {
    if (typeof role !== "string" || !canManage(caller, role)) deny();
    updates.role = role;
  }
  if (full_name !== undefined) {
    if (typeof full_name !== "string" || full_name.trim().length < 2) {
      throw new MemberManagementError(
        422,
        "VALIDATION_ERROR",
        "Ism kamida 2 belgi.",
      );
    }
    updates.full_name = full_name.trim();
  }
  if (Object.keys(updates).length === 0) {
    throw new MemberManagementError(
      422,
      "VALIDATION_ERROR",
      "Hech narsa o'zgartirilmagan.",
    );
  }
  // Do not overwrite a concurrent promotion or lifecycle change after checking
  // the target's permissions. The database update must still match our snapshot.
  await beforeWrite?.();
  const { data, error } = await db.from("user_tenants").update(updates)
    .eq("tenant_id", actor.tenantId).eq("user_id", targetId)
    .eq("role", target.role).eq("status", target.status)
    .select("user_id").maybeSingle();
  if (error) {
    throw new MemberManagementError(500, "DB_ERROR", "Xodim yangilanmadi.");
  }
  if (!data) {
    throw new MemberManagementError(
      409,
      "MEMBERSHIP_CONFLICT",
      "Xodim ruxsatlari o'zgargan. Yangilab qayta urinib ko'ring.",
    );
  }
  return { user_id: targetId, ...updates };
}

export async function resetManagedMemberPassword(
  db: SupabaseClient,
  actor: MemberActor,
  targetId: string,
  input: unknown,
  appUrl: string,
  beforeWrite?: () => Promise<void>,
) {
  const caller = await callerRole(db, actor);
  const { rows } = await targetMember(db, actor, targetId, caller);
  // Supabase Auth passwords are global. Tenant administration must not alter
  // credentials used by another tenant, even if that membership is inactive.
  if (rows.some((row) => row.tenant_id !== actor.tenantId)) deny();
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new MemberManagementError(422, "VALIDATION_ERROR", "Body yaroqsiz.");
  }
  const { mode = "link", new_password } = input as Record<string, unknown>;
  if (mode !== "link" && mode !== "set") {
    throw new MemberManagementError(
      422,
      "VALIDATION_ERROR",
      "Mode 'link' yoki 'set' bo'lishi kerak.",
    );
  }
  if (mode === "set") {
    if (typeof new_password !== "string" || new_password.length < 12) {
      throw new MemberManagementError(
        422,
        "VALIDATION_ERROR",
        "Yangi parol kamida 12 belgi.",
      );
    }
    await beforeWrite?.();
    const { error } = await db.auth.admin.updateUserById(targetId, {
      password: new_password,
    });
    if (error) {
      throw new MemberManagementError(
        500,
        "AUTH_ERROR",
        "Parolni o'zgartirib bo'lmadi.",
      );
    }
    return { user_id: targetId, status: "password_set" };
  }
  const { data, error } = await db.auth.admin.getUserById(targetId);
  if (error || !data.user?.email) {
    throw new MemberManagementError(
      500,
      "AUTH_ERROR",
      "Xodim akkaunti yuklanmadi.",
    );
  }
  await beforeWrite?.();
  const { error: linkError } = await db.auth.resetPasswordForEmail(
    data.user.email,
    {
      redirectTo: `${appUrl.replace(/\/$/, "")}/reset-password`,
    },
  );
  if (linkError) {
    throw new MemberManagementError(
      500,
      "AUTH_ERROR",
      "Reset havolasi yuborilmadi.",
    );
  }
  return {
    user_id: targetId,
    status: "reset_link_sent",
    email: data.user.email,
  };
}
