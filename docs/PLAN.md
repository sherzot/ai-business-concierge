# AI Business Concierge — Active Plan

> 2026-12-28 JST · [STATUS](STATUS.md) · [BUSINESS_OS_DESIGN.md](BUSINESS_OS_DESIGN.md) · [REQUIREMENTS](REQUIREMENTS.md). Completed work remains in DEVLOG/Git, not active checkboxes.

## P0 — Hozir: design-only

- [ ] G0: canonical target va ADR review; ushbu documentation PR owner review. No code/production changes.
- [ ] G1: read-only endpoint/role/field/resource/RLS/Storage/Realtime/AI permission inventory, threat model, audit and financial KPI source; explicit security test plan. P0 unsafe access/fake KPI correction batchni faqat tasdiqdan keyin amalga oshirish.
- [ ] G2: Finance A va ERP B basic/detailed design, accounting specialist reconciliation examples, country/payroll rules.
- [ ] G3: role workspace/native messenger/editors/decisions/landing design; legacy Telegram inventory and native acceptance.
- [ ] G4: API, DB, invariants, migrations/rollback, test plan, explicit owner coding approval.

## Existing open items — deferred for approved delivery

- [ ] R-022 AI Hujjatchi polishing: provider secret in staging, approved authenticated acceptance and backend rollout.
- [ ] R-016 HR Candidate: staging provider, full quota/route acceptance before removing 501.
- [ ] R-001 Resend domain/signature/mapping/redelivery smoke; Netlify preview protection.
- [ ] R-012 Supabase Pro+ leaked-password protection (paid plan approval); rate limit/cost/RAG improvements.
- [ ] Native Telegram retirement AFTER replacement and separately approved decommission (R-031); do not activate old bot/secret/webhook.

Future implementation sequence (not authorized): security/data truth → Finance A → native workflow/editor/roles/realtime → verified reports/decisions/AI/landing → ERP B specialist scope and platform admin/rollout. [ROADMAP](ROADMAP.md).
