# AI Business Concierge — Agent context

> 2026-12-28 JST · Canonical rule: [AGENTS.md](../../AGENTS.md).

50–200名のSMB向けAI-native Business OS / Digital Workplace。日常業務はロール別の自社ワークスペース内で実施。Telegramのbot/channel/group/webhook/API/connectorをすべて対象外にし、内製Messenger、Inbox、通知、AI Concierge、Tasks、Approvals、Docs、Reportsに置換する。他の業務データ連携は個別審査で残せる。

Super Adminはプラットフォーム全体を管理。ただし機密テナントデータへのアクセスは承認・監査・期限/範囲付きJIT grantとMFA（原則read-only）。Sub Adminは委任範囲のみで同等ではない。Ownerは自社、HRは許可された従業員/case、Accountantは財務/給与、Headは自部門、Employeeは本人/担当/共有、任意のSales/Auditorと委任されたAI。API/DB/storage/realtimeでaction/object/field/tenant単位default-deny。

Read [docs index](../README.md), [STATUS](STATUS.md), newest [DEVLOG](DEVLOG.md), [PLAN](PLAN.md), [SPEC](SPEC.md), [REQUIREMENTS](REQUIREMENTS.md) and [BUSINESS_OS_DESIGN.md](../BUSINESS_OS_DESIGN.md); [ADR-001](../adr/ADR-001-native-workplace.md) · [ADR-002](../adr/ADR-002-privileged-access.md) · [ADR-003](../adr/ADR-003-finance-erp.md). Do not use historical FIRST_PUSH or older DEVLOG as current instructions. No implementation until explicit owner approval. No rename/delete without exact path approval; preserve user files and four-language closeout. Existing architecture [ARCHITECTURE](ARCHITECTURE.md) remains source of technical boundaries. Old context is in Git history; this pointer eliminates competing product instructions.
