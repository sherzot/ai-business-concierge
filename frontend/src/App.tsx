import React, { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Inbox,
  CheckSquare,
  HeartPulse,
  FileText,
  Settings,
  Search,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  Building2,
  Menu,
  X,
  Plug,
  LogOut,
  Users,
  ClipboardList,
  Briefcase,
  BarChart3,
  Globe,
  HelpCircle,
  MoreHorizontal,
  Plus,
  UserPlus,
} from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useAuthContext } from "./features/auth/context/AuthContext";
import { useI18n } from "./app/providers/I18nProvider";
import { InboxPage } from "./features/inbox/pages/InboxPage";
import { ReportsPage } from "./features/reports/pages/ReportsPage";
import { AnalyticsPage } from "./features/reports/pages/AnalyticsPage";
import { DashboardPage } from "./features/reports/pages/DashboardPage";
import { FinancePage } from "./features/finance/pages/FinancePage";
import { financeRoleAllowed } from "./features/finance/api/financeApi";
import { RoleBasedDashboard } from "./features/reports/pages/RoleBasedDashboard";
import { TasksPage } from "./features/tasks/pages/TasksPage";
import { HrCasesPage } from "./features/hr/pages/HrCasesPage";
import { HrSurveysPage } from "./features/hr/pages/HrSurveysPage";
import { CandidateAnalysisPage } from "./features/hr/candidates/pages/CandidateAnalysisPage";
import { AddEmployeePage } from "./features/hr/pages/AddEmployeePage";
import { EmployeesPage } from "./features/hr/pages/EmployeesPage";
import { DocsPage } from "./features/docs/pages/DocsPage";
import { IntegrationsPage } from "./features/integrations/pages/IntegrationsPage";
import { SettingsPage } from "./features/settings/pages/SettingsPage";
import { SecurityPage } from "./features/security/pages/SecurityPage";
import { TenantSettingsPage } from "./features/tenants/pages/TenantSettingsPage";
import { EmployeeDetailPage } from "./features/hr/pages/EmployeeDetailPage";
import { AIChat } from "./shared/components/AIChat";
import { NotificationsDropdown } from "./features/notifications/components/NotificationsDropdown";
import { NotificationsPage } from "./features/notifications/pages/NotificationsPage";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./shared/ui/dropdown-menu";
import { LocaleSelect } from "./shared/components/LocaleSelect";
import { ThemeToggle } from "./shared/components/ThemeToggle";
import { CommandPalette } from "./shared/components/CommandPalette";
import { useTour, type TourStep } from "./shared/components/OnboardingTour";
import { BrandLockup } from "./shared/components/BrandMark";

const ROLE_KEYS: Record<string, string> = {
  leader: "auth.role.leader",
  company_admin: "auth.role.company_admin",
  accountant: "auth.role.accounting",
  manager: "auth.role.department_head",
  hr: "auth.role.hr",
  accounting: "auth.role.accounting",
  department_head: "auth.role.department_head",
  employee: "auth.role.employee",
};

const NAV_MAIN: { key: string; module: string; icon: React.ReactNode; permission: string }[] = [
  { key: "finance", module: "finance", icon: <BarChart3 size={20} />, permission: "finance" },
  { key: "inbox", module: "inbox", icon: <Inbox size={20} />, permission: "inbox" },
  { key: "tasks", module: "tasks", icon: <CheckSquare size={20} />, permission: "tasks" },
  { key: "docs", module: "docs", icon: <FileText size={20} />, permission: "docs" },
];

const NAV_HR: { key: string; module: string; icon: React.ReactNode; permission: string }[] = [
  { key: "hrEmployees", module: "hr", icon: <Users size={18} />, permission: "hr" },
  { key: "hrSurveys", module: "hr-surveys", icon: <ClipboardList size={18} />, permission: "hr" },
  { key: "hrIssues", module: "hr-cases", icon: <Briefcase size={18} />, permission: "hr" },
  { key: "hrCandidates", module: "hr-candidates", icon: <UserPlus size={18} />, permission: "hr" },
  { key: "hrAddEmployee", module: "hr-add-employee", icon: <Plus size={18} />, permission: "hr" },
  { key: "hrReports", module: "reports", icon: <BarChart3 size={18} />, permission: "hr" },
];

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const { translate, locale, setLocale } = useI18n();
  const {
    currentTenant,
    setCurrentTenant,
    profile,
    canAccess,
    logout,
  } = useAuthContext();
  const { startTour } = useTour();

  const DASHBOARD_TOUR: TourStep[] = [
    {
      target: "nav",
      title: "Asosiy menyu",
      content: "Bu yerda barcha modullar — Inbox, Vazifalar, Hujjatlar va HR. Navigatsiya tugmalarini bosing.",
      placement: "right",
    },
    {
      target: "[data-tour='search']",
      title: "Aqlli qidiruv",
      content: "Ism, email yoki hujjat bo'yicha qidiring. ⌘K bilan tez oching.",
      placement: "bottom",
    },
    {
      target: "[aria-label='Bildirishnomalar']",
      title: "Bildirishnomalar",
      content: "Yangi vazifalar, xodim o'zgarishlari va tizim xabarlari bu yerda ko'rinadi.",
      placement: "bottom",
    },
  ];
  const [activeModule, setActiveModule] = useState<string>("dashboard");
  const reducedMotion = useReducedMotion();
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string | null>(null);

  function navigate(module: string) {
    setActiveModule(module);
    setSelectedEmployeeId(null);
  }
  const [tenantDropdownOpen, setTenantDropdownOpen] = useState(false);
  const [hrExpanded, setHrExpanded] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const searchInputRef = React.useRef<HTMLInputElement>(null);
  const tenantRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (tenantRef.current && !tenantRef.current.contains(e.target as Node)) {
        setTenantDropdownOpen(false);
      }
    };
    if (tenantDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [tenantDropdownOpen]);

  // ── Keyboard shortcuts ───────────────────────────────────────────────────────
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const isMac = navigator.platform.toUpperCase().includes("MAC");
      const mod = isMac ? e.metaKey : e.ctrlKey;
      if (!mod) return;

      // Cmd/Ctrl+K — open command palette
      if (e.key === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }

      // Cmd/Ctrl+N — navigate to add-employee (HR section)
      if (e.key === "n" && canAccess("hr")) {
        e.preventDefault();
        setActiveModule("hr-add-employee");
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [canAccess]);

  const allowedMain = NAV_MAIN.filter((m) => canAccess(m.permission) && (m.module !== "finance" || financeRoleAllowed(currentTenant?.role)));
  const allowedHr = NAV_HR.filter((m) => canAccess(m.permission));
  const canAccessHr = canAccess("hr");
  const canAccessReports = canAccess("reports");
  const canAccessIntegrations = canAccess("integrations");

  useEffect(() => {
    const common = ["dashboard", "settings", "security", "notifications"];
    const allowed = common.includes(activeModule) ||
      allowedMain.some((m) => m.module === activeModule) ||
      allowedHr.some((m) => m.module === activeModule) ||
      (["hr-add-employee", "employee-detail"].includes(activeModule) && canAccessHr) ||
      (["reports", "analytics"].includes(activeModule) && canAccessReports) ||
      (activeModule === "integrations" && canAccessIntegrations) ||
      (activeModule === "company-profile" && ["leader", "company_admin"].includes(currentTenant?.role ?? ""));
    if (!allowed) setActiveModule("dashboard");
  }, [currentTenant?.id, currentTenant?.role, currentTenant?.permissions.join(","), activeModule]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) setIsSidebarOpen(false);
      else setIsSidebarOpen(true);
    };
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const renderContent = () => {
    if (!currentTenant) return null;
    const tenant = { id: currentTenant.id, name: currentTenant.name, plan: currentTenant.plan };
    switch (activeModule) {
      case "dashboard":
        return <RoleBasedDashboard tenant={tenant} onNavigate={setActiveModule} />;
      case "finance":
        return <FinancePage />;
      case "reports":
        return <ReportsPage tenant={tenant} />;
      case "analytics":
        return <AnalyticsPage tenant={tenant} />;
      case "inbox":
        return <InboxPage tenant={tenant} />;
      case "tasks":
        return <TasksPage tenant={tenant} />;
      case "hr":
        if (selectedEmployeeId) {
          return (
            <EmployeeDetailPage
              tenantId={tenant.id}
              userId={selectedEmployeeId}
              onBack={() => setSelectedEmployeeId(null)}
            />
          );
        }
        return (
          <EmployeesPage
            tenant={tenant}
            onAddEmployee={() => setActiveModule("hr-add-employee")}
            onViewEmployee={(id) => setSelectedEmployeeId(id)}
          />
        );
      case "hr-cases":
        return <HrCasesPage tenant={tenant} />;
      case "hr-surveys":
        return <HrSurveysPage />;
      case "hr-candidates":
        return <CandidateAnalysisPage />;
      case "hr-add-employee":
        return <AddEmployeePage tenant={tenant} />;
      case "docs":
        return <DocsPage tenant={tenant} />;
      case "integrations":
        return <IntegrationsPage tenant={tenant} />;
      case "settings":
        return <SettingsPage tenant={tenant} />;
      case "security":
        return <SecurityPage />;
      case "company-profile":
        return <TenantSettingsPage tenant={tenant} />;
      case "notifications":
        return <NotificationsPage tenantId={tenant.id} userId={profile?.user.id} />;
      default:
        return <DashboardPage tenant={tenant} />;
    }
  };

  if (!currentTenant) return null;

  const userName = currentTenant?.fullName?.split(" ")[0] ?? profile?.user?.email?.split("@")[0] ?? "User";

  return (
    <div className="product-workspace flex h-screen overflow-hidden font-sans text-foreground">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[248px] flex-col transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0",
          "border-r border-sidebar-border bg-background",
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Logo */}
        <div className="flex h-[76px] items-center border-b border-sidebar-border px-5">
          <BrandLockup />
        </div>

        {/* Tenant selector */}
        <div ref={tenantRef} className="relative px-4 py-4">
          <button
            onClick={() => setTenantDropdownOpen(!tenantDropdownOpen)}
            className="flex w-full items-center gap-3 border-y border-border bg-transparent px-0 py-3 text-left transition-colors hover:border-foreground"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-border bg-card">
              <Building2 size={18} className="text-muted-foreground" />
            </div>
            <div className="flex-1 text-left min-w-0">
              <p className="text-sm font-semibold text-foreground truncate">{currentTenant.name}</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="inline-flex items-center text-[10px] font-bold uppercase tracking-[0.12em] text-primary">
                  {translate(ROLE_KEYS[currentTenant.role] ?? "auth.role.employee")}
                </span>
              </div>
            </div>
            <ChevronDown size={16} className="text-muted-foreground shrink-0" />
          </button>
          {tenantDropdownOpen && profile?.tenants && (
            <div className="absolute left-4 right-4 z-50 mt-1 border border-border bg-popover py-1 shadow-md">
              {profile.tenants.length > 1 ? (
                profile.tenants
                  .filter((t) => t.id !== currentTenant.id)
                  .map((t) => (
                    <button
                      key={t.id}
                      onClick={() => {
                        setCurrentTenant(t);
                        setTenantDropdownOpen(false);
                      }}
                      className="w-full px-3 py-2 text-left text-sm text-popover-foreground hover:bg-secondary hover:text-foreground"
                    >
                      {t.name}
                    </button>
                  ))
              ) : (
                <div className="py-3 px-4 text-center text-sm text-muted-foreground">
                  {translate("nav.noOtherTenant")}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Main nav */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-4" data-tour="nav">
          <NavItem
            icon={<LayoutDashboard size={20} />}
            label={translate("workplace.home")}
            active={activeModule === "dashboard"}
            onClick={() => setActiveModule("dashboard")}
          />
          {allowedMain.map((m) => (
            <NavItem
              key={m.key}
              icon={m.icon}
              label={m.key === "finance" ? translate("finance.title") : m.key === "inbox" ? translate("nav.inboxShort") : m.key === "tasks" ? translate("nav.tasksTitle") : translate("nav.docsTitle")}
              active={activeModule === m.module}
              onClick={() => setActiveModule(m.module)}
            />
          ))}

          {/* HR collapsible */}
          {canAccessHr && (
            <div className="pt-2">
              <button
                onClick={() => setHrExpanded(!hrExpanded)}
                className="flex w-full items-center justify-between border-l border-transparent px-3 py-2.5 text-muted-foreground transition-colors hover:border-border hover:text-foreground"
              >
                <div className="flex items-center gap-3">
                  <HeartPulse size={18} />
                  <span className="text-sm font-medium">{translate("nav.hr")}</span>
                </div>
                {hrExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              {hrExpanded && (
                <div className="ml-4 mt-1 space-y-0.5 border-l border-border pl-3">
                  {allowedHr.map((m) => (
                    <NavItem
                      key={m.key}
                      icon={m.icon}
                      label={translate(`nav.${m.key}`)}
                      active={activeModule === m.module}
                      onClick={() => setActiveModule(m.module)}
                      indent
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {canAccessIntegrations && (
            <NavItem
              icon={<Plug size={20} />}
              label={translate("nav.integrations")}
              active={activeModule === "integrations"}
              onClick={() => setActiveModule("integrations")}
            />
          )}
        </nav>

        {/* Bottom: Settings + AI Status */}
        <div className="p-4 border-t border-sidebar-border space-y-2">
          {(currentTenant.role === "company_admin" || currentTenant.role === "leader") && (
            <NavItem
              icon={<Building2 size={20} />}
              label={translate("nav.companyProfile")}
              active={activeModule === "company-profile"}
              onClick={() => setActiveModule("company-profile")}
            />
          )}
          <NavItem
            icon={<Settings size={20} />}
            label={translate("nav.settings")}
            active={activeModule === "settings"}
            onClick={() => setActiveModule("settings")}
          />
          <NavItem
            icon={<Settings size={18} />}
            label={translate("security.title")}
            active={activeModule === "security"}
            onClick={() => setActiveModule("security")}
          />
          <p className="border-t border-sidebar-border px-3 py-4 text-[11px] leading-5 text-muted-foreground">{translate("workplace.capabilityTruth")}</p>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 flex flex-col min-w-0 bg-background relative">
        {/* Topbar */}
        <header className="z-20 flex h-[72px] items-center justify-between border-b border-border bg-background/90 px-4 backdrop-blur-xl lg:px-8">
          <div className="flex min-w-0 items-center gap-3 lg:gap-6">
            <button
              className="lg:hidden shrink-0 p-2 text-muted-foreground hover:bg-secondary rounded-lg"
              aria-label={translate("workplace.navigation")}
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            >
              <Menu size={20} />
            </button>
            <div className="hidden min-w-0 lg:block">
              <h2 className="text-base font-semibold tracking-[-0.02em] text-foreground">
                {activeModule === "dashboard" && translate("workplace.home")}
                {activeModule === "finance" && translate("finance.title")}
                {activeModule === "reports" && translate("nav.reports")}
                {activeModule === "inbox" && translate("nav.inbox")}
                {activeModule === "tasks" && translate("nav.tasksTitle")}
                {activeModule === "docs" && translate("nav.docsTitle")}
                {activeModule === "hr" && translate("nav.hr")}
                {activeModule === "hr-cases" && translate("nav.hrIssues")}
                {activeModule === "hr-surveys" && translate("nav.hrSurveys")}
                {activeModule === "integrations" && translate("nav.integrations")}
                {activeModule === "settings" && translate("nav.settings")}
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground">{translate("nav.welcome", { name: userName })}</p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <button
              data-tour="search"
              onClick={() => setPaletteOpen(true)}
              className="relative hidden w-72 cursor-pointer items-center gap-2 border-b border-border bg-transparent py-2 pl-8 pr-1 text-sm text-muted-foreground transition-colors hover:border-foreground md:flex"
            >
              <Search className="absolute left-0 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
              <span className="flex-1 text-left">{translate("nav.searchPlaceholder")}</span>
              <kbd className="border border-border bg-card px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">⌘K</kbd>
            </button>
            <ThemeToggle />
            <LocaleSelect variant="light" />
            {currentTenant && (
              <NotificationsDropdown tenantId={currentTenant.id} userId={profile?.user.id} onViewAll={() => setActiveModule("notifications")} />
            )}
            <button
              onClick={() => startTour(DASHBOARD_TOUR)}
              className="p-2 text-muted-foreground hover:bg-secondary rounded-full transition-colors"
              title={translate("nav.startTour")}
              aria-label={translate("nav.tour")}
            >
              <HelpCircle size={20} />
            </button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="relative p-2 text-muted-foreground hover:bg-secondary rounded-full transition-colors">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-medium text-sm">
                    {userName.charAt(0).toUpperCase()}
                  </div>
                  <span className="absolute top-1 right-1 w-2 h-2 bg-status-success rounded-full border-2 border-card" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setActiveModule("settings")}>
                  <Settings size={16} className="mr-2" />
                  {translate("nav.settings")}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => logout()}>
                  <LogOut size={16} className="mr-2" />
                  {translate("nav.logout")}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="p-2 text-muted-foreground hover:bg-secondary rounded-full transition-colors">
                  <MoreHorizontal size={20} />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setActiveModule("settings")}>
                  <Settings size={16} className="mr-2" />
                  {translate("nav.settings")}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => logout()}>
                  <LogOut size={16} className="mr-2" />
                  {translate("nav.logout")}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {currentTenant.id === "demo-business-visible-v1" && <div className="business-demo-banner" role="status">{translate("financeAccounts.demoNotice")}</div>}
        {/* Content */}
        <div className="flex-1 overflow-auto px-4 py-6 lg:px-8 lg:py-8">
          <motion.div
            key={activeModule}
            initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.3 }}
            className="mx-auto max-w-[1440px]"
          >
            {renderContent()}
          </motion.div>
        </div>

        {/* AI Chat toggle */}
        <div className="absolute bottom-6 right-6 z-40">
          <button
            onClick={() => setIsAIChatOpen(!isAIChatOpen)}
            aria-label={translate("dashboard.aiAnalysis")}
            aria-expanded={isAIChatOpen}
            className="flex items-center justify-center w-14 h-14 bg-primary hover:bg-[var(--brand-primary-hover)] text-primary-foreground rounded-full shadow-xl hover:shadow-2xl transition-all transform hover:scale-105 focus:ring-4 focus:ring-primary/25"
          >
            {isAIChatOpen ? <X size={24} /> : <MessageSquare size={24} />}
          </button>
        </div>

        <AnimatePresence>
          {isAIChatOpen && currentTenant && (
            <AIChat tenantId={currentTenant.id} onClose={() => setIsAIChatOpen(false)} />
          )}
        </AnimatePresence>
      </main>

      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/45 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* ⌘K Command Palette */}
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigate={(module) => {
          if (module.startsWith("employee-detail:")) {
            const id = module.replace("employee-detail:", "");
            setSelectedEmployeeId(id);
            setActiveModule("employee-detail");
          } else {
            navigate(module);
          }
        }}
        tenantId={currentTenant?.id}
        canAccess={canAccess}
      />
    </div>
  );
}

function NavItem({
  icon,
  label,
  active,
  badge,
  onClick,
  indent,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  badge?: number;
  onClick: () => void;
  indent?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "relative flex w-full items-center justify-between border-l px-3 py-2.5 text-sm font-medium transition-all duration-200",
        indent && "py-2",
        active
          ? "border-primary bg-transparent text-foreground"
          : "border-transparent text-muted-foreground hover:border-border hover:text-foreground"
      )}
    >
      <div className="flex items-center gap-3">
        {icon}
        <span>{label}</span>
      </div>
      {badge !== undefined && badge > 0 && (
        <span className="min-w-[20px] h-5 px-1.5 flex items-center justify-center text-xs font-bold bg-status-success text-white rounded-full">
          {badge > 99 ? "99+" : badge}
        </span>
      )}
    </button>
  );
}
