# AI Business Concierge — Active Plan

> 2026-12-29: G1-01/02/03/04/05/06 local-only implementation/test/docs authorized and locally verified; real Auth/JIT verified; Storage and G1-06 Realtime acceptance passed locally; owner-authorized release in progress.


> 2026-12-28 JST · [STATUS](STATUS.md) · [BUSINESS_OS_DESIGN.md](../BUSINESS_OS_DESIGN.md) · [REQUIREMENTS](REQUIREMENTS.md). Completed work remains in DEVLOG/Git, not active checkboxes.

## P0 — Локальная приёмка и следующие design gates

- [ ] G0: review владельцем целевого scope, ADR и docs PR; без кода/production изменений.
- [ ] G1-07: canonical actor/audit redaction, privileged read audit и verified KPI sources; следующий код отдельно. G1-06 local: replay 44/44, pgTAP 136/136, WS 28/28, Deno 197/197, frontend 143/143. JIT/MFA UI, browser/full UI acceptance, legacy Inbox/document ownership review, rollout отдельно; Owner release authorized.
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
