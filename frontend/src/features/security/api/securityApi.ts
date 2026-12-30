import { apiRequest } from "../../../shared/lib/apiClient";
export const SUPPORT_FIELDS = {
  document: ["title", "content"],
  task: ["title", "description", "status", "priority", "due_date", "assignee", "department"],
  employee_profile: ["first_name", "last_name", "position", "department", "hire_date", "work_type", "work_schedule", "salary", "salary_currency", "passport_number", "jshshir", "birth_date", "address", "phone", "email"],
} as const;
export type ResourceKind = keyof typeof SUPPORT_FIELDS;
export type SupportRequest = {
  id: string; requester_id: string; tenant_id: string; resource_kind: ResourceKind;
  resource_id: string; fields: string[]; reason: string; ttl_seconds: number;
  status: "pending" | "approved" | "rejected" | "revoked" | "expired";
  created_at: string; expires_at: string | null; approved_by: string | null;
};
export type OwnershipKind = "document" | "task" | "inbox";
export type OwnershipList = {
  items: { id: string; created_at: string; department: string | null; label: string }[];
  members: { user_id: string; department: string | null; role: string }[];
};
// Security screens never use persistent query/localStorage caches.
export async function securityRequest<T>(path: string, signal: AbortSignal, tenantId?: string, body?: unknown): Promise<T> {
  const timeout = new AbortController();
  const abort = () => timeout.abort();
  signal.addEventListener("abort", abort, { once: true });
  if (signal.aborted) timeout.abort();
  const timer = setTimeout(abort, 5000);
  try {
    return await apiRequest<T>(path, {
      tenantId, signal: timeout.signal, cache: "no-store",
      ...(body === undefined ? {} : { method: "POST", body: JSON.stringify(body) }),
    });
  } finally { clearTimeout(timer); signal.removeEventListener("abort", abort); }
}
