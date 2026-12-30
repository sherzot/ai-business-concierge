import React from "react";
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { SecurityPage } from "../pages/SecurityPage";
import { MfaPanel } from "../components/MfaPanel";
import { OwnershipPanel } from "../components/OwnershipPanel";
import { SupportAccessPanel } from "../components/SupportAccessPanel";
import { apiRequest } from "../../../shared/lib/apiClient";
import { supabase } from "../../../shared/lib/supabase";
import { securityTranslations } from "../../../app/securityTranslations";
const context = vi.hoisted(() => ({ session: { access_token: "session-a", user: { id: "actor-a" } }, currentTenant: { id: "tenant-a", role: "leader" } }));
vi.mock("../../auth/context/AuthContext", () => ({ useAuthContext: () => context }));
vi.mock("../../../app/providers/I18nProvider", () => ({ useI18n: () => ({ translate: (k: string) => k }) }));
vi.mock("../../../shared/lib/apiClient", () => ({ apiRequest: vi.fn() }));
vi.mock("../../../shared/lib/supabase", () => ({ supabase: { auth: { mfa: { listFactors: vi.fn(), enroll: vi.fn(), challengeAndVerify: vi.fn() } } } }));
const api = vi.mocked(apiRequest);
const mfa = vi.mocked(supabase.auth.mfa);
const grant = () => ({ id: "request-a", tenant_id: "tenant-a", resource_kind: "document", resource_id: "resource-a", requester_id: "actor-a", fields: ["title"], reason: "Synthetic troubleshooting", ttl_seconds: 900, status: "approved", created_at: new Date().toISOString(), expires_at: new Date(Date.now() + 60000).toISOString(), approved_by: "owner-a" });
beforeEach(() => {
  vi.resetAllMocks();
  context.session = { access_token: "session-a", user: { id: "actor-a" } };
  context.currentTenant = { id: "tenant-a", role: "leader" };
  mfa.listFactors.mockResolvedValue({ data: { all: [], totp: [], phone: [], webauthn: [] }, error: null });
  api.mockResolvedValue([]);
});
const jit = () => within(screen.getByRole("region", { name: "security.jit" }));
async function loadGrant() {
  api.mockResolvedValueOnce([grant()]);
  fireEvent.click(jit().getByText("security.load"));
  await screen.findByText("Synthetic troubleshooting");
}
describe("security role and scope boundaries", () => {
  it.each(["employee", "hr", "manager", "sub_admin"])("%s sees own MFA only", async (role) => {
    context.currentTenant.role = role;
    render(<SecurityPage />);
    expect(screen.getByText("security.mfa")).toBeInTheDocument();
    expect(screen.queryByText("security.jit")).toBeNull();
    expect(screen.queryByText("security.ownership")).toBeNull();
    await waitFor(() => expect(mfa.listFactors).toHaveBeenCalled());
  });
  it("tenant owner gets approval and ownership; super admin gets request only", async () => {
    const { rerender } = render(<SecurityPage />);
    expect(screen.getByText("security.ownership")).toBeInTheDocument();
    expect(screen.queryByText("security.request")).toBeNull();
    context.currentTenant.role = "super_admin";
    rerender(<SecurityPage />);
    expect(screen.getByText("security.request")).toBeInTheDocument();
    expect(screen.queryByText("security.ownership")).toBeNull();
    await waitFor(() => expect(mfa.listFactors).toHaveBeenCalled());
  });
  it("token and tenant switch cancel pending list and discard old response", async () => {
    let resolve: (data: unknown) => void = () => {};
    api.mockImplementationOnce(() => new Promise((r) => { resolve = r; }));
    const { rerender } = render(<SecurityPage />);
    fireEvent.click(jit().getByText("security.load"));
    const signal = api.mock.calls[0][1]?.signal;
    context.session.access_token = "session-b"; context.currentTenant.id = "tenant-b";
    rerender(<SecurityPage />);
    expect(signal?.aborted).toBe(true);
    await act(async () => resolve([grant()]));
    expect(screen.queryByText("Synthetic troubleshooting")).toBeNull();
  });
});
describe("MFA enrollment and step-up", () => {
  it("uses Auth enrollment and verification, hides secret after blur and clears code on failure", async () => {
    mfa.enroll.mockResolvedValue({ data: { id: "factor-new", type: "totp", totp: { qr_code: "data:image/svg+xml,synthetic", secret: "SYNTHETIC-SECRET", uri: "otpauth://synthetic" } }, error: null });
    mfa.challengeAndVerify.mockResolvedValue({ data: null, error: new Error("Private error") } as never);
    render(<MfaPanel />);
    const button = screen.getByText("security.enroll");
    await waitFor(() => expect(button).not.toBeDisabled());
    fireEvent.click(button);
    await screen.findByText("SYNTHETIC-SECRET");
    fireEvent.blur(window);
    expect(screen.queryByText("SYNTHETIC-SECRET")).toBeNull();
    fireEvent.change(screen.getByLabelText("security.code"), { target: { value: "123456" } });
    fireEvent.click(screen.getByText("security.verify"));
    await screen.findByText("security.mfaFailed");
    expect(mfa.challengeAndVerify).toHaveBeenCalledWith({ factorId: "factor-new", code: "123456" });
    expect(screen.getByLabelText("security.code")).toHaveValue("");
    expect(screen.queryByText("Private error")).toBeNull();
  });
  it("a delayed enrollment cannot redisplay its secret after blur", async () => {
    let resolve: (data: unknown) => void = () => {};
    mfa.enroll.mockImplementationOnce(() => new Promise((r) => { resolve = r; }) as never);
    render(<MfaPanel />);
    await waitFor(() => expect(screen.getByText("security.enroll")).not.toBeDisabled());
    fireEvent.click(screen.getByText("security.enroll")); fireEvent.blur(window);
    await act(async () => resolve({ data: {id: "pending-factor", type: "totp", totp: {qr_code: "data:image/svg+xml,synthetic",secret: "LATE-SECRET"}},error: null }));
    expect(screen.queryByText("LATE-SECRET")).toBeNull();
    expect(screen.getByLabelText("security.code")).toBeInTheDocument();
  });
  it("verifies an existing selected factor without creating or removing factors", async () => {
    mfa.listFactors.mockResolvedValue({ data: { all: [], totp: [{ id: "factor-existing", status: "verified", factor_type: "totp", created_at: "", updated_at: "" }], phone: [], webauthn: [] }, error: null });
    mfa.challengeAndVerify.mockResolvedValue({ data: {} as never, error: null });
    render(<MfaPanel />);
    await screen.findByLabelText("security.code");
    fireEvent.change(screen.getByLabelText("security.code"), { target: { value: "654321" } });
    fireEvent.click(screen.getByText("security.verify"));
    await screen.findByText("security.verified");
    expect(mfa.enroll).not.toHaveBeenCalled();
  });
});
describe("JIT action and confidential view", () => {
  it("shows step-up error, clears list, and never retries a mutation automatically", async () => {
    render(<SupportAccessPanel requester />);
    await loadGrant();
    api.mockRejectedValueOnce(Object.assign(new Error("private"), { code: "MFA_STEP_UP_REQUIRED" }));
    fireEvent.click(screen.getByText("security.revoke"));
    await screen.findByText("security.mfaRequired");
    expect(screen.queryByText("Synthetic troubleshooting")).toBeNull();
    expect(api).toHaveBeenCalledTimes(2);
  });
  it("hides a successful read on blur and every new read calls the server", async () => {
    render(<SupportAccessPanel requester />);
    await loadGrant();
    api.mockResolvedValueOnce({ title: "PRIVATE-PROJECTION" });
    fireEvent.click(screen.getByText("security.read"));
    await screen.findByText(/PRIVATE-PROJECTION/);
    fireEvent.blur(window);
    expect(screen.queryByText(/PRIVATE-PROJECTION/)).toBeNull();
    api.mockResolvedValueOnce({ title: "SECOND-PROJECTION" });
    fireEvent.click(screen.getByText("security.read"));
    await screen.findByText(/SECOND-PROJECTION/);
    expect(api).toHaveBeenCalledTimes(3);
  });
  it("a delayed read cannot reveal content after the view was hidden", async () => {
    render(<SupportAccessPanel requester />);
    await loadGrant();
    let resolve: (v: unknown) => void = () => {};
    api.mockImplementationOnce(() => new Promise((r) => { resolve = r; }));
    fireEvent.click(screen.getByText("security.read"));
    fireEvent.blur(window);
    await act(async () => resolve({ title: "LATE-PRIVATE" }));
    expect(screen.queryByText(/LATE-PRIVATE/)).toBeNull();
  });
  it("expired grants have no read or revoke control", async () => {
    api.mockResolvedValueOnce([{ ...grant(), expires_at: new Date(Date.now() - 1000).toISOString() }]);
    render(<SupportAccessPanel requester />);
    fireEvent.click(screen.getByText("security.load"));
    await screen.findByText(/security.expired/);
    expect(screen.queryByText("security.read")).toBeNull(); expect(screen.queryByText("security.revoke")).toBeNull();
  });
  it("view is removed after 15 seconds without extending the grant", async () => {
    render(<SupportAccessPanel requester />);
    await loadGrant();
    api.mockResolvedValueOnce({ title: "TIME-LIMITED" });
    fireEvent.click(screen.getByText("security.read"));
    await screen.findByText(/TIME-LIMITED/);
    vi.useFakeTimers({ toFake: ["Date"] });
    try { vi.setSystemTime(Date.now() + 16000);
      await waitFor(() => expect(screen.queryByText(/TIME-LIMITED/)).toBeNull(), { timeout: 2000 });
    } finally { vi.useRealTimers(); }
  });
});
describe("ownership review", () => {
  it("requires explicit member and confirmation and sends a single resource", async () => {
    api.mockResolvedValueOnce({ items: [{ id: "resource-a", created_at: "2026-12-30", department: null }], members: [{ user_id: "member-a", department: "Ops", role: "employee" }] });
    render(<OwnershipPanel tenantId="tenant-a" />);
    fireEvent.click(screen.getByText("security.load"));
    await screen.findByRole("radio"); fireEvent.click(screen.getByRole("radio"));
    const submit = screen.getByText("security.assign"); expect(submit).toBeDisabled();
    fireEvent.change(screen.getByLabelText("security.newOwner"), { target: { value: "member-a" } });
    expect(submit).toBeDisabled(); fireEvent.click(screen.getByLabelText("security.confirmOwner"));
    api.mockResolvedValueOnce({ id: "resource-a" }).mockResolvedValueOnce({ items: [], members: [] });
    fireEvent.click(submit);
    await screen.findByText("security.empty");
    expect(JSON.parse(api.mock.calls[1][1]?.body as string)).toEqual({ kind: "document", id: "resource-a", owner_id: "member-a", confirmed: true });
    expect(api.mock.calls[1][1]?.tenantId).toBe("tenant-a");
  });
  it("conflict clears the former review list instead of applying a guessed owner", async () => {
    api.mockResolvedValueOnce({ items: [{ id: "resource-a", created_at: "", department: null }], members: [{ user_id: "member-a", role: "employee", department: null }] });
    render(<OwnershipPanel tenantId="tenant-a" />); fireEvent.click(screen.getByText("security.load"));
    fireEvent.click(await screen.findByRole("radio"));
    fireEvent.change(screen.getByLabelText("security.newOwner"), { target: { value: "member-a" } }); fireEvent.click(screen.getByLabelText("security.confirmOwner"));
    api.mockRejectedValueOnce(Object.assign(new Error(), { status: 409, code: "OWNERSHIP_CONFLICT" }));
    fireEvent.click(screen.getByText("security.assign")); await screen.findByRole("alert");
    expect(screen.queryByRole("radio")).toBeNull(); expect(api).toHaveBeenCalledTimes(2);
  });
  it("all four locales contain the same nonempty security strings", () => {
    const keys = Object.keys(securityTranslations.uz).sort();
    for (const locale of ["en", "ru", "ja"] as const) {
      expect(Object.keys(securityTranslations[locale]).sort()).toEqual(keys);
      expect(Object.values(securityTranslations[locale]).every(Boolean)).toBe(true);
    }
  });
});
