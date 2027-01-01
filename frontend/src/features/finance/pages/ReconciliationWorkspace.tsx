import React, { useEffect, useRef, useState } from "react";
import { useI18n } from "../../../app/providers/I18nProvider";
import { MfaPanel } from "../../security/components/MfaPanel";
import { type FinanceAccount, listAccounts } from "../api/accountsApi";
import {
  type BankDetail,
  type BankEffect,
  bankOriginal,
  bankReceipt,
  type BankRequest,
  listBankEffects,
  listReconciliation,
  mutateReconciliation,
  type Proposal,
  reconciliationDetail,
} from "../api/reconciliationApi";
import { tashkentToday } from "../api/transactionsApi";
import { displayAmount } from "../presentation";
import type { ApiError } from "../../../shared/lib/apiClient";
const header =
  "external_id,book_date,value_date,direction,amount,currency,reference";
function download(csv: string, name: string) {
  const u = URL.createObjectURL(
    new Blob([csv], { type: "text/csv;charset=utf-8" }),
  );
  const a = document.createElement("a");
  a.href = u;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(u), 1000);
}
export function ReconciliationWorkspace(
  { tenantId, userId, role }: {
    tenantId: string;
    userId: string;
    role: string;
  },
) {
  const { translate, locale } = useI18n(),
    t = (k: string) => translate("financeReconciliation." + k);
  const [items, setItems] = useState<Proposal[]>([]),
    [accounts, setAccounts] = useState<FinanceAccount[]>([]),
    [nextAccount, setNextAccount] = useState<string | null>(null),
    [next, setNext] = useState<string | null>(null),
    [detail, setDetail] = useState<BankDetail | null>(null),
    [effects, setEffects] = useState<BankEffect[]>([]),
    [nextEffect, setNextEffect] = useState<string | null>(null);
  const [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [form, setForm] = useState(false),
    [verified, setVerified] = useState(false),
    [reason, setReason] = useState(""),
    [lineId, setLineId] = useState(""),
    [effectId, setEffectId] = useState(""),
    [uncertain, setUncertain] = useState<BankRequest | null>(null),
    [formData, setFormData] = useState<Record<string, string>>({
      accountId: "",
      statementRef: "",
      dateFrom: tashkentToday(),
      dateTo: tashkentToday(),
      opening: "",
      closing: "",
      distinctRows: "",
      duplicateReason: "",
    }),
    [file, setFile] = useState<File | null>(null);
  const selected = useRef<string | null>(null),
    epoch = useRef(0),
    controller = useRef<AbortController | null>(null),
    locked = useRef(false),
    checker = ["leader", "company_admin"].includes(role);
  function wipe() {
    epoch.current++;
    controller.current?.abort();
    selected.current = null;
    setItems([]);
    setAccounts([]);
    setDetail(null);
    setEffects([]);
    setNext(null);
    setNextEffect(null);
    setNextAccount(null);
    setForm(false);
    setFile(null);
    setFormData({
      accountId: "",
      statementRef: "",
      dateFrom: tashkentToday(),
      dateTo: tashkentToday(),
      opening: "",
      closing: "",
      distinctRows: "",
      duplicateReason: "",
    });
    setReason("");
    setVerified(false);
    setLineId("");
    setEffectId("");
    setUncertain(null);
    setBusy(false);
  }
  function errorLabel(code: string) {
    if (code === "MFA_STEP_UP_REQUIRED") return "mfa";
    if (
      code === "FINANCE_INVALID_CSV" || code === "FINANCE_INVALID_INPUT" ||
      code === "FINANCE_SOURCE_REQUIRED"
    ) return "csvError";
    if (code === "FINANCE_DATE_LOCKED" || code === "FINANCE_ACCOUNT_BLOCKED") {
      return "locked";
    }
    if (
      [
        "FINANCE_CONFLICT",
        "FINANCE_MATCH_CONFLICT",
        "FINANCE_DUPLICATE_STATEMENT",
        "FINANCE_RECONCILIATION_EXISTS",
      ].includes(code)
    ) return "conflict";
    return "error";
  }
  async function run(fn: (s: AbortSignal, g: number) => Promise<void>) {
    if (locked.current) return;
    locked.current = true;
    const g = ++epoch.current, c = new AbortController();
    controller.current?.abort();
    controller.current = c;
    setBusy(true);
    const timer = setTimeout(() => c.abort(), 25000);
    try {
      await fn(c.signal, g);
    } catch (e) {
      if (g === epoch.current && !document.hidden) {
        const er = e as ApiError, code = er.code ?? "", pending = uncertain;
        wipe();
        if (pending && er.status !== 401 && er.status !== 403) {
          setUncertain(pending);
          setError("network");
        } else setError(errorLabel(code));
      }
    } finally {
      clearTimeout(timer);
      locked.current = false;
      if (g === epoch.current) setBusy(false);
    }
  }
  async function load(s: AbortSignal, g: number, id = selected.current) {
    const [list, acc, d] = await Promise.all([
      listReconciliation(tenantId, s),
      listAccounts(tenantId, s),
      id ? reconciliationDetail(tenantId, id, s) : Promise.resolve(null),
    ]);
    const e = d ? await listBankEffects(tenantId, d.batch.id, s) : null;
    if (g !== epoch.current || s.aborted || document.hidden) return;
    setItems(list.items);
    setNext(list.next);
    setAccounts(
      acc.items.filter((a) =>
        a.kind === "bank" && a.currency === "UZS" &&
        ["active", "frozen", "archived"].includes(a.status)
      ),
    );
    setNextAccount(acc.next);
    setDetail(d);
    setEffects(e?.items ?? []);
    setNextEffect(e?.next ?? null);
    setError("");
    setVerified(false);
  }
  const reload = () => void run((s, g) => load(s, g));
  useEffect(() => {
    wipe();
    reload();
    const hide = () => {
        if (document.hidden) {
          wipe();
          setError("");
        } else reload();
      },
      off = () => {
        wipe();
        setError("error");
      },
      focus = () => {
        if (!document.hidden) reload();
      };
    document.addEventListener("visibilitychange", hide);
    window.addEventListener("offline", off);
    window.addEventListener("online", focus);
    window.addEventListener("focus", focus);
    const timer = setInterval(focus, 15000);
    return () => {
      wipe();
      clearInterval(timer);
      document.removeEventListener("visibilitychange", hide);
      window.removeEventListener("offline", off);
      window.removeEventListener("online", focus);
      window.removeEventListener("focus", focus);
    };
  }, [tenantId, userId, role]);
  async function send(request: BankRequest) {
    await run(async (s, g) => {
      setVerified(false);
      try {
        const r = await mutateReconciliation(tenantId, request, s);
        if (g !== epoch.current || s.aborted || document.hidden) return;
        setUncertain(null);
        setForm(false);
        setFile(null);
        setReason("");
        setLineId("");
        setEffectId("");
        selected.current = r.id;
        await load(s, g, r.id);
      } catch (e) {
        const er = e as ApiError;
        if (!er.status || er.status >= 500) {
          if (g === epoch.current && !document.hidden) {
            setItems([]);
            setAccounts([]);
            setDetail(null);
            setEffects([]);
            setNext(null);
            setNextEffect(null);
            setForm(false);
            setFile(null);
            setReason("");
            setUncertain(request);
            setError("network");
          }
        } else throw er;
      }
    });
  }
  const mutate = (
    action: string,
    payload: Record<string, unknown>,
    id?: string,
  ) => void send({ action, payload, id, key: crypto.randomUUID() });
  const p = detail?.proposal, b = detail?.batch;
  const label = (x: Proposal) =>
    `${t(x.kind)} · ${x.statementRef} · ${x.accountName} · ${t(x.status)}`;
  const sameMaker = p?.createdBy === userId;
  const dateInput = (key: string) => (
    <label>
      {t(key)}
      <input
        aria-label={t(key)}
        type="date"
        value={formData[key]}
        onChange={(e) => setFormData((v) => ({ ...v, [key]: e.target.value }))}
        required
      />
    </label>
  );
  return (
    <section
      className="finance-workspace finance-reconciliation"
      aria-labelledby="bank-title"
    >
      <header>
        <h1 id="bank-title">{t("title")}</h1>
        <p>{t("intro")}</p>
        <p>{t("noCash")}</p>
        <p>{t("steps")}</p>
      </header>
      <div className="flex flex-wrap gap-3">
        <button
          className="security-button"
          disabled={busy || !!uncertain}
          onClick={reload}
        >
          {t("reload")}
        </button>
        <button
          className="security-button"
          disabled={busy || !!uncertain}
          onClick={() => setForm(true)}
        >
          {t("new")}
        </button>
        <button
          className="security-button"
          onClick={() => {
            const day = tashkentToday();
            download(
              header + "\nXB-DEMO-1," + day + "," + day +
                ",credit,100.00,UZS,SYNTHETIC-IN\nXB-DEMO-2," + day + "," +
                day + ",debit,100.00,UZS,SYNTHETIC-OUT\n",
              "synthetic-xalq-template.csv",
            );
          }}
        >
          {t("template")}
        </button>
      </div>
      {error && <p role="alert">{t(error)}</p>}
      {uncertain && (
        <div>
          <button
            className="security-button"
            disabled={busy}
            onClick={() =>
              void run(async (s, g) => {
                const r = await bankReceipt(tenantId, uncertain.key, s);
                if (g !== epoch.current) return;
                setUncertain(null);
                selected.current = r.id;
                await load(s, g, r.id);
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
        </div>
      )}
      {form && (
        <form
          className="finance-account-detail"
          onSubmit={(e) => {
            e.preventDefault();
            void run(async (s, g) => {
              if (
                !file || file.size > 5 * 1024 * 1024 ||
                !file.name.toLowerCase().endsWith(".csv")
              ) {
                throw Object.assign(Error(), {
                  code: "FINANCE_INVALID_CSV",
                  status: 422,
                });
              }
              const csv = new TextDecoder("utf-8", {
                fatal: true,
                ignoreBOM: true,
              }).decode(
                await file.arrayBuffer(),
              );
              if (s.aborted || g !== epoch.current) return;
              const account = accounts.find((a) => a.id === formData.accountId);
              if (!account) throw Error();
              const req: BankRequest = {
                action: "upload",
                key: crypto.randomUUID(),
                payload: {
                  ...formData,
                  bank: "Xalq banki",
                  accountRef: account.sourceAccountRef,
                  csv,
                  distinctRows: formData.distinctRows.trim()
                    ? formData.distinctRows.split(",").map((x) =>
                      Number(x.trim())
                    )
                    : [],
                },
              };
              try {
                const r = await mutateReconciliation(tenantId, req, s);
                if (g !== epoch.current || s.aborted) return;
                selected.current = r.id;
                setForm(false);
                setFile(null);
                await load(s, g, r.id);
              } catch (ex) {
                if (
                  (!(ex as ApiError).status ||
                    Number((ex as ApiError).status) >= 500) &&
                  g === epoch.current
                ) {
                  setUncertain(req);
                  setForm(false);
                  setFile(null);
                  setItems([]);
                  setDetail(null);
                  setEffects([]);
                  setError("network");
                } else throw ex;
              }
            });
          }}
        >
          <div className="finance-fields">
            <label>
              {t("account")}
              <select
                aria-label={t("account")}
                value={formData.accountId}
                onChange={(e) =>
                  setFormData((v) => ({ ...v, accountId: e.target.value }))}
                required
              >
                <option value="">—</option>
                {accounts.map((a) => (
                  <option key={a.id} value={a.id}>{a.name} · {a.code}</option>
                ))}
              </select>
            </label>
            <label>
              {t("statementRef")}
              <input
                aria-label={t("statementRef")}
                maxLength={100}
                value={formData.statementRef}
                onChange={(e) =>
                  setFormData((v) => ({ ...v, statementRef: e.target.value }))}
                required
              />
            </label>
            {dateInput("dateFrom")}
            {dateInput("dateTo")}
            {["opening", "closing", "distinctRows", "duplicateReason"].map(
              (key) => (
                <label key={key}>
                  {t(key === "duplicateReason" ? "reason" : key)}
                  <input
                    aria-label={t(key === "duplicateReason" ? "reason" : key)}
                    maxLength={key === "distinctRows" ? 50000 : 500}
                    value={formData[key]}
                    onChange={(e) =>
                      setFormData((v) => ({ ...v, [key]: e.target.value }))}
                    required={["opening", "closing"].includes(key)}
                  />
                </label>
              ),
            )}
            <label>
              {t("file")}
              <input
                aria-label={t("file")}
                type="file"
                accept=".csv,text/csv"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                required
              />
            </label>
          </div>
          <button className="security-button" disabled={busy}>
            {t("upload")}
          </button>
          <button
            className="security-button"
            type="button"
            disabled={busy}
            onClick={() => {
              setForm(false);
              setFile(null);
            }}
          >
            {t("cancel")}
          </button>
        </form>
      )}
      {nextAccount && form && (
        <button
          className="security-button"
          disabled={busy}
          onClick={() =>
            void run(async (s, g) => {
              const a = await listAccounts(tenantId, s, nextAccount);
              if (g !== epoch.current) return;
              setAccounts((old) => [
                ...old,
                ...a.items.filter((x) =>
                  x.kind === "bank" && x.currency === "UZS"
                ),
              ]);
              setNextAccount(a.next);
            })}
        >
          {t("more")} · {t("account")}
        </button>
      )}
      {!items.length && !busy && !error && <p>{t("empty")}</p>}
      <div>
        {items.map((x) => (
          <button
            className="security-button w-full text-left my-1"
            key={x.id}
            disabled={busy}
            onClick={() =>
              void run(async (s, g) => {
                selected.current = x.id;
                setReason("");
                setLineId("");
                setEffectId("");
                await load(s, g, x.id);
              })}
          >
            {label(x)} · {x.makerName ?? t("unknown")}
          </button>
        ))}
      </div>
      {next && (
        <button
          className="security-button"
          disabled={busy}
          onClick={() =>
            void run(async (s, g) => {
              const r = await listReconciliation(tenantId, s, next);
              if (g !== epoch.current) return;
              setItems((old) => [...old, ...r.items]);
              setNext(r.next);
            })}
        >
          {t("more")}
        </button>
      )}
      {p && b && (
        <section className="finance-account-detail">
          <h2>{b.statementRef} · {t(p.kind)} · {t(p.status)}</h2>
          <p>{t("maker")}: {p.makerName ?? t("unknown")}</p>
          {p.approvedBy && (
            <p>{t("checker")}: {p.checkerName ?? t("unknown")}</p>
          )}
          <p>{p.reason}</p>
          {p.rejectionReason && <p role="alert">{p.rejectionReason}</p>}
          {detail.target && (
            <aside className="finance-next-action">
              <h3>{t(p.kind)}</h3>
              <p>
                {t("lines")}: {detail.target.ordinal}.{" "}
                {detail.target.lineReference} · {detail.target.lineDate} ·{" "}
                {detail.target.direction === "credit" ? "+" : "−"}
                {displayAmount(detail.target.lineAmount, locale)} UZS
              </p>
              <p>
                {t("effects")}: {detail.target.sourceRef} ·{" "}
                {detail.target.effectDate} ·{" "}
                {displayAmount(detail.target.delta, locale)} UZS
              </p>
              <p>{t("reason")}: {p.reason}</p>
            </aside>
          )}
          <div className="finance-fields">
            {([
              "opening",
              "closing",
              "registerOpening",
              "registerClosing",
              "difference",
            ] as const).map((k) => (
              <div key={k}>
                <span>{t(k)}</span>
                <strong className="block">
                  {displayAmount(b[k], locale)} UZS
                </strong>
              </div>
            ))}
          </div>
          <p>{b.dateFrom} — {b.dateTo} · {t(b.status)}</p>
          <p>
            {t("unmatchedLines")}: {b.unmatchedLines} · {t("unmatchedEffects")}:
            {" "}
            {b.unmatchedEffects} · {t("overlaps")}: {b.overlappingBatches}
          </p>
          {p.kind === "batch" && sameMaker &&
            ["draft", "withdrawn", "rejected"].includes(p.status) && (
            <button
              className="security-button"
              disabled={busy}
              onClick={() =>
                mutate("submit", { expectedVersion: p.version }, p.id)}
            >
              {t("submit")}
            </button>
          )}
          {p.status === "submitted" && sameMaker && (
            <button
              className="security-button"
              disabled={busy}
              onClick={() =>
                mutate("withdraw", { expectedVersion: p.version }, p.id)}
            >
              {t("withdraw")}
            </button>
          )}
          {p.status === "submitted" && checker && !sameMaker && (
            <div>
              <label className="block">
                <input
                  type="checkbox"
                  checked={verified}
                  onChange={(e) => setVerified(e.target.checked)}
                />
                {t("verify")}
              </label>
              <button
                className="security-button"
                disabled={busy || !verified}
                onClick={() =>
                  mutate("approve", {
                    expectedVersion: p.version,
                    sourceVerified: true,
                  }, p.id)}
              >
                {t("approve")}
              </button>
              <label>
                {t("reason")}
                <input
                  aria-label={t("reason")}
                  value={reason}
                  maxLength={500}
                  onChange={(e) => setReason(e.target.value)}
                />
              </label>
              <button
                className="security-button"
                disabled={busy || !reason.trim()}
                onClick={() =>
                  mutate(
                    "reject",
                    { expectedVersion: p.version, reason },
                    p.id,
                  )}
              >
                {t("reject")}
              </button>
            </div>
          )}
          <h3>{t("lines")}</h3>
          <div>
            {detail.lines.map((l) => (
              <div key={l.id} className="border-b py-3">
                <span>
                  {l.ordinal}. {l.reference} · {l.book_date} ·{" "}
                  {l.direction === "credit" ? "+" : "−"}
                  {displayAmount(l.amount, locale)} UZS
                </span>
                {l.duplicateCandidate && (
                  <p>
                    {t("duplicate")} {l.distinctReviewed ? t("reviewed") : ""}
                  </p>
                )}
                {l.matchId && (
                  <>
                    <p>{t("matched")}</p>
                    <button
                      className="security-button"
                      disabled={busy || !reason.trim()}
                      onClick={() =>
                        mutate("unmatch", { matchId: l.matchId, reason })}
                    >
                      {t("unmatch")}
                    </button>
                  </>
                )}
              </div>
            ))}
          </div>
          {detail.nextLine && (
            <button
              className="security-button"
              disabled={busy}
              onClick={() =>
                void run(async (s, g) => {
                  const d = await reconciliationDetail(
                    tenantId,
                    p.id,
                    s,
                    detail.nextLine!,
                  );
                  if (g !== epoch.current) return;
                  setDetail((old) =>
                    old ? { ...d, lines: [...old.lines, ...d.lines] } : d
                  );
                })}
            >
              {t("more")} · {t("lines")}
            </button>
          )}
          <h3>{t("effects")}</h3>
          {effects.map((e) => (
            <p key={e.id}>
              {e.sourceRef} · {e.date} · {displayAmount(e.delta, locale)} UZS
              {" "}
              {e.matched ? "· " + t("matched") : ""}
            </p>
          ))}
          {nextEffect && (
            <button
              className="security-button"
              disabled={busy}
              onClick={() =>
                void run(async (s, g) => {
                  const r = await listBankEffects(
                    tenantId,
                    b.id,
                    s,
                    nextEffect,
                  );
                  if (g !== epoch.current) return;
                  setEffects((old) => [...old, ...r.items]);
                  setNextEffect(r.next);
                })}
            >
              {t("more")} · {t("effects")}
            </button>
          )}
          {b.status !== "draft" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                mutate("match", { batchId: b.id, lineId, effectId, reason });
              }}
            >
              <div className="finance-fields">
                <label>
                  {t("selectLine")}
                  <select
                    aria-label={t("selectLine")}
                    value={lineId}
                    onChange={(e) => setLineId(e.target.value)}
                    required
                  >
                    <option value="">—</option>
                    {detail.lines.filter((l) => !l.matchId).map((l) => (
                      <option key={l.id} value={l.id}>
                        {l.ordinal}. {l.reference} ·{" "}
                        {displayAmount(l.amount, locale)}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  {t("selectEffect")}
                  <select
                    aria-label={t("selectEffect")}
                    value={effectId}
                    onChange={(e) => setEffectId(e.target.value)}
                    required
                  >
                    <option value="">—</option>
                    {effects.filter((e) => e.eligible && !e.matched).map(
                      (e) => (
                        <option key={e.id} value={e.id}>
                          {e.sourceRef} · {e.date} ·{" "}
                          {displayAmount(e.delta, locale)}
                        </option>
                      ),
                    )}
                  </select>
                </label>
                <label>
                  {t("reason")}
                  <input
                    aria-label={t("reason")}
                    value={reason}
                    maxLength={500}
                    onChange={(e) => setReason(e.target.value)}
                    required
                  />
                </label>
              </div>
              <button
                className="security-button"
                disabled={busy || !lineId || !effectId || !reason.trim()}
              >
                {t("propose")}
              </button>
            </form>
          )}
          {(sameMaker && p.kind === "batch" || checker) && (
            <button
              className="security-button"
              disabled={busy}
              onClick={() =>
                void run(async (s, g) => {
                  const csv = await bankOriginal(tenantId, b.id, s);
                  if (
                    g === epoch.current && !s.aborted && !document.hidden
                  ) download(csv, "statement.csv");
                })}
            >
              {t("original")}
            </button>
          )}
          <h3>{t("history")}</h3>
          {detail.history.map((h, i) => (
            <p key={i}>{h.action} · {h.actorName ?? t("unknown")} · {h.at}</p>
          ))}
        </section>
      )}
      {checker && (
        <details>
          <summary>{t("mfa")}</summary>
          <MfaPanel helpText={t("steps")} />
        </details>
      )}
    </section>
  );
}
