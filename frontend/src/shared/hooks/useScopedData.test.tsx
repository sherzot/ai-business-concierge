import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useScopedData } from "./useScopedData";
const state = vi.hoisted(() => ({ token: "a" }));
vi.mock(
  "../../features/auth/context/AuthContext",
  () => ({
    useOptionalAuthContext: () => ({ session: { access_token: state.token } }),
  }),
);
const deferred = <T,>() => {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((r) => {
    resolve = r;
  });
  return { promise, resolve };
};
beforeEach(() => {
  state.token = "a";
});
describe("scoped cache", () => {
  it("rejects an old tenant request completing after a tenant switch", async () => {
    const old = deferred<string[]>();
    const loadA = () => old.promise;
    const loadB = vi.fn().mockResolvedValue(["new"]);
    const { result, rerender } = renderHook(
      ({ tenant, load }) => useScopedData<string[]>(tenant, [], load),
      { initialProps: { tenant: "a", load: loadA } },
    );
    rerender({ tenant: "b", load: loadB });
    expect(result.current.data).toEqual([]);
    await waitFor(() => expect(result.current.data).toEqual(["new"]));
    await act(async () => old.resolve(["private old"]));
    expect(result.current.data).toEqual(["new"]);
  });
  it("clears private data on any API failure", async () => {
    const load = vi.fn().mockResolvedValue(["private"]);
    const { result } = renderHook(() => useScopedData<string[]>("a", [], load));
    await waitFor(() => expect(result.current.data).toEqual(["private"]));
    load.mockRejectedValue(new Error("revoked"));
    await act(async () => result.current.reload());
    expect(result.current.data).toEqual([]);
    expect(result.current.error).toBeInstanceOf(Error);
  });
  it("clear invalidates an in-flight load", async () => {
    const pending = deferred<string[]>();
    const load = () => pending.promise;
    const { result } = renderHook(() => useScopedData<string[]>("a", [], load));
    act(() => result.current.clear());
    await act(async () => pending.resolve(["private"]));
    expect(result.current.data).toEqual([]);
  });
  it("old mutation cannot populate a new Auth session", async () => {
    const load = vi.fn().mockResolvedValue(["initial"]);
    const { result, rerender } = renderHook(() =>
      useScopedData<string[]>("a", [], load)
    );
    await waitFor(() => expect(result.current.data).toEqual(["initial"]));
    const oldSet = result.current.setData;
    state.token = "b";
    rerender();
    expect(result.current.data).toEqual([]);
    act(() => oldSet(["old mutation"]));
    expect(result.current.data).toEqual([]);
    await waitFor(() => expect(result.current.data).toEqual(["initial"]));
  });
  it("clear also invalidates a mutation result from the revoked scope", async () => {
    const load = vi.fn().mockResolvedValue(["private"]);
    const { result } = renderHook(() => useScopedData<string[]>("a", [], load));
    await waitFor(() => expect(result.current.data).toEqual(["private"]));
    const oldCommit = result.current.setData;
    act(() => result.current.clear());
    act(() => oldCommit(["late mutation"]));
    expect(result.current.data).toEqual([]);
  });
  it("last-started request wins out-of-order responses", async () => {
    const old = deferred<string[]>();
    const recent = deferred<string[]>();
    const load = vi.fn().mockReturnValueOnce(old.promise).mockReturnValueOnce(
      recent.promise,
    );
    const { result } = renderHook(() => useScopedData<string[]>("a", [], load));
    let refreshing: Promise<void>;
    act(() => {
      refreshing = result.current.reload();
    });
    await act(async () => {
      recent.resolve(["new"]);
      await refreshing;
    });
    await act(async () => old.resolve(["old"]));
    expect(result.current.data).toEqual(["new"]);
  });
});
