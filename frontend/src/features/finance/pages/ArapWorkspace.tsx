import React, { useEffect, useRef, useState } from "react";
import { useI18n } from "../../../app/providers/I18nProvider";
import { MfaPanel } from "../../security/components/MfaPanel";
import {
  arapDetail,
  type ArapKind,
  arapReceipt,
  type ArapRequest,
  type DebtSummary,
  listObligations,
  listParties,
  listPayments,
  listProposals,
  mutateArap,
  type Obligation,
  type Party,
  type Payment,
  type Proposal,
} from "../api/arapApi";
import { tashkentToday } from "../api/transactionsApi";
import { displayAmount } from "../presentation";
import type { ApiError } from "../../../shared/lib/apiClient";
export function ArapWorkspace(
  { tenantId, userId, role }: {
    tenantId: string;
    userId: string;
    role: string;
  },
) {
  const { translate: t, locale } = useI18n(),
    tr = (k: string) => t("financeArap." + k),
    ac = (k: string) => t("financeAccounts." + k);
  const [view, setView] = useState("ar"),
    [asOf, setAsOf] = useState(tashkentToday()),
    [parties, setParties] = useState<Party[]>([]),
    [invoices, setInvoices] = useState<Obligation[]>([]),
    [payments, setPayments] = useState<Payment[]>([]),
    [proposals, setProposals] = useState<Proposal[]>([]),
    [summary, setSummary] = useState<Record<string, DebtSummary>>({}),
    [next, setNext] = useState<Record<string, string | null>>({});
  const [detail, setDetail] = useState<
      Awaited<ReturnType<typeof arapDetail>> | null
    >(null),
    [form, setForm] = useState<
      {
        kind: ArapKind;
        data: Record<string, string>;
        id?: string;
        version?: number;
      } | null
    >(null),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState(""),
    [uncertain, setUncertain] = useState<ArapRequest | null>(null),
    [epoch, setEpoch] = useState(0),
    [filter, setFilter] = useState("");
  const generation = useRef(0),
    controller = useRef<AbortController | null>(null),
    locked = useRef(false);
  const checker = ["leader", "company_admin"].includes(role),
    selected = detail?.proposal,
    canWrite = asOf === tashkentToday();
  const clear = () => {
    generation.current++;
    controller.current?.abort();
    setParties([]);
    setInvoices([]);
    setPayments([]);
    setProposals([]);
    setSummary({});
    setNext({});
    setDetail(null);
    setForm(null);
    setEpoch((e) => e + 1);
    setBusy(false);
  };
  async function run(fn: (s: AbortSignal, g: number) => Promise<void>) {
    if (locked.current) return;
    locked.current = true;
    const g = ++generation.current, c = new AbortController();
    controller.current?.abort();
    controller.current = c;
    setBusy(true);
    const timer = setTimeout(() => c.abort(), 15000);
    try {
      await fn(c.signal, g);
    } catch (error) {
      if (g === generation.current && !document.hidden) {
        setParties([]);
        setInvoices([]);
        setPayments([]);
        setProposals([]);
        setSummary({});
        setNext({});
        setDetail(null);
        setForm(null);
        const e = error as ApiError;
        if (e.status === 401 || e.status === 403) setUncertain(null);
        setMessage(e.code ?? (!e.status ? "networkError" : "error"));
      }
    } finally {
      clearTimeout(timer);
      locked.current = false;
      if (g === generation.current) setBusy(false);
    }
  }
  async function fetchData(s: AbortSignal, g: number, id?: string) {
    const [party, ar, ap, pay, prop, d] = await Promise.all([
      listParties(tenantId, { asOf }, s),
      listObligations(tenantId, { side: "ar", asOf }, s),
      listObligations(tenantId, { side: "ap", asOf }, s),
      listPayments(tenantId, { asOf }, s),
      listProposals(tenantId, filter ? { status: filter } : {}, s),
      id ? arapDetail(tenantId, id, s) : Promise.resolve(null),
    ]);
    if (g !== generation.current || s.aborted || document.hidden) return;
    setParties(party.items);
    setInvoices([...ar.items, ...ap.items]);
    setPayments(pay.items);
    setProposals(prop.items);
    setSummary({ ar: ar.summary, ap: ap.summary });
    setNext({
      parties: party.next,
      ar: ar.next,
      ap: ap.next,
      payments: pay.next,
      proposals: prop.next,
    });
    setDetail(d);
    setMessage("");
  }
  const reload = () => run((s, g) => fetchData(s, g, selected?.id));
  useEffect(() => {
    clear();
    setUncertain(null);
    void run((s, g) => fetchData(s, g));
    const hide = () => {
        if (document.hidden) {
          clear();
          setUncertain(null);
          setMessage("");
        }
      },
      off = () => {
        clear();
        setUncertain(null);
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
  }, [tenantId, userId, role, asOf, filter]);
  useEffect(() => {
    const refresh = () => {
      if (!document.hidden && navigator.onLine && !uncertain) void reload();
    };
    const timer = setInterval(refresh, 15000);
    window.addEventListener("online", refresh);
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearInterval(timer);
      window.removeEventListener("online", refresh);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [asOf, filter, uncertain, selected?.id, tenantId]);
  async function send(
    action: string,
    payload: Record<string, unknown>,
    id?: string,
    retry?: ArapRequest,
  ) {
    await run(async (s, g) => {
      const r = retry ?? { action, payload, id, key: crypto.randomUUID() };
      setUncertain(r);
      try {
        const result = await mutateArap(tenantId, r, s);
        if (g !== generation.current) return;
        setUncertain(null);
        setForm(null);
        setEpoch((e) => e + 1);
        await fetchData(s, g, result.id);
      } catch (e) {
        if (g === generation.current && (e as ApiError).status) {
          setUncertain(null);
        }
        throw e;
      }
    });
  }
  function start(kind: ArapKind, data: Record<string, string> = {}) {
    setForm({ kind, data });
    setEpoch((e) => e + 1);
  }
  const partyName = (id: string) => {
    const p = parties.find((p) => p.id === id);
    return p ? p.name + " · " + p.reference : tr("unavailable");
  };
  const paymentName = (id: string) => {
    const p = payments.find((p) => p.id === id);
    return p
      ? p.sourceRef + " · " + displayAmount(p.amount, locale) + " UZS"
      : tr("unavailable");
  };
  const invoiceName = (id: string) =>
    invoices.find((i) => i.id === id)?.reference ?? tr("unavailable");
  const actorName = (id: string | null) =>
    id ? detail?.actorNames[id] ?? ac("unknownActor") : ac("unknownActor");
  const errorText = () => ({
    FINANCE_ALLOCATION_EXCEEDED: tr("exceeded"),
    FINANCE_LINK_CONFLICT: tr("linkConflict"),
    FINANCE_PAYMENT_BLOCKED: tr("paymentBlocked"),
    FINANCE_PARTY_BLOCKED: tr("partyBlocked"),
    FINANCE_DATE_LOCKED: tr("dateLocked"),
    FINANCE_CONFLICT: ac("conflict"),
    MFA_STEP_UP_REQUIRED: ac("mfaRequired"),
    networkError: ac("networkError"),
  }[message] ?? ac("error"));
  async function more(key: string) {
    const after = next[key];
    if (!after) return;
    await run(async (s, g) => {
      if (key === "ar" || key === "ap") {
        const r = await listObligations(
          tenantId,
          { side: key, asOf, after },
          s,
        );
        if (g !== generation.current) return;
        setInvoices((old) => [...old, ...r.items]);
        setSummary((old) => ({ ...old, [key]: r.summary }));
        setNext((old) => ({ ...old, [key]: r.next }));
      } else if (key === "parties") {
        const r = await listParties(tenantId, { asOf, after }, s);
        if (g !== generation.current) return;
        setParties((old) => [...old, ...r.items]);
        setNext((old) => ({ ...old, [key]: r.next }));
      } else if (key === "payments") {
        const r = await listPayments(tenantId, { asOf, after }, s);
        if (g !== generation.current) return;
        setPayments((old) => [...old, ...r.items]);
        setNext((old) => ({ ...old, [key]: r.next }));
      } else {
        const r = await listProposals(tenantId, {
          after,
          ...(filter ? { status: filter } : {}),
        }, s);
        if (g !== generation.current) return;
        setProposals((old) => [...old, ...r.items]);
        setNext((old) => ({ ...old, [key]: r.next }));
      }
    });
  }
  return (
    <section className="finance-workspace finance-arap" aria-busy={busy}>
      <header className="finance-heading">
        <h1>{tr("title")}</h1>
        <p>{tr("notice")}</p>
      </header>
      <nav className="finance-toolbar" aria-label={tr("title")}>
        {["ar", "ap", "payments", "parties", "proposals"].map((v) => (
          <button
            className="security-button"
            key={v}
            aria-pressed={view === v}
            onClick={() => setView(v)}
          >
            {tr(v)}
          </button>
        ))}
      </nav>
      <form
        className="finance-account-form"
        onSubmit={(e) => {
          e.preventDefault();
          void reload();
        }}
      >
        <label>
          {tr("asOf")}
          <input
            type="date"
            disabled={busy || !!uncertain}
            required
            max={tashkentToday()}
            value={asOf}
            onChange={(e) => {
              setAsOf(e.target.value);
              setForm(null);
            }}
          />
        </label>
        <button className="security-button" disabled={busy || !!uncertain}>
          {ac("refresh")}
        </button>
      </form>
      {!canWrite && <p>{tr("historicalRead")}</p>}
      {message && <p role="alert">{errorText()}</p>}
      {uncertain && (
        <aside role="alert">
          <p>{ac("uncertain")}</p>
          <button
            className="security-button"
            disabled={busy}
            onClick={() =>
              void run(async (s, g) => {
                const r = await arapReceipt(tenantId, uncertain.key, s);
                if (g !== generation.current) return;
                setUncertain(null);
                await fetchData(s, g, r.id);
              })}
          >
            {ac("checkRequest")}
          </button>
          <button
            className="security-button"
            disabled={busy}
            onClick={() =>
              void send(
                uncertain.action,
                uncertain.payload,
                uncertain.id,
                uncertain,
              )}
          >
            {ac("retryRequest")}
          </button>
        </aside>
      )}
      <div className="finance-toolbar">
        <button
          className="security-button"
          disabled={busy || !!uncertain || !canWrite}
          onClick={() =>
            start(view === "parties" ? "party" : "invoice", {
              side: view === "ap" ? "ap" : "ar",
            })}
        >
          {view === "parties" ? tr("newParty") : tr("newInvoice")}
        </button>
        <button
          className="security-button"
          disabled={busy || !!uncertain || !canWrite}
          onClick={() => start("allocation")}
        >
          {tr("newAllocation")}
        </button>
        <button
          className="security-button"
          disabled={busy || !!uncertain || !canWrite}
          onClick={() => start("binding")}
        >
          {tr("newBinding")}
        </button>
      </div>
      {form && (
        <ArapForm
          key={`${epoch}:${form.id ?? "new"}`}
          kind={form.kind}
          initial={form.data}
          parties={parties}
          invoices={invoices}
          payments={payments}
          proposals={proposals}
          links={detail?.links ?? []}
          busy={busy || !!uncertain || !canWrite}
          submit={(data) =>
            void send(
              form.id ? "edit" : "create",
              form.id
                ? { expectedVersion: form.version, data }
                : { kind: form.kind, data },
              form.id,
            )}
        />
      )}
      {(view === "ar" || view === "ap") && (
        <>
          <div className="finance-summary" aria-label={tr("summary")}>
            {["total", "allocated", "open", "overdue"].map((k) => (
              <div key={k}>
                <span>{tr(k)}</span>
                <strong>
                  {summary[view]
                    ? displayAmount(
                      summary[view][
                        k as "total" | "allocated" | "open" | "overdue"
                      ],
                      locale,
                    )
                    : "—"} UZS
                </strong>
              </div>
            ))}
          </div>
          {summary[view] && (
            <p>
              {tr("aging")}:{" "}
              {Object.entries(summary[view].aging).map(([bucket, amount]) =>
                `${tr(bucket)}: ${displayAmount(amount, locale)}`
              ).join(" · ")}
            </p>
          )}
          <ul className="finance-account-list">
            {invoices.filter((i) => i.side === view).map((i) => (
              <li key={i.id}>
                <article className="finance-account-card">
                  <strong>{i.reference} · {i.partyName}</strong>
                  <span>
                    {tr("amount")}: {displayAmount(i.amount, locale)} UZS<br />
                    {tr("open")}: {displayAmount(i.open, locale)} UZS
                  </span>
                  <span>
                    {tr(i.status)} · {tr("dueDate")}: {i.dueDate}
                    {i.overdue ? " · " + tr("overdue") : ""}
                  </span>
                  <span>{i.sourceRef}</span>
                  <button
                    className="security-button"
                    disabled={busy || !!uncertain || !canWrite ||
                      i.status === "voided" || i.status === "paid"}
                    onClick={() => start("allocation", { invoiceId: i.id })}
                  >
                    {tr("newAllocation")}
                  </button>
                  <button
                    className="security-button"
                    disabled={busy || !!uncertain || !canWrite ||
                      i.status === "voided"}
                    onClick={() => start("void", { invoiceId: i.id })}
                  >
                    {tr("void")}
                  </button>
                  <button
                    className="security-button"
                    disabled={busy || !!uncertain}
                    onClick={() =>
                      void run(async (s, g) => {
                        const d = await arapDetail(tenantId, i.id, s);
                        if (g === generation.current) {
                          setDetail(d);
                          setForm(null);
                        }
                      })}
                  >
                    {tr("details")}
                  </button>
                </article>
              </li>
            ))}
          </ul>
          {!busy && !message && invoices.filter((i) =>
                i.side === view
              ).length === 0 &&
            <p>{tr("empty")}</p>}
        </>
      )}
      {view === "parties" && (
        <ul className="finance-account-list">
          {parties.map((p) => (
            <li key={p.id}>
              <article className="finance-account-card">
                <strong>{p.name} · {p.reference}</strong>
                <span>{tr(p.partyType)}</span>
                <span>{tr(p.active ? "active" : "archived")}</span>
                <button
                  className="security-button"
                  disabled={busy || !!uncertain || !canWrite || !p.active}
                  onClick={() =>
                    start("party-update", { partyId: p.id, name: p.name })}
                >
                  {tr("party-update")}
                </button>
                <button
                  className="security-button"
                  disabled={busy || !!uncertain || !canWrite || !p.active}
                  onClick={() => start("party-archive", { partyId: p.id })}
                >
                  {tr("party-archive")}
                </button>
              </article>
            </li>
          ))}
        </ul>
      )}
      {view === "payments" && (
        <>
          <p>{tr("paymentHelp")}</p>
          <ul className="finance-account-list">
            {payments.map((p) => (
              <li key={p.id}>
                <article className="finance-account-card">
                  <strong>
                    {p.sourceRef} · {t("financeTransactions." + p.kind)}
                  </strong>
                  <span>
                    {tr("amount")}: {displayAmount(p.amount, locale)} UZS<br />
                    {tr("available")}: {displayAmount(p.available, locale)} UZS
                  </span>
                  <span>{p.partyName ?? tr("unbound")}</span>
                  <span>{p.counterpartyLabel}</span>
                  <button
                    className="security-button"
                    disabled={busy || !!uncertain || !canWrite}
                    onClick={() =>
                      start("binding", {
                        paymentId: p.id,
                        partyId: p.partyId ?? "",
                      })}
                  >
                    {tr("newBinding")}
                  </button>
                  <button
                    className="security-button"
                    disabled={busy || !!uncertain || !canWrite || !p.bindingId}
                    onClick={() => start("allocation", { paymentId: p.id })}
                  >
                    {tr("newAllocation")}
                  </button>
                </article>
              </li>
            ))}
          </ul>
        </>
      )}
      {view === "proposals" && (
        <>
          <form
            className="finance-account-form"
            onSubmit={(e) => {
              e.preventDefault();
              void reload();
            }}
          >
            <label>
              {ac("status")}
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="">{tr("all")}</option>
                {["draft", "submitted", "approved", "rejected", "withdrawn"]
                  .map((s) => <option value={s} key={s}>{tr(s)}</option>)}
              </select>
            </label>
            <button className="security-button" disabled={busy || !!uncertain}>
              {tr("filter")}
            </button>
          </form>
          <ul className="finance-account-list">
            {proposals.map((p) => (
              <li key={p.id}>
                <button
                  className="finance-account-card"
                  disabled={busy || !!uncertain}
                  onClick={() =>
                    void run(async (s, g) => {
                      const d = await arapDetail(tenantId, p.id, s);
                      if (g === generation.current) {
                        setDetail(d);
                        setForm(null);
                        setMessage("");
                      }
                    })}
                >
                  <strong>
                    {tr(p.kind)} · {p.data.reference ?? p.data.sourceRef}
                  </strong>
                  <span>
                    {p.data.amount
                      ? displayAmount(p.data.amount, locale) + " UZS"
                      : p.data.name ?? ""}
                  </span>
                  <span>{tr(p.unlinked ? "unlinked" : p.status)}</span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
      {next[view] && (
        <button
          className="security-button"
          disabled={busy || !!uncertain}
          onClick={() => void more(view)}
        >
          {tr("more")}
        </button>
      )}
      {form && (
        <div className="finance-toolbar">
          {Object.entries(next).filter(([, cursor]) => !!cursor).map((
            [key],
          ) => (
            <button
              className="security-button"
              disabled={busy}
              key={key}
              onClick={() => void more(key)}
            >
              {tr("more")}: {tr(key)}
            </button>
          ))}
        </div>
      )}
      {selected && (
        <section className="finance-account-detail">
          <h2>
            {tr(selected.kind)} ·{" "}
            {tr(selected.unlinked ? "unlinked" : selected.status)}
          </h2>
          <p>{tr("steps")}</p>
          <dl>
            {Object.entries(selected.data).filter(([k]) =>
              !["bindingId", "previousBindingId"].includes(k)
            ).map(([k, v]) => (
              <React.Fragment key={k}>
                <dt>{tr(k)}</dt>
                <dd>
                  {k === "partyId"
                    ? partyName(v)
                    : k === "invoiceId"
                    ? invoiceName(v)
                    : k === "paymentId"
                    ? paymentName(v)
                    : k === "allocationId"
                    ? proposals.find((p) => p.id === v)?.data.sourceRef ??
                      tr("unavailable")
                    : k === "amount"
                    ? displayAmount(v, locale) + " UZS"
                    : ["classification", "side", "partyType"].includes(k)
                    ? tr(v)
                    : v}
                </dd>
              </React.Fragment>
            ))}
            <dt>{ac("preparedBy")}</dt>
            <dd>{actorName(selected.createdBy)}</dd>
            <dt>{ac("approvedBy")}</dt>
            <dd>{actorName(selected.approvedBy)}</dd>
          </dl>
          {selected.kind === "invoice" && (
            <div>
              <h3>{tr("linkedPayments")}</h3>
              <ul>
                {detail?.links.map((link) => (
                  <li key={link.id}>
                    {link.paymentRef} · {displayAmount(link.amount, locale)}
                    {" "}
                    UZS · {link.effectiveDate} ·{" "}
                    {tr(link.unlinked ? "unlinked" : "approved")}
                    {!link.unlinked && (
                      <button
                        className="security-button"
                        disabled={busy || !!uncertain || !canWrite}
                        onClick={() =>
                          start("unlink", { allocationId: link.id })}
                      >
                        {tr("unlink")}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
              {detail?.linksMore && <p>{tr("linksMore")}</p>}
            </div>
          )}
          {selected.rejectionReason && <p>{selected.rejectionReason}</p>}
          {selected.createdBy === userId &&
            ["draft", "rejected", "withdrawn"].includes(selected.status) && (
            <>
              <button
                className="security-button"
                disabled={busy || !!uncertain || !canWrite}
                onClick={() => {
                  setForm({
                    kind: selected.kind,
                    data: selected.data,
                    id: selected.id,
                    version: selected.version,
                  });
                  setEpoch((e) => e + 1);
                }}
              >
                {ac("edit")}
              </button>
              <button
                className="security-button"
                disabled={busy || !!uncertain || !canWrite}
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
              disabled={busy || !!uncertain || !canWrite}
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
              <ArapReview
                key={selected.id + selected.version}
                busy={busy || !!uncertain || !canWrite}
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
          {selected.kind === "allocation" && selected.status === "approved" &&
            !selected.unlinked && (
            <button
              className="security-button"
              disabled={busy || !!uncertain || !canWrite}
              onClick={() => start("unlink", { allocationId: selected.id })}
            >
              {tr("unlink")}
            </button>
          )}
          <h3>{ac("history")}</h3>
          <ol>
            {detail?.history.map((h, i) => (
              <li key={i}>
                {tr("action_" + h.action)} · {actorName(h.actorId)} · {h.at}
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
function ArapForm({
  kind,
  initial,
  parties,
  invoices,
  payments,
  proposals,
  links,
  busy,
  submit,
}: {
  kind: ArapKind;
  initial: Record<string, string>;
  parties: Party[];
  invoices: Obligation[];
  payments: Payment[];
  proposals: Proposal[];
  links: {
    id: string;
    paymentRef: string;
    amount: string;
    unlinked: boolean;
  }[];
  busy: boolean;
  submit: (d: Record<string, string>) => void;
}) {
  const { translate: t, locale } = useI18n(),
    tr = (k: string) => t("financeArap." + k);
  const [d, setData] = useState<Record<string, string>>({ ...initial });
  const get = (k: string) => d[k] ?? "",
    set = (k: string, v: string) => setData((old) => ({ ...old, [k]: v }));
  const payment = payments.find((p) => p.id === d.paymentId),
    invoice = invoices.find((i) => i.id === d.invoiceId);
  const text = (key: string, max = 100, required = true, type = "text") => (
    <label key={key}>
      {tr(key)}
      <input
        required={required}
        type={type}
        maxLength={max}
        value={get(key)}
        onChange={(e) => set(key, e.target.value)}
        {...(key === "amount"
          ? {
            inputMode: "decimal" as const,
            pattern: "(?:0|[1-9][0-9]{0,11})(?:[.][0-9]{1,2})?",
          }
          : {})}
        {...(key === "documentDate"
          ? { max: tashkentToday() }
          : key === "dueDate"
          ? { min: get("documentDate") }
          : {})}
      />
    </label>
  );
  const select = (key: string, options: { id: string; label: string }[]) => (
    <label key={key}>
      {tr(key)}
      <select
        aria-label={tr(key)}
        required
        value={get(key)}
        onChange={(e) => set(key, e.target.value)}
      >
        <option value="">—</option>
        {options.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
      </select>
    </label>
  );
  const allowedParties = parties.filter((p) =>
    p.active &&
    (kind !== "invoice" ||
      (d.side === "ap" ? ["supplier", "both"] : ["customer", "both"]).includes(
        p.partyType,
      )) &&
    (kind !== "binding" || !payment ||
      (payment.kind === "expense" ? ["supplier", "both"] : ["customer", "both"])
        .includes(p.partyType))
  );
  const inputs: React.ReactNode[] = [];
  if (kind === "party") {
    inputs.push(
      text("name"),
      select(
        "partyType",
        ["customer", "supplier", "both"].map((id) => ({ id, label: tr(id) })),
      ),
      text("reference"),
    );
  }
  if (["invoice", "binding", "party-update", "party-archive"].includes(kind)) {
    if (kind === "invoice") {
      inputs.push(
        select("side", ["ar", "ap"].map((id) => ({ id, label: tr(id) }))),
      );
    }
    inputs.push(
      select(
        "partyId",
        allowedParties.map((p) => ({
          id: p.id,
          label: p.name + " · " + p.reference,
        })),
      ),
    );
  }
  if (kind === "party-update") inputs.push(text("name"));
  if (kind === "invoice") {
    inputs.push(
      text("reference"),
      text("documentDate", 10, true, "date"),
      text("dueDate", 10, true, "date"),
      text("amount", 15),
      text("description", 500),
      text("department", 100, false),
      text("costCenter", 100, false),
    );
  }
  if (kind === "binding") {
    inputs.push(
      select(
        "paymentId",
        payments.map((p) => ({
          id: p.id,
          label: p.sourceRef + " · " + displayAmount(p.amount, locale) +
            " UZS · " + p.counterpartyLabel,
        })),
      ),
    );
  }
  if (kind === "allocation") {
    inputs.push(
      select(
        "invoiceId",
        invoices.filter((i) => i.status !== "voided" && i.status !== "paid")
          .map((i) => ({
            id: i.id,
            label: tr(i.side) + " · " + i.reference + " · " + i.partyName +
              " · " + tr("open") + ": " + displayAmount(i.open, locale),
          })),
      ),
      select(
        "paymentId",
        payments.filter((p) =>
          p.bindingId &&
          (!invoice ||
            (p.partyId === invoice.partyId &&
              p.kind === (invoice.side === "ar" ? "income" : "expense")))
        ).map((p) => ({
          id: p.id,
          label: p.sourceRef + " · " + (p.partyName ?? tr("unbound")) + " · " +
            tr("available") + ": " + displayAmount(p.available, locale),
        })),
      ),
      text("amount", 15),
    );
  }
  if (kind === "void") {
    inputs.push(select(
      "invoiceId",
      invoices.filter((i) => i.status !== "voided").map((i) => ({
        id: i.id,
        label: tr(i.side) + " · " + i.reference + " · " + i.partyName,
      })),
    ));
  }
  if (kind === "unlink") {
    const options = new Map<string, string>();
    for (
      const p of proposals.filter((p) =>
        p.kind === "allocation" && p.status === "approved" && !p.unlinked
      )
    ) {
      options.set(
        p.id,
        p.data.sourceRef + " · " + displayAmount(p.data.amount, locale) +
          " UZS",
      );
    }
    for (const link of links.filter((l) => !l.unlinked)) {
      options.set(
        link.id,
        link.paymentRef + " · " + displayAmount(link.amount, locale) + " UZS",
      );
    }
    inputs.push(
      select(
        "allocationId",
        [...options].map(([id, label]) => ({ id, label })),
      ),
    );
  }
  inputs.push(text("sourceRef"));
  if (
    ["party-update", "party-archive", "binding", "void", "unlink"].includes(
      kind,
    )
  ) inputs.push(text("reason", 500));
  return (
    <form
      className="finance-account-form"
      onSubmit={(e) => {
        e.preventDefault();
        const keys: Record<ArapKind, string[]> = {
          party: ["name", "partyType", "reference", "sourceRef"],
          "party-update": ["partyId", "name", "sourceRef", "reason"],
          "party-archive": ["partyId", "sourceRef", "reason"],
          invoice: [
            "side",
            "partyId",
            "reference",
            "documentDate",
            "dueDate",
            "amount",
            "description",
            "department",
            "costCenter",
            "sourceRef",
          ],
          binding: ["paymentId", "partyId", "sourceRef", "reason"],
          allocation: ["invoiceId", "paymentId", "amount", "sourceRef"],
          void: ["invoiceId", "sourceRef", "reason"],
          unlink: ["allocationId", "sourceRef", "reason"],
        };
        const out = Object.fromEntries(keys[kind].map((k) => [k, get(k)]));
        if (kind === "binding") {
          out.previousBindingId = payment?.bindingId ?? "";
          out.classification = payment?.kind === "expense"
            ? "trade_payment"
            : "trade_receipt";
        }
        if (kind === "allocation") out.bindingId = payment?.bindingId ?? "";
        submit(out);
      }}
    >
      <h2>{tr(kind)}</h2>
      <p>{tr(kind === "binding" ? "bindingHelp" : "formHelp")}</p>
      {inputs}
      {payment && (
        <p>
          {tr("available")}: {displayAmount(payment.available, locale)} UZS ·
          {" "}
          {tr("recordDate")}: {payment.accountingDate}
        </p>
      )}
      <button className="security-button" disabled={busy}>
        {t("financeAccounts.save")}
      </button>
    </form>
  );
}
function ArapReview(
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
    <section>
      <label>
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => setChecked(e.target.checked)}
        />
        {t("financeArap.verify")}
      </label>
      <button
        className="security-button"
        disabled={busy || !checked}
        onClick={approve}
      >
        {t("financeArap.approve")}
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
    </section>
  );
}
