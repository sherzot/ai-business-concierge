import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowUpRight,
  Menu,
  X,
  ShieldCheck,
  FileText,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useI18n } from "../../../app/providers/I18nProvider";
import { useAuthContext } from "../../auth/context/AuthContext";
import { BrandLockup, BrandMark } from "../../../shared/components/BrandMark";
import { LocaleSelect } from "../../../shared/components/LocaleSelect";
import { ThemeToggle } from "../../../shared/components/ThemeToggle";
import { WorkplaceDemo } from "../components/WorkplaceDemo";
import { v3Content } from "../v3Content";
export function LandingPage() {
  const { locale, setLocale, translate: t } = useI18n();
  const { session, currentTenant } = useAuthContext();
  const copy = v3Content[locale];
  const [menu, setMenu] = useState(false);
  const reduced = useReducedMotion();
  const loginPath = session
    ? ["super_admin", "sub_admin"].includes(currentTenant?.role ?? "")
      ? "/admin"
      : "/app"
    : "/login";
  const anchors = ["product", "workspaces", "security"];
  return (
    <div className="workplace-landing">
      <a className="workplace-skip" href="#landing-main">
        {t("workplace.skip")}
      </a>
      <header className="v3-nav">
        <Link to="/" aria-label="AI Business Concierge">
          <BrandLockup compact />
        </Link>
        <nav className="v3-nav-links" aria-label={t("workplace.home")}>
          {copy.nav.map((label, i) => (
            <a href={`#${anchors[i]}`} key={label}>
              {label}
            </a>
          ))}
        </nav>
        <div className="v3-nav-actions">
          <LocaleSelect
            locale={locale}
            onLocaleChange={setLocale}
            variant="light"
          />
          <ThemeToggle />
          <Link className="v3-signin" to={loginPath}>
            {session ? copy.open : copy.login}
            <ArrowUpRight size={14} />
          </Link>
          <button
            className="v3-menu"
            aria-label={copy.menu}
            aria-expanded={menu}
            aria-controls="v3-mobile-menu"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
        {menu && (
          <nav
            id="v3-mobile-menu"
            className="v3-mobile-menu"
            aria-label={copy.menu}
          >
            {copy.nav.map((label, i) => (
              <a
                key={label}
                href={`#${anchors[i]}`}
                onClick={() => setMenu(false)}
              >
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>
      <main id="landing-main">
        <section className="v3-hero" id="product">
          <motion.p
            className="v3-masthead"
            aria-hidden="true"
            initial={{ y: reduced ? 0 : 16, opacity: reduced ? 1 : 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: reduced ? 0 : 0.55 }}
          >
            <span>AI</span> CONCIERGE<span className="v3-blue">.</span>
          </motion.p>
          <div className="v3-hero-grid">
            <div className="v3-hero-copy">
              <p className="v3-eyebrow">{copy.kicker}</p>
              <h1>{copy.heading}</h1>
              <p className="v3-intro">{copy.intro}</p>
              <div className="v3-cta-pair">
                <Link className="v3-button v3-primary" to="/contact">
                  {copy.demo}
                  <ArrowUpRight size={17} />
                </Link>
                <a className="v3-button" href="#role-demo">
                  {copy.preview}
                  <ArrowDown size={16} />
                </a>
              </div>
              <p className="v3-audience">{copy.audience}</p>
            </div>
            <WorkplaceDemo />
          </div>
        </section>
        <section className="v3-section v3-role-section" id="workspaces">
          <div>
            <p className="v3-eyebrow">{copy.roleKicker}</p>
            <h2>{copy.roleHeading}</h2>
            <p className="v3-body">{copy.roleBody}</p>
          </div>
          <div className="v3-role-list">
            {["leader", "hr", "accounting", "manager", "employee"].map(
              (role, i) => (
                <div key={role}>
                  <span className="v3-index">0{i + 1}</span>
                  <h3>{t(`workplace.role_${role}`)}</h3>
                  <p>{t(`workplace.desc_${role}`)}</p>
                </div>
              ),
            )}
            <p className="v3-footnote">{copy.roleNote}</p>
          </div>
        </section>
        <section className="v3-office">
          <div className="v3-office-copy">
            <p className="v3-eyebrow">{copy.officeKicker}</p>
            <h2>{copy.officeHeading}</h2>
            <p>{copy.officeBody}</p>
          </div>
          <div className="v3-editor" aria-label={copy.officeDoc}>
            <div className="v3-editor-toolbar">
              <span>
                <FileText size={16} />
                {t("workplace.documents")}
              </span>
              <span className="workplace-tag">{t("workplace.sample")}</span>
            </div>
            <div className="v3-editor-page">
              <p className="v3-editor-small">{t("workplace.demoCompany")}</p>
              <h3>{copy.officeDoc}</h3>
              <h4>{copy.officeSub}</h4>
              <p>{copy.officeText}</p>
              <div className="v3-editor-lines" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            </div>
            <div className="v3-editor-footer">
              <span>PDF / DOCX</span>
              <span>{t("workplace.available")}</span>
            </div>
          </div>
        </section>
        <section className="v3-section v3-status" id="capabilities">
          <div>
            <p className="v3-eyebrow">{copy.statusKicker}</p>
            <h2>{copy.statusHeading}</h2>
            <p className="v3-body">{copy.statusBody}</p>
          </div>
          <ul>
            {copy.capabilityNames.map((name, i) => (
              <li key={name}>
                <div>
                  <h3>{name}</h3>
                  <p>{copy.capabilityNotes[i]}</p>
                </div>
                <span
                  className={`workplace-tag ${i < 2 ? "tag-available" : i === 2 ? "tag-partial" : ""}`}
                >
                  {t(
                    `workplace.${i < 2 ? "available" : i === 2 ? "partial" : "planned"}`,
                  )}
                </span>
              </li>
            ))}
          </ul>
        </section>
        <section className="v3-security" id="security">
          <div>
            <ShieldCheck className="v3-security-icon" size={32} />
            <p className="v3-eyebrow">{copy.securityKicker}</p>
            <h2>{copy.securityHeading}</h2>
          </div>
          <div>
            {copy.securityItems.map(([heading, body]) => (
              <article key={heading}>
                <h3>{heading}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="v3-section v3-final">
          <h2>{copy.finalHeading}</h2>
          <div>
            <Link className="v3-button v3-primary" to="/contact">
              {copy.demo}
              <ArrowUpRight size={17} />
            </Link>
            <p>{copy.finalBody}</p>
          </div>
        </section>
      </main>
      <footer className="v3-footer">
        <Link to="/" aria-label="AI Business Concierge">
          <BrandMark className="h-9 w-9" />
        </Link>
        <p>{copy.footer}</p>
        <Link to="/contact">
          {copy.demo}
          <ArrowUpRight size={14} />
        </Link>
      </footer>
    </div>
  );
}
