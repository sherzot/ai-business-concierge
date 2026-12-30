import { afterEach, describe, expect, it, vi } from "vitest";
import { apiRequest } from "../../../shared/lib/apiClient";
vi.mock("../../../shared/lib/supabase", () => ({ supabase: { auth: { getSession: async () => ({ data: { session: { access_token: "synthetic", user: { id: "synthetic" } } } }) } } }));
afterEach(() => vi.unstubAllGlobals());
describe("privileged API error classification", () => {
  it.each([
    { error: { code: "MFA_STEP_UP_REQUIRED", message: "Step up" } },
    { meta: { errors: [{ code: "MFA_STEP_UP_REQUIRED", message: "Step up" }] } },
  ])("preserves status and code from both supported envelopes", async (body) => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status: 403 })));
    await expect(apiRequest("/ownership/review")).rejects.toMatchObject({ code: "MFA_STEP_UP_REQUIRED", status: 403 });
  });
});
