import { apiRequest } from "../../../shared/lib/apiClient";
export type Proposal = {
  statementRef: string;
  accountName: string;
  id: string;
  tenantId: string;
  kind: "batch" | "match" | "unmatch";
  batchId: string;
  lineId: string | null;
  effectId: string | null;
  matchId: string | null;
  reason: string;
  status: "draft" | "submitted" | "approved" | "withdrawn" | "rejected";
  version: number;
  createdBy: string;
  approvedBy: string | null;
  makerName: string | null;
  checkerName: string | null;
  rejectionReason: string | null;
};
export type BankLine = {
  id: string;
  ordinal: number;
  external_id: string;
  book_date: string;
  value_date: string;
  direction: "credit" | "debit";
  amount: string;
  reference: string;
  duplicateCandidate: boolean;
  distinctReviewed: boolean;
  matchId: string | null;
};
export type BankBatch = {
  id: string;
  tenantId: string;
  accountId: string;
  bank: string;
  statementRef: string;
  adapter: string;
  dateFrom: string;
  dateTo: string;
  opening: string;
  closing: string;
  registerOpening: string;
  registerClosing: string;
  difference: string;
  status: "draft" | "partial" | "reconciled";
  digest: string;
  lineCount: number;
  unmatchedLines: number;
  unmatchedEffects: number;
  overlappingBatches: number;
  duplicateReason: string;
  asOf: string;
};
export type BankEffect = {
  id: string;
  transactionId: string;
  sourceRef: string;
  date: string;
  delta: string;
  kind: string;
  matched: boolean;
  eligible: boolean;
};
export type BankDetail = {
  target: {
    lineReference: string;
    ordinal: number;
    lineAmount: string;
    lineDate: string;
    direction: string;
    sourceRef: string;
    delta: string;
    effectDate: string;
  } | null;
  proposal: Proposal;
  batch: BankBatch;
  lines: BankLine[];
  nextLine: number | null;
  history: { action: string; at: string; actorName: string | null }[];
};
export type BankRequest = {
  action: string;
  id?: string;
  payload: Record<string, unknown>;
  key: string;
};
const uuid = (v: unknown): v is string =>
  typeof v === "string" &&
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
    .test(v);
const obj = (v: unknown): Record<string, unknown> => {
  if (!v || typeof v !== "object" || Array.isArray(v)) {
    throw Error("FINANCE_INVALID_RESPONSE");
  }
  return v as Record<string, unknown>;
};
const fail = (): never => {
  throw Error("FINANCE_INVALID_RESPONSE");
};
const str = (v: unknown) => typeof v === "string" && v.length <= 500;
const money = (v: unknown) =>
  typeof v === "string" && /^-?\d+(?:\.\d{1,2})?$/.test(v) && v.length <= 100;
const date = (v: unknown) =>
  typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) &&
  !Number.isNaN(Date.parse(v + "T00:00:00Z"));
function proposal(v: unknown, tenant: string): Proposal {
  const p = obj(v);
  if (
    Object.keys(p).some((k) =>
      ![
        "id",
        "tenantId",
        "kind",
        "batchId",
        "lineId",
        "effectId",
        "matchId",
        "reason",
        "status",
        "version",
        "createdBy",
        "approvedBy",
        "approvedAt",
        "rejectionReason",
        "makerName",
        "checkerName",
        "statementRef",
        "accountName",
      ].includes(k)
    ) || !uuid(p.id) || p.tenantId !== tenant || !uuid(p.batchId) ||
    !uuid(p.createdBy) ||
    !["batch", "match", "unmatch"].includes(String(p.kind)) ||
    !["draft", "submitted", "approved", "withdrawn", "rejected"].includes(
      String(p.status),
    ) || !Number.isSafeInteger(p.version) || Number(p.version) < 1 ||
    !str(p.reason) || !str(p.statementRef) || !str(p.accountName) ||
    !["makerName", "checkerName", "rejectionReason"].every((k) =>
      p[k] === null || str(p[k])
    ) ||
    !["lineId", "effectId", "matchId", "approvedBy"].every((k) =>
      p[k] === null || uuid(p[k])
    )
  ) return fail();
  return p as unknown as Proposal;
}
function envelope(v: unknown, tenant: string) {
  const p = obj(v);
  if (
    p.tenantId !== tenant || p.contractVersion !== "finance-reconciliation-v1"
  ) return fail();
  return obj(p.data);
}
const base = "/finance/reconciliation";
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
export async function listReconciliation(
  tenant: string,
  signal: AbortSignal,
  after?: string,
) {
  const d = await get(
    tenant,
    after ? "?after=" + encodeURIComponent(after) : "",
    signal,
  );
  if (
    !Array.isArray(d.items) || d.items.length > 50 ||
    !(d.next === null || uuid(d.next))
  ) return fail();
  return {
    items: d.items.map((p) => proposal(p, tenant)),
    next: d.next as string | null,
  };
}
export async function reconciliationDetail(
  tenant: string,
  id: string,
  signal: AbortSignal,
  lineAfter?: number,
): Promise<BankDetail> {
  const d = await get(
    tenant,
    "/" + id + (lineAfter ? "?lineAfter=" + lineAfter : ""),
    signal,
  );
  const p = proposal(d.proposal, tenant), b = obj(d.batch);
  if (
    Object.keys(d).some((k) =>
      !["proposal", "batch", "target", "lines", "nextLine", "history"].includes(
        k,
      )
    ) || Object.keys(b).some((k) =>
      ![
        "id",
        "tenantId",
        "accountId",
        "bank",
        "statementRef",
        "adapter",
        "dateFrom",
        "dateTo",
        "opening",
        "closing",
        "registerOpening",
        "registerClosing",
        "difference",
        "status",
        "digest",
        "distinctRows",
        "duplicateReason",
        "lineCount",
        "unmatchedLines",
        "unmatchedEffects",
        "overlappingBatches",
        "asOf",
      ].includes(k)
    ) || typeof b.asOf !== "string" || !Number.isFinite(Date.parse(b.asOf)) ||
    p.id !== id || b.id !== p.batchId || b.tenantId !== tenant ||
    !uuid(b.accountId) || b.bank !== "Xalq banki" ||
    b.adapter !== "synthetic-csv-v1" ||
    !["draft", "partial", "reconciled"].includes(String(b.status)) ||
    !["opening", "closing", "registerOpening", "registerClosing", "difference"]
      .every((k) => money(b[k])) ||
    !date(b.dateFrom) || !date(b.dateTo) || !str(b.statementRef) ||
    typeof b.digest !== "string" || !/^[0-9a-f]{64}$/.test(b.digest) ||
    !["lineCount", "unmatchedLines", "unmatchedEffects", "overlappingBatches"]
      .every((k) => Number.isSafeInteger(b[k]) && Number(b[k]) >= 0) ||
    !Array.isArray(d.lines) || d.lines.length > 50 ||
    !Array.isArray(d.history) || d.history.length > 100 ||
    !(d.nextLine === null || Number.isInteger(d.nextLine))
  ) return fail();
  for (const value of d.lines) {
    const l = obj(value);
    if (
      Object.keys(l).some((k) =>
        ![
          "id",
          "ordinal",
          "external_id",
          "book_date",
          "value_date",
          "direction",
          "amount",
          "reference",
          "duplicateCandidate",
          "distinctReviewed",
          "matchId",
        ].includes(k)
      ) || !uuid(l.id) || !Number.isInteger(l.ordinal) || !date(l.book_date) ||
      !date(l.value_date) ||
      !["credit", "debit"].includes(String(l.direction)) || !money(l.amount) ||
      !/[1-9]/.test(String(l.amount)) || !str(l.reference) ||
      !str(l.external_id) || typeof l.duplicateCandidate !== "boolean" ||
      typeof l.distinctReviewed !== "boolean" ||
      !(l.matchId === null || uuid(l.matchId))
    ) return fail();
  }
  for (const value of d.history) {
    const h = obj(value);
    if (
      !str(h.action) || !str(h.at) ||
      !(h.actorName === null || str(h.actorName))
    ) return fail();
  }
  if (d.target !== null) {
    const target = obj(d.target);
    if (
      !str(target.lineReference) || !str(target.sourceRef) ||
      !money(target.lineAmount) || !money(target.delta) ||
      !date(target.lineDate) || !date(target.effectDate) ||
      !Number.isInteger(target.ordinal) ||
      !["credit", "debit"].includes(String(target.direction))
    ) return fail();
  }
  return {
    target: d.target as BankDetail["target"],
    proposal: p,
    batch: b as unknown as BankBatch,
    lines: d.lines as BankLine[],
    nextLine: d.nextLine as number | null,
    history: d.history as BankDetail["history"],
  };
}
export async function listBankEffects(
  tenant: string,
  batchId: string,
  signal: AbortSignal,
  after?: string,
) {
  const d = await get(
    tenant,
    "/effects?batchId=" + batchId + (after ? "&after=" + after : ""),
    signal,
  );
  if (
    !Array.isArray(d.items) || d.items.length > 50 ||
    !(d.next === null || uuid(d.next))
  ) return fail();
  for (const v of d.items) {
    const e = obj(v);
    if (
      !uuid(e.id) || !uuid(e.transactionId) || !str(e.sourceRef) ||
      !date(e.date) || !money(e.delta) || typeof e.matched !== "boolean" ||
      typeof e.eligible !== "boolean" ||
      !["income", "expense", "transfer", "reversal"].includes(String(e.kind))
    ) return fail();
  }
  return { items: d.items as BankEffect[], next: d.next as string | null };
}
export async function mutateReconciliation(
  tenant: string,
  request: BankRequest,
  signal: AbortSignal,
) {
  const path = request.action === "upload"
    ? ""
    : request.action === "match" || request.action === "unmatch"
    ? "/" + request.action
    : "/" + request.id + "/" + request.action;
  const d = envelope(
    await apiRequest<unknown>(base + path, {
      method: "POST",
      tenantId: tenant,
      signal,
      headers: { "Idempotency-Key": request.key },
      body: JSON.stringify(request.payload),
    }),
    tenant,
  );
  if (!uuid(d.id) || !Number.isInteger(d.version)) return fail();
  return d as { id: string; version: number };
}
export async function bankReceipt(
  tenant: string,
  key: string,
  signal: AbortSignal,
) {
  const d = await get(tenant, "/requests/" + key, signal);
  if (!uuid(d.id) || !Number.isInteger(d.version)) return fail();
  return d as { id: string; version: number };
}
export async function bankOriginal(
  tenant: string,
  id: string,
  signal: AbortSignal,
) {
  const d = await get(tenant, "/" + id + "/original", signal);
  if (
    typeof d.csv !== "string" ||
    new TextEncoder().encode(d.csv).length > 5 * 1024 * 1024 ||
    d.adapter !== "synthetic-csv-v1" || typeof d.digest !== "string"
  ) return fail();
  const digest = [
    ...new Uint8Array(
      await crypto.subtle.digest("SHA-256", new TextEncoder().encode(d.csv)),
    ),
  ].map((x) => x.toString(16).padStart(2, "0")).join("");
  if (digest !== d.digest) return fail();
  return d.csv;
}
