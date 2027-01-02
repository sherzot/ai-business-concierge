import React, { useEffect, useRef, useState } from "react";
import { useI18n } from "../../../app/providers/I18nProvider";
import { MfaPanel } from "../../security/components/MfaPanel";
import {
  downloadReport,
  type FinanceReport,
  generateReport,
  type ReportKind,
  reportKinds,
  reportPage,
  type ReportRow,
} from "../api/reportsApi";
import { tashkentToday } from "../api/transactionsApi";
import { displayAmount } from "../presentation";
import type { ApiError } from "../../../shared/lib/apiClient";
export function ReportsWorkspace(
  { tenantId, compact = false, onOpen }: {
    tenantId: string;
    compact?: boolean;
    onOpen?: () => void;
  },
) {
  const { translate, locale } = useI18n(),
    t = (k: string) => translate("financeReports." + k);
  const [kind, setKind] = useState<ReportKind>("accounts"),
    [month, setMonth] = useState(tashkentToday().slice(0, 7)),
    [snapshot, setSnapshot] = useState("");
  const [filters, setFilters] = useState<Record<string, string>>({}),
    [report, setReport] = useState<FinanceReport | null>(null),
    [selected, setSelected] = useState<ReportRow | null>(null),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const generation = useRef(0),
    pending = useRef<AbortController | null>(null),
    link = useRef<string | null>(null);
  const clear = () => {
    generation.current++;
    pending.current?.abort();
    pending.current = null;
    setReport(null);
    setSelected(null);
    setBusy(false);
    if (link.current) {
      URL.revokeObjectURL(link.current);
      link.current = null;
    }
  };
  async function run(action: "generate" | "page" | "export" = "generate") {
    const previous = report;
    clear();
    const g = generation.current, c = new AbortController();
    pending.current = c;
    setBusy(true);
    setError("");
    const timer = setTimeout(() => c.abort(), 20000);
    try {
      if (action === "export" && previous) {
        const blob = await downloadReport(tenantId, previous, c.signal);
        if (g !== generation.current || c.signal.aborted) return;
        link.current = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = link.current;
        a.download = `finance-${previous.kind}-${previous.month}.csv`;
        a.click();
        URL.revokeObjectURL(link.current);
        link.current = null;
        setReport(previous);
      } else {
        const value = action === "page" && previous?.next !== null && previous
          ? await reportPage(
            tenantId,
            previous.reportId,
            previous.next!,
            c.signal,
          )
          : await generateReport(
            tenantId,
            kind,
            month + "-01",
            filters,
            c.signal,
            snapshot || undefined,
          );
        if (g === generation.current && !c.signal.aborted) setReport(value);
      }
    } catch (e) {
      if (g === generation.current) {
        setReport(null);
        setError((e as ApiError).code ?? "FINANCE_UNAVAILABLE");
      }
    } finally {
      clearTimeout(timer);
      if (g === generation.current) {
        pending.current = null;
        setBusy(false);
      }
    }
  }
  useEffect(() => {
    void run();
    return () => {
      generation.current++;
      pending.current?.abort();
      if (link.current) URL.revokeObjectURL(link.current);
    };
  }, [tenantId, kind, month, snapshot, JSON.stringify(filters)]);
  useEffect(() => {
    const hide = () => {
        if (document.hidden) {
          clear();
          setError("stale");
        }
      },
      offline = () => {
        clear();
        setError("stale");
      };
    document.addEventListener("visibilitychange", hide);
    window.addEventListener("offline", offline);
    return () => {
      document.removeEventListener("visibilitychange", hide);
      window.removeEventListener("offline", offline);
    };
  }, []);
  useEffect(() => {
    if (!report) return;
    const timer = setTimeout(() => {
      if (!document.hidden) void run();
      else clear();
    }, 15000);
    return () => clearTimeout(timer);
  }, [report]);
  const date = (s: string) =>
    new Date(s).toLocaleString(locale, { timeZone: "Asia/Tashkent" });
  const moneyKeys = new Set([
    "amount",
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
  ]);
  const label = (key: string) => {
    const v = t(key);
    return v === "financeReports." + key ? t("unknownLabel") : v;
  };
  const countKeys = new Set([
    "pending",
    "versions",
    "batches",
    "unmatched",
    "unclassifiedCount",
    "excludedCount",
  ]);
  const columns: Record<ReportKind, string[]> = {
    accounts: ["label", "state", "opening", "incoming", "outgoing", "amount"],
    cash: ["label", "date", "state", "amount"],
    arap: [
      "label",
      "rowKind",
      "side",
      "date",
      "aging",
      "original",
      "allocated",
      "amount",
    ],
    budget: ["label", "department", "plan", "amount", "remaining", "overspend"],
    bank: [
      "label",
      "from",
      "date",
      "state",
      "openingDifference",
      "amount",
      "unmatchedLines",
      "unmatchedEffects",
      "overlap",
      "coverage",
    ],
    history: ["label", "closedAt", "checkerName"],
    queue: ["module", "label", "state"],
  };
  const cell = (row: ReportRow, key: string) => {
    const value = row[key];
    if (value === null || value === undefined || value === "") return "—";
    if (moneyKeys.has(key)) {
      return displayAmount(String(value), locale) + " UZS";
    }
    if (
      ["state", "rowKind", "side", "aging", "coverage", "module"].includes(
        key,
      ) || kind === "queue" && key === "label"
    ) return label(String(value));
    if (key === "closedAt") return date(String(value));
    return String(value);
  };
  return (
    <section
      className="finance-workspace finance-reports"
      aria-labelledby={compact ? "finance-kpi-title" : "finance-reports-title"}
    >
      <header>
        <h2 id={compact ? "finance-kpi-title" : "finance-reports-title"}>
          {t(compact ? "dashboard" : "title")}
        </h2>
        <p>{t("intro")}</p>
      </header>
      {!compact && (
        <div className="finance-fields">
          <label>
            {t("month")}
            <input
              aria-label={t("month")}
              type="month"
              value={month}
              max={tashkentToday().slice(0, 7)}
              onChange={(e) => {
                clear();
                setSnapshot("");
                setMonth(e.target.value);
              }}
            />
          </label>
          <label>
            {t("report")}
            <select
              value={kind}
              onChange={(e) => {
                clear();
                setFilters({});
                setSnapshot("");
                setKind(e.target.value as ReportKind);
              }}
            >
              {reportKinds.map((k) => (
                <option key={k} value={k}>{t(k)}</option>
              ))}
            </select>
          </label>
          <label>
            {t("version")}
            <select
              value={snapshot}
              onChange={(e) => {
                clear();
                setSnapshot(e.target.value);
              }}
              disabled={["history", "queue"].includes(kind)}
            >
              <option value="">{t("automatic")}</option>
              {report?.snapshots.map((s) => (
                <option key={s.id} value={s.id}>
                  v{s.version} · {date(s.closedAt)}
                </option>
              ))}
            </select>
          </label>
        </div>
      )}
      {!compact && report && (kind === "arap" || kind === "budget") && (
        <div className="finance-fields">
          {(kind === "arap"
            ? [["partyId", "partyFilter", "label"]]
            : [["categoryId", "categoryFilter", "label"], [
              "departmentId",
              "departmentFilter",
              "department",
            ]]).map(([field, title, name]) => (
              <label key={field}>
                {t(title)}
                <select
                  value={filters[field] ?? ""}
                  onChange={(e) => {
                    const value = e.target.value;
                    clear();
                    setFilters((old) => {
                      const next = { ...old };
                      if (value) next[field] = value;
                      else delete next[field];
                      return next;
                    });
                  }}
                >
                  <option value="">{t("all")}</option>
                  {Array.from(
                    new Map(
                      report.rows.filter((r) => typeof r[field] === "string")
                        .map(
                          (r) => [
                            String(r[field]),
                            String(r[name] ?? t("unknownLabel")),
                          ],
                        ),
                    ).entries(),
                  ).map(([value, name]) => (
                    <option value={value} key={value}>{name}</option>
                  ))}
                </select>
              </label>
            ))}
        </div>
      )}
      <div className="flex flex-wrap gap-3">
        <button
          className="security-button"
          disabled={busy}
          onClick={() => void run()}
        >
          {t("refresh")}
        </button>
        {!compact && (
          <button
            className="security-button"
            disabled={busy || !report}
            onClick={() => void run("export")}
          >
            {t("export")}
          </button>
        )}
        {Object.keys(filters).length > 0 && (
          <button
            className="security-button"
            onClick={() => {
              clear();
              setFilters({});
            }}
          >
            {t("clearFilter")}
          </button>
        )}
        {compact && (
          <button className="security-button" onClick={onOpen}>
            {t("open")}
          </button>
        )}
      </div>
      {busy && <p role="status">{t("loading")}</p>}
      {error && (
        <p role="alert">
          {t(
            [
                "MFA_STEP_UP_REQUIRED",
                "FINANCE_REPORT_EXPIRED",
                "FINANCE_REPORT_STALE",
                "FINANCE_REPORT_LIMIT",
                "stale",
              ].includes(error)
              ? error
              : "error",
          )}
        </p>
      )}
      {report && (
        <>
          <p className="finance-source-note">
            {t(report.source)} · {label(report.periodState)} · {t("checked")}:
            {" "}
            {date(report.generatedAt)}{" "}
            · Asia/Tashkent{report.snapshotVersion !== null
              ? ` · v${report.snapshotVersion}`
              : ""}
          </p>
          <p>
            {t(
              report.mode === "synthetic"
                ? "synthetic"
                : "external_validation_pending",
            )}
          </p>
          {!report.complete && (
            <p role="status">
              {t("partial")} {report.reason && label(report.reason)}
            </p>
          )}
          <div className="finance-account-summary" aria-label={t("metrics")}>
            {report.metrics.map((m) => (
              <div key={m.key}>
                <span>{label(m.key)}</span>
                <strong>
                  {m.value === null
                    ? "—"
                    : countKeys.has(m.key)
                    ? BigInt(m.value).toLocaleString(locale)
                    : displayAmount(m.value, locale)} {m.value !== null &&
                      !countKeys.has(m.key) && m.key !== "usagePercent"
                    ? "UZS"
                    : m.value !== null && m.key === "usagePercent"
                    ? "%"
                    : ""}
                </strong>
                <small>
                  {label(m.state)}
                  {m.reason ? " · " + label(m.reason) : ""}
                </small>
              </div>
            ))}
          </div>
          <p>
            {t("comparison")}: {report.comparison.state === "complete"
              ? `${report.comparison.absolute} UZS · ${
                report.comparison.percent ?? "—"
              }%`
              : label(
                report.comparison.reason ??
                  "comparable_closed_periods_required",
              )}
          </p>
          {!compact && (
            <>
              <p>{t("totalRows")}: {report.totalRows}</p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <caption className="sr-only">{t(kind)}</caption>
                  <thead>
                    <tr>
                      {columns[kind].map((k) => (
                        <th className="text-left p-3" key={k} scope="col">
                          {label(k)}
                        </th>
                      ))}
                      <th scope="col">{t("details")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {report.rows.map((row, i) => (
                      <tr
                        className="border-t border-border"
                        key={row.sourceId + ":" + i}
                      >
                        {columns[kind].map((k) => (
                          <td className="p-3" key={k}>{cell(row, k)}</td>
                        ))}
                        <td>
                          <button
                            className="security-button"
                            onClick={() => setSelected(row)}
                          >
                            {t("details")}
                          </button>
                          {kind === "accounts" && (
                            <button
                              className="security-button"
                              onClick={() => {
                                clear();
                                setSnapshot("");
                                setFilters({ accountId: row.sourceId });
                                setKind("cash");
                              }}
                            >
                              {t("cash")}
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {report.rows.length === 0 && <p>{t("empty")}</p>}
              {report.next !== null && (
                <button
                  className="security-button"
                  disabled={busy}
                  onClick={() => void run("page")}
                >
                  {t("next")}
                </button>
              )}
            </>
          )}
        </>
      )}
      {selected && !compact && (
        <section className="finance-result" aria-label={t("details")}>
          <h3>{selected.label ?? t("unknownLabel")}</h3>
          <dl>
            {Object.keys(selected).filter((k) =>
              !["sourceId", "effectId", "partyId", "categoryId", "departmentId"]
                .includes(k)
            ).map((k) => (
              <div key={k}>
                <dt>{label(k)}</dt>
                <dd>{cell(selected, k)}</dd>
              </div>
            ))}
          </dl>
          <button
            className="security-button"
            onClick={() =>
              setSelected(null)}
          >
            {t("close")}
          </button>
        </section>
      )}
      {!compact && (
        <>
          <p>{t("exportHint")}</p>
          <details>
            <summary>{t("mfa")}</summary>
            <MfaPanel />
          </details>
        </>
      )}
    </section>
  );
}
