import React, { useCallback } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, RefreshCw, ShieldCheck } from "lucide-react";
import { useI18n } from "../../../app/providers/I18nProvider";
import { useAuthContext } from "../../auth/context/AuthContext";
import { useScopedData } from "../../../shared/hooks/useScopedData";
import { getAdminHealth, getAdminCompanies } from "../api/adminApi";
export function AdminDashboardPage() {
  const { currentTenant, session } = useAuthContext();
  const role = currentTenant?.role;
  if (role !== "super_admin" && role !== "sub_admin") return null;
  return <PlatformDesk key={`${session?.user.id}:${role}`} role={role} />;
}
function PlatformDesk({ role }: { role: "super_admin" | "sub_admin" }) {
  const { translate: t, locale } = useI18n();
  const load = useCallback(async () => {
    const [health, companies] = await Promise.all([
      getAdminHealth(),
      getAdminCompanies(),
    ]);
    return { health, companies };
  }, []);
  const { data, loading, error, reload } = useScopedData<Awaited<
    ReturnType<typeof load>
  > | null>(`platform:${role}`, null, load);
  const sub = role === "sub_admin";
  return (
    <div className="native-workdesk platform-workdesk">
      <header className="workdesk-header">
        <div>
          <p className="workdesk-eyebrow">{t(`auth.role.${role}`)}</p>
          <h1>{t(sub ? "workplace.platformSub" : "workplace.platform")}</h1>
          <p className="workdesk-description">
            {t(sub ? "workplace.subScope" : "workplace.platformScope")}
          </p>
        </div>
        <button
          className="workdesk-text-button"
          onClick={() => void reload()}
          disabled={loading}
        >
          <RefreshCw size={14} />
          {t("workplace.retry")}
        </button>
      </header>
      <nav
        className="workdesk-actions"
        aria-label={t("dashboard.role.quickActions")}
      >
        <Link to="/admin/companies">
          {t("workplace.companies")}
          <ArrowUpRight size={14} />
        </Link>
        <Link to="/admin/health">
          {t("health.title")}
          <ArrowUpRight size={14} />
        </Link>
        <Link to="/admin/security">
          {t(sub ? "workplace.mfaOwn" : "workplace.jit")}
          <ArrowUpRight size={14} />
        </Link>
        {!sub && (
          <Link to="/admin/audit">
            {t("workplace.audit")}
            <ArrowUpRight size={14} />
          </Link>
        )}
      </nav>
      {error ? (
        <section className="workdesk-error" role="alert">
          <h2>{t("workplace.loadError")}</h2>
          <p>{t("reports.unavailable")}</p>
          <button
            className="workdesk-text-button"
            onClick={() => void reload()}
          >
            {t("workplace.retry")}
          </button>
        </section>
      ) : loading || !data ? (
        <div
          className="workdesk-skeleton"
          role="status"
          aria-label={t("workplace.loading")}
        >
          <div />
          <div />
          <div />
        </div>
      ) : (
        <>
          <section
            className="workdesk-metrics"
            aria-label={t("workplace.current")}
          >
            <div>
              <span>{t("workplace.companies")}</span>
              <strong>{data.health.tenants.total}</strong>
              <small>{t("workplace.source")}: tenants</small>
            </div>
            <div>
              <span>{t("workplace.memberships")}</span>
              <strong>{data.health.users.total}</strong>
              <small>{t("workplace.source")}: user_tenants</small>
            </div>
            <div>
              <span>{t("workplace.queryDuration")}</span>
              <strong>
                {data.health.db_latency_ms}
                <small> ms</small>
              </strong>
              <small>
                {t(
                  data.health.status === "ok"
                    ? "workplace.healthy"
                    : "workplace.degraded",
                )}
              </small>
            </div>
          </section>
          <p className="workdesk-provenance">
            {t("workplace.asOf")}:{" "}
            {new Date(data.health.checked_at).toLocaleString(locale)} ·{" "}
            {t("workplace.noTenantAccess")}
          </p>
          <div className="workdesk-grid">
            <section className="workdesk-section">
              <div className="workdesk-section-heading">
                <h2>{t("workplace.companies")}</h2>
                <Link to="/admin/companies">
                  {t("workplace.all")}
                  <ArrowUpRight size={14} />
                </Link>
              </div>
              <p className="workdesk-caption">
                {t("workplace.platformSubset")}
              </p>
              {data.companies.length ? (
                <div className="workdesk-table-wrap">
                  <table className="workdesk-table">
                    <thead>
                      <tr>
                        <th>{t("workplace.company")}</th>
                        <th>{t("workplace.plan")}</th>
                        <th>{t("workplace.status")}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.companies.slice(0, 8).map((company) => (
                        <tr key={company.id}>
                          <td>
                            <Link
                              className="workdesk-row-link"
                              to="/admin/companies"
                            >
                              {company.name}
                              <ArrowUpRight size={13} />
                            </Link>
                          </td>
                          <td>{company.plan ?? t("workplace.none")}</td>
                          <td>
                            <span className="workplace-tag">
                              {t(
                                [
                                  "active",
                                  "pending_approval",
                                  "suspended",
                                  "blocked",
                                ].includes(company.status)
                                  ? `workplace.company_${company.status}`
                                  : "workplace.none",
                              )}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="workdesk-empty">
                  <p>{t("workplace.noCompanies")}</p>
                </div>
              )}
            </section>
            <aside className="workdesk-context">
              <section>
                <ShieldCheck size={22} />
                <h2>{t(sub ? "workplace.context" : "workplace.jit")}</h2>
                <p>{t(sub ? "workplace.subLimit" : "workplace.jitDesc")}</p>
                <Link className="workdesk-text-button" to="/admin/security">
                  {t(sub ? "workplace.mfaOwn" : "workplace.security")}
                  <ArrowUpRight size={14} />
                </Link>
              </section>
              <section>
                <span className="workplace-tag">{t("workplace.planned")}</span>
                <h3>{t("workplace.roadmap")}</h3>
                <p>{t("workplace.futureDesc")}</p>
              </section>
            </aside>
          </div>
        </>
      )}
    </div>
  );
}
