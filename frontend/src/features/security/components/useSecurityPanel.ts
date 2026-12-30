import { useEffect, useRef, useState } from "react";
import type { ApiError } from "../../../shared/lib/apiClient";
export function useSecurityPanel() {
  const controller = useRef(new AbortController());
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const running = useRef(false);
  useEffect(() => {
    // StrictMode effect replay needs a fresh controller.
    controller.current = new AbortController();
    return () => controller.current.abort();
  }, []);
  async function run(action: (signal: AbortSignal) => Promise<void>) {
    if (running.current || controller.current.signal.aborted) return;
    running.current = true; setBusy(true); setError("");
    const signal = controller.current.signal;
    try { await action(signal); }
    catch (e) {
      if (!signal.aborted) setError((e as ApiError)?.code === "MFA_STEP_UP_REQUIRED" ? "security.mfaRequired" : "security.error");
    } finally {
      running.current = false;
      if (!signal.aborted) setBusy(false);
    }
  }
  return { run, busy, error };
}
