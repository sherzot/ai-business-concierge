# AI Business Concierge — Agent context

> 2026-12-28 JST · Canonical rule: [AGENTS.md](../../AGENTS.md).

AI-native Business OS and Digital Workplace for SMBs with 50–200 employees. Daily work happens in role-based native workspaces. Telegram bot/channel/group/webhook/API/connector are entirely excluded from the target; native Messenger, Inbox, notifications, AI Concierge, Tasks, Approvals, Docs and Reports replace the business needs. Other approved data connectors may remain.

Super Admin fully controls platform metadata/operations, but confidential tenant access requires explicit approved, audited, time/scope-limited JIT grant and MFA (default read-only). Sub Admin is delegated, not equal. Company Owner: own company; HR: permitted employee/case; Accountant: finance/payroll; Department Head: own department; Employee: self/assigned/shared; optional Sales/Auditor and actor-delegated AI. Default-deny on action/object/field/tenant at API/DB/storage/realtime.

Read [docs index](../README.md), [STATUS](STATUS.md), newest [DEVLOG](DEVLOG.md), [PLAN](PLAN.md), [SPEC](SPEC.md), [REQUIREMENTS](REQUIREMENTS.md) and [BUSINESS_OS_DESIGN.md](../BUSINESS_OS_DESIGN.md); [ADR-001](../adr/ADR-001-native-workplace.md) · [ADR-002](../adr/ADR-002-privileged-access.md) · [ADR-003](../adr/ADR-003-finance-erp.md). Do not use historical FIRST_PUSH or older DEVLOG as current instructions. No implementation until explicit owner approval. No rename/delete without exact path approval; preserve user files and four-language closeout. Existing architecture [ARCHITECTURE](ARCHITECTURE.md) remains source of technical boundaries. Old context is in Git history; this pointer eliminates competing product instructions.
