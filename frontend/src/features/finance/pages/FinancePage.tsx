import React, { useEffect, useRef, useState } from "react";
import { ReportsWorkspace } from "./ReportsWorkspace";
import { BudgetWorkspace } from "./BudgetWorkspace";
import { ReconciliationWorkspace } from "./ReconciliationWorkspace";
import { ArapWorkspace } from "./ArapWorkspace";
import { TransactionsWorkspace } from "./TransactionsWorkspace";
import { AccountsWorkspace } from "./AccountsWorkspace";
import { useAuthContext } from "../../auth/context/AuthContext";
import { useI18n } from "../../../app/providers/I18nProvider";
import {
  type Estimate,
  estimateFinance,
  financeCurrencies,
  financeRoleAllowed,
} from "../api/financeApi";
export function FinancePage() {
  const { currentTenant, session, canAccess, profile, setCurrentTenant } =
    useAuthContext();
  const { translate: t } = useI18n();
  const [tab, setTab] = useState("accounts");
  if (
    !currentTenant ||
    !financeRoleAllowed(currentTenant.role) ||
    !canAccess("finance")
  ) {
    return <p role="alert">{t("finance.denied")}</p>;
  }
  return (
    <div className="finance-page">
      {profile?.tenants?.find((a) => a.id === "demo-business-visible-v1") &&
        currentTenant.id !== "demo-business-visible-v1" && (
        <aside className="finance-demo-invite">
          <span>{t("financeAccounts.demoAvailable")}</span>
          <button
            className="security-button"
            onClick={() => {
              setTab("accounts");
              setCurrentTenant(
                profile.tenants.find((a) =>
                  a.id === "demo-business-visible-v1"
                )!,
              );
            }}
          >
            {t("financeAccounts.openDemo")}
          </button>
        </aside>
      )}
      <nav
        className="flex flex-wrap gap-3 mb-5"
        aria-label={t("finance.title")}
      >
        <button
          className="security-button"
          aria-pressed={tab === "accounts"}
          onClick={() => setTab("accounts")}
        >
          {t("financeAccounts.title")}
        </button>
        <button className="security-button" aria-pressed={tab === "reports"} onClick={() => setTab("reports")}>{t("financeReports.title")}</button>
        <button className="security-button" aria-pressed={tab === "budget"} onClick={() => setTab("budget")}>{t("financeBudget.title")}</button>
        <button className="security-button" aria-pressed={tab === "reconciliation"} onClick={() => setTab("reconciliation")}>{t("financeReconciliation.title")}</button>
        <button className="security-button" aria-pressed={tab === "arap"} onClick={() => setTab("arap")}>{t("financeArap.title")}</button>
        <button className="security-button" aria-pressed={tab === "transactions"} onClick={() => setTab("transactions")}>{t("financeTransactions.title")}</button>
        <button
          className="security-button"
          aria-pressed={tab === "estimator"}
          onClick={() => setTab("estimator")}
        >
          {t("finance.intro")}
        </button>
      </nav>
      {tab === "reports" ? <ReportsWorkspace key={`${currentTenant.id}:${currentTenant.role}:${session?.user.id}:${session?.access_token}`} tenantId={currentTenant.id}/> : tab === "budget" ? <BudgetWorkspace key={`${currentTenant.id}:${currentTenant.role}:${session?.user.id}:${session?.access_token}`} tenantId={currentTenant.id} userId={session?.user.id ?? ""} role={currentTenant.role}/> : tab === "reconciliation" ? <ReconciliationWorkspace key={`${currentTenant.id}:${currentTenant.role}:${session?.user.id}:${session?.access_token}`} tenantId={currentTenant.id} userId={session?.user.id ?? ""} role={currentTenant.role}/> : tab === "accounts"
        ? (
          <AccountsWorkspace
            key={`${currentTenant.id}:${currentTenant.role}:${session?.user.id}:${session?.access_token}`}
            tenantId={currentTenant.id}
            role={currentTenant.role}
            userId={session?.user.id ?? ""}
          />
        )
        : tab === "arap" ? <ArapWorkspace key={`${currentTenant.id}:${currentTenant.role}:${session?.user.id}:${session?.access_token}`} tenantId={currentTenant.id} role={currentTenant.role} userId={session?.user.id ?? ""}/>
        : tab === "transactions" ? <TransactionsWorkspace key={`${currentTenant.id}:${currentTenant.role}:${session?.user.id}:${session?.access_token}`} tenantId={currentTenant.id} role={currentTenant.role} userId={session?.user.id ?? ""}/>
        : (
          <Estimator
            key={`${currentTenant.id}:${currentTenant.role}:${session?.user.id}:${session?.access_token}`}
            tenantId={currentTenant.id}
          />
        )}
    </div>
  );
}
function Estimator({ tenantId }: { tenantId: string }) {
  const { translate: t, locale } = useI18n();
  const [amount, setAmount] = useState(""),
    [currency, setCurrency] = useState("USD");
  const [result, setResult] = useState<Estimate | null>(null),
    [loading, setLoading] = useState(false),
    [error, setError] = useState(false);
  const pending = useRef<AbortController | null>(null),
    generation = useRef(0);
  const clear = () => {
    generation.current++;
    pending.current?.abort();
    pending.current = null;
    setResult(null);
    setLoading(false);
    setError(false);
  };
  async function calculate() {
    clear();
    const id = generation.current,
      controller = new AbortController();
    pending.current = controller;
    setLoading(true);
    const timeout = setTimeout(() => controller.abort(), 12000);
    try {
      const value = await estimateFinance(
        tenantId,
        amount,
        currency,
        controller.signal,
      );
      if (generation.current === id && !controller.signal.aborted) {
        setResult(value);
      }
    } catch {
      if (generation.current === id) {
        setResult(null);
        setError(true);
      }
    } finally {
      clearTimeout(timeout);
      if (generation.current === id) {
        pending.current = null;
        setLoading(false);
      }
    }
  }
  useEffect(() => {
    const hide = () => {
      if (document.hidden) clear();
    };
    const offline = () => clear();
    document.addEventListener("visibilitychange", hide);
    window.addEventListener("offline", offline);
    return () => {
      generation.current++;
      pending.current?.abort();
      document.removeEventListener("visibilitychange", hide);
      window.removeEventListener("offline", offline);
    };
  }, []);
  // Reauthorize at most every 15s while visible; any denial/provider failure clears private input-derived output.
  useEffect(() => {
    if (!result) return;
    const timer = setTimeout(() => {
      if (!document.hidden) void calculate();
      else clear();
    }, 15000);
    return () => clearTimeout(timer);
  }, [result]);
  const valid = amount.length <= 128 &&
    /^-?(?:0|[1-9]\d*)(?:\.\d+)?$/.test(amount);
  const date = (value: string) =>
    new Date(value).toLocaleString(locale, {
      timeZone: "Asia/Tashkent",
      timeZoneName: "short",
    });
  return (
    <section className="finance-workspace" aria-labelledby="finance-title">
      <header>
        <p className="workdesk-eyebrow">FINANCE A / CBU</p>
        <h1 id="finance-title">{t("finance.title")}</h1>
        <p>{t("finance.intro")}</p>
      </header>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (valid) void calculate();
        }}
      >
        <div className="finance-fields">
          <label htmlFor="finance-amount">
            {t("finance.amount")}
            <input
              id="finance-amount"
              inputMode="decimal"
              autoComplete="off"
              maxLength={128}
              value={amount}
              onChange={(e) => {
                clear();
                setAmount(e.target.value);
              }}
              aria-describedby="finance-hint"
            />
          </label>
          <label htmlFor="finance-currency">
            {t("finance.currency")}
            <select
              id="finance-currency"
              aria-label={t("finance.currency")}
              value={currency}
              onChange={(e) => {
                clear();
                setCurrency(e.target.value);
              }}
            >
              {financeCurrencies.map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
          </label>
          <button
            className="finance-submit"
            type="submit"
            disabled={!valid || loading}
          >
            {t(loading ? "finance.loading" : "finance.calculate")}
          </button>
        </div>
        <p id="finance-hint" className="text-sm text-muted-foreground">
          {t("finance.invalid")}
        </p>
      </form>
      {loading && <p role="status">{t("finance.loading")}</p>}
      {error && <p role="alert">{t("finance.error")}</p>}
      {result && (
        <section
          className="finance-result"
          aria-label={t("finance.result")}
          aria-live="polite"
        >
          <h2>{t("finance.result")}</h2>
          <strong data-testid="finance-result">
            {result.uzsAmount} <small>UZS</small>
          </strong>
          <p>
            {result.originalAmount} {result.originalCurrency}
          </p>
          <dl>
            <div>
              <dt>{t("finance.source")}</dt>
              <dd>{result.source === "CBU" ? "CBU" : t("finance.identity")}</dd>
            </div>
            <div>
              <dt>{t("finance.asOf")}</dt>
              <dd>{result.asOfDate}</dd>
            </div>
            {result.source === "CBU" && (
              <>
                <div>
                  <dt>{t("finance.rate")}</dt>
                  <dd>{result.rate}</dd>
                </div>
                <div>
                  <dt>{t("finance.nominal")}</dt>
                  <dd>{result.nominal}</dd>
                </div>
                <div>
                  <dt>{t("finance.rateDate")}</dt>
                  <dd>{result.rateDate}</dd>
                </div>
                <div>
                  <dt>{t("finance.checked")}</dt>
                  <dd>{date(result.fetchedAt!)}</dd>
                </div>
              </>
            )}
          </dl>
          {result.freshness === "prior_effective_date" && (
            <p>{t("finance.prior")}</p>
          )}
        </section>
      )}
      <aside>
        <p>{t("finance.notice")}</p>
        <p>{t("finance.pending")}</p>
      </aside>
    </section>
  );
}
