import { apiRequest } from "../../../shared/lib/apiClient";
export type BudgetKind =
  | "setup"
  | "department"
  | "category"
  | "mapping"
  | "budget"
  | "close"
  | "reopen";
export type BudgetLine = {
  departmentId: string | null;
  categoryId: string;
  amount: string;
};
export type BudgetProposal = {
  id: string;
  tenantId: string;
  kind: BudgetKind;
  month: string;
  data: Record<string, unknown>;
  status: string;
  version: number;
  createdBy: string;
  submittedBy: string | null;
  approvedAt?: string | null;
  makerName: string | null;
  checkerName: string | null;
};
export type Actual = {
  basis: "operating-payment-v1";
  asOf: string;
  currency: "UZS";
  timeZone: "Asia/Tashkent";
  month: string;
  included: string;
  unclassified: number;
  excluded: number;
  complete: boolean;
  lines: { departmentId: string | null; categoryId: string; actual: string }[];
};
export type BudgetList = {
  mode: "real" | "synthetic" | null;
  items: BudgetProposal[];
  next: string | null;
  actual: Actual;
  budget: BudgetProposal | null;
  baseline: BudgetProposal | null;
  period: { state: string; deadline: string | null } | null;
  snapshots: {
    id: string;
    version: number;
    digest: string;
    closedAt: string;
    previousId: string | null;
  }[];
};
export type BudgetRequest = {
  action: "create" | "edit" | "submit" | "withdraw" | "reject" | "approve";
  id?: string;
  payload: Record<string, unknown>;
  key: string;
};
const fail = (): never => {
  throw new Error("FINANCE_INVALID_RESPONSE");
};
const obj = (v: unknown): Record<string, unknown> =>
  v && typeof v === "object" && !Array.isArray(v)
    ? v as Record<string, unknown>
    : fail();
const uuid = (v: unknown): v is string =>
  typeof v === "string" &&
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
    .test(v);
const money = (v: unknown): v is string =>
  typeof v === "string" && /^-?\d{1,30}(\.\d{1,2})?$/.test(v);
function envelope(v: unknown, tenant: string) {
  const e = obj(v);
  if (e.tenantId !== tenant || e.contractVersion !== "finance-budget-v1") {
    return fail();
  }
  return obj(e.data);
}
function proposal(v: unknown, tenant: string): BudgetProposal {
  const p = obj(v);
  if (
    !uuid(p.id) || p.tenantId !== tenant || !uuid(p.createdBy) ||
    !(p.submittedBy === null || uuid(p.submittedBy)) ||
    !["setup", "department", "category", "mapping", "budget", "close", "reopen"]
      .includes(String(p.kind)) ||
    !["draft", "submitted", "approved", "rejected", "withdrawn"].includes(
      String(p.status),
    ) || !Number.isSafeInteger(p.version) || Number(p.version) < 1 ||
    typeof p.month !== "string" || !/^\d{4}-\d{2}-01$/.test(p.month)
  ) return fail();
  for (const k of ["makerName", "checkerName"]) {
    if (!(p[k] === null || typeof p[k] === "string" && p[k].length <= 200)) {
      return fail();
    }
  }
  const data = obj(p.data);
  if (
    p.kind === "budget" &&
    (!Array.isArray(data.lines) || data.lines.length > 200 ||
      data.lines.some((v) => {
        const l = obj(v);
        return !uuid(l.categoryId) ||
          !(l.departmentId === null || uuid(l.departmentId)) ||
          !money(l.amount);
      }))
  ) return fail();
  return p as unknown as BudgetProposal;
}
const base = "/finance/budgets";
async function get(tenant: string, path: string, signal: AbortSignal) {
  return envelope(
    await apiRequest<unknown>(base + path, {
      tenantId: tenant,
      signal,
      cache: "no-store",
    }),
    tenant,
  );
}
export async function listBudgets(
  tenant: string,
  month: string,
  signal: AbortSignal,
  after?: string,
): Promise<BudgetList> {
  const d = await get(
    tenant,
    "?" + new URLSearchParams({ month, ...(after ? { after } : {}) }),
    signal,
  );
  if (
    !(d.mode === null || d.mode === "real" || d.mode === "synthetic") ||
    !Array.isArray(d.items) || d.items.length > 50 ||
    !(d.next === null || uuid(d.next))
  ) return fail();
  const a = obj(d.actual);
  if (
    a.basis !== "operating-payment-v1" || typeof a.asOf !== "string" ||
    !Number.isFinite(Date.parse(a.asOf)) || a.currency !== "UZS" ||
    a.timeZone !== "Asia/Tashkent" || a.month !== month || !money(a.included) ||
    typeof a.complete !== "boolean" || !Number.isSafeInteger(a.unclassified) ||
    Number(a.unclassified) < 0 || !Number.isSafeInteger(a.excluded) ||
    !Array.isArray(a.lines)
  ) return fail();
  for (const value of a.lines) {
    const l = obj(value);
    if (
      !uuid(l.categoryId) ||
      !(l.departmentId === null || uuid(l.departmentId)) || !money(l.actual)
    ) return fail();
  }
  if (d.period !== null) {
    const p = obj(d.period);
    if (
      !["close_requested", "closed", "reopened", "reopen_expired_locked"]
        .includes(String(p.state)) ||
      !(p.deadline === null ||
        typeof p.deadline === "string" &&
          Number.isFinite(Date.parse(p.deadline)))
    ) return fail();
  }
  if (!Array.isArray(d.snapshots)) return fail();
  for (const value of d.snapshots) {
    const s = obj(value);
    if (
      !uuid(s.id) || !Number.isInteger(s.version) ||
      typeof s.digest !== "string" || !/^[a-f0-9]{64}$/.test(s.digest) ||
      typeof s.closedAt !== "string" ||
      !Number.isFinite(Date.parse(s.closedAt)) ||
      !(s.previousId === null || uuid(s.previousId))
    ) return fail();
  }
  return {
    ...d,
    items: d.items.map((v) => proposal(v, tenant)),
    budget: d.budget === null ? null : proposal(d.budget, tenant),
    baseline: d.baseline === null ? null : proposal(d.baseline, tenant),
  } as BudgetList;
}
export async function budgetPreview(
  tenant: string,
  month: string,
  signal: AbortSignal,
) {
  const d = await get(
    tenant,
    "/preview?" + new URLSearchParams({ month }),
    signal,
  );
  if (
    !Array.isArray(d.blockers) ||
    d.blockers.some((x) => typeof x !== "string") || d.month !== month
  ) return fail();
  return d as { blockers: string[]; month: string };
}
export async function budgetDetail(
  tenant: string,
  id: string,
  signal: AbortSignal,
) {
  const d = await get(tenant, "/" + id, signal);
  const p = proposal(d.proposal, tenant);
  if (
    p.id !== id || !Array.isArray(d.snapshots) || !Array.isArray(d.history) ||
    d.history.length > 100
  ) return fail();
  return {
    proposal: p,
    review: d.review === null ? null : obj(d.review),
    snapshots: d.snapshots as Record<string, unknown>[],
    history: d.history as {
      action: string;
      at: string;
      actorName: string | null;
    }[],
  };
}
function receipt(d: Record<string, unknown>) {
  if (!uuid(d.id) || !Number.isInteger(d.version)) return fail();
  return d as { id: string; version: number };
}
export async function mutateBudget(
  tenant: string,
  request: BudgetRequest,
  signal: AbortSignal,
) {
  return receipt(
    envelope(
      await apiRequest<unknown>(
        base +
          (request.action === "create"
            ? ""
            : `/${request.id}/${request.action}`),
        {
          method: "POST",
          tenantId: tenant,
          signal,
          headers: { "Idempotency-Key": request.key },
          body: JSON.stringify(request.payload),
        },
      ),
      tenant,
    ),
  );
}
export async function budgetReceipt(
  tenant: string,
  key: string,
  signal: AbortSignal,
) {
  return receipt(await get(tenant, "/requests/" + key, signal));
}
// Exact minor-unit arithmetic; display formatting is separate from authoritative SQL totals.
export const minorUnits = (v: string): bigint => {
  if (!money(v)) return fail();
  const negative = v.startsWith("-");
  const [whole, fraction = ""] = v.replace(/^-/, "").split(".");
  return (negative ? -1n : 1n) * BigInt(whole + fraction.padEnd(2, "0"));
};
export const decimalUnits = (v: bigint) =>
  `${v < 0n ? "-" : ""}${(v < 0n ? -v : v) / 100n}.${
    ((v < 0n ? -v : v) % 100n).toString().padStart(2, "0")
  }`;
