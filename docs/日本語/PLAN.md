# AI Business Concierge — Active Plan

> 2026-12-30: LP・role dashboard は production。PR18/Netlify6b34be2a17f35e9e3212f10e、smoke59/59 +16/16 +4 public variants PASS。 [STATUS](STATUS.md).

## P0 — 次の review

- [ ] FA-10：所有者が本番財務レポートとKPI/dashboardを確認。push/deploy/smoke完了。実Xalq/professional/retention gates維持。FA-11 scoped UXは別scope。

- [ ] FA-09：所有者がproduction Finance → 予算と会計期間をreview。real-source/professional/Xalq CSV gate維持。push/deploy/smoke完了。

- [ ] FA-08：owner production Finance → 銀行照合review、匿名化実Xalq CSV mapping/coverage/privacy/source/pilot。実銀行受入は別途。

- [ ] FA-07：owner production Finance → 売掛・買掛と支払review。Real-pilot professional/source/cutover/checkerは残件。

- [ ] FA-06: owner production Transactions review; professional real-pilot/source/cutover/checker gate; FX/import/AR/AP/ledger separately scoped.

- [ ] オーナーが氏名表示をreview。実pilot/professional review、FX/ledgerは別scope。

- [ ] Owner が production LP・7ロールを review し feedback を次の acceptance にする。この release の push/deploy/smoke は完了。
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
