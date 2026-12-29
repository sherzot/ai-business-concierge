import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { useRealtimeResource } from "./useRealtimeResource";
const f = vi.hoisted(() => ({
  token: "token",
  role: "employee",
  access: vi.fn(),
  auth: vi.fn(),
  remove: vi.fn(),
  config: {} as Record<string, unknown>,
  event: undefined as undefined | ((p: unknown) => void),
  status: undefined as undefined | ((s: string) => void),
}));
vi.mock(
  "../../features/auth/context/AuthContext",
  () => ({
    useAuthContext: () => ({
      session: f.token ? { access_token: f.token, user: { id: "user" } } : null,
      currentTenant: { id: "tenant", role: f.role },
    }),
  }),
);
vi.mock(
  "../lib/apiClient",
  () => ({ apiRequest: (...args: unknown[]) => f.access(...args) }),
);
vi.mock(
  "../lib/supabase",
  () => ({
    supabase: {
      realtime: { setAuth: f.auth },
      removeChannel: f.remove,
      channel: () => {
        const channel = {
          on: (
            _type: unknown,
            config: Record<string, unknown>,
            event: (p: unknown) => void,
          ) => {
            f.config = config;
            f.event = event;
            return channel;
          },
          subscribe: (status: (s: string) => void) => {
            f.status = status;
            return channel;
          },
        };
        return channel;
      },
    },
  }),
);
beforeEach(() => {
  vi.useFakeTimers();
  vi.clearAllMocks();
  f.token = "token";
  f.role = "employee";
  f.event = undefined;
  f.status = undefined;
  f.access.mockResolvedValue({
    tenantId: "tenant",
    userId: "user",
    scope: "employee:Ops",
  });
  f.auth.mockResolvedValue(undefined);
});
afterEach(() => {
  vi.useRealTimers();
});
const settle = async () => {
  await act(async () => {
    await Promise.resolve();
    await Promise.resolve();
  });
};
it("subscribes only to minimal change hints after current access validation", async () => {
  const update = vi.fn(), clear = vi.fn();
  renderHook(() => useRealtimeResource("tasks", "tenant", update, clear));
  await settle();
  expect(f.config).toEqual({
    event: "*",
    schema: "public",
    table: "realtime_invalidations",
    filter: "user_id=eq.user",
  });
  expect(update).toHaveBeenCalled();
});
it("ignores foreign tenant, recipient and resource payloads", async () => {
  const update = vi.fn();
  renderHook(() => useRealtimeResource("tasks", "tenant", update, vi.fn()));
  await settle();
  update.mockClear();
  for (
    const fields of [
      { tenant_id: "other", user_id: "user", resource: "tasks" },
      { tenant_id: "tenant", user_id: "other", resource: "tasks" },
      { tenant_id: "tenant", user_id: "user", resource: "inbox" },
    ]
  ) f.event?.({ new: fields });
  f.event?.({ new: {} });
  f.event?.({ new: null });
  await settle();
  expect(update).not.toHaveBeenCalled();
});
it("reconnect validates access and reloads missed changes", async () => {
  const update = vi.fn(), clear = vi.fn();
  renderHook(() => useRealtimeResource("tasks", "tenant", update, clear));
  await settle();
  update.mockClear();
  act(() => f.status?.("CHANNEL_ERROR"));
  expect(clear).toHaveBeenCalled();
  act(() => f.status?.("SUBSCRIBED"));
  await settle();
  expect(update).toHaveBeenCalled();
});
it("polling removes channel and clears cached data on revocation", async () => {
  const clear = vi.fn();
  renderHook(() => useRealtimeResource("inbox", "tenant", vi.fn(), clear));
  await settle();
  f.access.mockRejectedValue(new Error("revoked"));
  await act(async () => vi.advanceTimersByTimeAsync(15000));
  expect(f.remove).toHaveBeenCalled();
  expect(clear.mock.calls.length).toBeGreaterThan(1);
});
it("role/department changes clear and rebuild the channel", async () => {
  const clear = vi.fn();
  renderHook(() => useRealtimeResource("tasks", "tenant", vi.fn(), clear));
  await settle();
  f.access.mockResolvedValue({
    tenantId: "tenant",
    userId: "user",
    scope: "manager:Finance",
  });
  await act(async () => vi.advanceTimersByTimeAsync(15000));
  expect(f.remove).toHaveBeenCalled();
  expect(clear.mock.calls.length).toBeGreaterThan(1);
});
it("logout closes channels and ignores callbacks retained by the old transport", async () => {
  const update = vi.fn();
  const { rerender } = renderHook(() =>
    useRealtimeResource("tasks", "tenant", update, vi.fn())
  );
  await settle();
  const old = f.event;
  f.token = "";
  rerender();
  update.mockClear();
  old?.({ new: { tenant_id: "tenant", user_id: "user", resource: "tasks" } });
  await settle();
  expect(f.remove).toHaveBeenCalled();
  expect(update).not.toHaveBeenCalled();
});
it("platform accounts never subscribe", async () => {
  f.role = "super_admin";
  renderHook(() => useRealtimeResource("tasks", "tenant", vi.fn(), vi.fn()));
  await settle();
  expect(f.access).not.toHaveBeenCalled();
});
it("auth/access requests completing after cleanup cannot create a channel", async () => {
  let resolve!: (value: unknown) => void;
  f.access.mockReturnValue(
    new Promise((r) => {
      resolve = r;
    }),
  );
  const { unmount } = renderHook(() =>
    useRealtimeResource("tasks", "tenant", vi.fn(), vi.fn())
  );
  unmount();
  resolve({ tenantId: "tenant", userId: "user", scope: "x" });
  await settle();
  expect(f.auth).not.toHaveBeenCalled();
});
