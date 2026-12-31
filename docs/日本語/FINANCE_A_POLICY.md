# FA-01 — Finance A scope・会計方針レビュー案

## 2026-12-31 JST — デモと分かりやすい Finance を公開

[PR22](https://github.com/sherzot/ai-business-concierge/pull/22)、source e9c40ef7a040daf34747abe4e1189132e0908d38 → main3fa4f0aed6d4784a2eceead71b2d8f4bfacfe900。Owner の visible demo/UI/push/deploy を完了。以前の rollout PENDING は本証拠で更新。既存 leader アカウントで更新し、会社メニュー “DEMO — Biznes namunalari” または Finance のデモボタンを選ぶ。別 demo login は不要。

Production CI277+308/browser20+API9+artifact14 PASS; backend83/migrations48 unchanged. [STATUS](STATUS.md). Owner は live demo を利用し次の具体的 UX feedback を提示。その後 professional real-pilot acceptance。demo 記録を実 tenant に移さない。

## 2026-12-31 JST — アクセス可能なデモ会社と分かりやすい Finance

Owner はサンプルが見えず Finance が分かりにくいと指摘し、各5件の表示、UI改善、test/push/deploy を承認。以前は local-business-demo-v1 のみ。別 production demo-business-visible-v1 / “DEMO — Biznes namunalari” を作成。画像の Acme の唯一の active leader assignment を検証し、その既存アカウントだけに demo leader membership を追加。元 tenant/role/data は維持し、public access や権限 bypass は追加しない。今回限定の承認済 synthetic production batch で、全ローカル seed の公開ではない。

口座・employee profile・task・Inbox・document・owner notification を各5件、web AI conversation/message も5件。synthetic Auth5人は demo 限定で独立 maker/checker を含む。Finance initials5/effects5/proposals6、pending1。実 Auth/API/fresh TOTP/MFA で生成し immutable/audit を維持。名前・件名は DEMO と明記。global template、Telegram、billing/provider、salary/KPI、未実装機能の production サンプルは作らない。文書はテキストで PDF/Storage/ingest 成功の偽装なし。他の demo leader は owner notification を読めない。provisioning audit は database/unattributed、未検証 human actor としない。

Finance は口座を最初に開き estimator は補助。小見出し、表示件数・pending/active/reversed、正確な金額、口座/金額/状態/次の操作を一覧化。詳細で作成→金額・根拠→提出→別責任者承認の4段階を表示。reversal と0を区別し unknown/error/loading 件数は “—”。全 demo module に banner、Finance の入口は既存 demo membership のみ。native tenant switch、token/tenant/role remount/clearing、API/MFA/idempotency/CAS 維持。

[STATUS](STATUS.md). ページ更新後、会社メニューまたは Finance のボタンで “DEMO — Biznes namunalari” を選択。次は実 pilot acceptance。FX/transactions/ledger は別。

## 2026-12-31 JST — 訂正・取消を production 公開、ローカルデータ完了

承認済 release 完了。[PR21](https://github.com/sherzot/ai-business-concierge/pull/21)、source155b950893540610ed6ffa33b48dd205ae391c2c → main d0539c04eb527b63e2f0448f29dc4ff107b28f81。訂正・取消は production 公開済。この証拠は以前の PENDING/local-only rollout 記録を更新する。各テーブル5件の synthetic dataset はローカル限定。

Production48 migrations/bright-api83/Netlify6b358f1fb27f4bbfb790a901. PR21, CI308+273, production57+14 PASS. [STATUS](STATUS.md).

Owner は production Accounts → freeze → correction/reversal → 独立 MFA review を確認。次は実 pilot 日付・根拠・checker/professional acceptance。FX/transactions/import/ledger/payroll/full Auth+Storage DR は別 scope。

## 2026-12-31 JST — 開始残高の訂正・取消とローカル業務テストデータ

Owner は実装・テスト・文書更新と GitHub push/production deploy/smoke を承認。Baseline main79c01ae は freeze/archive のみで連結訂正は未実装だった。凍結した UZS 口座に根拠参照・理由を付け correction/reversal を直接 submitted で申請し、別 draft は作らない。申請者は取下げ可能。別の leader/company_admin が却下、または sourceVerified=true と直近300s TOTP/AAL2 で承認する。申請者と元口座作成者は、role/session を変えても自己承認できない。

private.finance_corrections と不変 finance_balance_effects を追加。FORCE RLS、browser/service の直接 DML 禁止。口座毎に pending1件、version CAS、前 effect の連結、tenant 直列化、IAM/session guard、現在権限/MFA 再検証、idempotency と metadata audit が単一 transaction。audit 障害では proposal/effect/account/receipt を rollback。pending 中 archive 不可。元 opening/initial balance/cutover は不変。correction は以前の有効額の取消と置換額を保存し active 化。reversal は amount=null/status=reversed で frozen 維持、承認済0とは表示しない。二重取消禁止。後続の独立承認 correction で実際の0を確定できる。4言語 UI は当初/有効残高と直近100 effects を分離し、private-state 消去を維持。開始残高の訂正であり ledger/transaction や現在銀行残高ではない。

ローカル専用 scripts/seed-local-business.mjs は local-business-demo-v1 に synthetic Auth5人/role、会社5件、22業務テーブル各5件を生成。HR、tasks、Inbox、documents/templates/generated、notifications、web AI conversations/messages/feedback、knowledge、catalog/無効 cancelled orders、contact CRM、expired subscriptions/cancelled payments、Finance accounts/openings/initials/corrections/effects。subscription/tenant 一意制約により billing は5社に分散。他は主 demo tenant。Finance は実 local Auth/API/TOTP と独立承認/audit で生成し correction3・reversal2。固定 id/key の再実行で重複なし。loopback API と正確な Docker project label 必須、remote/wrong-project guards2/2 PASS。秘密は0600 /tmp ファイルのみ、Git/docs/logs に保存しない。migration/deploy は seed を実行しない。Telegram/provider を起動せず、security/audit/usage telemetry や未実装機能の結果を偽造しない。generated 文書はファイルなしで download 検証を意味しない。dataset はローカル限定。

[STATUS](STATUS.md). CI/production smoke を記録し、owner UI review と実 pilot 日付・根拠・checker/professional acceptance へ進む。FX opening、transactions/import/ledger/payroll、full Auth/Storage DR は別。

> Production release / 2026-12-30: Production47 migrations/bright-api82、native tenant/maker-checker/MFA/atomic audit-idempotency/private register/freeze/archive。PR20/CI305+269、production44 Auth/role/MFA/browser +14 artifact PASS。Finance A 全体/transactions/FX/correction は未完了。 R-026 **Partial — deployed accounts/UZS openings**。次は owner が production Finance → Accounts/二者 approval を review。実 pilot cutover/source/checker/professional review/linked correction-reversal は別、実残高の自動登録なし。Foreign opening/historical FX/rounding/transactions/import/simulator/ledger/payroll 対象外。後続 implementation/real-data batch は別 scope。 [STATUS](STATUS.md). Earlier local/pending entries are historical; PR20 production evidence supersedes their deployment qualifiers.

> 2026-12-30 · FA-05 local v0.6: Owner は AB-D05…08 と accounts/UZS opening の local implementation/test/docs を承認、push/deploy 禁止。Baseline main@ae77c35、以前4/8決定と deployed estimator のみ。現在 AB-D01…08 owner-approved8/8、local coding 承認。全20 FA-01/実日付/source/reviewer/real-data go-live の承認ではありません。 R-026 **Partial — local accounts/UZS openings; deployed read-only estimator**。次は owner の local Accounts/二者 approval review。Pilot cutover/source/checker/professional review、linked correction/reversal、backup/restore/fresh full replay は real-data gate。Foreign historical FX/rounding/import/simulator/transactions/ledger/payroll は別。記録済 production46 migrations/bright-api81 は変更・再検証なし。別 push/deploy 指示まで local のみ。 [Contract](FINANCE_A_ACCOUNTS_OPENING.md).

> Current v0.13 / 2026-12-30: CBU/Finance UI を公開: bright-api81、PR19、backend285/frontend251、production46 role/Auth/browser +14 artifact +16 visual checks PASS。Read-only estimator のみ。posting/import/ledger は未実装。 R-026 **Partial — deployed read-only estimator**。Finance A 全体は未完了です。Bank import、simulator、ledger/posting、実際の金融記録保存、historical recognition、rounding、closing は別途承認する scope です。15s 後の再認証は即時 push revoke の保証ではありません。次の操作は owner による production Finance review、その後 accounts/write/approval の acceptance と policy/audit/permission contract の承認です。今回の release に追加承認は不要、後続 write scope は別承認が必要です。 [STATUS](STATUS.md). Owner-authorized production release supersedes earlier local-only publication restrictions for this estimator release; earlier policy entries remain historical.

> Historical v0.12 / 2026-12-30: Finance UI: decimal/five currencies/exact UZS/source/rate/nominal/effective/as-of/fetched、UZS は CBU 不要。UZ/EN/RU/JA/mobile/light/dark、estimate 明示。Token/user/tenant/role reset、input/hidden/offline clear、abort/generation guard。Visible result は15s後 clear＋reauthorize/recalculate、client timeout12s。Error は0にしない。Instant push revoke ではない。 独立 local SQL cleanup: finance-ui Auth/tenants/memberships/docs/tasks/notifications/hints 全0、immutable audit 保持。Owner15 paths hash-preserved。Remote DB/Auth/env/secrets 変更なし。Bank import/simulator/ledger/posting/historical recognition/rounding/closing/real financial storage は対象外。R-026 Partial — local integrated estimator。次は owner local Finance review、後続 accounts/write/approval acceptance。Publication は別承認。 Earlier no-wiring/no-code records are historical for this authorized local estimator scope.


> Current v0.5 / 2026-12-30: Owner は estimator を先に計画し simulator を後続とする順序を承認。Implementation・Google/CBU provider の承認ではない。UZS base/accounting/report・original currency・UZS/USD/EUR/JPY/RUB は維持。FX source/date/review 未決、18 Open+2 Partial/0 closed。 Earlier delivery-order statements are historical; this update supersedes them.


> Current update v0.4 / 2026-12-30: Owner は original-currency 取引、UZS base/accounting・集約 report を承認。UZS/USD/EUR/JPY/RUB 維持。FX source/rate/date/revaluation/rounding 未決、D-02 partial、18 Open+2 Partial/0 closed。Google estimator・what-if simulator は提案のみ、implementation/provider 承認なし。Source/as_of/stale 表示と posted/approved report 非変更を提案。Google accuracy/usage restrictions のため commercial rights/API/currency coverage review が必要。 Earlier v0.3 base/report-pending statements below are historical; this update supersedes them.


2026-12-30 · FA-01 v0.12 · **Draft — owner/accountant の review・承認待ち**。これはローカライズした review 要約で、完全版は [Uzbek 正本](../FINANCE_A_POLICY.md)。14決定 Open、D-01…D-05 は Partially approved、D-06 Deferred、完全終了0。D-01: Uzbekistan/service-sector MChJ、framework/reviewer 未決。D-02: UZS/USD/EUR/JPY/RUB、base/report currency・FX rules 未選択。既存 accepted target 境界は維持。今回の承認は文書化のみで、実装・実 import・config/secret 変更・push/deploy は未承認。

## Scope

Finance A: cash/bank account と承認済 opening balance、income/expense/transfer/refund、counterparty/category/department/private evidence、invoice/AR/AP/partial settlement/credit/refund/aging、independent approval/idempotent posting/reversal/correction/period lock、reconciliation と選択した accounting connector、budget–actual/forecast、ACL report と4言語 responsive UX。Accounts＋制御された取引は early partial slice であり、manual/CSV のみで R-026 完了や connector acceptance の代替にはならない。

ERP B GL/chart of accounts/trial balance/statutory statements、payroll/payslip、各国 tax calculation/filing、実 bank funds movement、autonomous AI payment は対象外。HR salary の自動 import はしない。SaaS subscriptions/payments は tenant revenue の根拠ではない。Stack・JIT scope は変更しない。R-026 は Planned のまま、この文書で financial source は実装されない。

## Policy contract

Fact ごとに authoritative source・origin を明示し duplicate effect を防ぐ。Currency-aware fixed precision を使い binary float は使わない。Scale/rounding/FX は未決。Cash receipt と revenue を分離し loan/capital/transfer を自動で sales revenue にしない。Effective/recognition/provider/recorded date と cutoff を分離。Balance は opening＋posted inflow−outflow、bank balance は照合証跡で再度 receipt にしない。Approval は version に紐付き必要時は独立、bank settlement の証拠ではない。Posting/balance effect/verified actor/audit は atomic、half-transfer・retry double posting を防ぐ。Posted は linked correction/reversal で修正し closed period/approved snapshot を黙って変更しない。AR/AP obligation/allocation/cash を分離。Source/basis/currency/period/version/as_of/completeness/last_sync、zero/missing/stale/estimated/verified を区別。Attachment/export に ACL、広域 Realtime confidential payload や platform 恒久 finance access はない。AI は actor scope の draft のみ。Retention・finance JIT は要決定で historical purge 承認ではない。

## Decisions — 18 Open, 2 Partially approved

| ID | 決定事項 | Review / 承認担当 | Status |
|---|---|---|---|
| FA01-D-01 | Uzbekistan、最初の pilot は service-sector MChJ 1法人。Accounting framework・professional reviewer は Open | Owner + accountant | Partially approved |
| FA01-D-02 | 選択 currency: UZS/USD/EUR/JPY (日本円)/RUB (ロシアルーブル)。Base/report、account mapping、FX source/time/conversion は未決 | Owner + accountant | Partially approved |
| FA01-D-03 | Accrual + separate cash-flow: owner approved; detailed recognition/classification/accountant review pending | Accountant + owner | Partially approved |
| FA01-D-04 | Calendar year Jan1–Dec31; monthly periods; Asia/Tashkent owner-approved; cutoff/recognition/late-import review pending | Accountant + owner | Partially approved |
| FA01-D-05 | Platform primary financial register; bank statements reconciliation evidence: owner-approved. Object mapping/sync/conflict reviewer pending | Owner + accountant | Partially approved |
| FA01-D-06 | Bank/provider/import integration deferred by owner; no format/provider selected | Owner + accountant; technical feasibility | Deferred |
| FA01-D-07 | Opening cutover/date/evidence、historical overlap・差分対応 | Accountant + owner | Open |
| FA01-D-08 | Accounts/categories/cost centers/departments、counterparty/evidence minimum・tax/fee classification 境界 | Accountant + owner | Open |
| FA01-D-09 | Currency scale、rounding 段階、FX precision・residual difference | Accountant; technical review | Open |
| FA01-D-10 | Prepare/approve/post/close/reopen/export 権限、limit/delegation、小規模組織の independent checker | Owner + accountant | Open |
| FA01-D-11 | Fresh MFA action、session/revoke/recovery・既存 G1 整合 | Owner + security; accountant review | Open |
| FA01-D-12 | Close/reopen/backdate/adjustment/reversal 権限、evidence・period 影響 | Accountant + owner | Open |
| FA01-D-13 | AR/AP due date、aging bucket/as-of、partial/overpayment・credit/refund/currency | Accountant + owner | Open |
| FA01-D-14 | Budget owner/dimensions、actual basis/FX/period、forecast assumptions/version/uncertainty | Owner + accountant | Open |
| FA01-D-15 | Cash/revenue/cost/gross/operating/net 定義、snapshot/correction/export status | Accountant + owner | Open |
| FA01-D-16 | Field/attachment/export privacy、department scope、residency/storage・専門 review | Owner + accountant; relevant specialist | Open |
| FA01-D-17 | Audit/evidence retention と根拠、deletion/legal hold、read/export・actor/outcome | Owner + accountant + security/relevant specialist | Open |
| FA01-D-18 | Finance JIT の要否、resource/field/read scope・independent approver・TTL/emergency review | Owner + security; accountant review | Open |
| FA01-D-19 | Import dedup scope、matching/tolerance・ambiguity review/replay/errors | Accountant + owner; technical review | Open |
| FA01-D-20 | Pilot scope/dataset/expected totals、data owner・restore evidence・sign-off・別 go-live gate | Owner + accountant; engineering/security evidence | Open |

## D-01 owner record / v0.2 history

Owner record FA01-D-01/owner-01、2026-12-30、draft v0.2: chat の明示承認により Uzbekistan の service-sector MChJ 1法人を最初の pilot に選択。具体会社名、accounting framework、professional reviewer、tax regime、currency、recognition basis、cutover date は未選択。理由は範囲を絞った accountant 検証可能な pilot。v0.1 は20 Open、v0.2 はこの部分選択のみ記録。D-01 完全終了・implementation/go-live 承認ではない。D-02 review 案: A base/account/report 全て UZS、B UZS base/report＋必要な foreign-currency account、C 広範 multi-currency。実 foreign-currency 取引がなければ A を提案するだけで未承認。Currency/FX source/time/conversion/rounding は未承認。UZS-only の FX N/A も要記録。

## D-02 owner record / v0.3

Record FA01-D-02/owner-01、2026-12-30、draft v0.3: owner は UZS/USD/EUR/JPY/RUB を選択。JPY/RUB は提示された yen/ruble の技術コード表記。対応 currency list と multi-currency requirement の承認で、実 accounts/transactions の存在確認ではない。Base/accounting/report currency、account mapping、FX source/rate type/date/conversion/revaluation、D-09 precision/rounding は未決。提案のみ: UZS base/report、foreign original amount を維持し rate evidence 付き UZS equivalent を別表示。Rate なしに異なる currency を合算しない。次は owner に UZS base/report を確認し FX/accountant review。D-02 partial、完全終了0。Implementation/import/push/deploy 承認なし。

## Sign-off

各 D-ID に選択回答、rationale/alternative、scope、effective date/version、dependency/fixture ID、owner と関連 accountant/reviewer の日付付き approval reference が必要。下記 owner の国/企業種別選択のみ記録。具体会社情報・framework・professional approval reference は未設定。N/A も理由と承認を要する。沈黙や推奨は承認ではない。Draft 作成は完了、20決定の必要承認まで policy gate は未完了。Scope/policy 承認は coding/deploy 承認ではない。後続変更は version 管理し posted history を書き換えない。

## Acceptance scenarios

計画中の accountant 検証 synthetic scenario FA01-T-01…T-10: internal transfer、loan/capital、invoice/partial/credit/refund、duplicate origins、opening/import overlap、FX/rounding または explicit unsupported currency、late import/close/reversal、concurrent posting/retry/audit outage、self-approval/foreign tenant/revoked role/platform deny、missing/stale/zero/forecast。金額・日付・currency・expected totals は方針決定後。実施済 test・会計数値結果の主張ではない。

## Handoff

次は D-02 base/report currency・FX rules を検討。D-01 framework/reviewer は未完了として保持し、続いて D-03…D-20。別 scope の FA-02 permission/maker-checker → FA-03 model/API → FA-04 atomic posting/audit。FA-05…FA-12 は accounts/transactions/AR/AP/reconciliation+connector/budgets+periods/reports/role UX/acceptance+rollout。各 slice と UI/test を併行。関連 G1 recovery/retention/actor-audit は依存として維持。Docs/link/ID/synchronization check のみ。App build/tests、remote verification、code/schema/config 変更、push/deploy なし。

[STATUS](STATUS.md) · [PLAN](PLAN.md) · [REQUIREMENTS](REQUIREMENTS.md) · [ADR-003](../adr/ADR-003-finance-erp.md)

## D-02 owner-02 / v0.4

Owner は original-currency 取引、UZS base/accounting・集約 report を承認。UZS/USD/EUR/JPY/RUB 維持。FX source/rate/date/revaluation/rounding 未決、D-02 partial、18 Open+2 Partial/0 closed。Google estimator・what-if simulator は提案のみ、implementation/provider 承認なし。Source/as_of/stale 表示と posted/approved report 非変更を提案。Google accuracy/usage restrictions のため commercial rights/API/currency coverage review が必要。

Source review: [Google Finance disclaimer](https://www.google.com/googlefinance/disclaimer/), [GOOGLEFINANCE usage restrictions](https://support.google.com/docs/answer/3093281?hl=en). No rates fetched or stored; no integration implemented.

## D-02 owner-03 / v0.5

Owner は estimator を先に計画し simulator を後続とする順序を承認。Implementation・Google/CBU provider の承認ではない。UZS base/accounting/report・original currency・UZS/USD/EUR/JPY/RUB は維持。FX source/date/review 未決、18 Open+2 Partial/0 closed。

Review 提案: official CBU API。Booked UZS は accountant 承認の effective operation/recognition 日付の有効 rate、estimator は最新公開有効 rate。Rate date/nominal/source/fetched_at を分離。欠落時 unavailable/stale、false real-time・silent Google fallback なし。実 bank conversion/fee は別 evidence。Provider/date は未承認。

Reference: [CBU official API documentation](https://cbu.uz/uz/arkhiv-kursov-valyut/veb-masteram/). Documentation reviewed; no rate feed integration, historical accounting validation or currency-coverage acceptance executed.

## D-02 owner-04 / v0.6

Owner は accounting/estimator の CBU source を明示選択。UZS base/accounting/report、UZS/USD/EUR/JPY/RUB、estimator 先/simulator 後を維持。Provider 承認、effective-date/timezone、missing-day/outage、rate type、revaluation、D-09 rounding は未決。D-02 partial、18 Open+2 Partial/0 closed、R-026 Planned。Google 未選択、auto fallback なし。

次は date policy review。提案: accountant review の operation/recognition 日に有効な CBU rate を accounting に使用。Estimator は最新公開かつ現在有効な rate、future-effective の先行適用なし。Requested date/CBU Date/fetched_at/Nominal は別。前回 rate 継続は有効性を確認し通常 non-publication と outage を区別。Historical rate 未確認は posting block、estimator stale/unavailable。Date/failure policy は未承認。

[CBU effective Date and Nominal reference](https://cbu.uz/uz/arkhiv-kursov-valyut/veb-masteram/). Documentation review only; no rates imported, no API integration or accounting-rule certification.

## D-02 owner-05 / v0.7

Owner 承認: booked UZS は applicable accounting 日に有効な CBU rate、estimator は最新公開かつ現在有効な rate。未公開日は適用を確認した前 rate のみ使用。Historical rate 未確認なら posting block、estimator stale/unavailable。Posted 値は現行 rate で黙って変えない。CBU Date/requested date/fetched_at/nominal を分離。

取引別 recognition date mapping は accountant review 待ち。Timezone/calendar D-04、revaluation・D-09 precision/rounding 未決。D-02 partial 維持:18 Open+2 Partial/0 closed、D-01 framework/reviewer 未決、R-026 Planned。次は D-03 cash vs accrual。提案は accrual income/expense と別 cash-flow view。競合する二つの basis ではなく未承認。

Approval reference: owner explicit current-chat confirmation of the proposed rate-date policy, recorded2026-12-30. This is policy scope approval, not code/import/deploy authorization.

## D-03 owner-01 / v0.8

Owner は発生主義 (accrual) と別 cash-flow 表示を明示承認。一つの recognition basis と別の資金移動 report で、利益を変える cash/accrual 切替ではない。Earned income/incurred expense を該当認識期間に帰属し、入出金・AR/AP を分離。

D-03 Partially approved: advance/fee/refund/loan/capital classification、service recognition evidence/date、gross/operating/net は accountant review 待ち。D-01/D-02 follow-up 維持、17 Open+3 Partial/0 closed、R-026 Planned。D-04 提案のみ:1月1日–12月31日、monthly period・quarterly/annual aggregate、Asia/Tashkent。Start inclusive/end exclusive (翌月00:00)。UTC system timestamp と local accounting date を分離。Late import は closed period を黙って変更せず close/reopen は D-12。

Approval: explicit current-chat owner confirmation, recorded2026-12-30. No accounting framework, statutory compliance, detailed tax rule, implementation or publication approval inferred.

## D-04 owner-01 / v0.9

Owner は1月1日–12月31日の暦年、暦月 accounting period、Asia/Tashkent を選択。Period/timezone scope の承認で statutory framework・詳細 recognition/late-import rule の承認ではない。

D-04 partial: effective/recognition/cutoff mapping、late import、close/reopen 権限は accountant review/D-12 待ち。翌月00:00 exclusive boundary、UTC timestamp/local accounting date 分離は detailed-design 提案。16 Open+4 Partial/0 closed、R-026 Planned。次 D-05: account/transaction/invoice/settlement/balance ごとの authority、sync direction、conflict reviewer。Platform register/bank evidence/external accounting は同一 event を再 post しない。

Approval reference: owner explicit current-chat selection, recorded2026-12-30. No implementation, import, push or deploy authorization.

## D-05 owner-01 / v0.10

Owner は自社 platform を主要 financial register とし bank statement と照合する方針を承認。Approved platform record が register authority、statement は実 bank movement/reconciliation evidence。Register の silent replacement・duplicate posting はしない。

D-05 partial: object/field mapping、import/sync direction、opening balance、settlement link、conflict reviewer 権限は未決。Review queue/no silent overwrite は design proposal、approver 個人は未選択。15 Open+5 Partial/0 closed、R-026 Planned。次 D-06: first bank/provider、実 statement format、minimal read-only import。提案は bank 対応時 CSV/XLSX upload で pilot reconciliation。Bank API/accounting connector は後続別 scope。Format/provider 承認・R-026 integration acceptance 完了ではない。

Approval reference: explicit owner current-chat instruction, recorded2026-12-30. Scope/policy choice only; no code/import/commit/push/deploy authorization.

## Local development batch / v0.11

Owner は D-01…D-05 に基づく development を要求し D-06 bank/import を後続にした。限定 local foundation coding を承認。以前の no-code はこの scope では履歴。20決定全完了は隔離 module の前提ではないが posting/real-data/go-live は関連未決事項に従う。D-06 Deferred、D-01…D-05 Partial、14 Open+5 Partial+1 Deferred/0 closed。Bank reconciliation target は維持。

VERIFIED: services/finance/foundation.ts は frozen pilot settings、currency/decimal-string validation、exact BigInt amount×rate/nominal estimate と source/effective-date/fetched_at/nominal、estimated status を実装。128-character bound は rounding policy ではない。Non-terminating decimal は ROUNDING_POLICY_REQUIRED。Float/exponent、unknown currency、missing/wrong source、future rate、invalid date/rate/nominal は拒否。Prior rate は explicit caller applicability 必須だが authorization/live CBU proof ではない。

HTTP/DB/Auth/Storage/Realtime/frontend wiring・CBU feed call なし。Supplied synthetic/validated evidence の pure estimator のみ。Pilot config は全 tenant の grant ではない。Posting/snapshot/revenue なし。Live estimator/UI/tenant API/CBU adapter は次。R-026 Partial — local domain foundation で financial product acceptance ではない。Recognition/rounding/applicability/freshness/privileged audit contract は必要。

次は read-only estimator tenant/API permission と CBU adapter applicability/freshness/error contract、続いて Finance UI。Bank import/simulator/posting/real finance は別 scope。Push/deploy 承認なし。

VERIFIED local Deno2.1.14: targeted finance12/12; full CI backend list263/263; lint/fmt2 files PASS; full server/index.ts + bright-api/index.ts + finance typecheck0. CI workflow now includes finance tests/quality paths. No new remote CI/build/deploy/browser/DB/CBU acceptance; frontend unchanged. Synthetic rates only, not market quotations. Evidence: /tmp/ai-concierge-finance-foundation-20261230/{tests-final,backend-tests,lint-final,fmt-final,types-final}.log. Initial fetch-time review added impossible-date and millisecond regression coverage before final263/263.

## Local integrated estimator / v0.12

Owner は CBU/local Finance UI/tenant-role checks/tests/docs を承認、push/deploy なし。Baseline main@0ed7441、以前の FA-01/domain work 保持。以前は pure domain のみ。

POST /finance/estimate は Auth subject/session、native_session_active、active DB tenant/membership、platform exclusion を検証。Leader/company_admin/accounting/accountant のみ許可、HR/employee/manager/department_head/platform/unknown 拒否。Tenant header は membership 検証、body は amount/currency1024 bytes/3s のみ。No-store、server trace の metadata audit fail-closed、amount/body なし。CBU 後も Auth/session/tenant/role 再検証。Accountant alias は finance のみ追加、他 grant/RLS/migration なし。

CBU は固定 HTTPS host/currency/date、redirect:error、8s fetch/body timeout、32KiB limit、JSON/currency/rate/nominal/effective-date validation。Asia/Tashkent date。Date-specific response から prior effective rate 適用を確認、future 拒否。Historical accounting/revaluation 認証ではない。Public evidence cache60s/max8、private amount/tenant/result なし、failed-rate/Google fallback なし。Latest は60s以内の観測、effective date/fetched_at は別。

Finance UI: decimal/five currencies/exact UZS/source/rate/nominal/effective/as-of/fetched、UZS は CBU 不要。UZ/EN/RU/JA/mobile/light/dark、estimate 明示。Token/user/tenant/role reset、input/hidden/offline clear、abort/generation guard。Visible result は15s後 clear＋reauthorize/recalculate、client timeout12s。Error は0にしない。Instant push revoke ではない。

VERIFIED local: backend285/285 (263+6 CBU+16 HTTP)、frontend42 files/251/251 (29新規)、full backend/frontend typecheck0、lint/fmt6 files。Vite6.4.3 index-DQpWZKqc.js/index-gPo5NzZX.css、security12 PASS、deploy-env14/14、production audit0 high/critical。Real local Auth/Edge/PostgreSQL/Chromium+public CBU:7 native identity39 checks＋2 platform role6/6、9ロール関連45 check。Leader5 currency、foreign tenant deny、live revoke403/15s clear、audit/session unit。5 locale/theme/mobile variants16/16 PASS、errors/overflow0、dark input screenshot 確認。Production smoke ではない。

独立 local SQL cleanup: finance-ui Auth/tenants/memberships/docs/tasks/notifications/hints 全0、immutable audit 保持。Owner15 paths hash-preserved。Remote DB/Auth/env/secrets 変更なし。Bank import/simulator/ledger/posting/historical recognition/rounding/closing/real financial storage は対象外。R-026 Partial — local integrated estimator。次は owner local Finance review、後続 accounts/write/approval acceptance。Publication は別承認。
