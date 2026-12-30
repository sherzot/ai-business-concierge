import React, { useEffect, useRef, useState } from "react";
import { useI18n } from "../../../app/providers/I18nProvider";
import { securityRequest, SUPPORT_FIELDS, type ResourceKind, type SupportRequest } from "../api/securityApi";
import { useSecurityPanel } from "./useSecurityPanel";
export function SupportAccessPanel({ tenantId, requester = false }: { tenantId?: string; requester?: boolean }) {
  const { translate: t } = useI18n();
  const { run, busy, error } = useSecurityPanel();
  const [requests, setRequests] = useState<SupportRequest[]>([]);
  const [view, setView] = useState<{ data: unknown; until: number } | null>(null);
  const viewGeneration = useRef(0);
  const [target, setTarget] = useState("");
  const [kind, setKind] = useState<ResourceKind>("document");
  const [resourceId, setResourceId] = useState("");
  const [fields, setFields] = useState<string[]>([]);
  const [reason, setReason] = useState("");
  const [ttl, setTtl] = useState(900);
  const [now, setNow] = useState(Date.now());
  const base = requester ? "/admin/support-access/requests" : "/support-access/requests";
  const listPath = requester ? base : `${base}?tenant_id=${encodeURIComponent(tenantId ?? "")}`;
  const clear = () => { viewGeneration.current++; setView(null); setRequests([]); };
  useEffect(() => {
    if (!view) return;
    const timer = setTimeout(() => setView(null), Math.max(0, view.until - Date.now()));
    return () => clearTimeout(timer);
  }, [view]);
  useEffect(() => {
    const hide = () => { viewGeneration.current++; setView(null); };
    const timer = setInterval(() => { setNow(Date.now()); setView((v) => v && v.until <= Date.now() ? null : v); }, 1000);
    window.addEventListener("blur", hide); window.addEventListener("offline", hide);
    document.addEventListener("visibilitychange", hide);
    return () => { clearInterval(timer); window.removeEventListener("blur", hide); window.removeEventListener("offline", hide); document.removeEventListener("visibilitychange", hide); };
  }, []);
  // A displayed projection is deliberately short-lived; every reopen reauthorizes and audits.
  const visible = view && view.until > now && view.until > Date.now();
  async function reload(signal: AbortSignal) {
    clear();
    const data = await securityRequest<SupportRequest[]>(listPath, signal, tenantId);
    if (!signal.aborted) setRequests(data);
  }
  function mutate(path: string, body: unknown) {
    clear();
    void run(async (signal) => { await securityRequest(path, signal, tenantId, body); if (!signal.aborted) await reload(signal); });
  }
  return <section className="space-y-4 border border-border p-4" aria-label={t("security.jit")}>
    <h3 className="font-semibold">{t("security.jit")}</h3>
    <p className="text-sm text-muted-foreground">{t("security.jitHelp")}</p>
    {error && <p role="alert">{t(error)}</p>}
    {requester && <form className="grid gap-3 sm:grid-cols-2" onSubmit={(e) => {
      e.preventDefault();
      mutate(base, { tenant_id: target.trim(), resource_kind: kind, resource_id: resourceId.trim(), fields, reason: reason.trim(), ttl_seconds: ttl });
      setReason("");
    }}>
      <label>{t("security.tenantId")}<input className="security-input" required value={target} onChange={(e) => setTarget(e.target.value)} /></label>
      <label>{t("security.kind")}<select className="security-input" value={kind} onChange={(e) => { setKind(e.target.value as ResourceKind); setFields([]); }}>{Object.keys(SUPPORT_FIELDS).map((k) => <option key={k} value={k}>{t(`security.${k}`)}</option>)}</select></label>
      <label>{t("security.resourceId")}<input className="security-input" required pattern="[0-9a-fA-F-]{36}" value={resourceId} onChange={(e) => setResourceId(e.target.value)} /></label>
      <label>{t("security.ttl")}<input className="security-input" type="number" min={60} max={1800} required value={ttl} onChange={(e) => setTtl(Number(e.target.value))} /></label>
      <fieldset className="sm:col-span-2"><legend>{t("security.fields")}</legend><div className="flex flex-wrap gap-3">{SUPPORT_FIELDS[kind].map((field) => <label key={field} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={fields.includes(field)} onChange={(e) => setFields((prev) => e.target.checked ? [...prev, field] : prev.filter((x) => x !== field))} />{field}</label>)}</div></fieldset>
      <label className="sm:col-span-2">{t("security.reason")}<textarea className="security-input" required minLength={10} maxLength={500} value={reason} onChange={(e) => setReason(e.target.value)} /></label>
      <button className="security-button" disabled={busy || !fields.length}>{t("security.request")}</button>
    </form>}
    <button className="security-button" disabled={busy} onClick={() => { void run(reload); }}>{t("security.load")}</button>
    <ul className="space-y-3">{requests.map((r) => {
      const expired = r.status === "expired" || (r.expires_at ? Date.parse(r.expires_at) <= now : r.status === "pending" && Date.parse(r.created_at) + 3600000 <= now);
      const active = !expired && ["pending", "approved"].includes(r.status);
      return <li key={r.id} className="space-y-2 border border-border p-3 break-words">
        <p className="font-medium">{t(`security.${expired ? "expired" : r.status}`)} · {t(`security.${r.resource_kind}`)}</p>
        <p>{r.tenant_id} / {r.resource_id}</p><p>{r.fields.join(", ")}</p><p className="whitespace-pre-wrap">{r.reason}</p>
        <p className="text-xs text-muted-foreground">{t("security.requester")}: {r.requester_id}<br />{t("security.expires")}: {r.expires_at ?? "—"}</p>
        <div className="flex flex-wrap gap-2">
          {!requester && active && r.status === "pending" && ["approve", "reject"].map((decision) => <button className="security-button" key={decision} disabled={busy} onClick={() => mutate(`${base}/${r.id}/decision`, { decision })}>{t(`security.${decision}`)}</button>)}
          {active && <button className="security-button" disabled={busy} onClick={() => mutate(`/support-access/requests/${r.id}/revoke`, {})}>{t("security.revoke")}</button>}
          {requester && active && r.status === "approved" && <button className="security-button" disabled={busy} onClick={() => {
            setView(null);
            const generation = ++viewGeneration.current;
            void run(async (signal) => {
              try {
                const data = await securityRequest(`${base}/${r.id}/resource`, signal);
                if (!signal.aborted && viewGeneration.current === generation && !document.hidden) setView({ data, until: Math.min(Date.now() + 15000, Date.parse(r.expires_at ?? "")) });
              } catch (e) { clear(); throw e; }
            });
          }}>{t("security.read")}</button>}
        </div>
      </li>;
    })}</ul>
    {visible && <div className="space-y-2"><p>{t("security.shortView")}</p><pre className="max-h-80 overflow-auto whitespace-pre-wrap break-all border border-border p-3">{JSON.stringify(view.data, null, 2)}</pre><button className="security-button" onClick={() => { viewGeneration.current++; setView(null); }}>{t("security.hide")}</button></div>}
  </section>;
}
