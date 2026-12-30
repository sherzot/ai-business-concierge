# AI Business Concierge — Active Plan

> 2026-12-30: 実 LP・ロール別ワークデスクは local 実装済み。Push/deploy なし。[STATUS](STATUS.md), [BUSINESS_OS_DESIGN](../BUSINESS_OS_DESIGN.md)。

## P0 — 次の review

- [ ] Owner が localhost:5173 で LP・7ロールを確認し、feedback を acceptance criteria にする。Local 実装/test は完了、release は別承認。
- [ ] G1 follow-up: 実 legacy owner mapping review、factor recovery/removal、broader browser regression、historical retention、共通 atomic human actor/outcome design。前回 JIT/MFA/ownership rollout は完了。
- [ ] G0: target/ADR/docs に関する残りの owner 判断。

## P1 — 別 scope・承認

- [ ] G2: Finance A/ERP B の専門家 basic/detailed design、reconciliation 例、country/payroll rules。
- [ ] G3 残り: 完全な native onboarding、Messenger/approvals/editors/decisions。LP/workdesk の独立モックを再作成する必要はない。
- [ ] G4: 新 backend の API/DB/invariants/migrations/rollback/test contract と coding 承認。
- [ ] R-031: native replacement acceptance 後、別途承認された Telegram dependency retirement。旧 bot/webhook/secrets を再有効化しない。

## P2 — 保留

- [ ] R-022: staging provider secret、authenticated acceptance、backend rollout。
- [ ] R-016: HR Candidate staging provider、quota/route acceptance 後に501除去。
- [ ] R-001: Resend domain/signature/mapping/redelivery smoke、Netlify preview protection。
- [ ] R-012: Supabase Pro+ leaked-password protection の paid-plan 承認、rate limit/cost/RAG review。
- [ ] Development dependency audit: 過去26 vulnerabilities、production0 high/critical。別 remediation、automatic audit fix なし。
- [ ] 既存 owner diagram・* 2.* を review。別承認まで削除しない。この batch の不要モック21件は削除済み。
