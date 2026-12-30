# AI Business Concierge — Active Plan

> 2026-12-29 — Full backend typecheck — 8 ta eski xato yopildi. Full check PASS; local only, no push/deploy. [STATUS](STATUS.md).
> 2026-12-29 — G1-07 — lokal audit/redaction va KPI manbalari. Local only; no push/deploy. [STATUS](STATUS.md).
> 2026-12-29 — G1 production release yakunlandi. [STATUS](STATUS.md).


> 2026-12-28 JST · [STATUS](STATUS.md) · [BUSINESS_OS_DESIGN.md](BUSINESS_OS_DESIGN.md) · [REQUIREMENTS](REQUIREMENTS.md). Completed work remains in DEVLOG/Git, not active checkboxes.

## P0 — Lokal acceptance va keyingi design gates

- [ ] G0: canonical target va ADR review; ushbu documentation PR owner review. No code/production changes.
- [ ] G1 follow-up: G1-07 lokal tuzatishlar/test/docs yakunlandi; rollout tasdiqlanmagan. JIT/MFA UI, browser acceptance, legacy ownership, historical log retention va atomic actor/outcome audit qarorlari keyingi scope.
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

## 2026-12-29 — Lokal/GitHub sinxronlash va navbatdagi ishlar

Birinchi keyingi ish G1: endpoint/rol/object/field/RLS/Storage/Realtime/AI permission hamda KPI manbalari inventari, threat model va negative-test rejasi. Keyin G2 Finance A/ERP B mutaxassis bilan design; G3 role workspace/native workflow/editor/landing; G4 API/DB/event/rollback va coding approval. Delivery ketma-ketligi: security/data truth → Finance A → native workplace → verified reports/decisions/landing → ERP B. Telegram activation bekor; retirement native replacement tasdiqlangach alohida ruxsat bilan.

- [ ] Development-dependency audit triage: full install reported 26 vulnerabilities; production-only audit 0. Separate approved remediation batch; no automatic audit fix.
- [ ] Review old local diagram against the target design and classify duplicate `* 2.*` files; preserve files until owner-approved cleanup.
