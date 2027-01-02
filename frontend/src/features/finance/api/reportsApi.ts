import { type ApiError, apiRequest } from "../../../shared/lib/apiClient";
import { API_BASE_URL } from "../../../app/config";
import { supabase } from "../../../shared/lib/supabase";
export const reportKinds = [
  "accounts",
  "cash",
  "arap",
  "budget",
  "bank",
  "history",
  "queue",
] as const;
export type ReportKind = typeof reportKinds[number];
export type ReportMetric = {
  key: string;
  value: string | null;
  state: "complete" | "partial" | "unavailable";
  reason: string | null;
};
export type ReportRow = Record<string, string | number | boolean | null> & {
  sourceId: string;
  label: string | null;
  amount: string | null;
  state: string;
  date: string | null;
};
export type FinanceReport = {
  reportId: string;
  kind: ReportKind;
  month: string;
  through: string;
  currency: "UZS";
  timeZone: "Asia/Tashkent";
  generatedAt: string;
  expiresAt: string;
  source: string;
  periodState: string;
  mode: string;
  readiness: string;
  complete: boolean;
  reason: string | null;
  snapshotId: string | null;
  snapshotVersion: number | null;
  closedAt: string | null;
  calculationVersion: string;
  metrics: ReportMetric[];
  rows: ReportRow[];
  totalRows: number;
  next: number | null;
  snapshots: { id: string; version: number; closedAt: string }[];
  comparison: {
    state: string;
    reason: string | null;
    absolute: string | null;
    percent: string | null;
  };
  scope: Record<string, unknown>;
};
const uuid = (v: unknown): v is string =>
  typeof v === "string" &&
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
    .test(v);
const money = (v: unknown) =>
  v === null || typeof v === "string" && /^-?\d{1,30}(\.\d{1,2})?$/.test(v);
const fail = (): never => {
  throw new Error("FINANCE_INVALID_RESPONSE");
};
function object(v: unknown): Record<string, unknown> {
  return v && typeof v === "object" && !Array.isArray(v)
    ? v as Record<string, unknown>
    : fail();
}
export function parseReport(value: unknown, tenant: string): FinanceReport {
  const e = object(value), d = object(e.data);
  if (
    e.contractVersion !== "finance-reports-v1" || e.tenantId !== tenant ||
    !uuid(d.reportId) || !reportKinds.includes(d.kind as ReportKind) ||
    typeof d.month !== "string" || !/^\d{4}-\d{2}-01$/.test(d.month) ||
    d.currency !== "UZS" || d.timeZone !== "Asia/Tashkent" ||
    !["current_knowledge", "approved_snapshot", "current_queue"].includes(
      String(d.source),
    ) || typeof d.complete !== "boolean" ||
    !Number.isSafeInteger(d.totalRows) || Number(d.totalRows) < 0 ||
    Number(d.totalRows) > 10000 ||
    !(d.next === null ||
      Number.isSafeInteger(d.next) && Number(d.next) > 0 &&
        Number(d.next) % 50 === 0) ||
    !Array.isArray(d.rows) || d.rows.length > 50 || !Array.isArray(d.metrics) ||
    !Array.isArray(d.snapshots) ||
    !Number.isFinite(Date.parse(String(d.generatedAt))) ||
    !Number.isFinite(Date.parse(String(d.expiresAt)))
  ) return fail();
  for (const m of d.metrics) {
    const x = object(m);
    if (
      typeof x.key !== "string" || !money(x.value) ||
      !["complete", "partial", "unavailable"].includes(String(x.state)) ||
      x.state === "unavailable" && x.value !== null ||
      !(x.reason === null || typeof x.reason === "string")
    ) return fail();
  }
  for (const row of d.rows) {
    const r = object(row);
    if (
      typeof r.sourceId !== "string" || !money(r.amount) ||
      !(r.label === null || typeof r.label === "string") ||
      typeof r.state !== "string" || Object.values(r).some((v) =>
        v !== null && !["string", "number", "boolean"].includes(typeof v)
      )
    ) {
      return fail();
    }
    for (
      const k of [
        "opening",
        "incoming",
        "outgoing",
        "basis",
        "original",
        "allocated",
        "plan",
        "remaining",
        "overspend",
        "openingDifference",
      ]
    ) {
      if (k in r && !money(r[k])) {
        return fail();
      }
    }
  }
  for (const s of d.snapshots) {
    if (
      !uuid(s.id) || !Number.isInteger(s.version) ||
      !Number.isFinite(Date.parse(s.closedAt))
    ) return fail();
  }
  if (
    !(d.snapshotId === null || uuid(d.snapshotId)) ||
    !(d.snapshotVersion === null || Number.isInteger(d.snapshotVersion))
  ) return fail();
  object(d.comparison);
  object(d.scope);
  return d as unknown as FinanceReport;
}
// API_BASE_URL already owns the version prefix, as for other finance clients.
const base = "/finance/reports";
export async function generateReport(
  tenant: string,
  kind: ReportKind,
  month: string,
  filters: Record<string, string>,
  signal: AbortSignal,
  snapshotId?: string,
) {
  const q = new URLSearchParams({
    kind,
    month,
    ...filters,
    ...(snapshotId ? { snapshotId } : {}),
  });
  const result = parseReport(
    await apiRequest<unknown>(base + "?" + q, { tenantId: tenant, signal }),
    tenant,
  );
  if (
    result.kind !== kind || result.month !== month ||
    snapshotId && result.snapshotId !== snapshotId
  ) return fail();
  return result;
}
export async function reportPage(
  tenant: string,
  id: string,
  offset: number,
  signal: AbortSignal,
) {
  const r = parseReport(
    await apiRequest<unknown>(base + "/" + id + "?offset=" + offset, {
      tenantId: tenant,
      signal,
    }),
    tenant,
  );
  if (r.reportId !== id) return fail();
  return r;
}
export async function downloadReport(
  tenant: string,
  report: FinanceReport,
  signal: AbortSignal,
): Promise<Blob> {
  const e = object(
      await apiRequest<unknown>(base + "/" + report.reportId + "/export", {
        method: "POST",
        tenantId: tenant,
        signal,
      }),
    ),
    d = object(e.data);
  if (
    e.contractVersion !== "finance-reports-v1" || e.tenantId !== tenant ||
    d.reportId !== report.reportId ||
    Date.parse(String(d.expiresAt)) <= Date.now()
  ) return fail();
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) throw new Error("UNAUTHORIZED");
  const response = await fetch(
    API_BASE_URL + base + "/" + report.reportId + "/download",
    {
      signal,
      cache: "no-store",
      headers: {
        Authorization: "Bearer " + session.access_token,
        "X-Tenant-Id": tenant,
      },
    },
  );
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    const error = new Error("FINANCE_EXPORT_FAILED") as ApiError;
    error.code = body.error?.code;
    throw error;
  }
  if (!response.headers.get("content-type")?.startsWith("text/csv")) {
    return fail();
  }
  const blob = await response.blob();
  if (blob.size > 5 * 1024 * 1024) return fail();
  return blob;
}
