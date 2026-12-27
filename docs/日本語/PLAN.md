# AI Business Concierge — Active Plan

> 2026-12-28 JST · [STATUS](STATUS.md) · [BUSINESS_OS_DESIGN.md](../BUSINESS_OS_DESIGN.md) · [REQUIREMENTS](REQUIREMENTS.md). Completed work remains in DEVLOG/Git, not active checkboxes.

## P0 — 現在は設計のみ

- [ ] G0: 正本方針/ADR/docs PRのオーナーレビュー。コード・本番変更なし。
- [ ] G1: read-only route/role/field/object/RLS/storage/realtime/AI、脅威分析、監査、KPI根拠、否定試験設計。P0修正は承認後。
- [ ] G2: Finance A/ERP B設計、会計専門家の照合例と国別給与/税ルール。
- [ ] G3: workspace/Messenger/editor/decision/landing設計、Telegram棚卸と内製代替の受入条件。
- [ ] G4: API/DB/不変条件/移行/rollback/test計画、実装の明示承認。

## 承認済みdeliveryまで保留する既存タスク

- [ ] R-022 staging provider、polishing認証受入、backend rollout。
- [ ] R-016 HR Candidate provider/quota/route受入後に501解除。
- [ ] R-001 Resend domain/signature/mapping/redelivery、Netlify preview保護。
- [ ] R-012 Pro+ leaked-password protectionは有料承認後。rate limit/cost/RAG。
- [ ] R-031 内製代替後に別途承認してTelegram全廃止。旧webhook/botは有効化しない。

今後の実装順（未承認）：access/data truth → Finance A → native workflow/editor/role/realtime → reports/decision/AI/landing → ERP B専門家承認とadmin rollout。[ROADMAP](ROADMAP.md)。
