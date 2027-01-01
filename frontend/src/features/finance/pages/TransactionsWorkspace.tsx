import React, { useEffect, useRef, useState } from "react";
import { useI18n } from "../../../app/providers/I18nProvider";
import { type FinanceAccount, listAccounts } from "../api/accountsApi";
import {
  type FinanceTransaction,
  listTransactions,
  mutateTransaction,
  tashkentToday,
  transactionDetail,
  transactionReceipt,
  type TransactionRequest,
} from "../api/transactionsApi";
import type { ApiError } from "../../../shared/lib/apiClient";
import { MfaPanel } from "../../security/components/MfaPanel";
import { displayAmount } from "../presentation";
export function TransactionsWorkspace(
  { tenantId, userId, role }: {
    tenantId: string;
    userId: string;
    role: string;
  },
) {
  const { translate: t, locale } = useI18n(),
    tr = (k: string) => t("financeTransactions." + k),
    ac = (k: string) => t("financeAccounts." + k);
  const [items, setItems] = useState<FinanceTransaction[]>([]),
    [accounts, setAccounts] = useState<FinanceAccount[]>([]),
    [next, setNext] = useState<string | null>(null),
    [accountNext, setAccountNext] = useState<string | null>(null);
  const [detail, setDetail] = useState<
      Awaited<ReturnType<typeof transactionDetail>> | null
    >(null),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState(""),
    [pending, setPending] = useState<TransactionRequest | null>(null),
    [form, setForm] = useState(false),
    [edit, setEdit] = useState(false),
    [epoch, setEpoch] = useState(0);
  const [filters, setFilters] = useState<Record<string, string>>({});
  const generation = useRef(0),
    controller = useRef<AbortController | null>(null),
    locked = useRef(false);
  const checker = ["leader", "company_admin"].includes(role),
    selected = detail?.transaction;
  const clear = () => {
    generation.current++;
    controller.current?.abort();
    setItems([]);
    setAccounts([]);
    setDetail(null);
    setNext(null);
    setAccountNext(null);
    setForm(false);
    setEdit(false);
    setEpoch((e) => e + 1);
    setBusy(false);
  };
  async function run(fn: (signal: AbortSignal, g: number) => Promise<void>) {
    if (locked.current) return;
    locked.current = true;
    const g = ++generation.current, c = new AbortController();
    controller.current?.abort();
    controller.current = c;
    setBusy(true);
    const timer = setTimeout(() => c.abort(), 12000);
    try {
      await fn(c.signal, g);
    } catch (e) {
      if (g === generation.current && !document.hidden) {
        setItems([]);
        setAccounts([]);
        setDetail(null);
        setForm(false);
        setEdit(false);
        const err = e as ApiError;
        setMessage(err.code ?? (!err.status ? "networkError" : "error"));
      }
    } finally {
      clearTimeout(timer);
      locked.current = false;
      if (g === generation.current) setBusy(false);
    }
  }
  async function fetchData(
    signal: AbortSignal,
    g: number,
    id?: string,
    after?: string,
  ) {
    const [list, acc, d] = await Promise.all([
      listTransactions(
        tenantId,
        { ...filters, ...(after ? { after } : {}) },
        signal,
      ),
      listAccounts(tenantId, signal),
      id ? transactionDetail(tenantId, id, signal) : Promise.resolve(null),
    ]);
    if (g !== generation.current || signal.aborted) return;
    setItems((old) => after ? [...old, ...list.items] : list.items);
    setNext(list.next);
    setAccounts(acc.items);
    setAccountNext(acc.next);
    setDetail(d);
    setMessage("");
  }
  const reload = () => run((s, g) => fetchData(s, g, selected?.id));
  useEffect(() => {
    setPending(null);
    clear();
    void run((s, g) => fetchData(s, g));
    const hide = () => {
        if (document.hidden) {
          clear();
          setPending(null);
          setMessage("");
        }
      },
      off = () => {
        clear();
        setPending(null);
        setMessage("networkError");
      };
    document.addEventListener("visibilitychange", hide);
    window.addEventListener("offline", off);
    return () => {
      generation.current++;
      controller.current?.abort();
      document.removeEventListener("visibilitychange", hide);
      window.removeEventListener("offline", off);
    };
  }, [tenantId, userId, role]);
  // Revalidate permission on reconnect/focus and periodically, but never repeat writes.
  useEffect(() => {
    const refresh = () => {
      if (!document.hidden && navigator.onLine && !pending) {
        void reload();
      }
    };
    window.addEventListener("online", refresh);
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    const timer = setInterval(refresh, 15000);
    return () => {
      clearInterval(timer);
      window.removeEventListener("online", refresh);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [pending, form, edit, selected?.id, filters, tenantId]);
  async function send(
    action: string,
    payload: Record<string, unknown>,
    id?: string,
    retry?: TransactionRequest,
  ) {
    await run(async (s, g) => {
      const r = retry ?? { action, payload, id, key: crypto.randomUUID() };
      setPending(r);
      try {
        const result = await mutateTransaction(tenantId, r, s);
        if (g !== generation.current) return;
        setPending(null);
        setForm(false);
        setEdit(false);
        setEpoch((e) => e + 1);
        await fetchData(s, g, result.id);
      } catch (e) {
        if (g === generation.current && (e as ApiError).status) {
          setPending(null);
        }
        throw e;
      }
    });
  }
  const name = (id: string | null) =>
    id ? detail?.actorNames[id] ?? ac("unknownActor") : ac("unknownActor");
  const accountName = (id: string | null) =>
    accounts.find((a) => a.id === id)?.name ?? ac("unknownActor");
  const errorText = () => ({
    FINANCE_RECONCILIATION_EXISTS: ac("reconciliationBlocked"),
    FINANCE_ACTIVE_ALLOCATIONS: tr("activeAllocations"),
    FINANCE_INSUFFICIENT_FUNDS: tr("insufficient"),
    FINANCE_DATE_LOCKED: tr("dateLocked"),
    FINANCE_ACCOUNT_BLOCKED: tr("blocked"),
    FINANCE_TRANSACTION_EXISTS: tr("openingBlocked"),
    MFA_STEP_UP_REQUIRED: ac("mfaRequired"),
    FINANCE_CONFLICT: ac("conflict"),
    networkError: ac("networkError"),
  }[message] ?? ac("error"));
  return (
    <section
      className="finance-workspace finance-transactions"
      aria-busy={busy}
    >
      <header className="finance-heading">
        <h1>{tr("title")}</h1>
        <p>{tr("notice")}</p>
      </header>
      <div className="finance-toolbar">
        <button
          className="security-button"
          disabled={busy || !!pending}
          onClick={() => void reload()}
        >
          {ac("reload")}
        </button>
        <button
          className="security-button"
          disabled={busy || !!pending}
          onClick={() => {
            setForm(true);
            setEdit(false);
          }}
        >
          {tr("create")}
        </button>
      </div>
      {message && <p role="alert">{errorText()}</p>}
      {pending && (
        <aside role="alert">
          <p>{ac("uncertain")}</p>
          <button
            className="security-button"
            disabled={busy}
            onClick={() =>
              void run(async (s, g) => {
                const r = await transactionReceipt(tenantId, pending.key, s);
                if (g !== generation.current) return;
                setPending(null);
                await fetchData(s, g, r.id);
              })}
          >
            {ac("checkRequest")}
          </button>
          <button
            className="security-button"
            disabled={busy}
            onClick={() =>
              void send(pending.action, pending.payload, pending.id, pending)}
          >
            {ac("retryRequest")}
          </button>
        </aside>
      )}
      <form
        className="finance-account-form"
        onSubmit={(e) => {
          e.preventDefault();
          void run((s, g) => fetchData(s, g));
        }}
      >
        <label>
          {tr("kind")}
          <select
            value={filters.kind ?? ""}
            onChange={(e) => setFilters({ ...filters, kind: e.target.value })}
          >
            <option value="">{tr("all")}</option>
            {["income", "expense", "transfer", "reversal"].map((k) => (
              <option key={k} value={k}>{tr(k)}</option>
            ))}
          </select>
        </label>
        <label>
          {ac("status")}
          <select
            value={filters.status ?? ""}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          >
            <option value="">{tr("all")}</option>
            {["draft", "submitted", "posted", "rejected", "withdrawn"].map(
              (k) => <option key={k} value={k}>{ac(k)}</option>,
            )}
          </select>
        </label>
        <label>
          {tr("date")}
          <input
            type="date"
            value={filters.date ?? ""}
            onChange={(e) => setFilters({ ...filters, date: e.target.value })}
          />
        </label>
        <label>
          {ac("account")}
          <select
            value={filters.accountId ?? ""}
            onChange={(e) =>
              setFilters({ ...filters, accountId: e.target.value })}
          >
            <option value="">{tr("all")}</option>
            {accounts.map((a) => (
              <option key={a.id} value={a.id}>{a.name}</option>
            ))}
          </select>
        </label>
        <button className="security-button" disabled={busy || !!pending}>
          {tr("filter")}
        </button>
      </form>
      {accountNext && (
        <button
          className="security-button"
          disabled={busy}
          onClick={() =>
            void run(async (s, g) => {
              const r = await listAccounts(tenantId, s, accountNext);
              if (g === generation.current) {
                setAccounts((a) => [...a, ...r.items]);
                setAccountNext(r.next);
              }
            })}
        >
          {tr("moreAccounts")}
        </button>
      )}
      {(form || edit) && (
        <TransactionForm
          key={`${epoch}:${selected?.id}:${edit}`}
          accounts={accounts}
          initial={edit ? selected : undefined}
          busy={busy || !!pending}
          submit={(p) =>
            void send(edit ? "edit" : "create", {
              ...p,
              ...(edit ? { expectedVersion: selected!.version } : {}),
            }, edit ? selected?.id : undefined)}
        />
      )}
      {!busy && !items.length && !message && <p>{tr("empty")}</p>}
      <ul className="finance-account-list">
        {items.map((x) => (
          <li key={x.id}>
            <button
              className="finance-account-card"
              disabled={busy || !!pending}
              onClick={() =>
                void run(async (s, g) => {
                  const d = await transactionDetail(tenantId, x.id, s);
                  if (g === generation.current) {
                    setDetail(d);
                    setEdit(false);
                    setForm(false);
                  }
                })}
            >
              <strong>
                {tr(x.kind)} · {displayAmount(x.amount, locale)} UZS
              </strong>
              <span>
                {x.accountingDate} · {accountName(x.accountId)}
                {x.toAccountId ? " → " + accountName(x.toAccountId) : ""}
              </span>
              <span>
                {x.reversed
                  ? tr("reversed")
                  : x.status === "posted"
                  ? tr("posted")
                  : ac(x.status)}
              </span>
              <span>{x.sourceRef}</span>
            </button>
          </li>
        ))}
      </ul>
      {next && (
        <button
          className="security-button"
          disabled={busy || !!pending}
          onClick={() =>
            void run((s, g) => fetchData(s, g, selected?.id, next))}
        >
          {ac("loadMore")}
        </button>
      )}
      {selected && (
        <section className="finance-account-detail">
          <h2>
            {tr(selected.kind)} · {displayAmount(selected.amount, locale)} UZS
          </h2>
          <p>
            {selected.reversed
              ? tr("reversed")
              : selected.status === "posted"
              ? tr("posted")
              : ac(selected.status)} · {selected.accountingDate}
          </p>
          <p>
            {accountName(selected.accountId)}
            {selected.toAccountId
              ? " → " + accountName(selected.toAccountId)
              : ""}
          </p>
          <p>{tr("steps")}</p>
          <dl>
            <dt>{ac("sourceRef")}</dt>
            <dd>{selected.sourceRef}</dd>
            <dt>{tr("category")}</dt>
            <dd>{selected.category}</dd>
            <dt>{tr("counterparty")}</dt>
            <dd>{selected.counterparty}</dd>
            <dt>{tr("department")}</dt>
            <dd>{selected.department || "—"}</dd>
            <dt>{tr("costCenter")}</dt>
            <dd>{selected.costCenter || "—"}</dd>
            <dt>{tr("note")}</dt>
            <dd>{selected.note || "—"}</dd>
            <dt>{ac("preparedBy")}</dt>
            <dd>{name(selected.createdBy)}</dd>
            <dt>{ac("approvedBy")}</dt>
            <dd>{name(selected.approvedBy)}</dd>
          </dl>
          {selected.rejectionReason && <p>{selected.rejectionReason}</p>}
          {accounts.filter((a) =>
            [selected.accountId, selected.toAccountId].includes(a.id)
          ).map((a) => (
            <div className="finance-balance-panel" key={a.id}>
              <h3>{a.name} · {tr("registerBalance")}</h3>
              <strong>
                {displayAmount(a.registerBalance?.balance ?? null, locale)} UZS
              </strong>
              <p>{tr("asOf")}: {a.registerBalance?.asOf ?? "—"}</p>
            </div>
          ))}
          {selected.createdBy === userId &&
            ["draft", "rejected", "withdrawn"].includes(selected.status) &&
            selected.kind !== "reversal" && (
            <>
              <button
                className="security-button"
                disabled={busy || !!pending}
                onClick={() => {
                  setEdit(true);
                  setForm(false);
                }}
              >
                {ac("edit")}
              </button>
              <button
                className="security-button"
                disabled={busy || !!pending}
                onClick={() =>
                  void send(
                    "submit",
                    { expectedVersion: selected.version },
                    selected.id,
                  )}
              >
                {ac("submit")}
              </button>
            </>
          )}
          {selected.createdBy === userId && selected.status === "submitted" && (
            <button
              className="security-button"
              disabled={busy || !!pending}
              onClick={() =>
                void send(
                  "withdraw",
                  { expectedVersion: selected.version },
                  selected.id,
                )}
            >
              {ac("withdraw")}
            </button>
          )}
          {checker && selected.status === "submitted" &&
            selected.createdBy !== userId && selected.submittedBy !== userId &&
            (
              <Review
                key={selected.id + selected.version}
                busy={busy || !!pending}
                approve={() =>
                  void send("approve", {
                    expectedVersion: selected.version,
                    sourceVerified: true,
                  }, selected.id)}
                reject={(reason) =>
                  void send("reject", {
                    expectedVersion: selected.version,
                    reason,
                  }, selected.id)}
              />
            )}
          {selected.status === "posted" && !selected.reversed &&
            selected.kind !== "reversal" && (
            <ReverseForm
              key={selected.id}
              busy={busy || !!pending}
              submit={(sourceRef, reason) =>
                void send("reverse", {
                  expectedVersion: selected.version,
                  sourceRef,
                  reason,
                }, selected.id)}
            />
          )}
          <h3>{ac("history")}</h3>
          <ol>
            {detail?.history.map((h, i) => (
              <li key={i}>
                {tr(h.action === "create" ? "createAction" : h.action)} ·{" "}
                {name(h.actorId)} · {h.at}
              </li>
            ))}
          </ol>
        </section>
      )}
      {checker && (
        <details>
          <summary>{ac("mfa")}</summary>
          <MfaPanel helpText={t("financeTransactions.mfaHelp")} />
        </details>
      )}
    </section>
  );
}
function TransactionForm(
  { accounts, initial, busy, submit }: {
    accounts: FinanceAccount[];
    initial?: FinanceTransaction;
    busy: boolean;
    submit: (p: Record<string, unknown>) => void;
  },
) {
  const { translate: t } = useI18n(),
    tr = (k: string) => t("financeTransactions." + k),
    ac = (k: string) => t("financeAccounts." + k);
  const [kind, setKind] = useState(initial?.kind ?? "income"),
    [accountId, setAccount] = useState(initial?.accountId ?? ""),
    [toAccountId, setTo] = useState(initial?.toAccountId ?? "");
  const [amount, setAmount] = useState(initial?.amount ?? ""),
    [sourceRef, setSource] = useState(initial?.sourceRef ?? ""),
    [category, setCategory] = useState(initial?.category ?? ""),
    [counterparty, setParty] = useState(initial?.counterparty ?? ""),
    [department, setDepartment] = useState(initial?.department ?? ""),
    [costCenter, setCost] = useState(initial?.costCenter ?? ""),
    [note, setNote] = useState(initial?.note ?? "");
  const usable = accounts.filter((a) =>
    a.status === "active" && a.currency === "UZS" &&
    a.effectiveBalance?.status === "posted"
  );
  return (
    <form
      className="finance-account-form"
      onSubmit={(e) => {
        e.preventDefault();
        submit({
          kind,
          accountId,
          ...(kind === "transfer" ? { toAccountId } : {}),
          amount,
          accountingDate: tashkentToday(),
          sourceRef,
          category,
          counterparty: kind === "transfer"
            ? "Internal transfer"
            : counterparty,
          department,
          costCenter,
          note,
        });
      }}
    >
      <h2>{initial ? ac("edit") : tr("create")}</h2>
      <p>{tr("todayOnly")}: {tashkentToday()}</p>
      <label>
        {tr("kind")}
        <select
          value={kind}
          onChange={(e) => setKind(e.target.value as typeof kind)}
        >
          {["income", "expense", "transfer"].map((k) => (
            <option key={k} value={k}>{tr(k)}</option>
          ))}
        </select>
      </label>
      <label>
        {tr("fromAccount")}
        <select
          required
          value={accountId}
          onChange={(e) => setAccount(e.target.value)}
        >
          <option value="">—</option>
          {usable.map((a) => <option value={a.id} key={a.id}>{a.name}</option>)}
        </select>
      </label>
      {kind === "transfer" && (
        <label>
          {tr("toAccount")}
          <select
            required
            value={toAccountId}
            onChange={(e) => setTo(e.target.value)}
          >
            <option value="">—</option>
            {usable.filter((a) => a.id !== accountId).map((a) => (
              <option value={a.id} key={a.id}>{a.name}</option>
            ))}
          </select>
        </label>
      )}
      <label>
        {ac("amount")}
        <input
          required
          inputMode="decimal"
          pattern="(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,2})?"
          maxLength={15}
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </label>
      {[
        [ac("sourceRef"), sourceRef, setSource, 100],
        [tr("category"), category, setCategory, 100],
        ...(kind === "transfer"
          ? []
          : [[tr("counterparty"), counterparty, setParty, 100]]),
        [tr("department"), department, setDepartment, 100],
        [tr("costCenter"), costCenter, setCost, 100],
        [tr("note"), note, setNote, 500],
      ].map(([label, value, set, max], i) => (
        <label key={String(label)}>
          {String(label)}
          <input
            required={i < (kind === "transfer" ? 2 : 3)}
            maxLength={Number(max)}
            value={String(value)}
            onChange={(e) =>
              (set as React.Dispatch<React.SetStateAction<string>>)(
                e.target.value,
              )}
          />
        </label>
      ))}
      <button className="security-button" disabled={busy}>{ac("save")}</button>
    </form>
  );
}
function Review(
  { busy, approve, reject }: {
    busy: boolean;
    approve: () => void;
    reject: (r: string) => void;
  },
) {
  const { translate: t } = useI18n(),
    [checked, setChecked] = useState(false),
    [reason, setReason] = useState("");
  return (
    <div>
      <label>
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => setChecked(e.target.checked)}
        />
        {t("financeTransactions.verify")}
      </label>
      <button
        className="security-button"
        disabled={busy || !checked}
        onClick={approve}
      >
        {t("financeTransactions.approve")}
      </button>
      <label>
        {t("financeAccounts.reason")}
        <input
          maxLength={500}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />
      </label>
      <button
        className="security-button"
        disabled={busy || !reason.trim()}
        onClick={() => reject(reason)}
      >
        {t("financeAccounts.reject")}
      </button>
    </div>
  );
}
function ReverseForm(
  { busy, submit }: {
    busy: boolean;
    submit: (source: string, reason: string) => void;
  },
) {
  const { translate: t } = useI18n(),
    [source, setSource] = useState(""),
    [reason, setReason] = useState("");
  return (
    <form
      className="finance-account-form"
      onSubmit={(e) => {
        e.preventDefault();
        submit(source, reason);
      }}
    >
      <h3>{t("financeTransactions.reverse")}</h3>
      <label>
        {t("financeAccounts.sourceRef")}
        <input
          required
          maxLength={100}
          value={source}
          onChange={(e) => setSource(e.target.value)}
        />
      </label>
      <label>
        {t("financeAccounts.reason")}
        <textarea
          required
          maxLength={500}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />
      </label>
      <button
        className="security-button"
        disabled={busy || !source.trim() || !reason.trim()}
      >
        {t("financeTransactions.reverse")}
      </button>
    </form>
  );
}
