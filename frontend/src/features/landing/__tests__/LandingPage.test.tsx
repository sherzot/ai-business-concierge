import React from "react";
import { describe, it, expect, vi } from "vitest";
import {
  render,
  screen,
  fireEvent,
  within,
  waitFor,
} from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { LandingPage } from "../pages/LandingPage";
import { I18nProvider } from "../../../app/providers/I18nProvider";
import { v3Content } from "../v3Content";
const auth = vi.hoisted(() => ({
  session: null as unknown,
  currentTenant: null as unknown,
}));
vi.mock("../../auth/context/AuthContext", () => ({
  useAuthContext: () => auth,
}));
function show(locale = "uz") {
  localStorage.setItem("abc_locale", locale);
  return render(
    <MemoryRouter>
      <I18nProvider>
        <LandingPage />
      </I18nProvider>
    </MemoryRouter>,
  );
}
describe("native LP", () => {
  it.each(["uz", "en", "ru", "ja"] as const)(
    "renders truthful public content in %s",
    (locale) => {
      auth.session = null;
      auth.currentTenant = null;
      const { container } = show(locale);
      expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
        v3Content[locale].heading,
      );
      expect(
        screen.getAllByText(v3Content[locale].demo).length,
      ).toBeGreaterThan(1);
      expect(container.querySelector('a[href*="t.me"]')).toBeNull();
      expect(container.textContent).not.toMatch(/\$49|\$99|98%|300\+/);
    },
  );
  it("role demo is labelled synthetic and supports keyboard tabs without any network fetch", async () => {
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    try {
      show("en");
      expect(
        screen.getAllByText("Synthetic demo").length,
      ).toBeGreaterThanOrEqual(1);
      const list = screen.getByRole("tablist");
      const tabs = within(list).getAllByRole("tab");
      fireEvent.keyDown(tabs[0], { key: "ArrowRight" });
      expect(tabs[1]).toHaveAttribute("aria-selected", "true");
      expect(tabs[1]).toHaveFocus();
      await waitFor(() =>
        expect(screen.getByRole("tabpanel")).toHaveAttribute(
          "aria-labelledby",
          "demo-tab-hr",
        ),
      );
      fireEvent.click(screen.getByRole("tab", { name: "Accounting" }));
      await waitFor(() =>
        expect(screen.getByText(/Finance view is planned/)).toBeInTheDocument(),
      );
      expect(fetch).not.toHaveBeenCalled();
    } finally {
      vi.unstubAllGlobals();
    }
  });
  it("contact CTAs use native onboarding and future finance/office features are marked planned", () => {
    show("en");
    screen
      .getAllByRole("link", { name: /Request a demo/ })
      .forEach((link) => expect(link).toHaveAttribute("href", "/contact"));
    const finance = screen
      .getByRole("heading", { name: "Finance A" })
      .closest("li");
    expect(finance).toHaveTextContent("Planned");
    expect(
      screen.getByText(
        /Collaborative editing, versions and spreadsheets are planned/,
      ),
    ).toBeInTheDocument();
  });
  it("session-aware entry routes a platform operator to admin", () => {
    auth.session = { user: { id: "synthetic" } };
    auth.currentTenant = { role: "sub_admin" };
    show("en");
    expect(
      screen.getByRole("link", { name: /Open workspace/ }),
    ).toHaveAttribute("href", "/admin");
    auth.session = null;
    auth.currentTenant = null;
  });
  it("mobile navigation opens and closes after choosing a section", () => {
    show("en");
    const button = screen.getByRole("button", { name: "Open menu" });
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    const menu = screen.getByRole("navigation", { name: "Open menu" });
    fireEvent.click(within(menu).getByRole("link", { name: "Security" }));
    expect(button).toHaveAttribute("aria-expanded", "false");
  });
});
