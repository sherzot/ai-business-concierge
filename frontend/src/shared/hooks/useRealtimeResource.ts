import { useEffect, useRef } from "react";
import { useAuthContext } from "../../features/auth/context/AuthContext";
import { apiRequest } from "../lib/apiClient";
import { supabase } from "../lib/supabase";

export type RealtimeResource = "inbox" | "tasks" | "notifications";
export function useRealtimeResource(
  resource: RealtimeResource,
  tenantId: string | undefined,
  onUpdate: () => void,
  onClear: () => void,
) {
  const { session, currentTenant } = useAuthContext();
  const update = useRef(onUpdate);
  update.current = onUpdate;
  const clear = useRef(onClear);
  clear.current = onClear;
  const token = session?.access_token, userId = session?.user.id;
  const selected = currentTenant?.id;
  useEffect(() => {
    let stopped = false,
      checking = false,
      queued = false,
      scope: string | undefined;
    let channel: ReturnType<typeof supabase.channel> | undefined;
    clear.current();
    if (
      !token || !userId || !tenantId || selected !== tenantId ||
      ["super_admin", "sub_admin"].includes(currentTenant?.role ?? "")
    ) return;
    const close = () => {
      if (channel) {
        void supabase.removeChannel(channel);
        channel = undefined;
      }
    };
    const check = async () => {
      if (stopped) return;
      if (checking) {
        queued = true;
        return;
      }
      checking = true;
      try {
        const access = await apiRequest<
          { tenantId: string; userId: string; scope: string }
        >("/realtime/access", { tenantId, signal: AbortSignal.timeout(5000) });
        if (stopped) return;
        if (access.tenantId !== tenantId || access.userId !== userId) {
          throw new Error("Access changed");
        }
        if (scope !== undefined && scope !== access.scope) {
          clear.current();
          close();
        }
        scope = access.scope;
        if (!channel) {
          // Never let an old async token update run after a newer effect.
          await supabase.realtime.setAuth(token);
          if (stopped) return;
          channel = supabase.channel(
            `refresh-${resource}-${crypto.randomUUID()}`,
          ).on("postgres_changes", {
            event: "*",
            schema: "public",
            table: "realtime_invalidations",
            filter: `user_id=eq.${userId}`,
          }, (payload) => {
            const hint: Record<string, unknown> | null =
              payload.new && typeof payload.new === "object"
                ? payload.new as Record<string, unknown>
                : null;
            if (
              !stopped && hint && hint.tenant_id === tenantId &&
              hint.user_id === userId && hint.resource === resource
            ) void check();
          }).subscribe((status) => {
            if (stopped) return;
            if (status === "SUBSCRIBED") void check();
            else clear.current();
          });
        }
        update.current();
      } catch {
        if (!stopped) {
          scope = undefined;
          clear.current();
          close();
        }
      } finally {
        checking = false;
        if (queued && !stopped) {
          queued = false;
          void check();
        }
      }
    };
    void check();
    // Membership/session revocation may produce no readable event. Polling also
    // recovers missed invalidations and stale cache after any reconnect.
    const interval = window.setInterval(() => void check(), 15000);
    const wake = () => {
      clear.current();
      void check();
    };
    window.addEventListener("online", wake);
    document.addEventListener("visibilitychange", wake);
    return () => {
      stopped = true;
      close();
      window.clearInterval(interval);
      window.removeEventListener("online", wake);
      document.removeEventListener("visibilitychange", wake);
      clear.current();
    };
  }, [token, userId, tenantId, selected, currentTenant?.role, resource]);
}
