import React from "react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { ReportsWorkspace } from "../pages/ReportsWorkspace";
import { reportFixture } from "./reportsFixture";
const mocks = vi.hoisted(() => ({
  generate: vi.fn(),
  page: vi.fn(),
  download: vi.fn(),
}));
vi.mock("../api/reportsApi", () => ({
  reportKinds: [
    "accounts",
    "cash",
    "arap",
    "budget",
    "bank",
    "history",
    "queue",
  ],
  generateReport: (...args: unknown[]) => mocks.generate(...args),
  reportPage: (...args: unknown[]) => mocks.page(...args),
  downloadReport: (...args: unknown[]) => mocks.download(...args),
}));
vi.mock(
  "../../../app/providers/I18nProvider",
  () => ({ useI18n: () => ({ locale: "en", translate: (k: string) => k }) }),
);
vi.mock(
  "../../security/components/MfaPanel",
  () => ({ MfaPanel: () => <p>MFA panel</p> }),
);
beforeEach(() => {
  vi.clearAllMocks();
  mocks.generate.mockResolvedValue(reportFixture());
});
afterEach(cleanup);
it("shows source exact amounts, readiness and names without rendering IDs", async () => {
  render(<ReportsWorkspace tenantId="a" />);
  await screen.findByText("Operational reserve");
  expect(screen.getByText("financeReports.synthetic")).toBeInTheDocument();
  expect(screen.getAllByText(/1,000,000,000,000.01/).length).toBeGreaterThan(0);
  expect(document.body.textContent).not.toContain(
    reportFixture().rows[0].sourceId,
  );
});
it("missing metric is dash, not zero", async () => {
  const r = reportFixture();
  r.metrics[0] = {
    key: "balance",
    value: null,
    state: "unavailable",
    reason: "source_not_initialized",
  };
  r.rows = [];
  r.complete = false;
  mocks.generate.mockResolvedValue(r);
  render(<ReportsWorkspace tenantId="a" />);
  await screen.findByText("—");
  expect(screen.getByText("—")).toBeInTheDocument();
});
it("offline clears private report and details", async () => {
  render(<ReportsWorkspace tenantId="a" />);
  await screen.findByText("Operational reserve");
  fireEvent(window, new Event("offline"));
  expect(screen.queryByText("Operational reserve")).not.toBeInTheDocument();
  expect(screen.getByRole("alert")).toHaveTextContent("financeReports.stale");
});
it("failed refresh clears prior private amounts", async () => {
  render(<ReportsWorkspace tenantId="a" />);
  await screen.findByText("Operational reserve");
  mocks.generate.mockRejectedValue(new Error());
  fireEvent.click(screen.getByText("financeReports.refresh"));
  await screen.findByRole("alert");
  expect(screen.queryByText("Operational reserve")).not.toBeInTheDocument();
});
it("account drilldown applies account only to cash", async () => {
  render(<ReportsWorkspace tenantId="a" />);
  await screen.findByText("Operational reserve");
  fireEvent.click(screen.getByRole("button", { name: "financeReports.cash" }));
  await waitFor(() =>
    expect(mocks.generate.mock.calls.at(-1)?.[1]).toBe("cash")
  );
  expect(mocks.generate.mock.calls.at(-1)?.[3]).toEqual({
    accountId: reportFixture().rows[0].sourceId,
  });
});
it("exports require step-up and do not leave the old report visible on failure", async () => {
  mocks.download.mockRejectedValue(
    Object.assign(new Error(), { code: "MFA_STEP_UP_REQUIRED" }),
  );
  render(<ReportsWorkspace tenantId="a" />);
  await screen.findByText("Operational reserve");
  fireEvent.click(screen.getByText("financeReports.export"));
  expect(await screen.findByRole("alert")).toHaveTextContent(
    "financeReports.MFA_STEP_UP_REQUIRED",
  );
  expect(screen.queryByText("Operational reserve")).not.toBeInTheDocument();
});
it("late old-tenant response never renders after unmount", async () => {
  let resolve!: (v: unknown) => void;
  mocks.generate.mockReturnValueOnce(
    new Promise((r) => {
      resolve = r;
    }),
  );
  const view = render(<ReportsWorkspace tenantId="a" />);
  view.unmount();
  resolve(reportFixture());
  await Promise.resolve();
  expect(screen.queryByText("Operational reserve")).not.toBeInTheDocument();
});
it("compact dashboard excludes export and source table", async () => {
  render(<ReportsWorkspace tenantId="a" compact />);
  await screen.findByText("financeReports.synthetic");
  expect(screen.queryByText("Operational reserve")).not.toBeInTheDocument();
  expect(screen.queryByText("financeReports.export")).not.toBeInTheDocument();
});
