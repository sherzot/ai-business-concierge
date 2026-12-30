# AI Business Concierge — активный план

> 2026-12-30: LP и ролевые dashboard в production; PR18/Netlify6b34be2a17f35e9e3212f10e, smoke59/59 +16/16 +4 public variants PASS. [STATUS](STATUS.md).

## P0 — следующий review

- [ ] Finance A: owner review of local live CBU Finance estimator; next accounts/write/approval batch needs explicit acceptance and policy/audit/permission contract. Current integration tests complete; bank import/simulator deferred. [Policy](FINANCE_A_POLICY.md).
- [ ] FA-02: следующий scope — permission/maker-checker design по ответам FA-01; G2 accounting fixtures и G4 API/DB/audit/test contract ещё ожидаются.

- [ ] Owner review production LP/7 ролей; оформить feedback в следующие acceptance criteria. Push/deploy/smoke этого релиза завершены.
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
