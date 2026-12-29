import { useCallback, useEffect, useRef, useState } from "react";
import { useOptionalAuthContext } from "../../features/auth/context/AuthContext";

// A result belongs to one tenant + Auth token. Superseded requests and mutations
// cannot populate a new identity's view, even when they complete after cleanup.
export function useScopedData<T>(
  tenantId: string,
  initial: T,
  load: () => Promise<T>,
) {
  const auth = useOptionalAuthContext();
  const key = `${tenantId}:${auth?.session?.access_token ?? ""}`;
  const current = useRef(key);
  current.current = key;
  const empty = useRef(initial);
  const sequence = useRef(0);
  const [state, setState] = useState({
    key,
    data: initial,
    loading: true,
    error: null as unknown,
  });
  const clear = useCallback(() => {
    sequence.current++;
    setState({ key, data: empty.current, loading: false, error: null });
  }, [key]);
  const reload = useCallback(async () => {
    const request = ++sequence.current;
    setState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const data = await load();
      if (current.current === key && sequence.current === request) {
        setState({ key, data, loading: false, error: null });
      }
    } catch (error) {
      if (current.current === key && sequence.current === request) {
        setState({ key, data: empty.current, loading: false, error });
      }
    }
  }, [key, load]);
  useEffect(() => {
    void reload();
    return () => {
      sequence.current++;
    };
  }, [reload]);
  const writeGeneration = sequence.current;
  const setData = useCallback((update: T | ((prev: T) => T)) => {
    if (current.current !== key || sequence.current !== writeGeneration) return;
    setState((prev) => ({
      key,
      data: typeof update === "function"
        ? (update as (value: T) => T)(
          prev.key === key ? prev.data : empty.current,
        )
        : update,
      loading: false,
      error: null,
    }));
  }, [key, writeGeneration]);
  return {
    data: state.key === key ? state.data : empty.current,
    loading: state.key === key ? state.loading : true,
    error: state.key === key ? state.error : null,
    reload,
    clear,
    setData,
  };
}
