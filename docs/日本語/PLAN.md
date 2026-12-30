# AI Business Concierge — Active Plan

> 2026-12-30 — JIT/MFA UI・ownership を production に反映. [STATUS](STATUS.md).

> 2026-12-30 — G1 follow-up — ローカル JIT/MFA UI と所有者レビュー. Local only; no push/deploy. [STATUS](STATUS.md).

> 2026-12-30 — G1-07 と backend typecheck を production に反映. [STATUS](STATUS.md).
> 2026-12-29 — Full backend typecheck — 既存8件のエラーを解消. Full check PASS; local only, no push/deploy. [STATUS](STATUS.md).
> 2026-12-29 — G1-07 — ローカル audit/redaction と KPI データ源. Local only; no push/deploy. [STATUS](STATUS.md).
> 2026-12-29 — G1 production リリース完了. [STATUS](STATUS.md).


> 2026-12-28 JST · [STATUS](STATUS.md) · [BUSINESS_OS_DESIGN.md](../BUSINESS_OS_DESIGN.md) · [REQUIREMENTS](REQUIREMENTS.md). Completed work remains in DEVLOG/Git, not active checkboxes.

## P0 — ローカルacceptanceと次のdesign gates

- [ ] G0: 正本方針/ADR/docs PRのオーナーレビュー。コード・本番変更なし。
- [ ] G1 follow-up: JIT/MFA UI・ownership rollout/smoke 完了。残作業は実 legacy mapping の owner review、factor recovery/removal、broader browser regression、historical retention、共通 atomic human actor/outcome design。Finance/models/snapshots は別 planned、新規 coding は別承認。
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

## 2026-12-29 — ローカルとGitHubの同期・次の作業

次はG1：endpoint/role/object/field/RLS/Storage/Realtime/AI権限とKPI出典のread-only棚卸し、脅威モデル、negative-test計画。続いてG2専門家確認付きFinance A/ERP B設計、G3 role workspace/native workflow/editor/landing設計、G4 API/DB/event/rollbackと実装承認。実装順序：security/data truth → Finance A → native workplace → verified reports/decisions/landing → ERP B。Telegram再稼働は禁止。廃止はnative代替検証後に別途承認。

- [ ] Development-dependency audit triage: full install reported 26 vulnerabilities; production-only audit 0. Separate approved remediation batch; no automatic audit fix.
- [ ] Review old local diagram against the target design and classify duplicate `* 2.*` files; preserve files until owner-approved cleanup.
