<div align="center">

# AI Business Concierge

**AI-native Business OS & Digital Workplace for SMBs (50–200 employees)**

[![Stack](https://img.shields.io/badge/stack-Supabase%20%2B%20React%20%2B%20Hono-4f46e5)](#technical-stack)
[![Status](https://img.shields.io/badge/status-Development%20%7C%20see%20STATUS.md-4f46e5)](docs/STATUS.md)
[![License](https://img.shields.io/badge/license-Proprietary-64748b)](#license)

[![CI](https://github.com/sherzot/ai-business-concierge/actions/workflows/ci.yml/badge.svg)](https://github.com/sherzot/ai-business-concierge/actions/workflows/ci.yml)

🇺🇿 [O'zbekcha](#-ozbekcha) · 🇷🇺 [Русский](#-русский) · 🇬🇧 [English](#-english) · 🇯🇵 [日本語](#-日本語)

</div>

---

## Current capabilities / Joriy imkoniyatlar

**Evidence:** [STATUS](docs/STATUS.md) · [Requirements](docs/REQUIREMENTS.md) · [Architecture](docs/ARCHITECTURE.md) · [CI](.github/workflows/ci.yml)

**Recorded baseline: 2026-08-22**, not a live production check. "Available" refers to the last recorded implementation/operational evidence; it is not a fresh guarantee.

| Capability | Recorded state | Boundary |
| --- | --- | --- |
| Auth, tenancy, RBAC and core web modules | Available / hardening ongoing | [Canonical status](docs/STATUS.md) |
| PDF/DOCX generation and private download | Available; AI polishing partial | [Architecture](docs/ARCHITECTURE.md) |
| AI Concierge / RAG and integrations | Partial | Provider and integration verification outstanding |
| Legacy Telegram bot | Partial / retirement planned | No further activation; complete native replacement and decommission R-031 |
| HR Candidate Analysis | Partial / API disabled | Canonical endpoint returns `501 NOT_IMPLEMENTED` |
| Billing (Click/Payme) and native CRM/Sales | Planned | [Requirements](docs/REQUIREMENTS.md) |

The multilingual sections below describe the product vision and available source/UI modules, **not proof every feature is operational**. Historic CI, staging and production findings are documented in [DEVLOG](docs/DEVLOG.md). No deployment or live smoke was performed in this README update.

**Architecture:** React/Vite → Supabase Edge Functions (Hono) → PostgreSQL/RLS, Auth, private Storage and Realtime. See [architecture](docs/ARCHITECTURE.md). The CI badge reflects configured workflow checks, not comprehensive live production acceptance.

---

## 🇺🇿 O'zbekcha

50–200 xodimli SMB uchun AI-native Business OS va Digital Workplace. Barcha xodimlar kundalik ishini role-based workspace ichida bajaradi. Telegram bot/kanal/guruh/webhook/API/connector to‘liq targetdan chiqarilgan. Native Messenger, Inbox, bildirishnoma, AI Concierge, Tasks, Approvals, Docs va Reports uning biznes vazifalarini qoplaydi. Boshqa zarur business data connectorlar alohida review bilan qolishi mumkin.

Finance A: haqiqiy ichki moliya, kirim/chiqim, hisoblar, qarzdorlik, budget/reconciliation, accounting integratsiyasi. Finance B: ERP ledger, payroll va mamlakatga xos soliq. SaaS billing alohida. Moliyaviy KPI faqat ishonchli manbadan; data yo‘q bo‘lsa not_available. AI COO/CFO dalilli taklif beradi; sensitive harakatlar inson tasdig‘i bilan.

Super Admin platformani to‘liq boshqaradi, lekin maxfiy tenant ma’lumotlariga faqat tasdiqlangan, auditlangan, vaqt/scope-cheklangan JIT ruxsat va MFA orqali (default read-only). Sub Admin delegatsiya qilingan vakolat; teng emas. Company Owner o‘z kompaniyasi; HR ruxsatli employee/case; Accountant moliya/payroll; Department Head o‘z bo‘limi; Employee self/assigned/shared; optional Sales/Auditor va actor-delegated AI. API/DB/storage/realtime action/object/field policy default-deny.

Role-based workspaces: native docs/editor, safe spreadsheet, report builder, collaboration/calendar/workflow/approvals, CRM va AI. Landing UX 3.0: interaktiv business command center va role demo (synthetic), truthful available/planned, native onboarding, UZ/RU/EN/JA, responsive/accessibility; Telegram CTA yo‘q. Word/Excel clone emas. Maqsadli dizayn, implementatsiya emas.

**Target / Planned — implementation evidence: [STATUS](docs/STATUS.md).**

- [SPEC](docs/SPEC.md) · [Requirements](docs/REQUIREMENTS.md) · [Roadmap](docs/ROADMAP.md) · [Plan](docs/PLAN.md)
- [Business OS design](docs/BUSINESS_OS_DESIGN.md) · [Docs index](docs/README.md) · [Deploy reference](docs/DEPLOY_SETUP.md)

---

## 🇷🇺 Русский

AI-native Business OS и Digital Workplace для SMB с 50–200 сотрудниками. Ежедневная работа — в собственных role-based рабочих пространствах. Telegram: бот, канал, группа, webhook, API и connector полностью исключены из цели; функции заменят внутренние Messenger, Inbox, уведомления, AI Concierge, Tasks, Approvals, Docs и Reports. Другие согласованные data connectors возможны.

Finance A: проверенные внутренние финансы, поступления/расходы, счета, дебиторка/кредиторка, бюджет, сверка и интеграция с бухгалтерией. Finance B: ERP ledger, payroll, налоги по юрисдикции. SaaS billing отдельно. Только проверенные KPI; неизвестное — not_available. AI COO/CFO предлагают действия по доказательствам; чувствительные действия — с одобрением человека.

Super Admin полностью управляет платформой; конфиденциальные данные арендатора доступны только по одобренному, аудируемому, ограниченному по времени и области JIT grant с MFA (по умолчанию read-only). Sub Admin имеет делегированные, не равные права. Owner — своя компания; HR — разрешённые employee/case; Accountant — финансы/payroll; Head — своё подразделение; Employee — свои/назначенные/доступные записи; опционально Sales/Auditor и AI с правами актора. Default-deny на уровне action/object/field/tenant в API/DB/storage/realtime.

Role-based workspaces: редактор документов, безопасные таблицы, отчёты, collaboration/calendar/workflow/approvals, CRM и AI. Landing UX 3.0: интерактивный командный центр и синтетическая role demo, честные available/planned, native onboarding, UZ/RU/EN/JA, адаптивность и доступность; без Telegram CTA. Не клон Office. Только целевой дизайн.

**Target / Planned — implementation evidence: [STATUS](docs/Russian/STATUS.md).**

- [SPEC](docs/Russian/SPEC.md) · [Requirements](docs/Russian/REQUIREMENTS.md) · [Roadmap](docs/Russian/ROADMAP.md) · [Plan](docs/Russian/PLAN.md)
- [Business OS design](docs/BUSINESS_OS_DESIGN.md) · [Docs index](docs/README.md) · [Deploy reference](docs/Russian/DEPLOY_SETUP.md)

---

## 🇬🇧 English

AI-native Business OS and Digital Workplace for SMBs with 50–200 employees. Daily work happens in role-based native workspaces. Telegram bot/channel/group/webhook/API/connector are entirely excluded from the target; native Messenger, Inbox, notifications, AI Concierge, Tasks, Approvals, Docs and Reports replace the business needs. Other approved data connectors may remain.

Finance A: verified internal finance, receipts/disbursements, accounts, receivables/payables, budget/reconciliation and accounting integration. Finance B: ERP ledger, payroll and jurisdiction-specific tax. SaaS billing is separate. Verified source or not_available, never invented KPIs. AI COO/CFO propose evidence-based actions; sensitive changes need human approval.

Super Admin fully controls platform metadata/operations, but confidential tenant access requires explicit approved, audited, time/scope-limited JIT grant and MFA (default read-only). Sub Admin is delegated, not equal. Company Owner: own company; HR: permitted employee/case; Accountant: finance/payroll; Department Head: own department; Employee: self/assigned/shared; optional Sales/Auditor and actor-delegated AI. Default-deny on action/object/field/tenant at API/DB/storage/realtime.

Role-based workspaces with native docs/editor, safe spreadsheet, reports, collaboration/calendar/workflow/approvals, CRM and AI. Landing UX 3.0: interactive command center + synthetic role demo, truthful available/planned, native onboarding, UZ/RU/EN/JA, responsive/accessibility; no Telegram CTA. Not an Office clone. Target design only.

**Target / Planned — implementation evidence: [STATUS](docs/English/STATUS.md).**

- [SPEC](docs/English/SPEC.md) · [Requirements](docs/English/REQUIREMENTS.md) · [Roadmap](docs/English/ROADMAP.md) · [Plan](docs/English/PLAN.md)
- [Business OS design](docs/BUSINESS_OS_DESIGN.md) · [Docs index](docs/README.md) · [Deploy reference](docs/English/DEPLOY_SETUP.md)

---

## 🇯🇵 日本語

50–200名のSMB向けAI-native Business OS / Digital Workplace。日常業務はロール別の自社ワークスペース内で実施。Telegramのbot/channel/group/webhook/API/connectorをすべて対象外にし、内製Messenger、Inbox、通知、AI Concierge、Tasks、Approvals、Docs、Reportsに置換する。他の業務データ連携は個別審査で残せる。

Finance A: 実データに基づく入出金、口座、債権債務、予算、照合、会計連携。Finance B: ERP仕訳、給与、国別税務。SaaS課金とは別。未取得データはnot_available、架空のKPIは禁止。AI COO/CFOは根拠付き提案のみ、機微な操作は人が承認する。

Super Adminはプラットフォーム全体を管理。ただし機密テナントデータへのアクセスは承認・監査・期限/範囲付きJIT grantとMFA（原則read-only）。Sub Adminは委任範囲のみで同等ではない。Ownerは自社、HRは許可された従業員/case、Accountantは財務/給与、Headは自部門、Employeeは本人/担当/共有、任意のSales/Auditorと委任されたAI。API/DB/storage/realtimeでaction/object/field/tenant単位default-deny。

ロール別ワークスペースに文書エディタ、安全な表計算、レポート、共同作業/予定/workflow/承認、CRM、AI。Landing UX 3.0はインタラクティブなcommand centerと合成データrole demo、available/plannedを明示、native onboarding、UZ/RU/EN/JA、レスポンシブ/アクセシビリティ。Telegram CTAなし。Officeの完全コピーではない。目標設計のみ。

**Target / Planned — implementation evidence: [STATUS](docs/日本語/STATUS.md).**

- [SPEC](docs/日本語/SPEC.md) · [Requirements](docs/日本語/REQUIREMENTS.md) · [Roadmap](docs/日本語/ROADMAP.md) · [Plan](docs/日本語/PLAN.md)
- [Business OS design](docs/BUSINESS_OS_DESIGN.md) · [Docs index](docs/README.md) · [Deploy reference](docs/日本語/DEPLOY_SETUP.md)

---

## Technical Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + TypeScript + Vite + Tailwind CSS + Radix UI + Recharts + Framer Motion |
| State | Zustand + native React hooks (no React Query yet) |
| Backend | Supabase Edge Functions (Deno) + Hono framework |
| Database | Supabase PostgreSQL + pgvector |
| Auth | Supabase Auth (multi-tenant, JWT) |
| AI (primary, 80%) | Claude Haiku 3.5 (`claude-3-5-haiku-20241022`) |
| AI (deep, 20%) | Claude Sonnet 4.5 (`claude-sonnet-4-5`) |
| Embeddings | OpenAI `text-embedding-3-small` (KB only) |
| Legacy Telegram | Existing grammY source; complete retirement planned (R-031); do not activate |
| Payments | Click API + Payme API (Phase 3) |
| Hosting | Netlify (frontend) + Supabase (backend) |
| Monitoring | Sentry |
| i18n | uz, ru, en, ja |

> **Stack note:** The project runs entirely on **Supabase + Hono (Deno)**. There is no Laravel, Express, NestJS, or Redis dependency. Earlier roadmap drafts mentioned Laravel as an aspirational target — that direction has been formally abandoned in favour of staying on Supabase Edge Functions.

## Project structure

```
ai-business-concierge/
├── docs/                       # Specification & guides
│   ├── CLAUDE.md
│   ├── SPEC.md
│   ├── PLAN.md
│   ├── CONNECTIONS.md
│   ├── BUSINESS_OS_DESIGN.md  # target design (planned)
│   ├── HR_CANDIDATE_ANALYSIS.md
│   ├── DEPLOY_SETUP.md
│   ├── REQUIREMENTS.md
│   └── ROADMAP.md
│
├── frontend/                   # React + Vite + Tailwind
│   └── src/
│       ├── app/                # Global config, providers, router, i18n
│       ├── features/           # Feature-based modules:
│       │   ├── auth/
│       │   ├── docs/
│       │   ├── hr/
│       │   │   └── candidates/  # HR Candidate Analysis frontend boundary
│       │   ├── inbox/
│       │   ├── integrations/
│       │   ├── notifications/
│       │   ├── reports/
│       │   ├── settings/
│       │   ├── tasks/
│       │   └── tenants/
│       ├── shared/             # Common UI, hooks, lib (apiClient, supabase, AI)
│       └── styles/             # globals.css, theme.css, theme-indigo-slate.css
│
├── supabase/
│   ├── migrations/             # PostgreSQL migrations (schema, RLS, hardening)
│   └── functions/
│       ├── server/             # Main Hono API (~1700 lines)
│       │   ├── index.ts
│       │   ├── middleware/     # auth.ts, tenant.ts
│       │   ├── routes/         # hr-candidate.ts, …
│       │   └── services/       # llm-router, knowledge-base, hr-candidate, usage-tracking
│       ├── telegram-bot/       # Legacy Phase 1 source; sunset planned, not active target
│       │   ├── index.ts        # Webhook entry point
│       │   ├── bot.ts          # Command + callback registration
│       │   ├── handlers/       # start, help, language, message, feedback
│       │   └── services/       # session.ts, maslahatchi.ts
│       ├── bright-api/         # Frontend gateway (re-exports server)
│       └── _shared/            # logging, helpers
│
└── resources/
    ├── prompts/                # AI prompts (uz/ru): ai_coo, shadow_cfo, inbox_classifier, …
    ├── knowledge-base/         # Tax, labour code Q&A (Phase 0.2)
    └── templates/              # Document templates (Phase 2)
```

## Modules in `frontend/src/features/`

| Module | Purpose |
|---|---|
| **auth** | Login, role, tenant context, `AuthContext`, `ProtectedLayout` |
| **docs** | Document list, search, detail view, indexing |
| **hr** | HR cases, surveys; `hr/candidates/` — Candidate upload/state/result boundary (`501` until provider wiring) |
| **inbox** | Unified inbox, filters, real-time updates |
| **integrations** | Legacy Telegram pending retirement; other connector settings |
| **notifications** | Task assignment notifications, dropdown |
| **reports** | Dashboard KPIs, report download, AI Audit |
| **settings** | Profile, language switcher |
| **tasks** | Board/list view, CRUD, assignee, acknowledge |
| **tenants** | Tenant switcher, tenant settings |

## Database tables (Phase 0 complete)

| Table | Purpose |
|---|---|
| `tenants`, `user_tenants` | Multi-tenant + role mapping |
| `tasks`, `notifications`, `inbox_items` | Existing modules |
| `documents`, `doc_chunks` | Docs Hub + search |
| `subscriptions`, `payments` | Billing (Phase 3) |
| `ai_conversations`, `ai_messages`, `ai_feedback` | AI chat history + feedback |
| `doc_templates`, `doc_generated` | Document generation (Phase 2) |
| `sales_bots`, `catalogs`, `orders` | Legacy schema reference; future native CRM design pending |
| `knowledge_base` | pgvector-backed RAG (Phase 0.2) |
| `usage_tracking` | Per-tenant per-day usage limits |
| `audit_logs`, `request_logs` | Observability |

Historical RLS migration evidence is recorded in STATUS; current policies and action/object/field authorization require scoped verification. Target controls: [Business OS design](docs/BUSINESS_OS_DESIGN.md).

## API endpoints (subset)

All endpoints under `/v1/*`, require tenant context (`X-Tenant-Id` header or JWT `tenant_id` claim):

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | Health check |
| GET | `/auth/me` | Current user |
| GET | `/dashboard` | Dashboard stats |
| GET, POST | `/inbox`, `/inbox/ingest` | Inbox + ingest |
| GET, POST, PATCH, DELETE | `/tasks`, `/tasks/:id` | Task CRUD |
| POST | `/tasks/:id/acknowledge` | Acknowledge task |
| GET, PATCH | `/notifications`, `/notifications/:id/read` | Notifications |
| POST | `/ai/chat` | AI chat (Claude + KB RAG) |
| POST | `/ai/feedback` | 👍/👎 feedback |
| GET | `/ai/tools` | Tool registry |
| GET, POST | `/docs`, `/docs/index`, `/docs/search` | Docs |
| GET, POST | `/hr/cases`, `/hr/surveys` | HR |
| POST | `/hr/candidates/analyze` | Candidate analysis (501 stub) |
| GET, POST | `/integrations`, `/integrations/:id` | Integrations |

Standard response envelope:

```json
{
  "data": { ... },
  "meta": { "success": true, "trace_id": "..." }
}
```

## Status and verification

The canonical [STATUS](docs/STATUS.md) is the last recorded snapshot (**2026-08-22**). See [DEVLOG](docs/DEVLOG.md) for historical checks and [PLAN](docs/PLAN.md) for current recorded next actions. This portfolio overview does not convert historical tests into current production guarantees.

Recorded blockers include legacy Telegram retirement (not rollout), HR Candidate Analysis `501`, and staging provider/deployment acceptance. These are **documented historical status**, not live findings from this README update.

## Local development

### Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

### Backend / remote deployment

Supabase migrations, project linking and Edge Function deployment affect a selected remote environment. They are **not** part of generic local quick start. Confirm environment ownership, migration review and explicit deployment approval using [DEPLOY_SETUP](docs/DEPLOY_SETUP.md) and [STATUS](docs/STATUS.md) before any remote operation.

Local frontend environment variables are described in `frontend/.env.example`; never commit credentials.

## Security note — `tenant_daily_stats` and `phase0_rls_health`

Both views are explicitly created with `with (security_invoker = true)` so RLS policies of the calling user apply, not the view owner's. See `supabase/migrations/20260429120000_security_hardening.sql`.

## Contributing

This repository is publicly visible and owner-maintained, with proprietary licensing. Repository owner: [@sherzot](https://github.com/sherzot).

## License

Proprietary. © 2026 Sher Musurmonov. All rights reserved.
