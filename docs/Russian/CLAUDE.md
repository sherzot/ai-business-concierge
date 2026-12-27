# AI Business Concierge — Agent context

> 2026-12-28 JST · Canonical rule: [AGENTS.md](../../AGENTS.md).

AI-native Business OS и Digital Workplace для SMB с 50–200 сотрудниками. Ежедневная работа — в собственных role-based рабочих пространствах. Telegram: бот, канал, группа, webhook, API и connector полностью исключены из цели; функции заменят внутренние Messenger, Inbox, уведомления, AI Concierge, Tasks, Approvals, Docs и Reports. Другие согласованные data connectors возможны.

Super Admin полностью управляет платформой; конфиденциальные данные арендатора доступны только по одобренному, аудируемому, ограниченному по времени и области JIT grant с MFA (по умолчанию read-only). Sub Admin имеет делегированные, не равные права. Owner — своя компания; HR — разрешённые employee/case; Accountant — финансы/payroll; Head — своё подразделение; Employee — свои/назначенные/доступные записи; опционально Sales/Auditor и AI с правами актора. Default-deny на уровне action/object/field/tenant в API/DB/storage/realtime.

Read [docs index](../README.md), [STATUS](STATUS.md), newest [DEVLOG](DEVLOG.md), [PLAN](PLAN.md), [SPEC](SPEC.md), [REQUIREMENTS](REQUIREMENTS.md) and [BUSINESS_OS_DESIGN.md](../BUSINESS_OS_DESIGN.md); [ADR-001](../adr/ADR-001-native-workplace.md) · [ADR-002](../adr/ADR-002-privileged-access.md) · [ADR-003](../adr/ADR-003-finance-erp.md). Do not use historical FIRST_PUSH or older DEVLOG as current instructions. No implementation until explicit owner approval. No rename/delete without exact path approval; preserve user files and four-language closeout. Existing architecture [ARCHITECTURE](ARCHITECTURE.md) remains source of technical boundaries. Old context is in Git history; this pointer eliminates competing product instructions.
