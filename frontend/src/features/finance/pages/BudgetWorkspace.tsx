import React, { useEffect, useRef, useState } from "react";
import { useI18n } from "../../../app/providers/I18nProvider";
import { MfaPanel } from "../../security/components/MfaPanel";
import {
  budgetDetail,
  type BudgetKind,
  type BudgetLine,
  type BudgetList,
  budgetPreview,
  type BudgetProposal,
  budgetReceipt,
  type BudgetRequest,
  decimalUnits,
  listBudgets,
  minorUnits,
  mutateBudget,
} from "../api/budgetApi";
import {
  type FinanceTransaction,
  listTransactions,
  tashkentToday,
} from "../api/transactionsApi";
import { displayAmount } from "../presentation";
import type { ApiError } from "../../../shared/lib/apiClient";
export function BudgetWorkspace(
  { tenantId, userId, role }: {
    tenantId: string;
    userId: string;
    role: string;
  },
) {
  const { translate, locale } = useI18n(),
    t = (k: string) => translate("financeBudget." + k);
  const [month, setMonth] = useState(tashkentToday().slice(0, 7));
  const [data, setData] = useState<BudgetList | null>(null),
    [selected, setSelected] = useState<
      Awaited<ReturnType<typeof budgetDetail>> | null
    >(null);
  const [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [uncertain, setUncertain] = useState<BudgetRequest | null>(null);
  const [reopenActions, setReopenActions] = useState<string[]>(["budget"]);
  const [editing, setEditing] = useState<BudgetProposal | null>(null);
  const [form, setForm] = useState(false),
    [kind, setKind] = useState<BudgetKind>("budget"),
    [sourceRef, setSource] = useState(""),
    [reason, setReason] = useState(""),
    [name, setName] = useState(""),
    [mode, setMode] = useState("real"),
    [verified, setVerified] = useState(false);
  const [lines, setLines] = useState<BudgetLine[]>([{
    departmentId: null,
    categoryId: "",
    amount: "",
  }]);
  const [transactionId, setTransaction] = useState(""),
    [classification, setClassification] = useState("operating"),
    [expenses, setExpenses] = useState<FinanceTransaction[]>([]),
    [nextExpense, setNextExpense] = useState<string | null>(null);
  const [blockers, setBlockers] = useState<string[] | null>(null);
  const epoch = useRef(0),
    controller = useRef<AbortController | null>(null),
    locked = useRef(false),
    requestPending = useRef<BudgetRequest | null>(null),
    selectedId = useRef<string | null>(null);
  const checker = ["leader", "company_admin"].includes(role),
    day = month + "-01";
  const clearPrivate = () => {
    setData(null);
    setSelected(null);
    setExpenses([]);
    setBlockers(null);
  };
  function invalidate() {
    epoch.current++;
    controller.current?.abort();
    clearPrivate();
    setForm(false);
    setSource("");
    setReason("");
    setName("");
    setLines([{ departmentId: null, categoryId: "", amount: "" }]);
    setTransaction("");
    setVerified(false);
    setBusy(false);
  }
  async function run(
    fn: (signal: AbortSignal, generation: number) => Promise<void>,
  ) {
    if (locked.current) return;
    locked.current = true;
    const g = ++epoch.current, c = new AbortController();
    controller.current = c;
    setBusy(true);
    setError("");
    const timeout = setTimeout(() => c.abort(), 20000);
    try {
      await fn(c.signal, g);
    } catch (e) {
      if (epoch.current === g) {
        clearPrivate();
        const code = (e as ApiError).code;
        setError(
          code === "MFA_STEP_UP_REQUIRED" ? "mfa" : [
              "FINANCE_DATE_LOCKED",
              "FINANCE_CONFLICT",
              "FINANCE_CLOSE_BLOCKED",
            ].includes(code ?? "")
            ? "conflict"
            : "error",
        );
      }
    } finally {
      clearTimeout(timeout);
      locked.current = false;
      if (epoch.current === g) setBusy(false);
    }
  }
  async function load(s: AbortSignal, g: number, after?: string) {
    const v = await listBudgets(tenantId, day, s, after);
    if (epoch.current !== g) return;
    setData((old) => ({
      ...v,
      items: after && old ? [...old.items, ...v.items] : v.items,
    }));
    if (selectedId.current) {
      const detail = await budgetDetail(tenantId, selectedId.current, s);
      if (epoch.current === g) setSelected(detail);
    }
  }
  useEffect(() => {
    void run((s, g) => load(s, g));
    const hidden = () => {
      if (document.hidden) invalidate();
    };
    const offline = () => invalidate();
    const refresh = () => {
      if (!document.hidden && !requestPending.current) {
        void run((s, g) => load(s, g));
      }
    };
    const timer = setInterval(refresh, 15000);
    document.addEventListener("visibilitychange", hidden);
    window.addEventListener("offline", offline);
    window.addEventListener("online", refresh);
    window.addEventListener("focus", refresh);
    return () => {
      epoch.current++;
      controller.current?.abort();
      clearInterval(timer);
      document.removeEventListener("visibilitychange", hidden);
      window.removeEventListener("offline", offline);
      window.removeEventListener("online", refresh);
      window.removeEventListener("focus", refresh);
    };
  }, [tenantId, day]);
  async function send(request: BudgetRequest) {
    await run(async (s, g) => {
      requestPending.current = request;
      setUncertain(request);
      try {
        await mutateBudget(tenantId, request, s);
      } catch (e) {
        const status = (e as ApiError).status;
        if (status && status >= 400 && status < 500) {
          requestPending.current = null;
          setUncertain(null);
        }
        throw e;
      }
      requestPending.current = null;
      if (epoch.current !== g) return;
      setUncertain(null);
      setForm(false);
      setVerified(false);
      setSource("");
      setReason("");
      await load(s, g);
    });
  }
  const act = (action: BudgetRequest["action"], p: BudgetProposal) =>
    void send({
      action,
      id: p.id,
      key: crypto.randomUUID(),
      payload: {
        expectedVersion: p.version,
        ...(action === "approve"
          ? { sourceVerified: verified }
          : action === "reject"
          ? { reason }
          : {}),
      },
    });
  function create() {
    let body: Record<string, unknown> = { sourceRef, reason };
    if (kind === "department" || kind === "category") {
      body = { name, sourceRef };
    }
    if (kind === "setup") body = { firstMonth: day, mode, sourceRef, reason };
    if (kind === "budget") {
      body = { previousId: data?.budget?.id ?? null, lines, sourceRef, reason };
    }
    if (kind === "mapping") {
      body = {
        transactionId,
        previousId: [...(data?.items ?? [])].filter((p) =>
          p.kind === "mapping" && p.status === "approved" &&
          p.data.transactionId === transactionId
        ).sort((a, b) =>
          (b.approvedAt ?? "").localeCompare(a.approvedAt ?? "") ||
          b.id.localeCompare(a.id)
        )[0]?.id ?? null,
        classification,
        departmentId: classification === "operating"
          ? lines[0].departmentId
          : null,
        categoryId: classification === "operating" ? lines[0].categoryId : null,
        sourceRef,
        reason,
      };
    }
    if (kind === "reopen") {
      body = {
        snapshotId: data?.snapshots[data.snapshots.length - 1]?.id,
        actions: reopenActions,
        sourceRef,
        reason,
      };
    }
    void send(
      editing
        ? {
          action: "edit",
          id: editing.id,
          key: crypto.randomUUID(),
          payload: { expectedVersion: editing.version, data: body },
        }
        : {
          action: "create",
          key: crypto.randomUUID(),
          payload: { kind, month: day, data: body },
        },
    );
  }
  const dimensions = (k: string) =>
    data?.items.filter((p) => p.kind === k && p.status === "approved") ?? [];
  const dimensionName = (id: string | null) =>
    id
      ? String(
        data?.items.find((p) => p.id === id)?.data.name ?? t("unknownName"),
      )
      : t("unassigned");
  const planLines = (data?.budget?.data.lines ?? []) as BudgetLine[];
  const total = data?.budget
    ? planLines.reduce((s, l) => s + minorUnits(l.amount), 0n)
    : null;
  const actual = data ? minorUnits(data.actual.included) : 0n;
  const amount = (v: bigint) => displayAmount(decimalUnits(v), locale) + " UZS";
  const updateLine = (
    i: number,
    field: keyof BudgetLine,
    value: string | null,
  ) =>
    setLines((old) =>
      old.map((l, n) => n === i ? { ...l, [field]: value } : l)
    );
  const p = selected?.proposal;
  return (
    <section
      className="finance-workspace finance-budget"
      aria-labelledby="budget-title"
    >
      <header>
        <h1 id="budget-title">{t("title")}</h1>
        <p>{t("intro")}</p>
      </header>
      <div className="finance-fields">
        <label>
          {t("month")}
          <input
            type="month"
            value={month}
            onChange={(e) => {
              invalidate();
              selectedId.current = null;
              requestPending.current = null;
              setUncertain(null);
              setMonth(e.target.value);
            }}
            disabled={busy || !!uncertain}
          />
        </label>
        <button
          className="security-button"
          disabled={busy}
          onClick={() => void run((s, g) => load(s, g))}
        >
          {t("reload")}
        </button>
      </div>
      {error && <p role="alert">{t(error)}</p>}
      {uncertain && (
        <aside role="alert">
          <p>{t("unknown")}</p>
          <button
            className="security-button"
            disabled={busy}
            onClick={() =>
              void run(async (s, g) => {
                await budgetReceipt(tenantId, uncertain.key, s);
                requestPending.current = null;
                if (epoch.current === g) {
                  setUncertain(null);
                  await load(s, g);
                }
              })}
          >
            {t("receipt")}
          </button>
          <button
            className="security-button"
            disabled={busy}
            onClick={() => void send(uncertain)}
          >
            {t("retry")}
          </button>
        </aside>
      )}
      {data && (
        <>
          {data.mode === "synthetic" && (
            <aside className="business-demo-banner" role="status">
              {t("synthetic")}
            </aside>
          )}
          <p role="status">
            {t(data.period?.state ?? "open")}
            {data.period?.deadline &&
              " · " +
                new Date(data.period.deadline).toLocaleString(locale, {
                  timeZone: "Asia/Tashkent",
                })}
          </p>
          <div className="finance-overview">
            <div>
              {t("budget")}
              <strong>{total === null ? t("missing") : amount(total)}</strong>
            </div>
            <div>
              {t("actual")}
              <strong>{amount(actual)}</strong>
            </div>
            <div>
              {t("remaining")}
              <strong>
                {total !== null && data.actual.complete
                  ? amount(total - actual)
                  : "—"}
              </strong>
            </div>
            <div>
              {t("overspend")}
              <strong>
                {total !== null && data.actual.complete
                  ? amount(actual > total ? actual - total : 0n)
                  : "—"}
              </strong>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            {t("asOf")}: {new Date(data.actual.asOf).toLocaleString(locale, {
              timeZone: "Asia/Tashkent",
            })}
          </p>
          {!data.actual.complete && (
            <p role="alert">{t("partial")} ({data.actual.unclassified})</p>
          )}
          {data.baseline && (
            <p>
              {t("baseline")}: {amount(
                (data.baseline.data.lines as BudgetLine[]).reduce(
                  (s, l) => s + minorUnits(l.amount),
                  0n,
                ),
              )}
            </p>
          )}
          {total === 0n
            ? <p>{t("zero")}</p>
            : total !== null && data.actual.complete
            ? <p>{(actual * 10000n / total / 100n).toString()}%</p>
            : null}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th>{t("department")}</th>
                  <th>{t("category")}</th>
                  <th>{t("budget")}</th>
                  <th>{t("actual")}</th>
                  <th>{t("remaining")}</th>
                </tr>
              </thead>
              <tbody>
                {planLines.map((l, i) => (
                  <tr key={i}>
                    <td>{dimensionName(l.departmentId)}</td>
                    <td>{dimensionName(l.categoryId)}</td>
                    <td>{amount(minorUnits(l.amount))}</td>
                    <td>
                      {amount(minorUnits(
                        data.actual.lines.find((a) =>
                          a.departmentId === l.departmentId &&
                          a.categoryId === l.categoryId
                        )?.actual ?? "0",
                      ))}
                    </td>
                    <td>
                      {data.actual.complete
                        ? amount(
                          minorUnits(l.amount) -
                            minorUnits(
                              data.actual.lines.find((a) =>
                                a.departmentId === l.departmentId &&
                                a.categoryId === l.categoryId
                              )?.actual ?? "0",
                            ),
                        )
                        : "—"}
                    </td>
                  </tr>
                ))}
                {data.actual.lines.filter((a) =>
                  !planLines.some((l) =>
                    l.departmentId === a.departmentId &&
                    l.categoryId === a.categoryId
                  )
                ).map((a, i) => (
                  <tr key={"unplanned" + i}>
                    <td>{dimensionName(a.departmentId)}</td>
                    <td>{dimensionName(a.categoryId)}</td>
                    <td>{t("missing")}</td>
                    <td>{amount(minorUnits(a.actual))}</td>
                    <td>—</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="finance-fields">
            <button
              className="security-button"
              disabled={busy || !!uncertain}
              onClick={() => {
                setEditing(null);
                setForm(true);
                setReason("");
                setSource("");
              }}
            >
              {t("new")}
            </button>
            <button
              className="security-button"
              disabled={busy}
              onClick={() =>
                void run(async (s, g) => {
                  const v = await budgetPreview(tenantId, day, s);
                  if (epoch.current === g) setBlockers(v.blockers);
                })}
            >
              {t("preview")}
            </button>
          </div>
          {blockers && (
            <aside aria-label={t("preview")}>
              {blockers.length
                ? <ul>{blockers.map((b, i) => <li key={i}>{t(b)}</li>)}</ul>
                : <p>{t("clear")}</p>}
            </aside>
          )}
          {form && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                create();
              }}
            >
              <div className="finance-fields">
                <label>
                  {t("new")}
                  <select
                    disabled={!!editing}
                    value={kind}
                    onChange={(e) => setKind(e.target.value as BudgetKind)}
                  >
                    {([
                      "setup",
                      "department",
                      "category",
                      "mapping",
                      "budget",
                      "close",
                      "reopen",
                    ] as BudgetKind[]).map((k) => (
                      <option key={k} value={k}>{t(k)}</option>
                    ))}
                  </select>
                </label>
                {kind === "setup" && (
                  <label>
                    {t("setup")}
                    <select
                      value={mode}
                      onChange={(e) => setMode(e.target.value)}
                    >
                      <option value="real">{t("real")}</option>
                      <option value="synthetic">{t("synthetic")}</option>
                    </select>
                  </label>
                )}
                {["department", "category"].includes(kind) && (
                  <label>
                    {t("name")}
                    <input
                      required
                      maxLength={100}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </label>
                )}
                {kind === "mapping" && (
                  <>
                    <label>
                      {t("expense")}
                      <select
                        required
                        value={transactionId}
                        onChange={(e) => setTransaction(e.target.value)}
                      >
                        <option value="">—</option>
                        {expenses.map((x) => (
                          <option key={x.id} value={x.id}>
                            {x.sourceRef} · {displayAmount(x.amount, locale)}
                            {" "}
                            UZS · {x.accountingDate}
                          </option>
                        ))}
                      </select>
                    </label>
                    <button
                      type="button"
                      className="security-button"
                      disabled={busy}
                      onClick={() =>
                        void run(async (s, g) => {
                          const v = await listTransactions(tenantId, {
                            kind: "expense",
                            status: "posted",
                            ...(nextExpense ? { after: nextExpense } : {}),
                          }, s);
                          if (epoch.current === g) {
                            setExpenses((old) =>
                              nextExpense ? [...old, ...v.items] : v.items
                            );
                            setNextExpense(v.next);
                          }
                        })}
                    >
                      {t(nextExpense ? "more" : "reload")}
                    </button>
                    <label>
                      {t("mapping")}
                      <select
                        value={classification}
                        onChange={(e) => setClassification(e.target.value)}
                      >
                        <option value="operating">{t("operating")}</option>
                        <option value="excluded">{t("excluded")}</option>
                      </select>
                    </label>
                  </>
                )}
              </div>
              {kind === "reopen" && (
                <fieldset>
                  <legend>{t("actions")}</legend>
                  {[
                    "budget",
                    "mapping",
                    "transactions",
                    "arap",
                    "reconciliation",
                    "opening",
                  ].map((action) => (
                    <label className="block" key={action}>
                      <input
                        type="checkbox"
                        checked={reopenActions.includes(action)}
                        onChange={(e) =>
                          setReopenActions((old) =>
                            e.target.checked
                              ? [...old, action]
                              : old.filter((x) => x !== action)
                          )}
                      />
                      {t(action)}
                    </label>
                  ))}
                </fieldset>
              )}
              {(kind === "budget" ||
                kind === "mapping" && classification === "operating") && (
                <>
                  {(kind === "mapping" ? lines.slice(0, 1) : lines).map((
                    l,
                    i,
                  ) => (
                    <div className="finance-fields" key={i}>
                      <label>
                        {t("department")}
                        <select
                          value={l.departmentId ?? ""}
                          onChange={(e) =>
                            updateLine(
                              i,
                              "departmentId",
                              e.target.value || null,
                            )}
                        >
                          <option value="">{t("unassigned")}</option>
                          {dimensions("department").map((d) => (
                            <option key={d.id} value={d.id}>
                              {String(d.data.name)}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label>
                        {t("category")}
                        <select
                          required
                          value={l.categoryId}
                          onChange={(e) =>
                            updateLine(i, "categoryId", e.target.value)}
                        >
                          <option value="">—</option>
                          {dimensions("category").map((d) => (
                            <option key={d.id} value={d.id}>
                              {String(d.data.name)}
                            </option>
                          ))}
                        </select>
                      </label>
                      {kind === "budget" && (
                        <label>
                          {t("amount")}
                          <input
                            required
                            inputMode="decimal"
                            pattern="(0|[1-9][0-9]{0,11})(\.[0-9]{1,2})?"
                            value={l.amount}
                            onChange={(e) =>
                              updateLine(i, "amount", e.target.value)}
                          />
                        </label>
                      )}
                    </div>
                  ))}
                  {kind === "budget" && (
                    <button
                      type="button"
                      className="security-button"
                      disabled={lines.length >= 200}
                      onClick={() =>
                        setLines(
                          (old) => [...old, {
                            departmentId: null,
                            categoryId: "",
                            amount: "",
                          }],
                        )}
                    >
                      {t("addLine")}
                    </button>
                  )}
                </>
              )}
              <div className="finance-fields">
                <label>
                  {t("sourceRef")}
                  <input
                    required
                    maxLength={100}
                    value={sourceRef}
                    onChange={(e) => setSource(e.target.value)}
                  />
                </label>
                {!["department", "category"].includes(kind) && (
                  <label>
                    {t("reason")}
                    <input
                      required
                      maxLength={500}
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                    />
                  </label>
                )}
              </div>
              <button
                className="security-button"
                disabled={busy || !!uncertain ||
                  kind === "reopen" && !data.snapshots.length}
              >
                {t("save")}
              </button>
              <button
                type="button"
                className="security-button"
                onClick={() => setForm(false)}
              >
                {t("cancel")}
              </button>
            </form>
          )}
          {!data.items.length && <p>{t("empty")}</p>}
          <div className="finance-account-list">
            {data.items.map((item) => (
              <article className="finance-account-card" key={item.id}>
                <button
                  className="security-button"
                  disabled={busy}
                  onClick={() =>
                    void run(async (s, g) => {
                      const detail = await budgetDetail(tenantId, item.id, s);
                      if (epoch.current === g) {
                        selectedId.current = item.id;
                        setSelected(detail);
                        setVerified(false);
                      }
                    })}
                >
                  {t(item.kind)} · {String(item.data.name ?? item.month)} ·{" "}
                  {t(item.status)}
                </button>
                <p>
                  {t("maker")}: {item.makerName || t("unknownName")}
                  {item.checkerName &&
                    " · " + t("checker") + ": " + item.checkerName}
                </p>
              </article>
            ))}
          </div>
          {data.next && (
            <button
              className="security-button"
              disabled={busy}
              onClick={() => void run((s, g) => load(s, g, data.next!))}
            >
              {t("more")}
            </button>
          )}
          {p && (
            <article
              className="finance-account-card budget-detail"
              aria-label={t(p.kind)}
            >
              <h2>{t(p.kind)} · {t(p.status)}</h2>
              <p>{String(p.data.sourceRef ?? "")}</p>
              <p>{String(p.data.reason ?? p.data.name ?? "")}</p>
              {p.kind === "setup" && (
                <p>{String(p.data.firstMonth)} · {t(String(p.data.mode))}</p>
              )}
              {p.kind === "mapping" && selected.review && (
                <p>
                  {String(selected.review.sourceRef)} ·{" "}
                  {String(selected.review.date)} ·{" "}
                  {displayAmount(String(selected.review.amount), locale)} UZS ·
                  {" "}
                  {String(selected.review.counterparty)} ·{" "}
                  {t(String(p.data.classification))} ·{" "}
                  {dimensionName(p.data.departmentId as string | null)} ·{" "}
                  {dimensionName(p.data.categoryId as string | null)}
                </p>
              )}
              {p.kind === "close" && selected.review && (
                <aside>
                  <h3>{t("preview")}</h3>
                  {(selected.review.blockers as string[]).length
                    ? (
                      <ul>
                        {(selected.review.blockers as string[]).map((b, i) => (
                          <li key={i}>{t(b)}</li>
                        ))}
                      </ul>
                    )
                    : <p>{t("clear")}</p>}
                </aside>
              )}
              {p.kind === "reopen" && (
                <p>
                  {t("actions")}:{" "}
                  {((p.data.actions as string[]) ?? []).map((a) => t(a)).join(
                    ", ",
                  )}
                </p>
              )}
              {p.kind === "reopen" && (
                <p>
                  {p.month} · {t("reopen")} · {t("reason")}:{" "}
                  {String(p.data.reason)}
                </p>
              )}

              {p.kind === "budget" && (
                <ul>
                  {(p.data.lines as BudgetLine[]).map((l, i) => (
                    <li key={i}>
                      {dimensionName(l.departmentId)} ·{" "}
                      {dimensionName(l.categoryId)} ·{" "}
                      {amount(minorUnits(l.amount))}
                    </li>
                  ))}
                </ul>
              )}
              {p.createdBy === userId && p.status === "draft" && (
                <button
                  className="security-button"
                  disabled={busy || !!uncertain}
                  onClick={() => {
                    setEditing(p);
                    setReopenActions(
                      (p.data.actions as string[]) ?? ["budget"],
                    );
                    setKind(p.kind);
                    setSource(String(p.data.sourceRef));
                    setReason(String(p.data.reason ?? ""));
                    setName(String(p.data.name ?? ""));
                    setMode(String(p.data.mode ?? "real"));
                    setLines(
                      p.kind === "budget" ? p.data.lines as BudgetLine[] : [{
                        departmentId: (p.data.departmentId ?? null) as
                          | string
                          | null,
                        categoryId: String(p.data.categoryId ?? ""),
                        amount: "",
                      }],
                    );
                    setTransaction(String(p.data.transactionId ?? ""));
                    setClassification(
                      String(p.data.classification ?? "operating"),
                    );
                    setForm(true);
                  }}
                >
                  {t("edit")}
                </button>
              )}
              {p.createdBy === userId && p.status === "draft" && (
                <button
                  className="security-button"
                  disabled={busy || !!uncertain}
                  onClick={() => act("submit", p)}
                >
                  {t("submit")}
                </button>
              )}
              {p.createdBy === userId &&
                ["draft", "submitted"].includes(p.status) && (
                <button
                  className="security-button"
                  disabled={busy || !!uncertain}
                  onClick={() => act("withdraw", p)}
                >
                  {t("withdraw")}
                </button>
              )}
              {checker && p.createdBy !== userId && p.submittedBy !== userId &&
                p.status === "submitted" && (
                <>
                  <label>
                    <input
                      type="checkbox"
                      checked={verified}
                      onChange={(e) => setVerified(e.target.checked)}
                    />
                    {t("verified")}
                  </label>
                  <button
                    className="security-button"
                    disabled={busy || !!uncertain || !verified}
                    onClick={() => act("approve", p)}
                  >
                    {t("approve")}
                  </button>
                  <label>
                    {t("reason")}
                    <input
                      maxLength={500}
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                    />
                  </label>
                  <button
                    className="security-button"
                    disabled={busy || !!uncertain || !reason.trim()}
                    onClick={() => act("reject", p)}
                  >
                    {t("reject")}
                  </button>
                </>
              )}
              <ul>
                {selected.history.map((h, i) => (
                  <li key={i}>
                    {t(h.action)} · {h.actorName || t("unknownName")} ·{" "}
                    {new Date(h.at).toLocaleString(locale, {
                      timeZone: "Asia/Tashkent",
                    })}
                  </li>
                ))}
              </ul>
            </article>
          )}
          <aside>
            <h2>{t("snapshots")}</h2>
            {data.snapshots.map((s) => (
              <p key={s.id}>
                v{s.version} · {new Date(s.closedAt).toLocaleString(locale, {
                  timeZone: "Asia/Tashkent",
                })} · <span className="break-all">{s.digest}</span>
              </p>
            ))}
          </aside>
        </>
      )}
      {checker && (
        <details>
          <summary>{t("approve")}</summary>
          <MfaPanel helpText={t("mfa")} />
        </details>
      )}
    </section>
  );
}
