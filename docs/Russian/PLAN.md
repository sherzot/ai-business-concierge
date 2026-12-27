# AI Business Concierge — Active Plan

> 2026-12-28 JST · [STATUS](STATUS.md) · [BUSINESS_OS_DESIGN.md](../BUSINESS_OS_DESIGN.md) · [REQUIREMENTS](REQUIREMENTS.md). Completed work remains in DEVLOG/Git, not active checkboxes.

## P0 — Сейчас только проектирование

- [ ] G0: review владельцем целевого scope, ADR и docs PR; без кода/production изменений.
- [ ] G1: read-only инвентаризация route/role/field/object/RLS/storage/realtime/AI, threat model, audit и источников KPI; негативные тесты. Исправления P0 только после разрешения.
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
