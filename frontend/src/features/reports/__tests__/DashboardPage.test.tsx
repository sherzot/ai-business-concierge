import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { DashboardPage } from "../pages/DashboardPage";

vi.mock("../hooks/useDashboard", () => ({
  useDashboard: () => ({
    data: {
      stats: {
        healthScore: null,
        deptScores: null,
        insights: [],
      },
      inboxCount: 0,
      unreadInbox: 0,
      activeTasks: 0,
      overdueTasks: 0,
      docsReviewCount: 0,
      aiHandledCount: null,
      recentInbox: [],
      recentTasks: [],
    },
    loading: false,
    error: null,
    reload: vi.fn(),
  }),
}));

vi.mock("../../../app/providers/I18nProvider", () => ({
  useI18n: () => ({ translate: (key: string) => key }),
}));

describe("DashboardPage", () => {
  it("inverse biznes holati panelida theme background text tokenini ishlatmaydi", () => {
    render(<DashboardPage tenant={{ id: "tenant-1", name: "Test kompaniya" }} />);

    const heading = screen.getByRole("heading", { name: "dashboard.businessStatus" });
    const panel = heading.closest("section");

    expect(heading).toHaveClass("text-[var(--editorial-inverse-fg)]");
    expect(panel).not.toBeNull();
    expect(panel?.querySelector('[class*="text-background"]')).toBeNull();
    expect(panel?.querySelector("svg path")?.getAttribute("stroke")).toContain("--editorial-inverse-fg");
  });
});

it("does not render invented scores, comparisons or AI counts when sources are missing", () => {
  const {container} = render(<DashboardPage tenant={{id:"a",name:"Synthetic"}}/>);
  expect(screen.getAllByText("reports.unavailable").length).toBeGreaterThan(0);
  expect(container.textContent).not.toMatch(/78|72%|85%|90%|68%|12%|25%|5%|2 soat/);
  expect(screen.queryByText("reports.insight.cashRisk")).toBeNull();
});
