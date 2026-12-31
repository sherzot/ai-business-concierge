# Finance A — 口座と開始残高の計画

## FA-06 deployed / 2027-01-01 JST

PR25 / migrations50 / bright-api85 / Netlify6b3673cd551d856c7a30b1bd; production smoke41+15 PASS. UZS transactions, paired transfer/full reversal and registerBalance are deployed. Posted transaction effects block opening correction/reversal even after transaction reversal; original opening remains immutable. Existing demo/real data preserved. [Transaction contract](../FINANCE_A_TRANSACTIONS.md). [STATUS](STATUS.md).


## 2026-12-31 JST — 承認者氏名をproductionへ反映

[PR24](https://github.com/sherzot/ai-business-concierge/pull/24)：source3be76f43e100c6651e85cc6f922b24dc94045671 → main64fc7c12c50d6dfd0843537b3c5707a821e33d88。20261231124455のみ適用：production49、service wrappertrue/browserfalse/private core servicefalse。bright-api84変更なし。Netlify6b3652a66354052ecc6704a7 ready、published2026-12-31T13:04:08.342Z、32秒。許可済み口座参加者の現在tenant所属名のみ返し、不変UUID監査を保持。

Read-only synthetic accounting API +4言語desktop/mobile30/30 PASS。5 DEMO_1…5とオーナー追加の6件目も保持。DEMO_2 active/version10、元200000.00/Sevara DEMO、現在245000.00/Jasurbek Abdullayev、作成者Adham DEMO。UUID表示なし、runtime/overflow0。管理下@example.test fixtureだけにAuth-issued magic-link sessionを取得、email送信/オーナーlogin/MFA/金融mutationなし。表示名は現在所属名、過去snapshotではない。名前/所属なし時はローカライズfallback。

[PR CI52969234857](https://github.com/sherzot/ai-business-concierge/actions/runs/52969234857)、[main CI52969572672](https://github.com/sherzot/ai-business-concierge/actions/runs/52969572672) SUCCESS：backend311/frontend280/types0/PGlite51+75/deploy-env14/seed guards2/build/security/audit0 high-critical。Local fresh49 migrations/pgTAP327、real Auth/MFA/Edge/Chromium47/47 PASS。Public/artifact14/14 PASS、assets /assets/index-DRtIqDSg.js / /assets/index-cim_7erK.css、secret/JWTなし、production endpoint isolation維持。名前/UI/RPC projectionのみ変更。金額/承認/MFA/role/provider/env/Telegram変更なし。schema/data backup保護保存、restore rehearsal未実施。

4言語DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE/FINANCE_A_ACCOUNTS_OPENING同期。証跡/tmp/ai-concierge-finance-names/{production-names,artifact-smoke,pr-ci-full,main-ci-full,db-deploy,live,pgtap,pglite,frontend}.log、proof JSON/screenshots。Source release33paths、オーナー15files hash変更なし。次はページ更新して氏名review。R-026 partial、実pilot/professional review、FX/transactions/ledger別scope。


## 2026-12-31 JST — Finance 承認者名 — ローカル検証済み

オーナー自身がDEMO_2を承認済み：active/version10。元の200000.00はSevara DEMO、現在の245000.00はJasurbek Abdullayevが承認。UUID表示はUIの不具合だった。金額、不変の承認履歴、maker/checker/MFA規則は維持する。

Detail RPCは、この口座の許可済みdetailに既に登場する参加者について、現在tenantのuser_tenants.full_nameだけをactorNamesとして返す。表示名は現在の所属名であり、過去名snapshotではない。他tenant/Auth/HRへのfallbackはない。名前不明/所属削除時は「氏名を取得できません」。UUIDは監査に保持し、元の承認者/最終修正承認者/作成者/effects/履歴は名前を表示する。Private v1 commandはservice_roleから直接呼べない。service-only wrapperはtransaction locks、session、expiry検証を維持する。

検証：frontend45ファイル/280テスト、PGlite51/51、fresh49 migrations + pgTAP11ファイル/327テスト、実local Auth/MFA/Edge/Chromium47/47、frontend typecheck0、build/security12/audit0 high-critical PASS。schema/data backupはローカル保護保存、restore rehearsalは未実施。Linked dry-runは20261231124455_finance_actor_display_names.sqlのみ、seeds/roles[]。Productionはまだ48 migrations/bright-api84。DB/UI release pending、Edge再deploy不要。

変更：frontend/src/app/accountsTranslations.ts、frontend/src/features/finance/{api/accountsApi.ts,pages/AccountsWorkspace.tsx,__tests__/accountsApi.test.ts,__tests__/AccountsWorkspace.test.tsx}、scripts/test-finance-accounts.mjs、supabase/{migrations/20261231124455_finance_actor_display_names.sql,tests/database/finance_actor_names.test.sql,tests/integration/finance_accounts.test.mjs}、4言語DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE/FINANCE_A_ACCOUNTS_OPENING。証跡/tmp/ai-concierge-finance-names/。オーナー15ファイルを保持。次：CI → DB migration1件 → frontend CD → synthetic demo read-only smoke。R-026 partial、実pilot/professional review、FX/transactions/ledgerは別scope。


## 2026-12-31 JST — Browser Finance approval の CORS hotfix 公開

Owner のエラーを修正。[PR23](https://github.com/sherzot/ai-business-concierge/pull/23)、source9c897860aad6d7b9331f00f20c393ed8a64d56ef → maincc6a76e8eeaca92516c33bc5c43a9f1bb198f7da。Backend の後 frontend を公開。CORS は Idempotency-Key を許可し、3 origin と Auth/MFA/native tenant/independent checker/idempotency/audit を維持。MFA 再登録や権限拡大なし。

Production backend84/Netlify6b364c2419873021a5bf5aaf; CI311+277/local browser46/prod transport4+artifact14 PASS. [STATUS](STATUS.md). Owner が新しい MFA で DEMO_2 を承認し結果を確認。Real pilot/professional review、FX/transactions/ledger は別 scope。

## 2026-12-31 JST — Finance 承認 — CORS hotfix をローカル検証

Owner は MFA 接続済みでも permission/unknown-outcome エラーを報告。Production OPTIONS は正しい origin だが Access-Control-Allow-Headers に Idempotency-Key なし。Browser が API/DB 到達前に POST を阻止。DEMO_2 は frozen/version9、submitted245000.00、owner receipts0/effects1。承認は未実行。MFA/owner 権限の拡張ではなく transport 設定不備。

CORS を共有 businessCors に抽出し Idempotency-Key のみ追加。既存3 origin/methods/credentials/expiry と Auth/MFA/native tenant/maker-checker/audit/idempotency は維持、wildcard/bypass なし。UI は未確認 server response と権限エラーを区別し、同一 key の明示 retry/receipt と自動 mutation retry 禁止を維持。従来 browser テストは主に read。実 browser-origin correction-approve 回帰で不足を補う。

Local Auth/MFA/Edge/PostgreSQL+Chromium46/46 PASS。並列 browser POST correction-approve は200/409、effect1件。No-MFA/self/cross-tenant/replay/reversal/redaction 維持。CORS3件は Auth/tenant/idempotency preflight、未知 origin 拒否、401 response を検証。Backend311/frontend277/types0/lint/fmt/build/security12/audit0 high-critical PASS。Production v83、rollout PENDING。Owner DEMO_2/MFA factor は未変更。

[STATUS](STATUS.md). CI → backend hotfix → frontend → production browser preflight/401/pending 検証。その後 owner が新しい6桁 MFA コードを確認し DEMO_2 を一度承認。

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

> Current local v0.6 / 2026-12-30: Owner は AB-D05…08 と accounts/UZS opening の local implementation/test/docs を承認、push/deploy 禁止。Baseline main@ae77c35、以前4/8決定と deployed estimator のみ。現在 AB-D01…08 owner-approved8/8、local coding 承認。全20 FA-01/実日付/source/reviewer/real-data go-live の承認ではありません。 R-026 **Partial — local accounts/UZS openings; deployed read-only estimator**。次は owner の local Accounts/二者 approval review。Pilot cutover/source/checker/professional review、linked correction/reversal、backup/restore/fresh full replay は real-data gate。Foreign historical FX/rounding/import/simulator/transactions/ledger/payroll は別。記録済 production46 migrations/bright-api81 は変更・再検証なし。別 push/deploy 指示まで local のみ。 [STATUS](STATUS.md). Earlier dated planning/publication records below remain historical.

> 2026-12-30 · Release outcome: CI52763450798 SUCCESS: backend285/285、frontend42 files/251/251、full backend/frontend typecheck、focused PGlite75/75、deploy-env14/14、build/security/production dependency audit PASS。Netlify attempt6b350bfd4d5cc9d94a19c9fd、2ccba47、state=error: “Canceled build due to no content change”、published_at=null。新 artifact 公開なし、app deployment 成功とは記録しません。Production6b3503b2c9e9b9a8faf17266 (775c0c7)/bright-api81 継続。Forced rebuild/backend redeploy なし。 [STATUS](STATUS.md).

> 2026-12-30 · AB-D04 owner-01 / v0.5: Owner は AB-D04 を承認: accounting/accountant が account/opening を準備・提出、別 active leader/company_admin が確認・承認。Maker は複数 role/session でも self-approve 不可。Leader が maker なら別 checker が必要。誤りは理由付きで差戻し、maker が修正再提出、新 version を再承認。金額を問わず適用。独立 checker 不在なら submitted/no activation。AB-D01…04 owner-approved、AB-D05…08 未承認、4 approved policies+4 open。Cutover/source/professional review と他 gate は維持。 Owner は deployment 開始を依頼。既存25ファイル docs-only FA-05 release を GitHub → CI → Netlify production で公開。Accounts/openings は未実装で、公開はその deployment や coding/SQL/実 activation 承認を意味しません。Backend/schema/env/secrets 不変。結果 PENDING、次の entry で証拠記録。

> 2026-12-30 · AB-D03 owner-01 / v0.4: Owner は AB-D03 を承認: UZS/USD/EUR/RUB は小数最大2桁、JPY は整数、整数部分最大12桁。上限999999999999.99、JPY999999999999。余剰小数は拒否し自動丸めなし。Opening は0または正、negative opening/overdraft は延期。Account/opening 金額に適用し CBU rate 精度には適用しません。技術的上限であり支出承認 limit ではありません。AB-D01…03 owner-approved、AB-D04…08 未承認、3 approved policies+5 open。実 cutover 日/source/会計 review、FX rounding/revaluation と FA01-D-09 の残項目は未完了、schema/implementation 未承認。

> 2026-12-30 · AB-D02 owner-01 / v0.3: Owner は会社/tenant ごとに一つの cutover 日付という方針を承認。Opening は Asia/Tashkent 日初直前残高、その日初から後続取引を別計上。月初開始を推奨し、実際の日付は後日 pilot company と会計担当が決定。1月1日は例であり選択日ではありません。Source evidence/会計 review は未完了、FA01-D-07 全体は未完了。AB-D01 と AB-D02 policy owner-approved、AB-D03…08 未承認、2 approved policies+6 open。Coding/実 activation/push/deploy 承認ではありません。

> 2026-12-30 · AB-D01 owner-01 / v0.2: Owner は UZS/USD/EUR/JPY/RUB の口座、1口座1通貨、UZS activation 先行を明示承認。Foreign account は draft として準備し、opening activation は historical CBU/rounding と他の関連 gate 完了まで停止。AB-D01 owner-approved、AB-D02…08 未承認、1 approved+7 open。FA-01 の20決定完了や coding/real-data/push/deploy 承認を意味しません。R-026 Partial — deployed read-only estimator は不変。

2026-12-30 · FA-05 plan v0.6 · **提案、実装は未承認**。今回の依頼は作業・権限・順序の文書化のみです。ローカル文書のみを変更し、コード/SQL/config/push/deploy は行いません。以下の新しい規則は承認済みではありません。[正本](../FINANCE_A_ACCOUNTS_OPENING.md)、[方針](FINANCE_A_POLICY.md)、[状態](STATUS.md)、[監査](../AUDIT_KPI_CONTRACT.md)、[ADR-002](../adr/ADR-002-privileged-access.md)、[ADR-003](../adr/ADR-003-finance-erp.md)。

## 1. 確認済みの基盤と不足

Local main@4ce28f6。foundation.ts は5通貨と exact decimal estimator、routes/finance.ts は POST /finance/estimate のみ、FinancePage は estimator です。確認した migrations に finance account/opening テーブルはありません。保存制約、action 権限、cutover/precision/source 方針、独立 checker、atomic actor/audit/idempotency、口座/review UI、実 DB acceptance が必要です。appendAudit は独立 INSERT で、金融更新との atomicity はありません。既存 MFA helper は AAL2 と300s以内 TOTP を検査しますが、finance write への適用は提案段階です。

直近の記録済み production は PR19/bright-api81、46 role/browser +14 artifact +16 visual checks。今回は production を再検証していません。R-026 は **Partial — deployed read-only estimator**。SaaS payments/subscriptions、HR salary、company profile の銀行情報を口座台帳や開始残高の根拠にしません。

## 2. 最小の実装単位

Cash/bank account カード、一つの initial opening、独立 review、atomic activation を提案します。口座は現金/銀行資産で、ERP chart of accounts ではありません。1口座1固定通貨。UZS/USD/EUR/JPY/RUB で draft、最初の activation は UZS。Foreign activation は historical FX/rounding 承認・試験まで停止します。

カードは tenant/unique code/name/type/currency/state/creator/version、銀行表示は安全な alias/last4 のみ。Opening は account/cutover/元の decimal amount/source type と管理された reference/private note/policy/version/makers/checker。全銀行情報、credential、upload/export/connector は対象外。証拠ファイルには別途 Storage/ACL/retention 契約が必要です。明示して承認した0と opening 未登録を区別。Pilot は nonnegative を提案し、overdraft は別承認とします。

表示は「cutover 時点の承認済み開始残高」。現在の銀行残高/revenue/cash-flow/profit とは表示しません。取引はまだなく、全体 finance KPI は unavailable。FX 根拠なく異なる通貨を合計しません。最新 estimator 値で過去の保存評価を置換しません。将来の FX snapshot は requested/effective date、CBU/rate/nominal/fetched_at、calculation/policy version を保持し、network 呼出しは DB lock 外です。Initial effect は1口座1回、posted amount/currency/cutover は不変。誤りは利用を停止して承認済み linked correction/reversal で対応。Archive/recreate による重複 opening を禁止。Archive は履歴を残し、出金や会計期間締めを意味しません。

## 3. 8決定 — 8方針承認済み・local 実装

実口座の対応には owner 管理の安定した非 credential `source_account_ref` が必要です。Tenant/type/reference/currency は archive を含め unique。Last4/name は表示のみ。Checker が mapping を確認し、新 code で同じ口座の opening を重複登録できません。外部銀行照合の実施を主張するものではありません。

| ID | 推奨案 / 承認者と blocker |
|---|---|
| AB-D01 | **Owner 承認済み:** UZS/USD/EUR/JPY/RUB の口座、1口座1通貨、UZS activation を先行。 | 現在の会話で明示承認、2026-12-30。Scope 決定のみ、coding/実 activation 承認ではなく、他 gate は未完了。 |
| AB-D02 | **Owner が日付方針を承認:** tenant の一つの cutover date、Asia/Tashkent 日初直前残高、日初から後続取引。月初推奨。 | 現 chat 明示承認、2026-12-30。実日付は後日 pilot company/会計担当と決定、evidence/review 未完了。実 activation/FA01-D-07 closure は未承認。 |
| AB-D03 | **Owner 承認:** UZS/USD/EUR/RUB 小数最大2桁、JPY 整数、整数12桁。Max999999999999.99 (JPY999999999999)、余剰小数拒否、自動丸めなし、opening≥0。 | 現 chat 明示承認、2026-12-30。CBU precision は別、technical bound で approval limit ではない。DB representation/implementation、FX rounding/FA01-D-09 会計 review は未完了。 |
| AB-D04 | **Owner 承認:** accounting/accountant が準備、別 active leader/company_admin が承認。Self/multi-role bypass 禁止。Leader-maker は別 checker 必須。理由付き reject、edit/resubmit/reapprove、全金額。 | 現 chat 明示承認、2026-12-30。Checker 不在: submitted/no activation。実 checker は pilot で決定、MFA AB-D05 は別。 |
| AB-D05 | **Owner 承認:** approve/activation/archive は AAL2+300s TOTP、read/draft は active session。Freeze は通常 leader 操作、activation 権限なし | Owner explicit current-chat confirmation,2026-12-30; local implementation authorized, no push/deploy. |
| AB-D06 | **Owner 承認:** manual source type/reference/balance date/private note、4 native finance role tenant read、alias/last4、upload/export 後続 | Owner explicit current-chat confirmation,2026-12-30; local implementation authorized, no push/deploy. |
| AB-D07 | **Owner 承認:** draft edit、posted overwrite/delete 禁止、誤りは freeze/元記録保持。Linked independent correction は real-data go-live 前に別実装 | Owner explicit current-chat confirmation,2026-12-30; local implementation authorized, no push/deploy. |
| AB-D08 | **Owner 承認:** UZS activation 先行、foreign draft は historical CBU snapshot/rounding まで。最新 estimator で過去評価を置換しない | Owner explicit current-chat confirmation,2026-12-30; local implementation authorized, no push/deploy. |

AB-D01…08 **owner-approved8/8**、accounts/UZS opening local coding 承認。Professional review/実 pilot cutover/source/checker/correction/go-live gate は未完了。以下の旧 planning 制限は今回 local scope では歴史記録、公開は別承認。

## 4. 権限の提案

許可はすべて active native session/tenant/membership、現在の DB role、同 tenant object に限定。Estimator 権限から write を自動付与しません。Accounting/accountant alias は action 単位で合意します。

| 操作 | leader/company_admin | accounting/accountant | hr/manager/department_head/employee | super_admin/sub_admin/unknown |
|---|---|---|---|---|
| List/detail | Tenant read | Tenant read | 拒否 | 拒否 |
| Create draft | Maker として | Maker として | 拒否 | 拒否 |
| Edit/cancel/submit/withdraw | 自分の draft、state/version 検査 | 自分の draft、state/version 検査 | 拒否 | 拒否 |
| Reject submitted | 独立 checker、理由必須 | 拒否 | 拒否 | 拒否 |
| Approve+effect+activate | 独立 checker+fresh MFA | 拒否 | 拒否 | 拒否 |
| Archive active | Fresh MFA、履歴保持 | 拒否 | 拒否 | 拒否 |
| Posted edit/delete/currency/date change | 拒否 | 拒否 | 拒否 | 拒否 |
| Finance JIT/export/role grant/payment | 対象外 | 対象外 | 拒否 | 拒否 |

作成者、amount/date/source 編集者、submitter はその version の maker。Role/session 切替や owner 移転で self-approval を回避できません。Leader は他人の draft を編集せず reject。Department label は bank read 権限になりません。Mixed platform/native identity を拒否。既存 JIT の document/task/employee_profile 範囲を finance へ拡張しません。AI に自律的 maker/checker/payment tool は付与しません。

## 5. 整合性と境界

Account draft → active → archived、opening draft → submitted → posted。Reject/withdraw は submitted version を終了し、新 draft version が必要です。Approval+initial effect+activation+verified human audit を一つの commit にし、approved だけ残る中間状態を作りません。Posted は opening の登録で、ERP journal/payment ではありません。

未実装の route 案: GET/POST /finance/accounts、GET /finance/accounts/:id、PATCH /finance/accounts/:id/draft、POST /finance/accounts/:id/opening、PATCH /finance/openings/:id/draft、POST /finance/openings/:id/{submit,withdraw,reject,approve}、POST /finance/accounts/:id/archive、明示的 draft cancel。既存 bright-api prefix を維持。Body allowlist で actor/role/tenant/status/approved_by/balance injection を拒否。expected_version と tenant/action/actor scope の idempotency fingerprint/receipt。同 key/body は1 effect、異なる body は409、replay も現在の権限を再検査。詳細 error/size/rate-limit は03で review。

モデル案: Account、OpeningProposal/immutable version、AcceptedOpening、MutationReceipt、finance audit。Composite tenant FK、tenant-code unique、initial opening unique、state/version 制約。Private/RLS default-deny、browser table CRUD/privileged RPC EXECUTE 禁止。Server は必要な service-only read/transition RPC のみ、broad/default/table-DML grant 禁止。SECDEF は fixed search_path、minimal owner/grants、内部 tenant/session/role 検査。

Transaction は account/proposal と関連 authorization row を一定順で lock/check。Commit 境界で active session/membership/tenant、maker/checker/version/trusted fresh MFA を再検査します。Hono verified context を trusted port で渡し、caller identity flag を信頼しません。Revoke/approve の serialization を実証: revoke が先なら write 拒否、commit が先ならその後の access 拒否。並行 approval も1 effect。Provider/network/notification は lock 外、notification は commit 後の最小 metadata、新しい raw Realtime publication は追加しません。

Atomic audit は actor/action/target/version/outcome/server trace/policy のみ、amount/bank/private note/token は記録しません。正確な値は ACL-protected immutable business version に保存。Write audit failure は rollback、read audit は disclosure 前 fail-closed。appendAudit だけでは不十分で、過去 audit は保持します。Private/no-store、scope/logout/deny/offline/hidden 時の state clear、late response 排除、reconnect 再認証。Mutation 自動 retry は行わず、timeout は authorized idempotency status lookup を使用。

## 6. 実施順序 — すべて Planned

| ID | 作業 / 依存と完了証拠 |
|---|---|
| FA-05-01 | 関連8提案、cutover/source/precision/checker、synthetic expected 値を合意。Coding は別承認。 |
| FA-05-02 | Action/field/role executable permission 契約。01後、native/platform/maker/MFA negative matrix。 |
| FA-05-03 | API/DB/numeric/locks/revoke/idempotency/actor-audit/grants/rollback review。01–02後。 |
| FA-05-04 | Minimal local migration/transactional RPC。03+coding 承認後、synthetic replay+upgrade/pgTAP、破壊的 reset 禁止。 |
| FA-05-05 | Account draft/list/detail/edit/cancel domain/API。04後、unit/HTTP tenant/role/version/injection。 |
| FA-05-06 | UZS opening draft/submit/withdraw/reject/atomic activate。04–05後、実 DB race/retry/self/MFA/revoke/audit rollback。 |
| FA-05-07 | Native accounts/card/opening/review/history UI。05–06後、4言語/mobile/themes/keyboard/missing-zero-error-conflict-MFA。 |
| FA-05-08 | Archive と安全な error/recovery。06–07後、履歴保持/no reopen/delete/currency swap。Recovery 未解決なら実データ停止。 |
| FA-05-09 |2 tenant/9 role+manager alias、実 local Auth/PostgREST/DB/browser。04–08後、16 scenario/cleanup/G1/estimator regression。 |
| FA-05-10 | 別 historical CBU/rounding FX sub-batch。AB-D08/D-09+06/09。Foreign の blocker、local UZS は独立。 |
| FA-05-11 | Local owner review、4言語 docs/checkpoint、typecheck/tests/build/security。09後。 |
| FA-05-12 | 別 push/deploy 承認後のみ backup/restore readiness → migration → backend → frontend → production smoke/cleanup。11後。 |

決定 → permission/API/DB → local DB → accounts → UZS approval → UI/recovery → local acceptance → review。Transactions/AR/AP/payroll/import/closing/ERP へ拡大しません。実 opening 後の rollback は write 停止、audit/version 保持、互換 UI/forward fix。Table drop は禁止、restore は別管理判断です。

## 7. 計画した16 acceptance scenario

| ID | 期待する確認 |
|---|---|
| AB-T01 |2 tenant list/detail/write/FK/receipt isolation。 |
| AB-T02 |9 role+manager、revoked/blocked/unknown/mixed platform 拒否。 |
| AB-T03 | Own draft/state/version、privileged/bank field injection 拒否。 |
| AB-T04 | Role/session/owner/edit による self-approval 禁止、checker 不在 submitted。 |
| AB-T05 | Real AAL2/fresh/expired300s TOTP、logout/expiry、並行 revoke/block/approve。 |
| AB-T06 | Scale/max/decimal/negative/extra precision、explicit zero と missing。 |
| AB-T07 | Cutover/Tashkent/source、将来 historical-import overlap 契約 fixture。 |
| AB-T08 | Retry idempotency/changed payload409/timeout status/revoked replay 拒否。 |
| AB-T09 | Parallel approval/proposal/submit-edit は1 effect、stale409、partial activation なし。 |
| AB-T10 | Atomic audit-outage rollback/read 拒否、exact business values/redacted logs。 |
| AB-T11 | Browser table/RPC/PostgREST embedding/service-DML/SECDEF grants/search_path。 |
| AB-T12 | Posted 不変、archive 履歴保持、no reopen/duplicate。 |
| AB-T13 | Foreign draft/activation gate、historical FX/outage/date/nominal/rounding/revaluation は別 fixture。 |
| AB-T14 |4言語/mobile/themes/keyboard、error/conflict/MFA/double click/switch/late/offline/reconnect。 |
| AB-T15 | Opening は revenue/cash-flow/current-bank KPI 対象外、estimator/billing 分離。 |
| AB-T16 | Synthetic replay+upgrade/backup-recovery rehearsal/cleanup/audit retention/owner data 保持。 |

これは scenario ID で実行済み test 数ではありません。今回は docs link/ID parity/source 不変のみを確認し、app tests/build/migration/browser/remote は0。[PLAN](PLAN.md)、最新 [DEVLOG](DEVLOG.md) が引継ぎです。次は FA-05-01 / AB-D05 finance MFA、その後 AB-D06…08、今は implementation/publication 承認を求めません。

## Local implementation — finance-accounts-v1

Local verification: backend **305/305** (20 new), frontend **44 files/269/269** (18 new), full backend/frontend typecheck0, new backend/script lint6 files PASS; DB pgTAP **9 files/275/275** (81 new); focused PGlite finance18/18 + resource75/75 PASS. Real local Auth/Edge/PostgREST/PostgreSQL/TOTP plus read-only mobile browser UZ/EN/RU/JA: **45/45 PASS**, runtime errors0/overflow0. Browser checks read approved snapshots; they do not certify every UI mutation flow. UI mutations also have React/API tests, real mutation integrity uses Auth/HTTP/DB tests. Build Vite6.4.3 PASS: index-CNHy4r-8.js/index-r7zeDr14.css (synthetic environment, not production). Security12 files/deploy-env14/14/production dependency audit0 high-critical PASS. Existing chunk/dynamic-import/Browserslist warnings remain.

Local migration20261230135852_finance_accounts_openings.sql: private7 tables + service-only finance_accounts_command RPC; browser/direct service table DML denied; RLS+FORCE, immutable initial balances/business versions/audit, exact decimal strings and numeric(14,2), UZS-only opening. Statement-level IAM exclusive / finance shared advisory guard, per-tenant finance serialization and session locks serialize platform/membership/tenant changes and approval. No Auth schema triggers, no raw Realtime publication. New HTTP routes use verified Auth/session/expiry and request bounds8KiB/3s; approve/archive require verified recent300s TOTP+AAL2 in both Edge and DB. Metadata audit and write share one transaction; audit failure rolls back, reads fail closed. Idempotency scoped tenant/actor/key with action/payload match, version conflict409 and reauthorization before replay. Read list50/page, detail history latest100; no invented totals. Cache private/no-store.

Account states draft/active/frozen/archived/cancelled; opening draft/submitted/posted/rejected/withdrawn/cancelled. Rejected/withdrawn proposals retained; resubmission uses new proposal/version. Independent leader/company_admin checker, creator cannot self-approve through another role/session. Explicit sourceVerified confirmation required. First approved UZS opening establishes the tenant cutover date supplied by the user, never an invented pilot date; subsequent dates must match. Future cutover cannot activate early. Source type/reference and balance-as-of date are stored; this is not external evidence certification. No separate document issue-date field or file upload. Posted record overwrite/delete/reopen absent; freeze records private reason, archive preserves history. Linked correction/reversal remains a separate implementation before real-data go-live. Amount is an approved initial balance at cutover, not current bank balance/revenue/cash-flow/profit; reporting KPIs unchanged.

UI: Accounts tab beside existing CBU estimator, five-currency account drafts, own draft edit/cancel, UZS opening/source/note/date form, submit/withdraw, independent source-confirmed review/reject/approve, history/freeze/archive and existing MFA panel. Four locales, light/dark/mobile/keyboard. Tenant/token/user/role remount, hidden/offline/deny clearing, abort/generation isolation, reconnect/visible15s refetch (12s HTTP bound, not instant push revocation). No automatic mutation retries; unknown outcome offers explicit authorized receipt lookup or identical-key resend. Currency/cutover/approved amount cannot be overwritten. No finance JIT/export/connector/bank credentials; HR/manager/department/employee/platform and mixed platform/native identities denied. ACCOUNTANT gains no unrelated access.

Cleanup/read-back:40 synthetic Auth users from4 harness runs removed, memberships/notifications/Realtime hints0. Immutable synthetic history deliberately retained in8 blocked local tenants:20 accounts/4 initial balances/86 finance audit rows; no historical audit purge. Original15 owner paths hash-preserved. Existing isolated local DB upgraded/prototyped; final RPC replaced during iteration, local CLI history repaired after verification, schema_migrations47. PGlite verifies fresh finance schema in a minimal fixture; **no fresh full47-migration Supabase replay or backup/restore rehearsal claimed**. Earlier successful46-migration evidence is not relabelled. Advisor ERROR0/WARN1 (existing public vector); no new security finding.

Retained diagnostics: initial HTTP Context overload typing fixed using explicit Hono Context; SQL fixture required Auth factor timestamps/AMR id/membership full_name, and list SQL alias ambiguity was fixed before final275/275. First browser attempts stopped at closed mobile navigation and then duplicate synthetic account names; real hamburger/backdrop plus account-ID selector gave final45/45, no force-click/security bypass. Failure logs/screenshot retained. A source-copy attempt entered ignored node_modules, was stopped; only local copy/runtime touched, no repo dependencies changed. These synthetic failed attempts explain retained fixture counts. No production request/DB/env/secret/provider/push/deploy/commit in this batch.

Evidence/checkpoint: /tmp/ai-concierge-finance-accounts-local-20261230/ — {backend-full,backend-targeted,backend-types,frontend-final,frontend-types,db-verified,pgtap-full,pglite,resource-pglite,live-verified,build-final,security-final,deploy-env,audit,advisors,lint-final}.log; {live,cleanup}-proof.json; accounts-{en,uz,ru,ja}.png; initial failure logs/browser-failure files; CHECKPOINT.md. Source paths: supabase/functions/server/{index.ts,routes/finance-accounts{,.test}.ts,services/finance/accounts{,.test}.ts}; migration20261230135852; tests/database/finance_accounts.test.sql; tests/integration/finance_accounts.test.mjs; scripts/test-finance-accounts.mjs; .github/workflows/ci.yml; frontend/src/{features/finance/{api/accountsApi.ts,pages/{AccountsWorkspace,FinancePage}.tsx,__tests__/{AccountsWorkspace.test.tsx,accountsApi.test.ts}},app/{accountsTranslations,i18n}.ts,styles/workplace.css}; docs/{FINANCE_A_ACCOUNTS_OPENING,FINANCE_A_POLICY,DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE}.md + English/Russian/日本語; docs/README.md. No ROADMAP change: phase/product direction unchanged.

R-026 **Partial — local accounts/UZS openings; deployed read-only estimator**。次は owner の local Accounts/二者 approval review。Pilot cutover/source/checker/professional review、linked correction/reversal、backup/restore/fresh full replay は real-data gate。Foreign historical FX/rounding/import/simulator/transactions/ledger/payroll は別。記録済 production46 migrations/bright-api81 は変更・再検証なし。別 push/deploy 指示まで local のみ。
