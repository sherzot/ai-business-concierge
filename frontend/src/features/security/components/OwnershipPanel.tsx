import React, { useState } from "react";
import { useI18n } from "../../../app/providers/I18nProvider";
import { securityRequest, type OwnershipKind, type OwnershipList } from "../api/securityApi";
import { useSecurityPanel } from "./useSecurityPanel";
export function OwnershipPanel({ tenantId }: { tenantId: string }) {
  const { translate: t } = useI18n();
  const { run, busy, error } = useSecurityPanel();
  const [kind, setKind] = useState<OwnershipKind>("document");
  const [data, setData] = useState<OwnershipList>({ items: [], members: [] });
  const [after, setAfter] = useState("");
  const [selected, setSelected] = useState("");
  const [owner, setOwner] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const reset = () => { setData({ items: [], members: [] }); setLoaded(false); setSelected(""); setOwner(""); setConfirmed(false); };
  async function load(signal: AbortSignal, cursor = after) {
    reset();
    const result = await securityRequest<OwnershipList>(`/ownership/review?kind=${kind}${cursor ? `&after=${encodeURIComponent(cursor)}` : ""}`, signal, tenantId);
    if (!signal.aborted) { setData(result); setLoaded(true); }
  }
  return <section className="space-y-3 border border-border p-4" aria-label={t("security.ownership")}>
    <h3 className="font-semibold">{t("security.ownership")}</h3>
    <p className="text-sm text-muted-foreground">{t("security.ownerHelp")}</p>
    {error && <p role="alert">{t(error)}</p>}
    <div className="flex flex-wrap items-end gap-3"><label>{t("security.kind")}<select className="security-input" disabled={busy} value={kind} onChange={(e) => { reset(); setAfter(""); setKind(e.target.value as OwnershipKind); }}>{["document", "task", "inbox"].map((k) => <option key={k} value={k}>{t(`security.${k}`)}</option>)}</select></label>
    <button className="security-button" disabled={busy} onClick={() => void run((s) => load(s))}>{t("security.load")}</button>
    {after && <button className="security-button" disabled={busy} onClick={() => { setAfter(""); void run((s) => load(s, "")); }}>{t("security.first")}</button>}</div>
    {loaded && !data.items.length && <p role="status">{t("security.empty")}</p>}
    {data.items.slice(0, 50).map((item) => <label key={item.id} className="flex items-start gap-2 break-all"><input type="radio" name="ownership-resource" checked={selected === item.id} onChange={() => { setSelected(item.id); setConfirmed(false); }} />{item.label} · {item.id} · {item.department ?? "—"} · {item.created_at}</label>)}
    {data.items.length > 50 && <button className="security-button" disabled={busy} onClick={() => { const cursor = data.items[49].id; setAfter(cursor); void run((s) => load(s, cursor)); }}>{t("security.next")}</button>}
    {selected && <form className="space-y-3" onSubmit={(e) => {
      e.preventDefault();
      const body = { kind, id: selected, owner_id: owner, confirmed };
      reset();
      void run(async (signal) => { await securityRequest("/ownership/review", signal, tenantId, body); if (!signal.aborted) await load(signal); });
    }}>
      <label>{t("security.newOwner")}<select className="security-input" required value={owner} onChange={(e) => { setOwner(e.target.value); setConfirmed(false); }}><option value="">—</option>{data.members.map((m) => <option key={m.user_id} value={m.user_id}>{m.user_id} · {m.role} · {m.department ?? "—"}</option>)}</select></label>
      <label className="flex items-start gap-2"><input type="checkbox" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} required />{t("security.confirmOwner")}</label>
      <button className="security-button" disabled={busy || !owner || !confirmed}>{t("security.assign")}</button>
    </form>}
  </section>;
}
