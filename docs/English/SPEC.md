# SPEC.md — AI Business Concierge

> 2026-12-28 JST · Business OS — target product · **target / planned**; [STATUS](STATUS.md) = runtime. [BUSINESS_OS_DESIGN.md](../BUSINESS_OS_DESIGN.md); [ADR-001](../adr/ADR-001-native-workplace.md) · [ADR-002](../adr/ADR-002-privileged-access.md) · [ADR-003](../adr/ADR-003-finance-erp.md).

## 1. Business OS — target product

AI-native Business OS and Digital Workplace for SMBs with 50–200 employees. Daily work happens in role-based native workspaces. Telegram bot/channel/group/webhook/API/connector are entirely excluded from the target; native Messenger, Inbox, notifications, AI Concierge, Tasks, Approvals, Docs and Reports replace the business needs. Other approved data connectors may remain.

Finance A: verified internal finance, receipts/disbursements, accounts, receivables/payables, budget/reconciliation and accounting integration. Finance B: ERP ledger, payroll and jurisdiction-specific tax. SaaS billing is separate. Verified source or not_available, never invented KPIs. AI COO/CFO propose evidence-based actions; sensitive changes need human approval.

## 2. Roles & permissions

Super Admin fully controls platform metadata/operations, but confidential tenant access requires explicit approved, audited, time/scope-limited JIT grant and MFA (default read-only). Sub Admin is delegated, not equal. Company Owner: own company; HR: permitted employee/case; Accountant: finance/payroll; Department Head: own department; Employee: self/assigned/shared; optional Sales/Auditor and actor-delegated AI. Default-deny on action/object/field/tenant at API/DB/storage/realtime.

## 3. Native workplace / UX 3.0

Role-based workspaces with native docs/editor, safe spreadsheet, reports, collaboration/calendar/workflow/approvals, CRM and AI. Landing UX 3.0: interactive command center + synthetic role demo, truthful available/planned, native onboarding, UZ/RU/EN/JA, responsive/accessibility; no Telegram CTA. Not an Office clone. Target design only.

> Remaining sections are previous onboarding and technical reference; the decisions above and canonical design override conflicts. Pricing, API/schema, provider and quality values below are previous proposals, not verified runtime or approved new contracts.

## 4. TECHNICAL ARCHITECTURE

### 4.1 Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + TypeScript + Vite + Tailwind CSS + Radix UI |
| State | Zustand + React Query |
| Backend | Supabase Edge Functions (Deno) + Hono |
| Database | Supabase PostgreSQL + pgvector |
| Auth | Supabase Auth (multi-tenant) |
| AI (80%) | Claude Haiku 3.5 |
| AI (20%) | Claude Sonnet 4 |
| Document gen | pdf-lib + docx |
| Payments | Click API + Payme API |
| Hosting | Netlify + Supabase |
| Monitoring | Sentry |

### 4.2 LLM Router Logic

```typescript
function routeToLLM(query: string): LLMChoice {
  if (cache.has(query.normalized)) return cache.get(query);
  const complexity = classifyQuery(query);
  if (complexity === 'simple')   return { model: 'claude-haiku-3-5', maxTokens: 500 };
  if (complexity === 'document') return { model: 'claude-sonnet-4',  maxTokens: 2000 };
  if (complexity === 'analysis') return { model: 'claude-sonnet-4',  maxTokens: 1500 };
  return { model: 'claude-haiku-3-5', maxTokens: 800 };
}
```

---

## 5. QUALITY STANDARDS

| Criterion | Standard |
|---|---|
| AI accuracy | 95%+ for simple questions |
| Hallucination | 0% on price/date data |
| Response time | <3s (Haiku), <8s (Sonnet) |
| "I don't know" | Confidence <70% → disclaimer |

---

## 6. SaaS billing / monetization

SaaS billing R-003: Click/Payme and subscription lifecycle planned; new pricing/limits require owner review. No bot-based plans. Tenant finance separate R-026/R-027.

---

## 7. DATABASE SCHEMA

```sql
subscriptions, payments, ai_conversations, ai_messages, ai_feedback,
doc_templates, doc_generated, sales_bots, catalogs, orders, knowledge_base (pgvector), audit_log, usage_tracking
-- Historical inventory/proposal: not an approved schema; sales_bots legacy retirement review, not target.
```

---

## 8. API ENDPOINTS

| Group | Endpoints |
|---|---|
| AI | POST /v1/ai/chat, GET /v1/ai/conversations, POST /v1/ai/feedback |
| Documents | GET /v1/doc-templates, POST /v1/docs/generate |
| Billing | GET/POST /v1/billing/subscription, POST /v1/billing/webhook/click |
| Admin | GET /v1/admin/stats, GET /v1/admin/tenants |

---

## 9. SECURITY

Supabase Auth + JWT, RLS and per-resource policy must be verified, Supabase Vault (API keys), Zod validation, Rate limiting, CORS, Audit log, HTTPS.

---

## 10. LANGUAGES

| Language | Code | Usage |
|---|---|---|
| Uzbek (Latin) | `uz` | Primary language |
| Russian | `ru` | Second language |
| English | `en` | Dashboard, admin, docs |
| Japanese | `ja` | Native UI/Docs, verify actual coverage |

---

## 11. COMPANY REGISTRATION PROCESS

### 11.1 Receiving Inquiries

**Contact form fields:**
- Full name / responsible person name
- Company name
- Tax ID (optional)
- Phone *
- Email *
- Business type (IP / LLC / JSC / Other)
- Number of employees
- Main problem (optional)
- How did you hear about us

**Process:**
1. Form submitted → written to `contact_requests` table
2. Email + system notification to super_admin/sub_admin
3. Admin reviews in `/admin/contacts` → `contacted` → `invite_sent`
4. System sends **one-time invite URL** to company email (valid 48 hours)

### 11.2 Company Registration (Invite URL)

**Registration form:**
- Company: full name, legal form, tax ID, address, bank details
- Company Admin: name, position, phone, email, password

**After registration:**
1. Account created with `status: "pending_approval"`
2. Admin approves → company gets email "Your account is approved!"
3. If rejected → company gets email + reason

### 11.3 Account Statuses

```
contact_request → invite_sent → pending_approval → active → suspended / blocked
```

| Status | Meaning |
|---|---|
| `contact_request` | Form submitted |
| `invite_sent` | Invite URL sent |
| `pending_approval` | Registered, waiting for approval |
| `active` | Active, full access |
| `suspended` | Payment failed (3-day grace) |
| `blocked` | Blocked by admin |

---

## 12. EMPLOYEE ACCOUNT CREATION PROCESS

### 12.1 HR Creates Account

**New employee form:**
- Personal: name, date of birth, gender, passport, JSHSHIR, phone, email, address
- Work: position, department, role, hire date, salary, work type
- Additional: blood type (optional), emergency contact

### 12.2 Automatic Process

```
1. HR submits form
2. System creates account (status: "password_pending")
3. Sends password setup URL to employee email (valid 24 hours)
4. Warning to HR: "Call the employee immediately"
5. Employee sets password
6. Warning to HR: "Waiting for your approval"
7. HR approves → employee gets email "Your account is approved!"
```

### 12.3 Employee Account Statuses

```
password_pending → password_set → active → blocked
```

| Status | Meaning |
|---|---|
| `password_pending` | HR created, employee hasn't set password |
| `password_set` | Password set, waiting for HR approval |
| `active` | HR approved, full access |
| `blocked` | Blocked by HR or company_admin |

---

## 13. LOGIN AND AUTH PAGES

### 13.1 Login Page

```
- Email and password login
- "Forgot password" link
- Status messages (pending/suspended/blocked)
- "Haven't registered your company?" → contact form
- Language selector (uz/ru/en/ja)
```

### 13.2 Password Reset

```
/login → "Forgot password"
→ /forgot-password → Enter email
→ Reset URL sent to email (valid 15 minutes)
→ /reset-password?token=... → New password
→ /login + "Password updated"
```

### 13.3 Contact Page (`/contact`)

```
Audience: public (everyone)
Purpose: First step for companies wanting to try the system

Page includes:
  1. Short explanation
  2. Contact form
  3. Wait time: "Response within 1 business day"
```

---

## 14. SUPER ADMIN AI SYSTEM

### 14.1 Admin AI Assistant (`/admin/ai-chat`)

**Default questions:**
- "What's today's system status?"
- "Which companies had the most errors in the last 7 days?"
- "Which companies are at risk of churning?"

**Specialized Agents:**
1. **KB Agent** — KB gaps, new content suggestions, quality analysis
2. **Support Agent** — Company problem analysis, quick solutions
3. **Analytics Agent** — MRR changes, churn probability, usage stats
4. **Health Agent** — Real-time system health monitoring, anomaly detection

### 14.2 System Health Monitoring (`/admin/health`)

```
Real-time checks:
  🟢/🔴 Supabase DB (latency, connections)
  🟢/🔴 Supabase Auth (response time)
  🟢/🔴 Anthropic API (ping, quota)
  🟢/🔴 OpenAI API (embedding endpoint)
  🟢/🔴 Resend Email (delivery rate)
  🟢/🔴 Netlify (build status)

Metrics (last 24 hours):
  - Total requests, error rate, avg response time
  - AI credits spent, active companies count
```

---

*SPEC.md — AI Business Concierge v3.0*
*Updated: 2026-05-06 — Role architecture, company onboarding, employee onboarding, admin AI system*
