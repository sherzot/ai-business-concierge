# AI Business Concierge — Business OS & Digital Workplace

> 2026-12-28 JST · Canonical target basic design (基本設計) **planned / not implemented**. Owner-confirmed product decisions: 50–200 xodimli SMB uchun native workplace, Telegram to'liq sunset, Finance A + ERP B, confidential tenant access uchun approved JIT + audit. Other designs are proposals.
> Current implementation and verification: [STATUS](STATUS.md); requirements IDs: [REQUIREMENTS](REQUIREMENTS.md); product scope: [SPEC](SPEC.md); next work: [PLAN](PLAN.md). Uzbek canonical; translated SPEC/REQUIREMENTS/PLAN/ROADMAP summarize scope. ADRs: [native workplace](adr/ADR-001-native-workplace.md), [privileged access](adr/ADR-002-privileged-access.md), [finance ERP](adr/ADR-003-finance-erp.md).
>
> This document does not authorize coding, migration, secret changes, data deletion or deployment. Existing React/TypeScript/Vite + Hono/Deno + Supabase and Netlify remain. No microservices or stack migration assumed. Country-specific accounting, exact role mappings and detailed implementation contracts remain review gates.

## 1. Target product: kompaniyaning yagona boshqaruv markazi

### 1.1 Business capabilities

| Domain | Asosiy imkoniyat | Boshqaruv qiymati |
|---|---|---|
| Company Command Center | Real KPI, cash, profit, overdue, approvals, risk | CEO biznes holatini bir qarashda biladi |
| Finance | Kirim/chiqim, receipts, accounts, AR/AP, budget vs actual, forecast | Moliyaviy holat va pul oqimini ishonchli nazorat |
| Payroll | Xodim compensation history, pay run, tasdiq, payslip, reconciliation | Maosh sifati va maxfiylik |
| Accounting & Tax (ERP B) | Chart of accounts, journal, closing, statutory requirements, integration | Auditga tayyor accounting va mahalliy reporting |
| HR | Employee lifecycle, dept, surveys, confidential cases, leave | Xodim va tashkiliy risk |
| Operations | Inbox, tasks, SLA, due dates, dependencies, approval, real-time | Ishlarning holati va javobgarligi |
| Sales/Support | Native CRM workspace, lead/deal va support signal | Sotuv va xizmat ko'rsatish samaradorligi |
| Docs & Compliance | Version, ACL, approval, expiration, internal RAG | Hujjat va compliance nazorati |
| Decision Management | Decision register, evidence, recommendation, owner, outcome | Qarorlarning sabab va natijasi yo'qolmaydi |
| Reports | Period reports, drilldown, trend, export, report history | Bir xil ishonchli business numbers |
| Platform Control | Tenant, subscription, uptime, support access, security, platform costs | SaaS egasiga to'liq platform nazorati |

### 1.2 Command Center: sahifalar

- Executive Overview: KPI, cash vs recognized revenue, gross/net profit (tasdiqlangan accounting basis), debt, payroll total, overdue tasks, pending approvals, decision outcomes, risk va data freshness.
- Finance: Overview / Transactions / Accounts / Receivables / Payables / Budgets / Cash-flow / Reconciliation / Reports.
- Payroll: Employee compensation (restricted) / Pay runs / Review and approval / Settlement / Payslips / History.
- Accounting (ERP B): Chart of accounts / Journals / Trial balance / Period close / Financial statements / statutory exports.
- Operations: Unified Inbox / Task board + list / Calendar / Approvals / Realtime activity.
- HR: Employees / Departments / Pulse / Confidential cases / Leave.
- Decisions: AI COO / Shadow CFO recommendations / Decision register / Outcomes.
- Settings: Company / Members / Roles & access / Integrations / Audit (scoped).
- Alohida Platform Admin workspace: Companies / Users / Subscriptions / Support sessions / Audit / Security / System health.

UI role bo'yicha moslashadi, lekin ekran yoki menu yashirish server authorization o'rnini bosa olmaydi. Ma'lumot yo'q bo'lsa 0 emas, «ma'lumot mavjud emas»; stale bo'lsa last_sync_at ko'rsatiladi. Barcha qamrab olingan sahifalarda UZ/RU, mavjud EN/JA lokalizatsiyasi saqlanadi.

## 2. Finance va Payroll design

### 2.1 Phase A — internal finance + accounting integration

Moliyaviy ma'lumot uchun bitta authoritative source siyosati. Har bir transaction manbasi (bank, manual entry, accounting connector, approved invoice/payroll) aniqlanadi. Bir transactionni bir nechta manbadan ikki marta hisoblash mumkin emas.

- Tenant-owned accounts: cash, bank, currency, opening balances.
- Transactions: income/expense/transfer/refund; category, cost center/dept, counterparty, currency, dates, reference, evidence, source id.
- Business objects: invoice, receivable, payable, settlement, split allocations, credit/refund, approval.
- State: draft → submitted → approved → posted → reconciled. Rejected va reversal alohida state/event.
- Posted recordni oddiy delete yoki overwrite qilmaslik; reversal/correction orqali. Posting idempotent. External import dedup va conflict review.
- Moliyaviy monetary fields: decimal fixed precision, currency-aware; float emas. Exchange rate uchun source/time.
- Revenue: tanlangan recognition basis va period bilan; cash receipt revenue bilan aynan bir narsa emas. Loan proceeds yoki internal transfer revenue emas.
- Expense: tanlangan accounting basisga ko'ra. Cash outflow har doim expense emas; masalan accountlar orasidagi transfer.
- Cash balance: opening + posted receipts − posted disbursements, account bo'yicha transfers bilan reconciled.
- Profit: recognized revenue − recognized costs, tax/other categories alohida; gross/operating/net KPI semanticasi finance specialist bilan belgilanadi.
- AR/AP aging: invoice due, open balance, past due, partial settlement. 
- Budget vs actual, forecast: assumptions, formula version, uncertainty band; actual va forecast alohida.
- Closing: period lock, authorized adjustment/reopen, audit.
- Accounting integration: external id, sync origin, last success, unmatched entries, reconciliation queue. Double postingni bloklash.

Phase A rasmiy accounting yoki soliq deklaratsiyasini avtomatik to'liq almashtirishni va'da qilmaydi. Accounting provider integratsiyasi va hisob siyosati owner + accountant bilan tasdiqlanadi.

### 2.2 Phase B — ERP accounting, Payroll, tax

- Chart of accounts; balanced journal entry/debit-credit invariant; subledger → general ledger mapping; period closing, trial balance, financial statements, opening balances va adjustments.
- Payroll subdomain: compensation effective dates, attendance/leave source, allowances, deductions, gross/net; pay period; pay run; review; approval; posted liability; settlement; payslip.
- Employee compensation update va payroll run approval alohida permission. Maker-checker: initiator o'z payroll runini tasdiqlamaydi.
- Individual salary va PII alohida ACL; team expense aggregate faqat ruxsatli rahbarlar va privacy threshold; xodim faqat o'z payslipini ko'radi.
- Tax calculation va statutory filing: jurisdiction, rule version/effective date, professional accountant validation, sample reconciled test fixtures. Uzbekistan/Japan yoki boshqa mamlakat qoidalari avtomatik umumlashtirilmaydi.
- Bank settlement: tizimdagi approval payment tasdiqlanganini anglatmaydi; payment status provider/bank dalili bilan reconciled. Actual fund transfer integratsiyasi alohida risk/go-live gate.
- ERP source-of-truth migration: Phase A recordsni tekshirilgan opening balances bilan migrate qilish; accounting connector bilan ledger authority conflictini hal qilish.

## 3. Roles, permissions va administration

### 3.1 Ikki alohida boshqaruv doirasi

**Platform Control Plane:** Super Admin SaaS egasi sifatida barcha tenant inventari, plan/billing, service health, integration health, platform usage/cost, security incident, audit va support access lifecycle'ni boshqaradi. Platform revenue — SaaS obuna daromadi; tenant revenue bilan aralashmasin.

**Tenant Data Plane:** Company Owner/Leader o'z kompaniyasining ruxsat etilgan business data va approval'larini boshqaradi. HR/accounting/department scope va confidential records qoidalari saqlanadi. Kompaniya egasining ko'rinishi ham qonuniy privacy va HR confidentiality siyosatiga muvofiq bo'ladi.

Super Admin cross-tenant metadata view uchun odatiy platform permission ishlatadi. Maxfiy finance, employee va doc content uchun: request reason + tenant/resource/action scope + tasdiq + MFA step-up + expiry + access audit. Default read-only, no silent impersonation. Break-glass faqat incident uchun, qisqa muddat, review va notification. Permanent all-tenant read/write yo'q. Sub Admin delegatsiya qilingan platform actionlargagina ega; Super Admin bilan teng emas.

### 3.2 Proposed canonical role catalog

Mavjud identifierlar bilan mos mapping owner reviewda tasdiqlanadi. Hozirgi leader/company_admin, accounting/accountant, department_head/manager nomlari semantikasi tekshiriladi; migratsiya hozir yo'q.

| Role | Data scope | Ruxsat | Cheklov |
|---|---|---|---|
| Platform Super Admin | Platform metadata; approved JIT tenant scope | Tenant lifecycle, platform policy, admin grant, incident | Default confidential tenant content/read/write yo'q; tenant payroll approver emas |
| Platform Sub Admin | Delegated platform scope | Support, tenant metadata, assigned ops | Super role grant yoki unlimited confidential access yo'q |
| Company Owner/Leader | Own company; policy-allowed confidential | Company KPI/reports, approvals, budgets, member authorization | No self-approval, no cross-tenant, protected HR details only by policy |
| HR | Own tenant, permitted HR records | Employee lifecycle, cases, surveys, compensation proposal | Ledger/bank account write va platform role grant yo'q; salary change faqat ruxsatli workflow |
| Accounting | Own tenant, finance/authorized payroll | Transactions, reconciliation, reports, prepare pay run | HR sensitive case yo'q; self-approve/post if separate checker required yo'q |
| Department Head | Own department | Team tasks, performance, scoped budget, approvals | Other departments, individual salary, bank/HR confidential records yo'q |
| Employee | Self / assigned / shared | Own tasks, own payslip, allowed docs, survey | Others' salary, finance ledger, member-role management yo'q |
| Auditor (optional) | Explicit tenant/resource/period read scope | Read approved reports/audit, controlled export | Mutations, secrets, unrestricted PII yo'q |
| AI service principal | Delegated actor/tenant/task scope | Allowed read/tools, draft/proposal, low-risk approved tasks | No privilege elevation, payroll posting, funds movement, deletion of audit |

### 3.3 Action matrix (proposed defaults)

R = read, C = create/prepare, A = approve independently, M = manage, — = denied. Conditional scope matritsaning majburiy qismi.

| Action/resource | Owner | HR | Accounting | Dept Head | Employee |
|---|---|---|---|---|---|
| Company finance KPI | R | — | R | R scoped budget | — |
| Transactions | R/A | — | R/C | C scoped request | C own expense request if enabled |
| Finance settings/close | M/A | — | C | — | — |
| Payroll pay run | R/A | C permitted HR input | R/C | — | — |
| Individual salary | R/A authorized | R/C authorized | R payroll-required | — | R own only |
| HR confidential case | R only policy-authorized | R/M assigned | — | R assigned if policy permits | R own case where allowed |
| Task | R/M own tenant | R/M scoped | R/M scoped | R/M dept | R/update assigned |
| Documents | R/M allowed ACL | R/M HR scope | R/M finance scope | R/M dept ACL | R assigned/shared |
| Member role grant | M limited hierarchy | C invitation/allowed grant | — | — | — |
| Audit / export | R scoped | R scoped | R scoped | R scoped | R self activity where needed |

Explicit permission examples: finance.transaction.read, finance.transaction.prepare, finance.transaction.approve, finance.transaction.post, payroll.compensation.read, payroll.run.prepare, payroll.run.approve, hr.case.read_confidential, audit.export, platform.support.grant. Policy = role grants + active tenant membership + action + ownership/department + field/classification + approval state + MFA/session context. Deny by default. Backend and Postgres constraints enforce invariants, not only react canAccess.

Grant rules: no role assignment beyond grant ceiling; hierarchy not simply numeric rank. Restrict role escalation, cross-scope reassignment, tenant switch. Revocation invalidates access and relevant caches/subscriptions. Time-bound access, reason, approver and audit required for privilege changes.

## 4. Real-time, business reports va AI decision workflows

### 4.1 Real-time target

- Existing Supabase Realtime remains. Task status, assignment, due date, comments, inbox, notification and approval changes publish only authorized tenant/resource events.
- Sensitive finance/payroll and HR: send minimal invalidation/event metadata to authorized user, then fetch via authorized API. No raw payroll amount or PII in broad channel payload.
- Commit first, events after commit; durable outbox/job for tasks whose delivery must not be lost. Idempotency, event_id, aggregate_version, ordering and retries; no Kafka/Kubernetes requirement at MVP.
- Reconnect → resubscribe or refetch; stale indicator; tenant switch and role revoke → unsubscribe and clear scoped query caches.
- Proposed objective, not current measurement: task event visible p95 within 2–5s in normal connection; dashboard freshness within 30–60s for internal committed events; external source sync by actual connector capability. Report shows as_of and last_sync.
- Historical state uses event/completed_at timestamps and snapshots, not creation date + current state.

### 4.2 Report contract

Metric catalog: metric_id, definition, source, data_owner, dimensions, currency, timezone, period_start/end, as_of, status, completeness, calculation_version. Distinguish zero / missing / stale / estimated / verified. Business Health Score dimensions independently available, weights versioned, missing dimension not fabricated. Cashflow risk requires actual financial source; HR risk requires privacy-safe HR evidence. Drill down to authorized evidence. Exports with access checks, redaction, expiration and access audit.

Executive daily, weekly, monthly reports; P&L/cash flow/AR/AP/payroll aggregate when relevant; task SLA, overdue trend, department performance, approval backlog, HR aggregate, audit. Reproducibility: snapshot source/version, immutable approved report and correction history.

### 4.3 AI + Decision Register

Flow: Signal → collect policy-scoped facts → AI classify/retrieve/compare → proposal (options, evidence, confidence, assumptions, risk) → human review/approval → assign task → monitor outcomes → post-review.

Decision record: tenant, issue, decision owner, proposal, alternatives, supporting fact IDs, decision, approver, risk, expected impact, KPI baseline, due date, linked task, result/outcome. Decision state: draft → under_review → approved/rejected → executing → closed/reviewed. Audit status transitions.

AI COO: overdue analysis, plan/priority, bottleneck, workload; Shadow CFO: verified financial figures, cashflow scenarios, anomalies, forecast, budget recommendations. Business logic and calculation tools deterministic. AI cannot invent figures, grant roles, disclose confidential data or approve its own recommendation. No autonomous payroll/fund transfer/termination/legal-tax filing. AI proposals cite tenant-scoped source and freshness. Prompt externalization, prompt version and AI interaction logs; feedback loop, prompt/injection isolation and tool allowlist. Same access rules for RAG embedding retrieval and tool results as normal API.

## 5. Security architecture — majburiy delivery gate

| Layer | Target control |
|---|---|
| Identity | Supabase Auth; verified token, session expiry/refresh, membership DB verification; privileged MFA/step-up; recovery and session revoke |
| Authorization | RBAC + department/ownership/object/field policy; default-deny; server-side each action; grant hierarchy, maker-checker |
| Database | RLS default deny; user-scoped JWT wherever practical; service-role only specific trusted server operations; tenant-scoped FKs and unique IDs; safe views/RPC execute grants |
| Realtime | Private/authorized events; scoped channels and payload; revocation/reconnect tests |
| Storage | Private buckets, tenant/path + document policy, short-lived signed URL, file type/size checks, upload scan as required, revoke access |
| Finance integrity | Idempotency, immutable posted records, balanced journal ERP B, reconciliation, period lock, separate authorization |
| Audit | Critical transition + audit atomic or reliably linked transactional mechanism; append-only restricted, access reason, before/after redacted diff, actor/action/target/time/trace_id; fail closed on high-risk writes |
| Secrets | No frontend service key, connector token encryption/secret storage, rotation, webhook signatures, no token/raw PII in log |
| AI | Delegated permissions, prompt injection defense, tenant/ACL retrieval, output schema validation, tool authorization, rate/cost quotas, no sensitive payload logging |
| API | Schema validation, uniform response, safe errors, tenant/user/action rate limit, replay protection, CORS policy, safe cache key |
| SDLC | CI tests/SAST/SCA/secret scans, review, dependency pinning, staging isolation and approvals |
| Operations | Alerts for access abuse, role change, unusual export, failed login, cost spikes; incident response, backup/restore drill, retention/deletion policy, disaster recovery |

Supabase RLS is essential but service-role credentials can bypass it without a user token. Therefore tenant_id filters by themselves are not proof of object-, function-, or field-level authorization. Reference: [Supabase RLS docs](https://supabase.com/docs/guides/database/postgres/row-level-security), [OWASP API Security Top 10](https://owasp.org/API-Security/editions/2023/en/0x11-t10/), [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/). Security scope includes direct PostgREST/storage/RPC/realtime routes, not only Hono.

Security acceptance must include cross-tenant tests with two companies, horizontal/vertical privilege checks, confidential fields and event leakage, role revocation, signed URLs, AI/RAG retrieval and no public keys/secrets in logs. Verify with synthetic fixtures in non-production under future approval. No new pentest here.

Suggested SLO targets for design review: availability 99.9%; internal typical API p95 < 500 ms excluding AI and connector calls; backup RPO ≤ 24h/RTO ≤ 4h MVP, tighter after finance volume and provider guarantees review. These are proposals, not measured guarantees. Define incident classification and escalation, audit retention, data residency/privacy and deletion by jurisdiction and contract, with owner + domain expert sign-off.

## 6. Proposed architecture / domain boundaries (not implementation)

Keep modular monolith; separate modules by data ownership and service interfaces. REST /v1 contract, trace_id, transactional use cases; frontend remains independent. Existing modules gradually converge to boundaries, no big-bang rewrite.

| Bounded context | Owned aggregates / entities | Integration boundary |
|---|---|---|
| Identity & Access | Tenant, Membership, Role, Permission, SupportAccessGrant | Authorization service, scoped actor context |
| Company | Department, Employee reference, Company settings | HR, Finance, Operations |
| Finance | Account, FinancialTransaction, Invoice, Settlement, Budget, Reconciliation, LedgerPeriod; B: JournalEntry | External accounting/bank adapters, Payroll |
| Payroll | CompensationVersion, PayRun, PayItem, Payslip | HR identity, Finance posting connector |
| HR | EmployeeProfile, HRCase, Survey, Leave | Private data policy, Payroll read projection |
| Operations | Task, InboxItem, Approval, Notification, Conversation, Announcement | Domain events, workflow |
| Documents | Document, Version, AccessGrant, DocChunk | Private storage, permission-aware retrieval |
| Decision & Analytics | Decision, Recommendation, MetricSnapshot, Report | Authorized read models/domain events |
| Platform Control | TenantPlan, Subscription, PlatformAdminAssignment, incident metadata | Separate platform context |
| Audit/AI/Integration | AuditEvent, AIInteraction, Connector, OutboxMessage | Cross-cutting ports, no domain authority over grants |

Invariants: same-tenant FK and reference existence; role scope enforced by backend; monetary decimal/currency; transition rules; no mutation of posted state without correction workflow; maker-checker; immutable audit; idempotent event and import; read model never source of monetary truth.

Proposed API examples, not existing endpoints:
- /v1/finance/accounts, /transactions, /receivables, /payables, /reports, /reconciliation
- /v1/payroll/runs, /runs/:id/submit, /runs/:id/approve, /runs/:id/settle, /payslips/me
- /v1/decisions, /decisions/:id/approve, /decisions/:id/outcome
- /v1/access/roles, /members/:id/grants, /approvals
- /v1/admin/support-access/requests, /grants/:id/revoke

Domain event names proposed: task.status_changed, transaction.posted, transaction.reversed, payroll.run_approved, payroll.settled, decision.approved, role.revoked, support_access.granted/revoked. Validate transaction consistency, event schema/version, tenant, trace, actors and redaction. No external broker unless operational load justifies it.

## 7. Digital Workplace, native interaction and Telegram sunset

### 7.1 Owner qarori

Telegram bot, Telegram kanal, Telegram chat, webhook va Telegram'ga tegishli barcha integratsiyalar mahsulotning maqsadli scope'idan chiqariladi. Telegram tashqi inbox connector sifatida ham saqlanmaydi. Kompaniya xodimlari, rahbarlari va administratorlari o'z kundalik ishlarini faqat AI Business Concierge'ning native web/mobile ish muhitida bajarishi kerak.

Telegram yordamida hal qilinishi rejalashtirilgan biznes ehtiyojlari bekor qilinmaydi: ular Role-Based Workspace, Unified Inbox, Team Messenger, AI Concierge, Tasks, Approvals, Docs, Notification Center va Reports orqali qoplanadi.

Bu qaror oldingi repo hujjatlaridagi Telegram qo'llab-quvvatlash rejasini **kelajak product scope'i nuqtayi nazaridan** almashtiradi. Tarixiy audit faktlari saqlanadi. Qolgan accounting, CRM, email yoki boshqa business integratsiyalari avtomatik bekor qilinmaydi: ular, zarur bo'lsa, native UI'ni to'ldiruvchi data connector bo'lib xizmat qiladi; xodimlar kundalik workflow uchun alohida ilovaga o'tishga majbur bo'lmasligi kerak.

### 7.2 Native capability mapping

| Eski Telegram maqsadi | Native yechim | Acceptance |
|---|---|---|
| Xodimlar bilan bog'lanish | Team Messenger, direct/thread/department conversations | Tenant va conversation membership scope |
| Xabar qabul qilish va AI classify | Native Unified Inbox | In-app messages va confirmed non-Telegram sources, classification va action extraction |
| AI bilan chat | Role-based AI Concierge | Delegated actor permission, scoped history, tool audit |
| Task yaratish va biriktirish | Task Management + AI Planner | Create/assign/status/acknowledge; actor va due date |
| Eslatma va notification | Notification Center + realtime; ixtiyoriy native browser/PWA push | Persisted unread state, preferences, reconnect/refetch |
| Tasdiqlash | Approval Center | Scoped maker-checker, audit, no self-approval where restricted |
| Hujjat yuborish va tasdiqlash | Docs Hub + editor | Private storage, document ACL, version, audit |
| HR/anonymous survey | HR Workspace | Confidential access; haqiqiy anonymity talablari |
| Kunlik summary va risk alertlari | Reports + Command Center | Verified metrics, as_of, actionable alerts |
| Kompaniya ichidagi e'lonlar | Native company/department announcements | Audience scope, read receipt where appropriate |
| Mobil ishlash | Responsive web, keyin PWA (alohida stage) | Tashqi messenjerga redirect va majburiy bot pairing yo'q |

### 7.3 Architecture va security

- Stack saqlanadi: React/Vite, Hono/Deno, Supabase Auth/Postgres/Realtime/Storage.
- Messenger, announcements va notifications uchun permission-scoped persistent records. Direct message, department channel va company-wide announcement aniq farqlanadi. AI faqat ruxsat qilingan suhbat va materialni o'qiydi.
- Notification va workflow events commitdan keyin; durable delivery zarur bo'lganda outbox/job, dedup, retry va trace propagation. Realtime payload minimal, authorized fetch, reconnect/refetch. Role revoke/tenant switch darhol local cache/channel scope'ni yangilaydi.
- In-app notification center canonical delivery tarixi. Browser push faqat opt-in; push yetkazilishi kafolatlanmaydi va lock screen'da sensitive ma'lumot chiqmasligi kerak. Native notification flow tashqi botga bog'liq bo'lmaydi.
- Private attachments, field-level access, audit redaction, tenant isolation, no broad confidential event.
- Landing public demo synthetic data bilan, real tenant data yoki maxfiy credential bilan emas. Implement qilinmagan feature roadmap/demo deb belgilanadi.

### 7.4 Landing va UX 3.0 requirements

Positioning: **One Company. One Platform. AI-Powered.**

- Public landing: Business Command Center, role-based interactive demo, Digital Office editorlari, team collaboration, operations/finance/payroll, AI COO/Shadow CFO, security, pricing/onboarding.
- Telegram branding, CTA, integration card, setup instructions, bot linking, Telegram channel promo va Telegram'ga majburiy redirect bo'lmaydi.
- Authenticated app: role-based work panel, native Messenger, Inbox, Notifications, Approvals, Calendar, Docs, Tasks, Reports.
- UZ/RU va mavjud boshqa lokalelar native workflow bilan muvofiqlashtiriladi.
- Joriy SPEC/ROADMAP/REQUIREMENTS bilan mos target UX; runtime STATUS alohida.

### 7.5 Future migration plan — hozir bajarilmaydi

1. **Planning inventory:** Telegram bilan bog'liq route, edge function, webhook, bot, cron/job, client components, i18n, configs/secrets, deployment/docs, tests, DB records va data dependenciesni read-only inventarizatsiya qilish. Hozirgi repo'da qaysi qismlar haqiqatda mavjudligi alohida tekshiriladi.
2. **Native use-case design:** har bir verified Telegram function uchun replacement, permission, failure fallback, retention, acceptance criteria.
3. **Native delivery gate:** task/AI/notification/approval/docs flows va mobile web/permission/realtime tests stagingda tasdiqlanadi; transition plan.
4. **Owner-approved decommission:** avval eski delivery'ni to'xtatish va native replacementni tasdiqlash, keyin Telegram endpoints/webhooks/jobs/configuration disable va token revoke/dependency cleanup. Backup/retention va rollback strategiyasi tasdiqlanadi.
5. **Cleanup:** active code, UI, config, API, setup, test va product docsdan Telegram dependency chiqarish. Data migrate/archive/retention qarori owner tasdig'i bilan; tarixiy audit yozuvlarini o'chirmaslik. Hech qanday source file, DB record yoki secret deletion hozir tasdiqlanmagan.
6. **Verification:** no enabled Telegram route/connector/job/secret reference, no Telegram CTA, role-based native flows end-to-end, access revocation va tenant isolation negative tests, no loss/double-send, CI + staging evidence; owner acceptance.


## 8. Workspaces and native editor design

Each role has its own **active work panel**, not only a dashboard: company owner (executive, decision, finance approval), HR (people cases/leave/compensation proposal), accounting (transactions, reconciliation, pay-run prepare), manager (department tasks/budget), employee (own tasks, messages, docs, own payslip), platform admin (metadata/control/support access), optional Sales Manager (assigned leads/deals/quotes/contracts) and Auditor (scoped read). AI delegated tools support each role, never elevate. Multiple roles do not imply unrestricted union of data; authorized actor/resource/field policies apply.

- Native Team Messenger: member-scoped direct/group/department conversations and company announcements, thread/comments, allowed attachments and search; tasks/approvals from messages. Persisted notification/read state and reminders, private authorized events, reconnect and tenant switch clear caches.
- Smart Document Editor: templates, writing/editing, save/version history, shared review/comment, approval, PDF/DOCX import/export, private ACL-aware search. Concurrency/conflict design before implementation.
- Smart Spreadsheet: typed cells/columns, filters, safe deterministic formulas, CSV/XLSX import/export and auditable versions. No arbitrary code execution; finance ledger/approved source, not spreadsheet, determines verified report numbers. Not a full Word/Excel clone.
- Report Builder, Calendar, Task/AI Planner, approval and workflow templates. Automation builder later with rules, validation, approval and audit. Native CRM pipeline, sales/support work from platform with approved non-Telegram data connectors as necessary.
- Landing UX 3.0: **Butun biznesingiz. Bitta platformada.** Hero synthetic Command Center with role demo (CEO/accounting/HR/manager/employee), workspace previews, Digital Office, real status by capability, finance/ERP planned labeling, AI COO/CFO, security, automation, approved pricing/contact/onboarding. No real tenant data in public demo, no Telegram branding/CTA/redirect. No unimplemented feature advertised as live.
- Auth app shell: warm/ink/Sher-blue, light/dark, responsive desktop 1440×900 reference and mobile, focus/keyboard/reduced motion, tenant/role switch, locale, notification center, query/reconnect error and empty/stale/unavailable states. UZ/RU and existing EN/JA. True data drilldown; no demo financial numbers in real tenant.
- Native workflows accessible on responsive web; PWA/push opt-in later. Public account setup email retained for verified identity; user performs business work in this system.

## 9. Traceability and planning gates

| R | Use case | Acceptance (future test) |
|---|---|---|
| R-023 | UC-WP-01 role work panel | TC-WP-01 authorized modules/actions only; denied direct request; tenant-switch clears data |
| R-024 | UC-COM-01 native message/announcement/notification | TC-COM-01 member-only conversation, delivery after commit, reconnect/revoke, no PII leakage |
| R-025 | UC-DOC-01 native docs/spreadsheet/workflow | TC-DOC-01 version/ACL/approval, safe formula and import, private export |
| R-026 | UC-FIN-01 approve/post/reconcile | TC-FIN-01 idempotent, transfer not income, correct historical figures and reversal |
| R-027 | UC-PAY-01 pay-run/ERP journal | TC-PAY-01 balanced journal, independent approval, confidential salary/payslip, settlement |
| R-028 | UC-DEC-01 decision with verified fact | TC-DEC-01 no fake KPI, evidence, human approval, tracked outcome, authorized tool |
| R-029 | UC-IAM-01 grant/revoke | TC-IAM-01 two tenants + role/field/object negative tests, expiry/MFA, audit |
| R-030 | UC-LAND-01 role demo | TC-LAND-01 synthetic isolation, responsive accessible UZ/RU/EN/JA, status honesty |
| R-031 | UC-SUN-01 native replacement and decommission | TC-SUN-01 no enabled Telegram route/connector/job, no loss/duplicate, no forced external app |

G0 approved product scope; G1 security, complete authorization matrix for each route/field/resource and threat model; G2 validated accounting/payroll specialist and reconciliation fixtures; G3 workflows/metrics/UX basic design; G4 detailed API/DB/RLS/event/internal use-case rules, test/rollback plan and explicit owner coding approval. Do not infer missing schema or country tax rules. Before real sensitive data, verify P0 data truth and permission/audit gaps using two-tenant synthetic staging fixtures. All financial, security and user flow targets here are design specifications, not confirmed production functionality. CI history is not new runtime evidence.

## 10. Open decisions / non-goals

Exact current role mapping and grant hierarchy, editor technology, accounting provider and country first, statutory rules, funds integration, retention/recovery and SLO, pricing, implementation batch sequencing and rollout approvals remain open. Full proprietary office suite clone, big-bang rewrite, autonomous legal/tax/payroll/fund actions and unapproved destructive migration are non-goals. No detailed security exploit findings in public design; validate controls in separately authorized environment.
