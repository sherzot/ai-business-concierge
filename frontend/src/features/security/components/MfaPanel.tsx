import React, { useEffect, useRef, useState } from "react";
import { supabase } from "../../../shared/lib/supabase";
import { useI18n } from "../../../app/providers/I18nProvider";

export function MfaPanel({ helpText }: { helpText?: string } = {}) {
  const { translate: t } = useI18n();
  const [factors, setFactors] = useState<{ id: string; friendly_name?: string }[]>([]);
  const [factorId, setFactorId] = useState("");
  const [enrollment, setEnrollment] = useState<{ qr_code: string; secret: string } | null>(null);
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(true);
  const [message, setMessage] = useState("");
  const alive = useRef(true);
  const generation = useRef(0);
  useEffect(() => {
    alive.current = true;
    void supabase.auth.mfa.listFactors().then(({ data, error }) => {
      if (!alive.current) return;
      if (error) { setMessage("security.error"); return; }
      const verified = data.totp.filter((f) => f.status === "verified");
      setFactors(verified); setFactorId(verified[0]?.id ?? "");
    }).catch(() => { if (alive.current) setMessage("security.error"); })
      .finally(() => { if (alive.current) setBusy(false); });
    const clear = () => { generation.current++; setEnrollment(null); setCode(""); };
    window.addEventListener("blur", clear);
    return () => { alive.current = false; window.removeEventListener("blur", clear); };
  }, []);
  async function enroll() {
    const started = generation.current;
    setBusy(true); setMessage("");
    try {
      const { data, error } = await supabase.auth.mfa.enroll({ factorType: "totp", friendlyName: `Business Concierge ${new Date().toISOString()}` });
      if (!alive.current) return;
      if (error) throw error;
      setFactorId(data.id);
      if (started === generation.current) setEnrollment(data.totp);
    } catch { if (alive.current) setMessage("security.error"); }
    finally { if (alive.current) setBusy(false); }
  }
  async function verify(event: React.FormEvent) {
    event.preventDefault();
    if (!/^\d{6}$/.test(code) || !factorId) return;
    setBusy(true); setMessage("");
    try {
      const { error } = await supabase.auth.mfa.challengeAndVerify({ factorId, code });
      if (error) throw error;
      if (alive.current) { setEnrollment(null); setMessage("security.verified"); }
    } catch { if (alive.current) setMessage("security.mfaFailed"); }
    finally { if (alive.current) { setCode(""); setBusy(false); } }
  }
  return <section className="space-y-3 border border-border p-4" aria-label={t("security.mfa")}>
    <h3 className="font-semibold">{t("security.mfa")}</h3>
    <p className="text-sm text-muted-foreground">{helpText ?? t("security.mfaHelp")}</p>
    {message && <p role="status">{t(message)}</p>}
    {!factors.length && !enrollment && <button className="security-button" disabled={busy} onClick={() => void enroll()}>{t("security.enroll")}</button>}
    {enrollment && <div className="space-y-2">
      <p>{t("security.scan")}</p>
      {enrollment.qr_code.startsWith("data:image/svg+xml") && <img className="max-w-full bg-white" width="200" height="200" src={enrollment.qr_code} alt={t("security.qr")} />}
      <details><summary>{t("security.manualKey")}</summary><code className="break-all select-all">{enrollment.secret}</code></details>
    </div>}
    {factorId && <form className="flex flex-wrap items-end gap-3" onSubmit={(e) => void verify(e)}>
      {factors.length > 0 && <label>{t("security.factor")}<select className="security-input" value={factorId} onChange={(e) => setFactorId(e.target.value)}>{factors.map((f) => <option key={f.id} value={f.id}>{f.friendly_name || f.id}</option>)}</select></label>}
      <label>{t("security.code")}<input className="security-input" value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))} inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" required maxLength={6} /></label>
      <button className="security-button" disabled={busy || !/^\d{6}$/.test(code)}>{t("security.verify")}</button>
    </form>}
  </section>;
}
