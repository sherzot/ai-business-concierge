import React, { useEffect, useRef, useState } from "react";
import { useI18n } from "../../../app/providers/I18nProvider";
import { MfaPanel } from "../../security/components/MfaPanel";
import {
  accountDetail,
  type AccountHistory,
  type AccountMutation,
  accountReceipt,
  type BalanceEffect,
  type FinanceAccount,
  listAccounts,
  mutateAccount,
} from "../api/accountsApi";
import { accountStage, displayAmount } from "../presentation";
import { financeCurrencies } from "../api/financeApi";
import type { ApiError } from "../../../shared/lib/apiClient";

type Props = { tenantId: string; userId: string; role: string };
export function AccountsWorkspace({ tenantId, userId, role }: Props) {
  const { translate: t, locale } = useI18n();
  const tr = (k: string) => t("financeAccounts." + k);
  const [items, setItems] = useState<FinanceAccount[]>([]),
    [next, setNext] = useState<string | null>(null),
    [selected, setSelected] = useState<FinanceAccount | null>(null),
    [history, setHistory] = useState<AccountHistory[]>([]),
    [effects, setEffects] = useState<BalanceEffect[]>([]),
    [actorNames, setActorNames] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false),
    [message, setMessage] = useState(""),
    [uncertain, setUncertain] = useState<AccountMutation | null>(null),
    [showCreate, setShowCreate] = useState(false);
  const generation = useRef(0),
    pending = useRef<AbortController | null>(null),
    locked = useRef(false);
  const selectedId = useRef<string | null>(null);
  useEffect(() => {
    selectedId.current = selected?.id ?? null;
  }, [selected?.id]);
  const checker = ["leader", "company_admin"].includes(role);
  const clear = () => {
    generation.current++;
    pending.current?.abort();
    selectedId.current = null;
    setItems([]);
    setNext(null);
    setSelected(null);
    setHistory([]);
    setEffects([]);
    setActorNames({});
    setBusy(false);
    setMessage("");
    setShowCreate(false);
  };
  async function run(
    task: (signal: AbortSignal, epoch: number) => Promise<void>,
  ) {
    if (locked.current) return;
    locked.current = true;
    const epoch = ++generation.current, controller = new AbortController();
    pending.current?.abort();
    pending.current = controller;
    setBusy(true);
    const timer = setTimeout(() => controller.abort(), 12000);
    try {
      await task(controller.signal, epoch);
    } catch (error) {
      if (epoch === generation.current && !document.hidden) {
        setItems([]);
        setSelected(null);
        setHistory([]);
        setEffects([]);
        setActorNames({});
        const e = error as ApiError;
        setMessage(
          !e.status
            ? "networkError"
            : e.code === "MFA_STEP_UP_REQUIRED"
            ? "mfaRequired"
            : e.code === "FINANCE_RECONCILIATION_EXISTS"
            ? "statementExists"
            : e.status === 409
            ? "conflict"
            : e.code === "FINANCE_CUTOVER_CONFLICT"
            ? "cutoverConflict"
            : "error",
        );
      }
    } finally {
      clearTimeout(timer);
      locked.current = false;
      if (epoch === generation.current) {
        setBusy(false);
        pending.current = null;
      }
    }
  }
  async function fetchData(
    signal: AbortSignal,
    epoch: number,
    id?: string,
    after?: string,
  ) {
    const result = await listAccounts(tenantId, signal, after);
    const detail = id ? await accountDetail(tenantId, id, signal) : null;
    if (epoch !== generation.current || signal.aborted || document.hidden) {
      return;
    }
    setItems((old) => after ? [...old, ...result.items] : result.items);
    setNext(result.next);
    setSelected(detail?.account ?? null);
    setHistory(detail?.history ?? []);
    setEffects(detail?.effects ?? []);
    setActorNames(detail?.actorNames ?? {});
    setMessage("");
  }
  const reload = () =>
    run((signal, epoch) =>
      fetchData(signal, epoch, selectedId.current ?? undefined)
    );
  useEffect(() => {
    void reload();
    const hide = () => {
      if (document.hidden) {
        clear();
        setUncertain(null);
      }
    };
    const off = () => {
      clear();
      setUncertain(null);
    };
    const refresh = () => {
      if (!document.hidden && navigator.onLine) void reload();
    };
    const visible = () => {
      if (document.hidden) hide();
      else refresh();
    };
    window.addEventListener("offline", off);
    window.addEventListener("online", refresh);
    document.addEventListener("visibilitychange", visible);
    const timer = setInterval(refresh, 15000);
    return () => {
      generation.current++;
      pending.current?.abort();
      clearInterval(timer);
      window.removeEventListener("offline", off);
      window.removeEventListener("online", refresh);
      document.removeEventListener("visibilitychange", visible);
    };
  }, [tenantId, userId, role]);
  function change(
    action: string,
    payload: Record<string, unknown>,
    id?: string,
    existing?: AccountMutation,
  ) {
    const request = existing ??
      { action, payload, id, key: crypto.randomUUID() };
    void run(async (signal, epoch) => {
      let result;
      try {
        result = await mutateAccount(tenantId, request, signal);
      } catch (error) {
        const e = error as ApiError;
        if (epoch === generation.current && (!e.status || e.status >= 500)) {
          setUncertain(request);
        }
        throw error;
      }
      if (epoch !== generation.current) return;
      setUncertain(null);
      setShowCreate(false);
      await fetchData(signal, epoch, result.id);
    });
  }
  const actorName = (id: string | undefined) =>
    id && actorNames[id] ? actorNames[id] : tr("unknownActor");
  const latestApprover = effects[effects.length - 1]?.approvedBy ??
    selected?.initialBalance?.approvedBy;
  const version = () => ({ expectedVersion: selected!.version });
  const own = selected?.createdBy === userId;
  const draft = selected?.status === "draft";
  const submitted = selected?.opening?.status === "submitted";
  return (
    <section
      className="finance-workspace finance-accounts"
      aria-label={tr("title")}
    >
      <header>
        <h1>{tr("title")}</h1>
        <p>{tr("intro")}</p>
      </header>
      <div className="finance-overview" aria-label={tr("overview")}>
        {[
          ["shownAccounts", items.length],
          [
            "waiting",
            items.filter((a) => accountStage(a) === "waiting").length,
          ],
          ["active", items.filter((a) => a.status === "active").length],
          [
            "reversedShort",
            items.filter((a) => accountStage(a) === "reversedShort").length,
          ],
        ].map(([label, n]) => (
          <div key={label}>
            <span>{tr(String(label))}</span>
            <strong>{busy || message ? "—" : n}</strong>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-3">
        <button
          className="security-button"
          disabled={busy || !!uncertain}
          onClick={() => void reload()}
        >
          {tr("refresh")}
        </button>
        <button
          className="security-button"
          disabled={busy || !!uncertain}
          onClick={() => setShowCreate(!showCreate)}
        >
          {tr("new")}
        </button>
      </div>
      {busy && <p role="status">{tr("loading")}</p>}
      {message && <p role="alert">{tr(message)}</p>}
      {uncertain && (
        <aside>
          <p>{tr("uncertain")}</p>
          <button
            className="security-button"
            disabled={busy}
            onClick={() =>
              void run(async (signal, epoch) => {
                const r = await accountReceipt(tenantId, uncertain.key, signal);
                if (epoch !== generation.current) return;
                setUncertain(null);
                await fetchData(signal, epoch, r.id);
              })}
          >
            {tr("checkRequest")}
          </button>
          <button
            className="security-button"
            disabled={busy}
            onClick={() =>
              change(
                uncertain.action,
                uncertain.payload,
                uncertain.id,
                uncertain,
              )}
          >
            {tr("retryRequest")}
          </button>
        </aside>
      )}
      {showCreate && (
        <AccountForm
          key="new"
          busy={busy || !!uncertain}
          submit={(p) => change("create", p)}
        />
      )}
      {!busy && items.length === 0 && !message && (
        <div className="finance-empty">
          <h2>{tr("empty")}</h2>
          <p>{tr("emptyHelp")}</p>
        </div>
      )}
      {items.length > 0 && (
        <div className="finance-list-heading" aria-hidden="true">
          <span>{tr("account")}</span>
          <span>{tr("amount")}</span>
          <span>{tr("status")}</span>
          <span>{tr("nextStep")}</span>
        </div>
      )}
      <ul className="finance-account-list">
        {items.map((a) => (
          <li key={a.id}>
            <button
              disabled={busy || !!uncertain}
              className="finance-account-card"
              aria-pressed={selected?.id === a.id}
              data-testid={`finance-account-${a.id}`}
              onClick={() =>
                void run(async (signal, epoch) => {
                  const d = await accountDetail(tenantId, a.id, signal);
                  if (epoch === generation.current && !signal.aborted) {
                    setSelected(d.account);
                    setHistory(d.history);
                    setEffects(d.effects);
                    setActorNames(d.actorNames);
                    setMessage("");
                  }
                })}
            >
              <span className="finance-account-identity">
                <strong>{a.name}</strong>
                <small>{tr(a.kind)} · {a.code}</small>
              </span>
              <span className="finance-account-amount">
                <strong>
                  {a.effectiveBalance?.status === "reversed"
                    ? tr("reversedShort")
                    : a.effectiveBalance?.amount || a.opening?.amount
                    ? displayAmount(
                      a.effectiveBalance?.amount ?? a.opening?.amount ?? null,
                      locale,
                    )
                    : tr("missing")}
                </strong>
                <small>
                  {a.currency} ·{" "}
                  {a.initialBalance ? tr("effectiveBalance") : tr("proposal")}
                </small>
              </span>
              <span
                className={"finance-status finance-status-" + accountStage(a)}
              >
                {tr(accountStage(a))}
              </span>
              <span className="finance-account-next">
                {tr("next-" + accountStage(a))}
                <span aria-hidden="true">→</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {next && (
        <button
          disabled={busy || !!uncertain}
          className="security-button"
          onClick={() => void run((s, n) => fetchData(s, n, undefined, next))}
        >
          {tr("more")}
        </button>
      )}
      {selected && (
        <section aria-label={tr("detail")} className="finance-account-detail">
          <h2>{selected.name}</h2>
          <p>
            {selected.sourceAccountRef}
            {selected.bankLast4 ? " · •••• " + selected.bankLast4 : ""}
          </p>
          <p
            className={"finance-status finance-status-" +
              accountStage(selected)}
          >
            {tr(accountStage(selected))}
          </p>
          <div className="finance-next-step">
            <strong>{tr("nextStep")}</strong>
            <p>{tr("next-" + accountStage(selected))}</p>
          </div>
          <ol
            className="finance-approval-steps"
            aria-label={tr("approvalSteps")}
          >
            {["stepCreated", "stepPrepared", "stepSubmitted", "stepApproved"]
              .map((label, i) => {
                const complete = i === 0 || (i === 1 && !!selected.opening) ||
                  (i === 2 &&
                    ["submitted", "posted"].includes(
                      selected.opening?.status ?? "",
                    )) ||
                  (i === 3 && !!selected.initialBalance);
                return (
                  <li key={label} data-complete={complete}>
                    <span aria-hidden="true">{complete ? "✓" : i + 1}</span>
                    {tr(label)}
                  </li>
                );
              })}
          </ol>
          {selected.initialBalance && (
            <div className="finance-result">
              <h3>{tr("originalBalance")}</h3>
              <strong>{selected.initialBalance.amount} UZS</strong>
              <p>{selected.initialBalance.cutoverDate}</p>
              <p>
                {tr("approvedBy")}:{" "}
                {actorName(selected.initialBalance.approvedBy)}
              </p>
            </div>
          )}
          {selected.effectiveBalance && (
            <div className="finance-result">
              <h3>{tr("effectiveBalance")}</h3>
              <strong>
                {selected.effectiveBalance.status === "reversed"
                  ? tr("reversed")
                  : selected.effectiveBalance.amount + " UZS"}
              </strong>
              <p>{selected.effectiveBalance.cutoverDate}</p>
              <p>
                {tr(effects.length ? "latestApprover" : "approvedBy")}:{" "}
                {actorName(latestApprover)}
              </p>
            </div>
          )}
          {selected.registerBalance && (
            <div className="finance-balance-panel">
              <h3>{t("financeTransactions.registerBalance")}</h3>
              <strong>{displayAmount(selected.registerBalance.balance, locale)} UZS</strong>
              <p>{t("financeTransactions.incoming")}: {displayAmount(selected.registerBalance.incoming,locale)} · {t("financeTransactions.outgoing")}: {displayAmount(selected.registerBalance.outgoing,locale)}</p>
              <p>{t("financeTransactions.asOf")}: {selected.registerBalance.asOf}</p>
            </div>
          )}
          {selected.correction && (
            <dl className="finance-opening-evidence">
              <dt>{tr(selected.correction.kind)}</dt>
              <dd>
                {tr(selected.correction.status)} ·{" "}
                {selected.correction.amount ?? tr("reversal")}
              </dd>
              <dt>{tr("preparedBy")}</dt>
              <dd>{actorName(selected.correction.createdBy)}</dd>
              <dt>{tr("sourceRef")}</dt>
              <dd>{selected.correction.sourceRef}</dd>
              <dt>{tr("reason")}</dt>
              <dd>{selected.correction.reason}</dd>
              {selected.correction.rejectionReason && (
                <>
                  <dt>{tr("reject")}</dt>
                  <dd>{selected.correction.rejectionReason}</dd>
                </>
              )}
            </dl>
          )}
          {selected.status === "frozen" && selected.initialBalance &&
            (selected.correction?.status !== "submitted"
              ? (
                <CorrectionForm
                  key={selected.id + selected.version}
                  busy={busy || !!uncertain}
                  canReverse={selected.effectiveBalance?.status !== "reversed"}
                  submit={(p) =>
                    change("correction", { ...version(), ...p }, selected.id)}
                />
              )
              : (
                <>
                  {selected.correction.createdBy === userId && (
                    <button
                      className="security-button"
                      disabled={busy || !!uncertain}
                      onClick={() =>
                        change("correction-withdraw", version(), selected.id)}
                    >
                      {tr("withdraw")}
                    </button>
                  )}
                  {checker && !own &&
                    selected.correction.createdBy !== userId && (
                    <ReviewForm
                      key={selected.id + selected.version}
                      busy={busy || !!uncertain}
                      approve={() =>
                        change("correction-approve", {
                          ...version(),
                          sourceVerified: true,
                        }, selected.id)}
                      reject={(reason) =>
                        change(
                          "correction-reject",
                          { ...version(), reason },
                          selected.id,
                        )}
                    />
                  )}
                </>
              ))}
          {selected.status === "frozen" && (
            <p role="alert">{tr("frozenHelp")}</p>
          )}
          {own && draft && !submitted && (
            <AccountForm
              key={selected.id + selected.version}
              account={selected}
              busy={busy || !!uncertain}
              submit={(p) =>
                change("edit", { ...p, ...version() }, selected.id)}
            />
          )}
          {draft && own && !submitted && (selected.currency === "UZS"
            ? (
              <OpeningForm
                key={"o" + selected.id + selected.version}
                account={selected}
                busy={busy || !!uncertain}
                submit={(p) =>
                  change("opening", { ...p, ...version() }, selected.id)}
              />
            )
            : <p>{tr("fxDeferred")}</p>)}
          {selected.opening && (
            <dl className="finance-opening-evidence">
              <dt>{tr("proposal")}</dt>
              <dd>
                {selected.opening.amount} {selected.currency} ·{" "}
                {tr(selected.opening.status)} · {selected.opening.cutoverDate}
              </dd>
              <dt>{tr("sourceRef")}</dt>
              <dd>{selected.opening.sourceRef}</dd>
              <dt>{tr("note")}</dt>
              <dd>{selected.opening.note}</dd>
              {selected.opening.rejectionReason && (
                <>
                  <dt>{tr("reason")}</dt>
                  <dd>{selected.opening.rejectionReason}</dd>
                </>
              )}
            </dl>
          )}
          <div className="flex flex-wrap gap-3">
            {draft && own && selected.opening?.status === "draft" && (
              <button
                disabled={busy || !!uncertain}
                className="security-button"
                onClick={() => change("submit", version(), selected.id)}
              >
                {tr("submit")}
              </button>
            )}
            {draft && own && submitted && (
              <button
                disabled={busy || !!uncertain}
                className="security-button"
                onClick={() => change("withdraw", version(), selected.id)}
              >
                {tr("withdraw")}
              </button>
            )}
            {draft && own && !submitted && (
              <button
                disabled={busy || !!uncertain}
                className="security-button"
                onClick={() => change("cancel", version(), selected.id)}
              >
                {tr("cancel")}
              </button>
            )}
          </div>
          {draft && submitted && checker && !own && (
            <ReviewForm
              key={selected.id + selected.version}
              busy={busy || !!uncertain}
              approve={() =>
                change(
                  "approve",
                  { ...version(), sourceVerified: true },
                  selected.id,
                )}
              reject={(reason) =>
                change("reject", { ...version(), reason }, selected.id)}
            />
          )}
          {checker && selected.status === "active" && (
            <ReasonForm
              busy={busy || !!uncertain}
              label="freeze"
              submit={(reason) =>
                change("freeze", { ...version(), reason }, selected.id)}
            />
          )}
          {checker && selected.correction?.status !== "submitted" &&
            ["active", "frozen"].includes(selected.status) && (
            <button
              disabled={busy || !!uncertain}
              className="security-button"
              onClick={() => change("archive", version(), selected.id)}
            >
              {tr("archive")}
            </button>
          )}
          {effects.length > 0 && (
            <>
              <h3>{tr("effects")}</h3>
              <ol>
                {effects.map((e) => (
                  <li key={e.id}>
                    {tr(e.kind)} · {tr("reversedAmount")}:{" "}
                    {e.reversedAmount ?? tr("missing")} ·{" "}
                    {tr("effectiveBalance")}: {e.amount ?? tr("reversed")} ·
                    {" "}
                    {actorName(e.approvedBy)} · {e.postedAt}
                  </li>
                ))}
              </ol>
            </>
          )}
          <h3>{tr("history")}</h3>
          <ol>
            {history.map((h, i) => (
              <li key={i}>{tr(h.action)} · {actorName(h.actorId)} · {h.at}</li>
            ))}
          </ol>
        </section>
      )}
      {checker && selected && (
        <details className="finance-mfa">
          <summary>{tr("mfa")}</summary>
          <MfaPanel helpText={t("financeTransactions.mfaHelp")} />
        </details>
      )}
    </section>
  );
}
function AccountForm(
  { account, busy, submit }: {
    account?: FinanceAccount;
    busy: boolean;
    submit: (p: Record<string, unknown>) => void;
  },
) {
  const { translate: t } = useI18n();
  const tr = (k: string) => t("financeAccounts." + k);
  const [name, setName] = useState(account?.name ?? ""),
    [code, setCode] = useState(account?.code ?? ""),
    [kind, setKind] = useState(account?.kind ?? "cash"),
    [currency, setCurrency] = useState(account?.currency ?? "UZS"),
    [source, setSource] = useState(account?.sourceAccountRef ?? ""),
    [last, setLast] = useState(account?.bankLast4 ?? "");
  return (
    <form
      className="finance-account-form"
      onSubmit={(e) => {
        e.preventDefault();
        submit({
          name,
          code,
          sourceAccountRef: source,
          bankLast4: last,
          ...(!account ? { kind, currency } : {}),
        });
      }}
    >
      <h3>{tr(account ? "edit" : "new")}</h3>
      <label>
        {tr("name")}
        <input
          required
          maxLength={100}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>
      <label>
        {tr("code")}
        <input
          required
          maxLength={32}
          pattern="[A-Z0-9_-]+"
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
        />
      </label>
      {!account && (
        <>
          <label>
            {tr("kind")}
            <select
              value={kind}
              onChange={(e) => setKind(e.target.value as "cash" | "bank")}
            >
              <option value="cash">{tr("cash")}</option>
              <option value="bank">{tr("bank")}</option>
            </select>
          </label>
          <label>
            {tr("currency")}
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
            >
              {financeCurrencies.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
        </>
      )}
      <label>
        {tr("sourceAccountRef")}
        <input
          required
          maxLength={64}
          pattern="[A-Z0-9_-]+"
          value={source}
          onChange={(e) => setSource(e.target.value.toUpperCase())}
        />
      </label>
      <label>
        {tr("last4")}
        <input
          pattern="[0-9]{4}|"
          maxLength={4}
          value={last}
          onChange={(e) => setLast(e.target.value)}
        />
      </label>
      <button className="security-button" disabled={busy}>{tr("save")}</button>
    </form>
  );
}
function OpeningForm(
  { account, busy, submit }: {
    account: FinanceAccount;
    busy: boolean;
    submit: (p: Record<string, unknown>) => void;
  },
) {
  const { translate: t } = useI18n();
  const tr = (k: string) => t("financeAccounts." + k);
  const o = account.opening;
  const [amount, setAmount] = useState(o?.amount ?? ""),
    [cutoverDate, setDate] = useState(o?.cutoverDate ?? ""),
    [sourceRef, setRef] = useState(o?.sourceRef ?? ""),
    [note, setNote] = useState(o?.note ?? "");
  const valid = /^(?:0|[1-9]\d{0,11})(?:\.\d{1,2})?$/.test(amount);
  return (
    <form
      className="finance-account-form"
      onSubmit={(e) => {
        e.preventDefault();
        if (valid) {
          submit({
            amount,
            cutoverDate,
            sourceRef,
            note,
            sourceType: account.kind === "bank"
              ? "bank_statement"
              : "cash_count",
          });
        }
      }}
    >
      <h3>{tr("saveOpening")}</h3>
      <p>{tr("cutoverHelp")}</p>
      <label>
        {tr("amount")}
        <input
          required
          inputMode="decimal"
          maxLength={15}
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          aria-invalid={!valid && amount !== ""}
        />
      </label>
      <label>
        {tr("cutover")}
        <input
          required
          type="date"
          value={cutoverDate}
          onChange={(e) => setDate(e.target.value)}
        />
      </label>
      <label>
        {tr("sourceRef")}
        <input
          required
          maxLength={100}
          value={sourceRef}
          onChange={(e) => setRef(e.target.value)}
        />
      </label>
      <label>
        {tr("note")}
        <textarea
          maxLength={500}
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </label>
      <button disabled={busy || !valid} className="security-button">
        {tr("saveOpening")}
      </button>
    </form>
  );
}
function ReviewForm(
  { busy, approve, reject }: {
    busy: boolean;
    approve: () => void;
    reject: (r: string) => void;
  },
) {
  const { translate: t } = useI18n();
  const tr = (k: string) => t("financeAccounts." + k);
  const [confirmed, setConfirmed] = useState(false);
  return (
    <section>
      <label>
        <input
          type="checkbox"
          checked={confirmed}
          onChange={(e) => setConfirmed(e.target.checked)}
        />
        {tr("sourceVerified")}
      </label>
      <button
        className="security-button"
        disabled={busy || !confirmed}
        onClick={approve}
      >
        {tr("approve")}
      </button>
      <ReasonForm busy={busy} label="reject" submit={reject} />
    </section>
  );
}
function ReasonForm(
  { busy, label, submit }: {
    busy: boolean;
    label: string;
    submit: (r: string) => void;
  },
) {
  const { translate: t } = useI18n();
  const tr = (k: string) => t("financeAccounts." + k);
  const [reason, setReason] = useState("");
  return (
    <form
      className="finance-account-form"
      onSubmit={(e) => {
        e.preventDefault();
        if (reason.trim()) submit(reason);
      }}
    >
      <label>
        {tr("reason")}
        <textarea
          required
          maxLength={500}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />
      </label>
      <button disabled={busy || !reason.trim()} className="security-button">
        {tr(label)}
      </button>
    </form>
  );
}

function CorrectionForm(
  { busy, canReverse, submit }: {
    busy: boolean;
    canReverse: boolean;
    submit: (p: Record<string, unknown>) => void;
  },
) {
  const { translate: t } = useI18n();
  const tr = (k: string) => t("financeAccounts." + k);
  const [kind, setKind] = useState("correction"),
    [amount, setAmount] = useState(""),
    [sourceRef, setSource] = useState(""),
    [reason, setReason] = useState("");
  const valid = kind === "reversal" ||
    /^(?:0|[1-9]\d{0,11})(?:\.\d{1,2})?$/.test(amount);
  return (
    <form
      className="finance-account-form"
      onSubmit={(e) => {
        e.preventDefault();
        if (valid && reason.trim() && sourceRef.trim()) {
          submit({
            kind,
            sourceRef,
            reason,
            ...(kind === "correction" ? { amount } : {}),
          });
        }
      }}
    >
      <h3>{tr("proposeCorrection")}</h3>
      <p>{tr("correctionHelp")}</p>
      <label>
        {tr("correctionKind")}
        <select value={kind} onChange={(e) => setKind(e.target.value)}>
          <option value="correction">{tr("correction")}</option>
          {canReverse && <option value="reversal">{tr("reversal")}</option>}
        </select>
      </label>
      {kind === "correction" && (
        <label>
          {tr("amount")}
          <input
            required
            inputMode="decimal"
            maxLength={15}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </label>
      )}
      <label>
        {tr("sourceRef")}
        <input
          required
          maxLength={100}
          value={sourceRef}
          onChange={(e) => setSource(e.target.value)}
        />
      </label>
      <label>
        {tr("reason")}
        <textarea
          required
          maxLength={500}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />
      </label>
      <button
        className="security-button"
        disabled={busy || !valid || !sourceRef.trim() || !reason.trim()}
      >
        {tr("proposeCorrection")}
      </button>
    </form>
  );
}
