import { renderHook } from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";
import { RealtimeAuthSync } from "./RealtimeAuthSync";
const f = vi.hoisted(() => ({
  auth: vi.fn(),
  remove: vi.fn(),
  disconnect: vi.fn(),
}));
vi.mock(
  "../../shared/lib/supabase",
  () => ({
    supabase: {
      realtime: { setAuth: f.auth, disconnect: f.disconnect },
      removeAllChannels: f.remove,
    },
  }),
);
beforeEach(() => {
  vi.clearAllMocks();
  f.auth.mockResolvedValue(undefined);
  f.remove.mockResolvedValue([]);
});
it("logout removes every channel, disconnects and clears manual authentication", () => {
  const { rerender } = renderHook(
    ({ token }) =>
      RealtimeAuthSync({ session: token ? { access_token: token } : null }),
    { initialProps: { token: "old" } },
  );
  rerender({ token: "" });
  expect(f.remove).toHaveBeenCalledOnce();
  expect(f.disconnect).toHaveBeenCalledOnce();
  expect(f.auth).toHaveBeenLastCalledWith(null);
});
it("token refresh replaces the token without losing current channels", () => {
  const { rerender } = renderHook(
    ({ token }) => RealtimeAuthSync({ session: { access_token: token } }),
    { initialProps: { token: "old" } },
  );
  rerender({ token: "fresh" });
  expect(f.auth).toHaveBeenLastCalledWith("fresh");
  expect(f.remove).not.toHaveBeenCalled();
});
