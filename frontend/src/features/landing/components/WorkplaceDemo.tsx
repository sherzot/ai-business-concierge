import React, { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, FileText } from "lucide-react";
import { useI18n } from "../../../app/providers/I18nProvider";
import type { WorkplaceRole } from "../../workplace/roles";
const roles: WorkplaceRole[] = [
  "leader",
  "hr",
  "accounting",
  "manager",
  "employee",
];
// Public demonstration only. Never imported by authenticated reporting or API adapters.
const samples: Record<WorkplaceRole, [number, number, number]> = {
  leader: [24, 3, 18],
  hr: [7, 1, 12],
  accounting: [5, 1, 8],
  manager: [12, 2, 6],
  employee: [5, 2, 4],
};
export function WorkplaceDemo() {
  const { translate: t } = useI18n();
  const [role, setRole] = useState<WorkplaceRole>("leader");
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduced = useReducedMotion();
  return (
    <div className="workplace-demo" id="role-demo">
      <div className="demo-disclosure">
        <span className="demo-dot" />
        {t("workplace.sample")}
      </div>
      <div className="demo-workspace-heading">
        <div>
          <p>{t("workplace.demoCompany")}</p>
          <h2>{t(`workplace.title_${role}`)}</h2>
        </div>
        <span className="demo-avatar" aria-hidden="true">
          <FileText size={18} />
        </span>
      </div>
      <div
        className="demo-tabs"
        role="tablist"
        aria-label={t("workplace.demoScope")}
      >
        {roles.map((value, i) => (
          <button
            key={value}
            ref={(node) => {
              refs.current[i] = node;
            }}
            role="tab"
            id={`demo-tab-${value}`}
            aria-controls="demo-role-panel"
            aria-selected={role === value}
            tabIndex={role === value ? 0 : -1}
            onClick={() => setRole(value)}
            onKeyDown={(event) => {
              const index =
                event.key === "Home"
                  ? 0
                  : event.key === "End"
                    ? roles.length - 1
                    : event.key === "ArrowRight"
                      ? (i + 1) % roles.length
                      : event.key === "ArrowLeft"
                        ? (i + roles.length - 1) % roles.length
                        : -1;
              if (index >= 0) {
                event.preventDefault();
                setRole(roles[index]);
                refs.current[index]?.focus();
              }
            }}
          >
            {t(`workplace.role_${value}`)}
          </button>
        ))}
      </div>
      <AnimatePresence initial={false} mode="wait">
        <motion.div
          role="tabpanel"
          aria-labelledby={`demo-tab-${role}`}
          id="demo-role-panel"
          key={role}
          initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: reduced ? 1 : 0 }}
          transition={{ duration: reduced ? 0 : 0.16 }}
        >
          <div className="demo-metrics">
            {["active", "overdue", "documents"].map((key, i) => (
              <div key={key}>
                <strong>{samples[role][i]}</strong>
                <span>{t(`workplace.${key}`)}</span>
              </div>
            ))}
          </div>
          {role === "accounting" ? (
            <div className="demo-finance">
              <span className="workplace-tag">{t("workplace.planned")}</span>
              <p>{t("workplace.demoFinance")}</p>
            </div>
          ) : (
            <div className="demo-task-list">
              {[1, 2, 3].map((i) => (
                <div key={i}>
                  <span className="demo-task-marker" aria-hidden="true">
                    {i === 3 ? <Check size={13} /> : null}
                  </span>
                  <span>{t(`workplace.demoTask${i}`)}</span>
                  <small>
                    {t(
                      `workplace.${i === 1 ? "todo" : i === 2 ? "in_progress" : "review"}`,
                    )}
                  </small>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
      <p className="demo-explanation">{t("workplace.sampleDesc")}</p>
    </div>
  );
}
