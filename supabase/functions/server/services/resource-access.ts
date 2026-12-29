import type { SupabaseClient } from "npm:@supabase/supabase-js@2.49.8";

export type ResourceActor = {
  tenantId: string;
  userId: string;
  role: string;
  department: string | null;
};
export type WorkResource = {
  tenant_id: string;
  owner_id?: string | null;
  department?: string | null;
  assignee_id?: string | null;
  assignee?: { id?: string; user_id?: string; name?: string } | null;
  shared_with?: string[];
  visibility?: string;
};
export type ResourceKind = "tasks" | "documents";
const ROLES = [
  "leader",
  "company_admin",
  "hr",
  "accounting",
  "accountant",
  "department_head",
  "manager",
  "employee",
];
export const isTenantManager = (actor: ResourceActor) =>
  ["leader", "company_admin"].includes(actor.role);
const isDepartmentManager = (actor: ResourceActor) =>
  ["manager", "department_head"].includes(actor.role);
const sameDepartment = (actor: ResourceActor, resource: WorkResource) =>
  Boolean(actor.department && actor.department === resource.department);
export const taskAssigneeId = (task: WorkResource) =>
  task.assignee?.id ?? task.assignee?.user_id;

export class ResourceAccessError extends Error {
  constructor(
    public status: 401 | 403 | 404 | 409 | 422 | 500,
    public code: string,
    message: string,
  ) {
    super(message);
  }
}
export function rejectResource(status: 403 | 404 | 422 = 403): never {
  throw new ResourceAccessError(
    status,
    status === 404
      ? "NOT_FOUND"
      : status === 422
      ? "VALIDATION_ERROR"
      : "FORBIDDEN",
    "Resurs yoki amal uchun ruxsat yo'q.",
  );
}

export async function resolveResourceActor(
  db: SupabaseClient,
  ctx: { tenantId: string; userId?: string },
): Promise<ResourceActor> {
  if (!ctx.userId) {
    throw new ResourceAccessError(401, "UNAUTHORIZED", "User ID kerak.");
  }
  const [{ data: member, error }, { data: tenant, error: tenantError }] =
    await Promise.all([
      db.from("user_tenants").select("role, department").eq(
        "tenant_id",
        ctx.tenantId,
      ).eq("user_id", ctx.userId).eq("status", "active").maybeSingle(),
      db.from("tenants").select("id").eq("id", ctx.tenantId).eq(
        "status",
        "active",
      ).maybeSingle(),
    ]);
  if (error || tenantError) {
    throw new ResourceAccessError(
      500,
      "ACCESS_UNAVAILABLE",
      "Ruxsat tekshiruvi bajarilmadi.",
    );
  }
  if (!member || !tenant || !ROLES.includes(member.role)) rejectResource();
  return {
    tenantId: ctx.tenantId,
    userId: ctx.userId,
    role: member.role,
    department: member.department || null,
  };
}

export function canReadResource(
  actor: ResourceActor,
  kind: ResourceKind,
  resource: WorkResource,
): boolean {
  if (!ROLES.includes(actor.role) || resource.tenant_id !== actor.tenantId) {
    return false;
  }
  if (isTenantManager(actor) || resource.owner_id === actor.userId) return true;
  if (kind === "tasks") {
    return taskAssigneeId(resource) === actor.userId ||
      (isDepartmentManager(actor) && sameDepartment(actor, resource));
  }
  return resource.assignee_id === actor.userId ||
    (resource.shared_with ?? []).includes(actor.userId) ||
    (resource.visibility === "department" && sameDepartment(actor, resource));
}

export function canManageResource(
  actor: ResourceActor,
  kind: ResourceKind,
  resource: WorkResource,
): boolean {
  if (!canReadResource(actor, kind, resource)) return false;
  return isTenantManager(actor) || resource.owner_id === actor.userId ||
    (isDepartmentManager(actor) && sameDepartment(actor, resource) &&
      (kind === "tasks" || resource.visibility === "department"));
}

function quoted(value: string) {
  return `"${value.replaceAll("\\", "\\\\").replaceAll('"', '\\"')}"`;
}
// Predicates are applied inside the database query, before limit/order and not
// after fetching a tenant-wide page. IDs come from verified Auth/DB context.
export function resourceReadFilter(
  actor: ResourceActor,
  kind: ResourceKind,
): string {
  if (!ROLES.includes(actor.role)) rejectResource();
  if (isTenantManager(actor)) return `tenant_id.eq.${quoted(actor.tenantId)}`;
  const terms = [`owner_id.eq.${quoted(actor.userId)}`];
  if (kind === "tasks") {
    terms.push(
      `assignee->>id.eq.${quoted(actor.userId)}`,
      `and(assignee->>id.is.null,assignee->>user_id.eq.${
        quoted(actor.userId)
      })`,
    );
    if (isDepartmentManager(actor) && actor.department) {
      terms.push(`department.eq.${quoted(actor.department)}`);
    }
  } else {
    terms.push(
      `assignee_id.eq.${quoted(actor.userId)}`,
      `shared_with.cs.{${quoted(actor.userId)}}`,
    );
    if (actor.department) {
      terms.push(
        `and(visibility.eq.department,department.eq.${
          quoted(actor.department)
        })`,
      );
    }
  }
  return terms.join(",");
}

const RESOURCE_COLUMNS: Record<ResourceKind, string> = {
  tasks: "id,tenant_id,owner_id,department,assignee,row_version",
  documents:
    "id,tenant_id,owner_id,department,assignee_id,shared_with,visibility,row_version",
};

function isResourceRow(
  value: unknown,
): value is WorkResource & { id: string; row_version: number } {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const row = value as Record<string, unknown>;
  if (
    typeof row.id !== "string" || typeof row.tenant_id !== "string" ||
    !Number.isSafeInteger(row.row_version) || Number(row.row_version) < 0
  ) return false;
  for (const field of ["owner_id", "department", "assignee_id"]) {
    if (
      row[field] !== undefined && row[field] !== null &&
      typeof row[field] !== "string"
    ) return false;
  }
  if (
    row.shared_with !== undefined &&
    (!Array.isArray(row.shared_with) ||
      row.shared_with.some((id) => typeof id !== "string"))
  ) return false;
  if (
    row.visibility !== undefined && row.visibility !== "private" &&
    row.visibility !== "department"
  ) return false;
  if (row.assignee !== undefined && row.assignee !== null) {
    if (typeof row.assignee !== "object" || Array.isArray(row.assignee)) {
      return false;
    }
    const assignee = row.assignee as Record<string, unknown>;
    if (
      ["id", "user_id", "name"].some((key) =>
        assignee[key] !== undefined && typeof assignee[key] !== "string"
      )
    ) return false;
  }
  return true;
}

export async function requireWorkResource(
  db: SupabaseClient,
  actor: ResourceActor,
  kind: ResourceKind,
  id: string,
  manage = false,
) {
  const { data: raw, error } = await db.from(kind).select(
    RESOURCE_COLUMNS[kind],
  ).eq(
    "tenant_id",
    actor.tenantId,
  ).eq("id", id).maybeSingle();
  if (error) {
    throw new ResourceAccessError(
      500,
      "ACCESS_UNAVAILABLE",
      "Resurs tekshirilmadi.",
    );
  }
  if (!raw) rejectResource(404);
  const data: unknown = raw;
  if (!isResourceRow(data)) {
    throw new ResourceAccessError(
      500,
      "ACCESS_UNAVAILABLE",
      "Resurs tekshirilmadi.",
    );
  }
  if (
    !(manage
      ? canManageResource(actor, kind, data)
      : canReadResource(actor, kind, data))
  ) rejectResource(404);
  return data;
}

export async function activeAssignee(
  db: SupabaseClient,
  actor: ResourceActor,
  value: unknown,
) {
  if (
    typeof value !== "string" ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
      value,
    )
  ) rejectResource(422);
  const { data, error } = await db.from("user_tenants").select(
    "user_id, full_name, department, role",
  )
    .eq("tenant_id", actor.tenantId).eq("user_id", value).eq("status", "active")
    .maybeSingle();
  if (error) {
    throw new ResourceAccessError(
      500,
      "ACCESS_UNAVAILABLE",
      "Mas'ul tekshirilmadi.",
    );
  }
  if (!data || !ROLES.includes(data.role)) rejectResource(422);
  if (
    !isTenantManager(actor) && value !== actor.userId &&
    !(isDepartmentManager(actor) && actor.department &&
      data.department === actor.department)
  ) rejectResource();
  return data;
}

export async function prepareTaskAccess(
  db: SupabaseClient,
  actor: ResourceActor,
  body: Record<string, unknown>,
  existing?: WorkResource,
) {
  if (
    ["owner_id", "department", "row_version", "tenant_id"].some((key) =>
      key in body
    )
  ) rejectResource(422);
  if (existing && !canManageResource(actor, "tasks", existing)) {
    if (
      taskAssigneeId(existing) !== actor.userId ||
      Object.keys(body).some((key) => key !== "status")
    ) rejectResource();
  }
  let department = existing?.department ?? actor.department;
  let assignee = existing?.assignee ?? null;
  if (body.assignee !== undefined) {
    if (body.assignee === null) assignee = null;
    else {
      const raw = body.assignee as { id?: unknown; user_id?: unknown };
      const member = await activeAssignee(db, actor, raw?.id ?? raw?.user_id);
      assignee = { id: member.user_id, name: member.full_name };
      if (!existing || isTenantManager(actor)) {
        department = member.department || null;
      }
    }
  }
  return {
    owner_id: existing ? existing.owner_id ?? null : actor.userId,
    department,
    assignee,
  };
}

export function safeDocumentMetadata(input: unknown): Record<string, unknown> {
  if (input === undefined || input === null) return {};
  if (typeof input !== "object" || Array.isArray(input)) rejectResource(422);
  const output: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(input)) {
    if (!["owner", "status", "expiry_date", "assignee_id"].includes(key)) {
      rejectResource(422);
    }
    if (value !== null && typeof value !== "string") rejectResource(422);
    if (
      key === "status" &&
      !["draft", "review", "approved", "expired"].includes(String(value))
    ) rejectResource(422);
    output[key] = value;
  }
  return output;
}

export async function prepareDocumentAccess(
  db: SupabaseClient,
  actor: ResourceActor,
  body: Record<string, unknown>,
  existing?: WorkResource,
) {
  if (
    [
      "owner_id",
      "department",
      "assignee_id",
      "shared_with",
      "visibility",
      "tenant_id",
      "row_version",
    ].some((key) => key in body)
  ) rejectResource(422);
  const metadata = safeDocumentMetadata(body.metadata);
  const access = body.access ?? {};
  if (typeof access !== "object" || access === null || Array.isArray(access)) {
    rejectResource(422);
  }
  if (
    Object.keys(access).some((key) =>
      !["department", "visibility", "shared_with"].includes(key)
    )
  ) rejectResource(422);
  const acl = access as Record<string, unknown>;
  const changingAccess = Object.keys(acl).length > 0 ||
    "assignee_id" in metadata;
  if (
    existing && changingAccess && !isTenantManager(actor) &&
    existing.owner_id !== actor.userId
  ) rejectResource();
  let department = existing?.department ?? actor.department;
  if (acl.department !== undefined) {
    if (
      !isTenantManager(actor) ||
      (acl.department !== null && typeof acl.department !== "string")
    ) rejectResource();
    department = acl.department as string | null;
  }
  const visibility = acl.visibility ?? existing?.visibility ?? "private";
  if (visibility !== "private" && visibility !== "department") {
    rejectResource(422);
  }
  if (visibility === "department" && !department) rejectResource(422);
  let assigneeId = existing?.assignee_id ?? null;
  if ("assignee_id" in metadata) {
    assigneeId = metadata.assignee_id === null
      ? null
      : (await activeAssignee(db, actor, metadata.assignee_id)).user_id;
  }
  const shared = acl.shared_with ?? existing?.shared_with ?? [];
  if (!Array.isArray(shared) || shared.length > 25) rejectResource(422);
  // Validate only new grants; existing grants remain read-only until changed.
  if (acl.shared_with !== undefined) {
    for (const id of shared) await activeAssignee(db, actor, id);
  }
  return {
    owner_id: existing ? existing.owner_id ?? null : actor.userId,
    department,
    assignee_id: assigneeId,
    visibility,
    shared_with: [...new Set(shared)],
  };
}

const WORK_FIELDS = [
  "first_name",
  "last_name",
  "middle_name",
  "position",
  "department",
  "hire_date",
  "work_type",
  "work_schedule",
];
export function employeeProfileColumns(
  actor: ResourceActor,
  targetUserId: string,
): string {
  return isTenantManager(actor) || actor.role === "hr" ||
      targetUserId === actor.userId
    ? "*"
    : WORK_FIELDS.join(",");
}

export function projectEmployeeProfile(
  actor: ResourceActor,
  member: { user_id: string; tenant_id: string; department?: string | null },
  input: unknown,
) {
  if (member.tenant_id !== actor.tenantId) rejectResource(404);
  if (
    input !== null &&
    (!input || typeof input !== "object" || Array.isArray(input))
  ) {
    throw new ResourceAccessError(
      500,
      "ACCESS_UNAVAILABLE",
      "Profil tekshirilmadi.",
    );
  }
  const profile = input as Record<string, unknown> | null;
  if (
    isTenantManager(actor) || actor.role === "hr" ||
    member.user_id === actor.userId
  ) return profile;
  if (
    isDepartmentManager(actor) && actor.department &&
    member.department === actor.department
  ) {
    return profile
      ? Object.fromEntries(
        Object.entries(profile).filter(([key]) => WORK_FIELDS.includes(key)),
      )
      : null;
  }
  rejectResource(404);
}
