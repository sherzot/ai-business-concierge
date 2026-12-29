# AI Business Concierge — Active Plan

> 2026-12-29 — G1 выпущен в production. [STATUS](STATUS.md).


> 2026-12-28 JST · [STATUS](STATUS.md) · [BUSINESS_OS_DESIGN.md](../BUSINESS_OS_DESIGN.md) · [REQUIREMENTS](REQUIREMENTS.md). Completed work remains in DEVLOG/Git, not active checkboxes.

## P0 — Локальная приёмка и следующие design gates

- [ ] G0: review владельцем целевого scope, ADR и docs PR; без кода/production изменений.
- [ ] G1-07: Далее: G1-07 — actor/audit redaction и матрица проверки реальных источников KPI. Остаются JIT/MFA UI, полная браузерная проверка и review владельцев старых Inbox/document. Новый код требует отдельного одобрения. R-029 Partial; весь G1 не завершён.
- [ ] G2: дизайн Finance A и ERP B, примеры и сверка с бухгалтером, правила страны/зарплаты.
- [ ] G3: дизайн workspaces, Messenger, редакторов, решений, landing; инвентаризация Telegram и приёмка замены.
- [ ] G4: API/DB/invariants/migrations/rollback/test plan, явное разрешение на код.

## Открытые задачи — отложены до согласованной реализации

- [ ] R-022 provider в staging для polishing, authenticated acceptance и backend rollout.
- [ ] R-016 HR Candidate provider, quota/route acceptance до отмены 501.
- [ ] R-001 Resend domain/signature/mapping/redelivery; Netlify preview protection.
- [ ] R-012 Pro+ leaked-password protection после согласования paid plan; rate limits/cost/RAG.
- [ ] Сначала native replacement, затем отдельное согласование вывода Telegram (R-031); не активировать старый webhook/bot.

Будущий порядок (не разрешение на реализацию): access/data truth → Finance A → native workflow/редакторы/роли/realtime → отчёты/решения/AI/landing → ERP B и admin/rollout. [ROADMAP](ROADMAP.md).

## 2026-12-29 — Синхронизация локального репозитория и GitHub

Далее G1: read-only инвентаризация endpoint/role/object/field/RLS/Storage/Realtime/AI permissions и источников KPI, threat model и negative-test plan. Затем G2 проектирование Finance A/ERP B со специалистом; G3 role workspace/native workflow/editor/landing; G4 API/DB/events/rollback и разрешение на код. Реализация: security/data truth → Finance A → native workplace → verified reports/decisions/landing → ERP B. Telegram не активировать; вывод после проверки native replacement и отдельного разрешения.

- [ ] Development-dependency audit triage: full install reported 26 vulnerabilities; production-only audit 0. Separate approved remediation batch; no automatic audit fix.
- [ ] Review old local diagram against the target design and classify duplicate `* 2.*` files; preserve files until owner-approved cleanup.
