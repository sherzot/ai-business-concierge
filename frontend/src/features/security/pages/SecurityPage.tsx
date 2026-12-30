import React from "react";
import { useAuthContext } from "../../auth/context/AuthContext";
import { useI18n } from "../../../app/providers/I18nProvider";
import { MfaPanel } from "../components/MfaPanel";
import { SupportAccessPanel } from "../components/SupportAccessPanel";
import { OwnershipPanel } from "../components/OwnershipPanel";
export function SecurityPage() {
  const { session, currentTenant } = useAuthContext();
  const { translate: t } = useI18n();
  if (!session || !currentTenant) return null;
  const role = currentTenant.role;
  // Remount on token, identity, tenant or role change: no private cross-scope cache.
  return <div key={`${session.user.id}:${session.access_token}:${currentTenant.id}:${role}`} className="space-y-5 p-4 sm:p-6">
    <h2 className="text-2xl font-semibold">{t("security.title")}</h2>
    <MfaPanel />
    {role === "super_admin" && <SupportAccessPanel requester />}
    {["leader", "company_admin"].includes(role) && <>
      <SupportAccessPanel tenantId={currentTenant.id} />
      <OwnershipPanel tenantId={currentTenant.id} />
    </>}
  </div>;
}
