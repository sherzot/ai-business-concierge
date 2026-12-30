# AI Business Concierge — активный план

> 2026-12-30: реальный LP и ролевые рабочие столы реализованы локально; push/deploy не было. [STATUS](STATUS.md), [BUSINESS_OS_DESIGN](../BUSINESS_OS_DESIGN.md).

## P0 — следующий review

- [ ] Владелец смотрит LP и7 ролей на localhost:5173; оформить feedback в acceptance criteria. Локальная реализация/тесты закончены, релиз требует отдельного разрешения.
- [ ] G1 follow-up: review реального legacy owner mapping, factor recovery/removal, broader browser regression, historical retention и общий atomic human actor/outcome. Прежний JIT/MFA/ownership rollout завершён.
- [ ] G0: оставшиеся решения владельца по target/ADR/docs.

## P1 — отдельный scope и разрешение

- [ ] G2: Finance A/ERP B basic/detailed design со специалистом, reconciliation примеры, country/payroll правила.
- [ ] G3: полный native onboarding, Messenger/approvals/editors/decisions; повторные отдельные макеты LP/workdesk не нужны.
- [ ] G4: API/DB/invariants/migrations/rollback/tests и разрешение на новые backend.
- [ ] R-031: acceptance native замены, затем отдельно утверждённый Telegram retirement; не активировать старый bot/webhook/secrets.

## P2 — отложено

- [ ] R-022: staging provider secret, authenticated acceptance/backend rollout.
- [ ] R-016: HR Candidate staging provider, quota/route acceptance до удаления501.
- [ ] R-001: Resend domain/signature/mapping/redelivery smoke; Netlify preview protection.
- [ ] R-012: paid-plan approval Supabase Pro+ leaked-password protection; rate limit/cost/RAG review.
- [ ] Development dependency audit: ранее26 vulnerabilities, production0 high/critical; отдельная remediation, без automatic audit fix.
- [ ] Review старых owner diagrams и * 2.*; без отдельного разрешения не удалять.21 ненужный макет этого batch уже удалён.
