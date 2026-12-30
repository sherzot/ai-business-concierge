import { describe, it, expect } from "vitest";
import {
  workplaceRole,
  workplaceActions,
  adminNavigationAllowed,
} from "../roles";
import { workplaceTranslations } from "../../../app/workplaceTranslations";
describe("native role surfaces", () => {
  it.each([
    ["leader", "leader"],
    ["company_admin", "leader"],
    ["hr", "hr"],
    ["accounting", "accounting"],
    ["accountant", "accounting"],
    ["department_head", "manager"],
    ["manager", "manager"],
    ["employee", "employee"],
  ])("maps existing %s without creating a new grant", (role, expected) =>
    expect(workplaceRole(role)).toBe(expected),
  );
  it.each(["super_admin", "sub_admin", "unknown", ""])(
    "does not fall back %s to native employee access",
    (role) => expect(workplaceRole(role)).toBeNull(),
  );
  it("Sub Admin gets companies/health and own MFA; no support/audit/AI/contacts/users", () => {
    for (const route of [
      "/admin",
      "/admin/companies",
      "/admin/health",
      "/admin/security",
    ])
      expect(adminNavigationAllowed("sub_admin", route)).toBe(true);
    for (const route of [
      "/admin/audit",
      "/admin/contacts",
      "/admin/users",
      "/admin/knowledge-base",
      "/admin/ai-stats",
      "/admin/risk",
    ])
      expect(adminNavigationAllowed("sub_admin", route)).toBe(false);
  });
  it("closed AI/risk routes are absent even for Super Admin", () => {
    for (const route of ["/admin/ai-chat", "/admin/ai-stats", "/admin/risk"])
      expect(adminNavigationAllowed("super_admin", route)).toBe(false);
    expect(adminNavigationAllowed("super_admin", "/admin/audit")).toBe(true);
    expect(adminNavigationAllowed("employee", "/admin")).toBe(false);
  });
  it("four locale dictionaries contain matching nonempty keys", () => {
    const keys = Object.keys(workplaceTranslations.uz).sort();
    for (const locale of ["en", "ru", "ja"] as const) {
      expect(Object.keys(workplaceTranslations[locale]).sort()).toEqual(keys);
      expect(Object.values(workplaceTranslations[locale]).every(Boolean)).toBe(
        true,
      );
    }
    expect(workplaceActions.employee.some((a) => a.module === "hr")).toBe(
      false,
    );
  });
});
