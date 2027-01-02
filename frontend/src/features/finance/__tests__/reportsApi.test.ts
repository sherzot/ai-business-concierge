import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  downloadReport,
  generateReport,
  parseReport,
  reportPage,
} from "../api/reportsApi";
import { reportFixture } from "./reportsFixture";
const mocks = vi.hoisted(() => ({ api: vi.fn(), session: vi.fn() }));
vi.mock(
  "../../../shared/lib/apiClient",
  () => ({ apiRequest: (...args: unknown[]) => mocks.api(...args) }),
);
vi.mock(
  "../../../shared/lib/supabase",
  () => ({ supabase: { auth: { getSession: () => mocks.session() } } }),
);
const envelope = (data = reportFixture()) => ({
  contractVersion: "finance-reports-v1",
  tenantId: "a",
  data,
});
beforeEach(() => {
  vi.clearAllMocks();
  vi.unstubAllGlobals();
});
describe("finance report API", () => {
  it("uses the shared client-relative finance path without duplicating v1", async () => {
    mocks.api.mockResolvedValue(envelope());
    const signal = new AbortController().signal;
    await generateReport("a", "accounts", "2020-01-01", {}, signal);
    expect(mocks.api.mock.calls[0][0]).toMatch(/^\/finance\/reports\?/);
    await reportPage("a", reportFixture().reportId, 50, signal);
    expect(mocks.api.mock.calls[1][0]).toBe(
      "/finance/reports/" + reportFixture().reportId + "?offset=50",
    );
  });

  it("keeps exact cents beyond Number precision", () => {
    expect(parseReport(envelope(), "a").metrics[0].value).toBe(
      "1000000000000.01",
    );
  });
  it.each(["tenant", "version", "money", "rows", "metric"])(
    "fails closed on %s contract mismatch",
    (kind) => {
      const e = envelope();
      if (kind === "tenant") e.tenantId = "b";
      if (kind === "version") e.contractVersion = "wrong";
      if (kind === "money") e.data.rows[0].amount = "=1+1";
      if (kind === "rows") e.data.rows = Array(51).fill(e.data.rows[0]);
      if (kind === "metric") e.data.metrics[0].state = "unavailable";
      expect(() => parseReport(e, "a")).toThrow();
    },
  );
  it("binds generated report to requested source and month", async () => {
    mocks.api.mockResolvedValue(envelope());
    const c = new AbortController();
    expect(
      (await generateReport("a", "accounts", "2020-01-01", {}, c.signal)).kind,
    ).toBe("accounts");
    await expect(generateReport("a", "cash", "2020-01-01", {}, c.signal))
      .rejects.toThrow();
  });
  it("pages must belong to the same report run", async () => {
    mocks.api.mockResolvedValue(envelope());
    await expect(
      reportPage(
        "a",
        "44444444-4444-4444-8444-444444444444",
        50,
        new AbortController().signal,
      ),
    ).rejects.toThrow();
  });
  it("does not download after export authorization fails", async () => {
    mocks.api.mockRejectedValue(new Error("MFA_STEP_UP_REQUIRED"));
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    await expect(
      downloadReport("a", reportFixture(), new AbortController().signal),
    ).rejects.toThrow("MFA_STEP_UP_REQUIRED");
    expect(fetch).not.toHaveBeenCalled();
  });
  it("reauthorizes download with current session and tenant", async () => {
    const r = reportFixture();
    mocks.api.mockResolvedValue({
      contractVersion: "finance-reports-v1",
      tenantId: "a",
      data: { reportId: r.reportId, expiresAt: r.expiresAt },
    });
    mocks.session.mockResolvedValue({
      data: { session: { access_token: "current-token" } },
    });
    const fetch = vi.fn().mockResolvedValue(
      new Response("CSV", { headers: { "content-type": "text/csv" } }),
    );
    vi.stubGlobal("fetch", fetch);
    await downloadReport("a", r, new AbortController().signal);
    expect(fetch.mock.calls[0][0]).not.toContain("/v1/v1/");
    expect(fetch.mock.calls[0][0]).toContain("/v1/finance/reports/");
    expect(fetch.mock.calls[0][1].headers).toEqual({
      Authorization: "Bearer current-token",
      "X-Tenant-Id": "a",
    });
  });
});
