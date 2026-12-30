export type UserRole =
  | "super_admin"      // Platform metadata; confidential content requires approved JIT
  | "sub_admin"        // Companies/health read and own MFA; no tenant content grant
  | "company_admin"    // Kompaniya to'liq admin (billing, hr, ai, kb)
  | "leader"           // Kompaniya rahbari (company_admin alias, legacy)
  | "hr"               // Kadrlar bo'limi
  | "accounting"       // Buxgalteriya
  | "accountant"       // Existing backend accounting alias
  | "department_head"  // Bo'lim boshlig'i
  | "manager"          // Menejer (department_head alias)
  | "employee";        // Xodim (cheklangan kirish)

export type TenantAssignment = {
  id: string;
  name: string;
  plan: string;
  role: UserRole;
  fullName: string;
  permissions: string[];
};

export type AuthUser = {
  id: string;
  email: string | null;
};

export type AuthProfile = {
  user: AuthUser;
  tenants: TenantAssignment[];
  defaultTenant: TenantAssignment | null;
};
