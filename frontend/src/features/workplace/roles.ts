export type WorkplaceRole =
  | "leader"
  | "hr"
  | "accounting"
  | "manager"
  | "employee";
export function workplaceRole(role: string): WorkplaceRole | null {
  if (["leader", "company_admin"].includes(role)) return "leader";
  if (["accounting", "accountant"].includes(role)) return "accounting";
  if (["manager", "department_head"].includes(role)) return "manager";
  if (role === "hr" || role === "employee") return role;
  return null;
}
export const workplaceActions: Record<
  WorkplaceRole,
  { module: string; permission: string; label: string }[]
> = {
  leader: [
    { module: "tasks", permission: "tasks", label: "nav.tasksTitle" },
    { module: "docs", permission: "docs", label: "nav.docsTitle" },
    { module: "hr", permission: "hr", label: "nav.hrEmployees" },
    { module: "reports", permission: "reports", label: "workplace.reports" },
  ],
  hr: [
    { module: "hr", permission: "hr", label: "nav.hrEmployees" },
    {
      module: "hr-add-employee",
      permission: "hr",
      label: "dashboard.actions.addEmployee",
    },
    { module: "docs", permission: "docs", label: "nav.docsTitle" },
    { module: "tasks", permission: "tasks", label: "nav.tasksTitle" },
  ],
  accounting: [
    { module: "docs", permission: "docs", label: "nav.docsTitle" },
    { module: "tasks", permission: "tasks", label: "nav.tasksTitle" },
    { module: "inbox", permission: "inbox", label: "workplace.inbox" },
  ],
  manager: [
    { module: "tasks", permission: "tasks", label: "nav.tasksTitle" },
    { module: "docs", permission: "docs", label: "nav.docsTitle" },
    { module: "inbox", permission: "inbox", label: "workplace.inbox" },
  ],
  employee: [
    { module: "tasks", permission: "tasks", label: "nav.tasksTitle" },
    { module: "docs", permission: "docs", label: "nav.docsTitle" },
    { module: "inbox", permission: "inbox", label: "workplace.inbox" },
  ],
};
export function adminNavigationAllowed(role: string | undefined, path: string) {
  const common = [
    "/admin",
    "/admin/companies",
    "/admin/health",
    "/admin/security",
  ];
  if (role === "sub_admin") return common.includes(path);
  return (
    role === "super_admin" &&
    [
      ...common,
      "/admin/contacts",
      "/admin/users",
      "/admin/audit",
      "/admin/knowledge-base",
    ].includes(path)
  );
}
