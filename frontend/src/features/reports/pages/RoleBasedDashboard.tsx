import { ReportsWorkspace } from "../../finance/pages/ReportsWorkspace";
import { financeRoleAllowed } from "../../finance/api/financeApi";
import React, { useCallback } from "react";
import {
  ArrowUpRight,
  RefreshCw,
  ShieldCheck,
  FolderOpen,
  Users,
} from "lucide-react";
import { useI18n } from "../../../app/providers/I18nProvider";
import { useAuthContext } from "../../auth/context/AuthContext";
import {
  workplaceActions,
  workplaceRole,
  type WorkplaceRole,
} from "../../workplace/roles";
import { useDashboard } from "../hooks/useDashboard";
import { useScopedData } from "../../../shared/hooks/useScopedData";
import { listEmployees } from "../../hr/api/employeesApi";
import type { Employee } from "../../hr/api/employeesApi";
import type { Task } from "../../tasks/types";

type Props = {
  tenant: { id: string; name: string };
  onNavigate?: (module: string) => void;
};
export function RoleBasedDashboard(props: Props) {
  const { currentTenant, session } = useAuthContext();
  const role = workplaceRole(currentTenant?.role ?? "");
  if (!role) return null; // Unknown/platform identities never fall back to tenant employee data.
  return (
    <NativeWorkDesk
      key={`${props.tenant.id}:${session?.user.id}:${role}`}
      {...props}
      role={role}
    />
  );
}
function NativeWorkDesk({
  tenant,
  onNavigate,
  role,
}: Props & { role: WorkplaceRole }) {
  const { translate: t, locale } = useI18n();
  const { canAccess, currentTenant, session } = useAuthContext();
  const { data, loading, error, reload } = useDashboard(tenant.id);
  const actions = workplaceActions[role].filter((action) =>
    canAccess(action.permission),
  );
  const go = (module: string) => onNavigate?.(module);
  const date = (value?: string | null) =>
    value && Number.isFinite(Date.parse(value))
      ? new Date(value).toLocaleString(locale, {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
          timeZoneName: "short",
        })
      : t("workplace.none");
  return (
    <div className={`native-workdesk role-${role}`}>
      <header className="workdesk-header">
        <div>
          <p className="workdesk-eyebrow">
            {t(`workplace.role_${role}`)} / {tenant.name}
          </p>
          <h1>{t(`workplace.title_${role}`)}</h1>
          <p className="workdesk-description">{t(`workplace.desc_${role}`)}</p>
        </div>
        <button
          className="workdesk-text-button"
          onClick={() => void reload()}
          disabled={loading}
        >
          <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
          {t("workplace.retry")}
        </button>
      </header>
      {currentTenant?.id === tenant.id && financeRoleAllowed(currentTenant.role) && canAccess("finance") && <ReportsWorkspace key={`${tenant.id}:${currentTenant.role}:${session?.user.id}:${session?.access_token}`} tenantId={tenant.id} compact onOpen={() => go("finance")} />}
      <nav
        className="workdesk-actions"
        aria-label={t("dashboard.role.quickActions")}
      >
        {actions.map((action) => (
          <button key={action.module} onClick={() => go(action.module)}>
            {t(action.label)}
            <ArrowUpRight size={14} />
          </button>
        ))}
      </nav>
      {error ? (
        <section className="workdesk-error" role="alert">
          <h2>{t("workplace.loadError")}</h2>
          <button
            onClick={() => void reload()}
            className="workdesk-text-button"
          >
            {t("workplace.retry")}
            <RefreshCw size={14} />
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
            {[
              {
                key: "active",
                value: data.activeTasks,
                module: "tasks",
                source: "nav.tasksTitle",
              },
              {
                key: "overdue",
                value: data.overdueTasks,
                module: "tasks",
                source: "nav.tasksTitle",
              },
              {
                key: "docsReview",
                value: data.docsReviewCount,
                module: "docs",
                source: "nav.docsTitle",
              },
            ].map((metric) => (
              <button
                key={metric.key}
                onClick={() => go(metric.module)}
                disabled={!canAccess(metric.module)}
                className={
                  metric.key === "overdue" && metric.value > 0
                    ? "metric-needs-attention"
                    : ""
                }
              >
                <span>{t(`workplace.${metric.key}`)}</span>
                <strong>{metric.value}</strong>
                <small>
                  {t("workplace.source")}: {t(metric.source)}
                </small>
              </button>
            ))}
          </section>
          <p className="workdesk-provenance">
            {t("workplace.scope")} <span>·</span> {t("workplace.asOf")}:{" "}
            {date(data.stats?.generatedAt)}
          </p>
          <div className="workdesk-grid">
            <div className="workdesk-primary">
              {role === "hr" && canAccess("hr") && (
                <EmployeePreview tenantId={tenant.id} onOpen={() => go("hr")} />
              )}
              <section className="workdesk-section">
                <div className="workdesk-section-heading">
                  <h2>{t("workplace.taskQueue")}</h2>
                  {canAccess("tasks") && (
                    <button onClick={() => go("tasks")}>
                      {t("workplace.all")}
                      <ArrowUpRight size={14} />
                    </button>
                  )}
                </div>
                <p className="workdesk-caption">{t("workplace.preview")}</p>
                {data.recentTasks.length ? (
                  <div className="workdesk-table-wrap">
                    <table className="workdesk-table">
                      <thead>
                        <tr>
                          <th>{t("workplace.task")}</th>
                          <th>{t("workplace.due")}</th>
                          <th>{t("workplace.status")}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.recentTasks.map((task: Task) => (
                          <tr key={task.id}>
                            <td>
                              <button
                                className="workdesk-row-link"
                                onClick={() => go("tasks")}
                                disabled={!canAccess("tasks")}
                              >
                                {task.title}
                                <ArrowUpRight size={13} />
                              </button>
                              <small>
                                {task.assignee?.name ?? t("workplace.none")}
                              </small>
                            </td>
                            <td>{date(task.dueDate)}</td>
                            <td>
                              <span
                                className={`workplace-tag tag-${task.status}`}
                              >
                                {t(`workplace.${task.status}`)}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="workdesk-empty">
                    <FolderOpen size={20} />
                    <p>{t("workplace.emptyTasks")}</p>
                  </div>
                )}
              </section>
              <section className="workdesk-section">
                <div className="workdesk-section-heading">
                  <h2>
                    {t("workplace.inboxQueue")}{" "}
                    <span className="workdesk-count">
                      {data.unreadInbox} {t("workplace.unread")}
                    </span>
                  </h2>
                  {canAccess("inbox") && (
                    <button onClick={() => go("inbox")}>
                      {t("workplace.all")}
                      <ArrowUpRight size={14} />
                    </button>
                  )}
                </div>
                {data.recentInbox.length ? (
                  <ul className="workdesk-inbox">
                    {data.recentInbox.slice(0, 4).map((item) => (
                      <li key={item.id}>
                        <button
                          onClick={() => go("inbox")}
                          disabled={!canAccess("inbox")}
                        >
                          <div>
                            <strong>{item.subject}</strong>
                            <p>{item.sender?.name ?? ""}</p>
                          </div>
                          <span>{date(item.timestamp)}</span>
                          <ArrowUpRight size={14} />
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="workdesk-empty">
                    <p>{t("workplace.emptyInbox")}</p>
                  </div>
                )}
              </section>
            </div>
            <aside className="workdesk-context">
              <section>
                <p className="workdesk-eyebrow">{t("workplace.context")}</p>
                <h2>{t(`workplace.role_${role}`)}</h2>
                <p>{t(`workplace.context_${role}`)}</p>
              </section>
              <section>
                <ShieldCheck size={21} />
                <h3>{t("workplace.security")}</h3>
                <p>{t("workplace.securityDesc")}</p>
                <button
                  className="workdesk-text-button"
                  onClick={() => go("security")}
                >
                  {t("workplace.nextAction")}
                  <ArrowUpRight size={14} />
                </button>
              </section>
              <section>
                <span className="workplace-tag">{t("workplace.planned")}</span>
                <h3>{t("workplace.roadmap")}</h3>
                <ul className="workdesk-planned-list">
                  {(role === "leader" || role === "accounting"
                    ? ["finance", "payroll", "approvals"]
                    : ["messenger", "approvals"]
                  ).map((key) => (
                    <li key={key}>{t(`workplace.${key}`)}</li>
                  ))}
                </ul>
                <p>
                  {t(
                    role === "leader" || role === "accounting"
                      ? "workplace.financeDesc"
                      : "workplace.futureDesc",
                  )}
                </p>
              </section>
            </aside>
          </div>
        </>
      )}
    </div>
  );
}
function EmployeePreview({
  tenantId,
  onOpen,
}: {
  tenantId: string;
  onOpen: () => void;
}) {
  const { translate: t } = useI18n();
  const load = useCallback(() => listEmployees(tenantId), [tenantId]);
  const { data, loading, error, reload } = useScopedData<Employee[] | null>(
    tenantId,
    null,
    load,
  );
  return (
    <section className="workdesk-section hr-preview">
      <div className="workdesk-section-heading">
        <h2>{t("workplace.hrWorkspace")}</h2>
        <button onClick={onOpen}>
          {t("workplace.all")}
          <ArrowUpRight size={14} />
        </button>
      </div>
      <p className="workdesk-caption">{t("workplace.hrWorkspaceDesc")}</p>
      {error ? (
        <p role="alert">
          {t("workplace.loadError")}{" "}
          <button onClick={() => void reload()}>{t("workplace.retry")}</button>
        </p>
      ) : loading ? (
        <p role="status">{t("workplace.loading")}</p>
      ) : data?.length ? (
        <ul className="hr-workdesk-list">
          {data.slice(0, 4).map((member) => (
            <li key={member.id}>
              <Users size={17} />
              <button onClick={onOpen}>{member.name}</button>
              <span>{t(`auth.role.${member.role}`)}</span>
            </li>
          ))}
        </ul>
      ) : (
        <button className="workdesk-text-button" onClick={onOpen}>
          {t("workplace.nextAction")}
          <ArrowUpRight size={14} />
        </button>
      )}
    </section>
  );
}
