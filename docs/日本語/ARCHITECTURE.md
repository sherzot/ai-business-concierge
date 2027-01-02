# ARCHITECTURE.md — AI Business Concierge

## 2027-01-02 JST — FA-10 production

PR29 source f64effb16c85fc26624d3318e496e222ba42ce03 → first main0be9c467e89f9216d484b9e5c8e1768e0ed8776c; PR30 source b7f3ec7fe62d06e777e3f39248a8a12f5413717d → final application mainf20ea1301821f999040ec441b292fca6fbcd125e. Production54 migrations; bright-api89 ACTIVE, verify_jwt=false with verified app Auth, source SHA256 ef5141cd7e754ea2565f288e4c192d4007714cf6b34e02a4ef0ae75c07e5b29b. Netlify6b38ad2518de1ffa85c37b90 production ready/published2027-01-02T07:54:46.108Z,31s; commitf20ea1301821f999040ec441b292fca6fbcd125e.

Native4 finance-reports-v1/private forced-RLS/source-bound runs/current ACL/atomic audit/read-export MFA; no monetary writes or extra approval/JIT/AI grants. Client API_BASE_URL owns /v1; relative report path /finance/reports (PR30). Legacy G1/accrual boundaries retained. Physical retention/purge and real-source gates remain.

## 2027-01-02 JST — FA-10 local

FA-10 local境界：private forced-RLS readonly projections/events、service-only finance_reports_command、IAM→tenant finance lock、金銭writesなし。actor/tenant/scope/source限定5min run、全条件合計/pages50/current ACL/stale409/atomic audit。Native4 read-export MFAはapprovalと分離。旧snapshotはSQL exact decimal、missing=null。finance-reports-v1と既存g1-07-v1を分離。JIT/department/AI自動grantなし。CSV≤10000rows/5MiB、actor限定authenticated download。期限切れと物理purgeは別、retention gate未完了。

## 2027-01-01 JST — FA-09 — 予算と会計期間をproduction公開

所有者承認のpush/deploy/smoke完了。[PR28](https://github.com/sherzot/ai-business-concierge/pull/28): source624daec5ea71278032da37b0a6e94deb75e37374 → application main4d792e90534e5a597301839d73779a0041858011。Production53 migrations、bright-api88 ACTIVE、既存verify_jwt=falseとアプリ側Auth確認を維持。source SHA256 a4f578c629d00bb883f7affd6f52b137d36fda57ce9739a017e96531f6a3a50c。Netlify6b37592b7c85bc50ab515de2 ready、published2027-01-01T07:44:07.140Z、25s、main一致。

Production43/43 PASS：synthetic実Auth/MFA/browser承認/replay/receipt、self/role/foreign/revoked拒否、pending freeze、parallel close200/409、scoped24h再開とopening変更拒否、不変v1/reclose v2と保存済み履歴snapshot。実銀行形式未検証ならreal-mode締め拒否。4言語desktop/mobile8例で氏名/no UUID/runtime/overflow、実maker UI作成・提出と独立checker UI承認を確認。Public/artifact21/21：health200/anonymous401、production-only endpoints/CSP/HSTS、no secret/JWTとbudget/basis/expiry/asOf公開。synthetic3 Auth/membership削除、2tenant blocked、不変履歴保持。Postflight users0/memberships0、既存6demo code/status/version不変、DEMO_2active/v10。実owner/会社代理の金融操作、bank execution、自動budget seedなし。

[PR CI53108075968](https://github.com/sherzot/ai-business-concierge/actions/runs/53108075968)・[main CI53108539280](https://github.com/sherzot/ai-business-concierge/actions/runs/53108539280) SUCCESS：backend360/frontend319/types0、PGlite75+51+45+68+45+56、deploy-env14/seedguards2/build/security12/audit0high-critical。既存local fresh53/15pgTAP488/ACL restore488/Auth40とproduction数は加算しない。適用は20270101080000のみ、5 BP forced-RLS、service RPCtrue/browserfalse/direct snapshot writefalse/旧4private cores servicefalse。public/private schema/dataと旧backend87 sourceを保護保存。並列backupの一時CLI login衝突は逐次retryで解消、既存collation/circularFK警告を保持。既存3advisor WARN不変、private deny-all INFOは意図通り。production-data restore実証ではない。

4言語DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE、canonical FA-09/policy/README更新。42source paths、既存16hash維持/除外、file/branch削除なし。backendはexact committed archive、frontendはmain Git CD、テスト後app source不変。provider/env/Auth-policy/extension/dependency/Telegram変更なし。evidence /tmp/ai-concierge-fa09-release/。

BP-D01…08承認済み。UZS payment budgetは発生主義方針とは別。実Xalq CSV/source/privacy-retention/professional/cutover/checker受入は未完了、syntheticは実銀行証明ではない。R-026 partial、FA-09 deployed、FA-10 reports/FA-11 scoped UX/FA-12 acceptance/ERP Bは別scope。次は所有者のproduction 予算と会計期間review、FA-10計画は新規依頼後。

## 2027-01-01 JST — FA-09 — BP-D01…08承認、予算と会計期間をローカル実装

Browser → apiClient → bright-api → service-only finance_budget_command →5 private forced-RLS tables。不変budget/mapping改訂・receipts/events/snapshotsとprivate期間state。IAM→tenant lock、独立native checker/fresh DB MFA、expectedVersion/idempotency。FA-05…08 wrappersがlegacy/pending/expiry/action-scope、original/effect/carry-forward/coverageを強制し、旧private coresはservice実行不可。SQL UZS payment actualとUI exact minor units。preflight/fingerprintとsnapshot/lock/receipt/auditはatomic。24h scoped reopen、schedulerなし期限判定、成功締めの捏造なし。氏名はfinancial fingerprintに含めず履歴は保存snapshot。Data API/Realtime/HR/platform/AI/JIT grant追加なし。実銀行形式未検証はreal close拒否。localのみ。

## 2027-01-01 JST — FA-08 — CSV取込と銀行照合をproductionへ公開

[PR27](https://github.com/sherzot/ai-business-concierge/pull/27): source0482a713660700e8c38e5b71d2f672f7404b639f → mainb6db8feea6a2a08bc2401b78722b299e4d9bc057. Production52 migrations; bright-api87 ACTIVE, verify_jwt=false, source SHA256 f8fa6da3f726f64d167dd0010ac6c71173c6333920bb23c7fad2899114f3d65f. Netlify6b3745e27306bbda33e9fc8b ready, published2027-01-01T06:21:47.192Z, 23s. Assets /assets/index-sz27yFXK.js / /assets/index-D95i0wpT.css.

## 2027-01-01 JST — FA-08 — RC-D01…08承認、Xalq banki CSV/照合をローカル実装

FA-08 local境界：browser → apiClient → bright-api → service専用finance_reconciliation_command →7 private forced-RLS tables。CSVはprivate PostgreSQL evidence、Storage/public URL拡張なし。Finance_arap_authでIAM/tenant lock、active session/native role/独立fresh MFA、effect/receipt/audit atomic。Approved source/match/unmatch immutable、旧cash/account wrappersはprivate/service実行不可、reversal/opening guard拡張。Cash/ARAP影響なし。Local52、production変更なし。

## 2027-01-01 JST — FA-07 — 売掛・買掛と支払割当をproductionへ公開

[PR26](https://github.com/sherzot/ai-business-concierge/pull/26): source f995e848dd59a9d76ba95cf2067b45ee1dc7cfae → main c7997633b845a0348edbf06a3938f5a736f2e9c1. Production51 migrations; bright-api86 ACTIVE, verify_jwt=false, source SHA256 2d230058c5f9a2862ff5bc640eb9b4dc0ec666e69af7a8384b49c94810d39920. Netlify 6b3724eb0211cbf468ab7d34 ready, published 2027-01-01T04:01:12.064Z, 27s. Assets /assets/index-Df_a_G9m.js / /assets/index-cim_7erK.css.

## 2027-01-01 JST — FA-07 — AP-D01…08承認、AR/APローカル実装完了

FA-07ローカル境界：browser → apiClient → bright-api → service専用public.finance_arap_command →11 private forced-RLS tables。Browser/service_roleの直接CRUDは禁止、search_path固定、effect/approved snapshotはimmutable。Opening/transactionsとIAM/tenant finance lockを共有。Public finance_transactions_commandはprivate v1 coreを包み、active allocationがあるcash reversalを拒否し先行処理もrollback。Approvalは現在のmembership/session/platform除外、独立maker/checker、DB認証MFA≤300秒を再確認。Effect/audit/version/receiptはatomic、replayも現在の権限が必要。Invoice/allocation/unlinkはcashを変更しません。UUIDは内部identity、氏名は許可されたtenant participantsのみ表示。Provider/dependency/production変更なし。[契約](../FINANCE_A_AR_AP.md)。

## 2027-01-01 JST — FA-06 — 入金・出金・振替をproductionへ公開

[PR25](https://github.com/sherzot/ai-business-concierge/pull/25)：source3bdd931186b0953440a9152765386b8020da2829 → main85c60bf0a9f101a23f3d168d24f6d76eb9049e2c。許可済push/deploy/smoke完了。20261231133601のみ適用：production50、browser RPCfalse/service RPCtrue/direct service effect writefalse。bright-api85 ACTIVE、verify_jwt=falseとverified Auth boundary維持。source SHA256f0d05e6136b78c5a994e13dee03ab3e90b9737e1e3e97c8468aaa1b320d81cf8。Netlify6b3673cd551d856c7a30b1bd ready、published2026-12-31T15:25:32.442Z、29秒。Assets /assets/index-BCLrIWCF.js / /assets/index-cim_7erK.css。

Production smoke41/41 PASS：別synthetic tenants、3種類の実browser posting/replay、source/MFA/maker/employee/cross-tenant deny、transfer conservation、reversal race200/409、overdraft rollback、opening guard、氏名、4言語desktop/mobile/detail/runtime/overflow。Public/artifact15/15 PASS：health200/anonymous401/isolation/no secret-JWT/new UI-API。オーナー/実会社代理の金融操作や銀行送金なし。3 synthetic Auth/memberships削除、2 smoke tenants blocked、不変finance/audit/effects保持。既存demo/real data保持、visible demoへの新取引自動seedなし。

[PR CI52989773240](https://github.com/sherzot/ai-business-concierge/actions/runs/52989773240)、[main CI52990208696](https://github.com/sherzot/ai-business-concierge/actions/runs/52990208696) SUCCESS：backend323/frontend287/types0/PGlite45+51+75/deploy-env14/seed guards2/build/security/audit0 high-critical。Local101/fresh50/pgTAP361/scratch restore361証跡維持。Public/private backupとv84 source保護保存、production restore未実施。Circular FK/data-onlyと既存collation warning保持、remote constraints/collation/roles変更なし。初回Python archive非互換でempty-source deploy拒否、active backend変更なし。その後exact Git archiveから成功、owner copies除外。

4言語DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTUREとcanonical FA-06更新。Source release43paths、owner15files hash変更なし。証跡/tmp/ai-concierge-finance-tx-release/ logs/proofs/8 screenshots、protected backup。Provider/env/secret/Telegram/dependency変更なし。R-026 partial、UZS transactions deployed、FX/import/AR/AP/ledger後続。次owner production Finance → Transactions review、real-pilot professional/source/cutover/checker gateとnext scopeは別。


## FA-06 — local transaction boundary / 2026-12-31

Local private transaction/effect/receipt/event/version/locked-period tables; service-only RPC behind bright-api verified native actor/tenant. Shared IAM/tenant finance locks cover opening and posting. Paired transfer effects, immutable posted records/audit, opening-adjustment guard, independent fresh-MFA checker, unique source reference, today-only/period/no-overdraft checks. Browser business access via API only;4 native finance roles; no platform/JIT write. No bank execution or ERP ledger. [Canonical contract](../FINANCE_A_TRANSACTIONS.md).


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

> 2026-12-30 · Local Finance boundary: private finance_accounts/openings/initial_balances/cutovers/events/versions/receipts, FORCE RLS, no direct browser/service table DML; service-only finance_accounts_command via verified Edge. Atomic independent approval/initial effect/actor-audit, session/role/MFA recheck and IAM statement advisory guard. UZS openings only; foreign drafts, no finance JIT/export/ledger. Local47 migrations, production recorded46 unchanged. Local accounts/UZS opening: native tenant/action/maker-checker/MFA、atomic audit/idempotency/private DB/freeze/archive、backend305/frontend269/pgTAP275/live45 PASS。Production は read-only estimator のみ、rollout なし。 [Contract](FINANCE_A_ACCOUNTS_OPENING.md).

## 2026-12-30 — Local Finance estimator boundary

POST /finance/estimate は Auth subject/session、native_session_active、active DB tenant/membership、platform exclusion を検証。Leader/company_admin/accounting/accountant のみ許可、HR/employee/manager/department_head/platform/unknown 拒否。Tenant header は membership 検証、body は amount/currency1024 bytes/3s のみ。No-store、server trace の metadata audit fail-closed、amount/body なし。CBU 後も Auth/session/tenant/role 再検証。Accountant alias は finance のみ追加、他 grant/RLS/migration なし。

CBU は固定 HTTPS host/currency/date、redirect:error、8s fetch/body timeout、32KiB limit、JSON/currency/rate/nominal/effective-date validation。Asia/Tashkent date。Date-specific response から prior effective rate 適用を確認、future 拒否。Historical accounting/revaluation 認証ではない。Public evidence cache60s/max8、private amount/tenant/result なし、failed-rate/Google fallback なし。Latest は60s以内の観測、effective date/fetched_at は別。

Finance UI: decimal/five currencies/exact UZS/source/rate/nominal/effective/as-of/fetched、UZS は CBU 不要。UZ/EN/RU/JA/mobile/light/dark、estimate 明示。Token/user/tenant/role reset、input/hidden/offline clear、abort/generation guard。Visible result は15s後 clear＋reauthorize/recalculate、client timeout12s。Error は0にしない。Instant push revoke ではない。

[STATUS](STATUS.md). Local integration only, no publication.

## 2026-12-30 — LP・ロール別ワークデスク — 実際のローカル frontend

Public LP demo は synthetic local data のみで private Auth/report API は呼ばない。Native は useDashboard/useScopedData 経由の既存 scoped API を使い、frontend role/action filter は server ACL を代替しない。Platform admin は metadata API のみ、unknown/platform role は native dashboard を load しない。Token/user/tenant/role 分離と error/empty を維持し finance/planned KPI を捏造しない。この frontend 境界は deploy 済み。Runtime 証跡は STATUS。

[STATUS](STATUS.md).

## 2026-12-30 — G1 follow-up — ローカル JIT/MFA UI と所有者レビュー

20261230025626_ownership_review.sql と GET/POST /ownership/review は有効な native leader/company_admin と fresh MFA が必要。service-only RPC が session liveness・tenant・actor・有効な native recipient membership を確認。owner_id NULL/deleted_at NULL の document/task/Inbox のみ、1リソース・明示 owner・confirmed=true。UUID keyset50件と next sentinel、label/ID/部署/日時のみで body は返さない。row lock/409 で並行上書きを拒否。既存 owner/ACL/部署は維持、task/document row_version を増加。所有者と private metadata-only append-only audit は同一トランザクションで、audit 障害時は owner/version を rollback。metadata/exporter/assignee から推測しない。

token/user/tenant/role 変更で security subtree を再生成し、要求取消と private state 消去。JIT projection は最大15秒または grant expiry まで。blur/offline/visibility/hide でも消去し、遅延 read/enrollment が秘密を再表示しない。再表示は毎回新たに権限確認・監査。remote revoke による即時 push 消去保証ではなく、表示済み結果は最大15秒残り得る。localStorage/query persistence なし、HTTP no-store・5s fetch abort。

[STATUS](STATUS.md) · [JIT contract](JIT_SUPPORT_ACCESS.md). Local only; no remote rollout.

> 2026-12-29 G1-07 local contract: 新規 DB audit は before/after 全行 snapshot ではなく metadata のみ。append-only とし service UPDATE/DELETE/TRUNCATE を剥奪。Application actor は検証済み Auth context のみから取得。DB service change の人間 actor を owner から推測せず unattributed/database と明記。Trace はサーバー UUID、path は route template。X-User-Id/X-Trace-Id を actor/trace の根拠にせず raw IP/user-agent を保存しない。拒否された要求でも検証済み Auth subject を記録し、許可されない tenant header を canonical scope にしない。新規 AI logs は input/output/context/tool content と raw provider error を除外し metadata allowlist を適用。Supabase が返す error も audit failure として扱う。 HR/document/task read、document search/polish/export、resource mutation intent audit は fail-closed。Member mutation attempt、認可済み role/password intent、MFA 認可済み platform write を監査し、audit outage 時は role/password side effect 前に503。通常 request/outcome logs は best-effort で、commit 済み処理の rollback を装わない。既存 private atomic JIT read+audit は維持。 KPI sources/availability and remaining boundaries: [AUDIT_KPI_CONTRACT](AUDIT_KPI_CONTRACT.md). No remote deployment.

## 2026-12-29 — G1-06 local Realtime境界

Raw business tablesはbrowser/publicationに非公開。BrowserはAuthとrecipient/session RLS付きcoalesced realtime_invalidationsのみ。Business payloadはAPI snapshotで再承認。Inbox ACL/current task-document-HR notification scope/native session必須。Poll 15s/access timeout 5s/reconnect snapshot/token-tenant-scope cache isolation。Source RLS保持、production rollout未実施。[契約](REALTIME_ACCESS.md)。


## 2026-12-29 — Active backendのexplicit service_role grants（local）

現コードoperation用の追加grantでdefault/all-table権限ではない。Browser/private JIT/RLS変更なし。Template maintenanceはmigration、local fixtureはpostgres。Legacy Telegram/sales_botsとRPC-only tablesにdirect grantなし。既存service_role権限revokeなし。

| Table | Added service_role operations | Code |
|---|---|---|
| doc_templates | SELECT | server/index.ts: doc-templates, docs/generate |
| subscriptions | SELECT | services/usage-tracking.ts, services/hr-candidate/quota.ts |
| usage_tracking | SELECT | services/usage-tracking.ts |
| ai_usage_logs | INSERT | server/index.ts: insertAiUsageLog |
| ai_feedback | INSERT | server/index.ts: ai/feedback |
| contact_requests | SELECT, INSERT, UPDATE | server/index.ts: contact, onboarding, admin contacts/health |
| knowledge_base | SELECT, INSERT, UPDATE, DELETE | server/index.ts: global admin KB; services/knowledge-base.ts |

Migration: `20261229114419_restore_active_backend_service_grants.sql`. PostgreSQL grant regression: `supabase/tests/database/active_backend_service_grants.test.sql` (38 checks). Runtime evidence: [STATUS](STATUS.md).


## 2026-12-29 — G1-04 ローカルsecurity境界

Platform membershipはtenant業務権限ではなく、active platform/native混在identityもbusiness API/Realtime dataから除外。Platformはmetadata allowlistとadmin permissionのみ。JITは専用read RPC: 一つのtenant/resource/fields、独立tenant owner承認、AAL2/recent TOTP、元のAuth session、最大30分TTL、revoke/current-role確認。Grant行lockのもとprojectionとauditを原子的に処理。Private grant/eventはbrowser/service client直接アクセス禁止。Admin AI/riskとtenant KBも迂回経路にしない。[契約とローカル制限](JIT_SUPPORT_ACCESS.md)。Runtime/production acceptanceは未実施。


## 2026-12-29 — G1-02/G1-03 — HR・リソースのローカル権限制御

承認範囲はローカル修正・テスト・文書のみでpush/deployなし。従来はtenant membershipのみで他人の機密HR情報やtenant全体の資源に到達できた。resource-access policyとresource-authorization middlewareで実際のactive DB membership/role/departmentを検証し、global platform contextを権限にしない。HR/leader/company_adminと本人はfull profile、department managerは自部署の業務項目のみ。salary/passport/IDs/contact/notes/emergencyは部署表示から除外。他employee/accountingは本人のみ。profile writeはHR/ownerに限定しself/protected leadership/platform対象は禁止。authorization department変更はleader/company_adminのみ。

Task：owner/tenant ownerと自部署department managerが管理、assigneeはread/status/acknowledgeのみ。active同一tenant担当者を検証し名前・部署はserver由来。Document：owner/tenant owner、明示的department-visibleならdepartment managerが管理。assigned/shared/department readerはread/exportのみ。list/detail/search/export/polish/update/deleteとtask/document dashboard/analyticsをDB query内でscope化。ACL変更はowner/tenant owner。metadata.ownerは表示labelで権限ではなく、owner/ACL/binary metadata偽装を拒否。recipient grantはdelegation制限、HR/accountingに自動的tenant-wide権限なし。

20261229000000_resource_ownership_authorization.sqlでtask owner_id/department/row_version、document owner_id/department/assignee_id/shared_with/visibilityを追加。doc_generated.user_idはexportで変わるため作成者の根拠ではなく、legacy ownerはすべてNULLを保持。推測backfillなし、legacy documentはowner reviewまで一般user非公開。restrictive task SELECT RLSでowner/assignee/department manager制限。browser HR/doc/chunk/generated権限を閉鎖しserviceアクセス維持。triggerでprofile departmentとcanonical membershipを同一transactionで同期。task due_date/dueDate整合、以前のmember-management修正を保持。

未完了：real Supabase replay、21-case pgTAP/Auth acceptance（Docker daemon停止）、PostgREST embedded search/browser acceptance、legacy owner review。G1-04 JIT、残G1-06 Inbox/reconnect/revoke/payload、G1-07 audit/redactionとreal KPIは別。rolloutはmigration→backend、backupとowner承認が必要。remote schema/secrets/env変更なし。次はlocal Supabase復旧とintegration acceptance、不可ならG1-04 design。


## 2026-12-29 — G1-01/G1-05 ローカル権限制御の修正

今回の承認範囲はG1-01/G1-05のローカル修正、テスト、文書のみ。従来はresetで対象tenant所属を確認せず、HRがleaderを付与できた。member-management.tsは呼出者の実際のactive tenant assignmentをDBで確認し、global super-admin contextを権限とみなさない。HRはemployeeのみ、leader/company_adminはHR/accounting/accountant/department_head/manager/employeeのみ管理可能。自己、owner/platform/unknown role、blocked/terminated対象は拒否。role updateは確認したrole/statusのCASと競合409を使用。作成/inviteもAuth呼出し前に同じ上限を適用。

link/set両方で対象の同一tenant所属と管理権限を要求。他tenant assignmentがあればblocked状態でもglobal credential変更を拒否。redirectはserver APP_URLのみでrequest Originを使用しない。setは12文字以上のstring、raw DB/Authエラーは非公開。秘密情報や個人情報は記録していない。

残作業：G1-02/03 HR/document/task object/field scope、G1-04 JIT/platform、G1-06 Realtime、G1-07 actor/redaction/privileged audit。次はG1-02/03 acceptance matrix設計。実non-production Auth/DB integration、credentialとmembership/grant/revocationの並行変更に対するtransactional policy、rolloutは別途。R-029 Partialは今回のlocal sliceのみで、JIT/権限全体の完成ではない。


## 2026-12-28 — 製品方針とdesign gates

50–200名のSMB向けAI-native Business OS / Digital Workplace。日常業務はロール別の自社ワークスペース内で実施。Telegramのbot/channel/group/webhook/API/connectorをすべて対象外にし、内製Messenger、Inbox、通知、AI Concierge、Tasks、Approvals、Docs、Reportsに置換する。他の業務データ連携は個別審査で残せる。

Super Adminはプラットフォーム全体を管理。ただし機密テナントデータへのアクセスは承認・監査・期限/範囲付きJIT grantとMFA（原則read-only）。Sub Adminは委任範囲のみで同等ではない。Ownerは自社、HRは許可された従業員/case、Accountantは財務/給与、Headは自部門、Employeeは本人/担当/共有、任意のSales/Auditorと委任されたAI。API/DB/storage/realtimeでaction/object/field/tenant単位default-deny。

Finance A: 実データに基づく入出金、口座、債権債務、予算、照合、会計連携。Finance B: ERP仕訳、給与、国別税務。SaaS課金とは別。未取得データはnot_available、架空のKPIは禁止。AI COO/CFOは根拠付き提案のみ、機微な操作は人が承認する。

[BUSINESS_OS_DESIGN.md](../BUSINESS_OS_DESIGN.md) · [ADR-001](../adr/ADR-001-native-workplace.md) · [ADR-002](../adr/ADR-002-privileged-access.md) · [ADR-003](../adr/ADR-003-finance-erp.md)

Current React/Vite + Hono/Deno + Supabase Auth/Postgres/Realtime/private Storage + Netlify remain. Modular monolith. Current architecture and remaining legacy handlers below are inventory, not target authorization or a mandate to activate Telegram. Detailed API/data/event/permissions/test contracts require separate approval. No stack migration.

> プロジェクトアーキテクチャ、設計パターン、ユニットテストルール
> バージョン: 1.3 | 更新: 2026-08-21
>
> Current runtime statusは[STATUS.md](STATUS.md)。`hr-candidate`はpartial。Bounded adapters、local PDF/DOCXとprivate sanitized-text in-memory seam、request policy、PostgreSQL quota/finally-release、multipart、tenant/request-scoped server provider/accounting composition、injectable provider-stage orchestration、30s-deadline application execution、typed `AI_UNAVAILABLE`、deterministic merge/scoring/reportはreal。Live smokeとfull HTTP wiringはproduction-readyではない。

---

## 1. 全体アーキテクチャ

```
┌─────────────────────────────────────────────────────────────┐
│                     PRESENTATION                            │
│   React Pages + Telegram Handlers + Hono Route handlers     │
├─────────────────────────────────────────────────────────────┤
│                     APPLICATION                             │
│   React Hooks (ViewModel) + Use Cases + Orchestrators       │
├─────────────────────────────────────────────────────────────┤
│                       DOMAIN                                │
│   Entities · Value Objects · Domain Services · Interfaces   │
├─────────────────────────────────────────────────────────────┤
│                   INFRASTRUCTURE                            │
│   API calls · Supabase · External APIs · Cache              │
└─────────────────────────────────────────────────────────────┘
```

**ルール:** 各レイヤーは自分自身または下位レイヤーのみインポートできます。下位レイヤーは上位レイヤーを知らない。

### 1.1 Deliveryとenvironmentの境界

- 有効なhosting pathは`GitHub -> Netlify`のみ。Vercelはruntime、preview、deployment platformとして使用しない。
- Netlifyの`production` contextはproduction Supabase projectのみに接続する。
- `deploy-preview`、`branch-deploy`、`dev` contextは別のstaging Supabase projectへ接続し、production project ref、key、secret、実データを使用しない。
- Supabase FreeにはBranchingがないため、stagingは別projectとする。Schemaはversioned migrationのみで同期し、test dataはsynthetic seedで作成する。
- `validate:deploy-env` build guardはcontext/project不一致時にfail-closedで停止する。CSPは選択したproject refからbuild時に生成する。

### 1.2 AI文書作成private binary境界

- PDF/DOCXは`bright-api`内だけで生成する。Browserはbinaryを生成せず、Supabase Storageへdirect CRUDしない。
- Binaryはprivate `generated-documents`のimmutable `<tenant>/<user>/documents/<document-id>/document-<storage-version>.<pdf|docx>` pathへ保存する。`storage_path` CASがparallel exportをserializeし、publishは5分provisional leaseを取得、URL signing後に`download_expires_at`を65秒へpinする。`documents.row_version`はedit/export/deleteのCAS boundaryで、旧objectは新metadata/document commit後だけ削除。Legacy pathsはread可能、restrictive policyがdirect browser accessを遮断する。
- `bright-api`はactive tenant membershipを確認する。GenerateはO(n) PDF wrappingでbinaryを準備してからdocument DB rowをpublish。Downloadは60秒signed URLのみ。Exportはeditable contentから再生成し、delete/compensationはDB-first後にprivate objectをcleanupする。
- Pinned Noto Sans JP OTFをSHA-256検証し4言語をcoverする。PDFへfull embed、DOCXへobfuscated `.odttf`としてembedし、private `document-assets`へcacheする。

### 1.3 AI文書作成polishing境界

- Browserはcurrent editable draftとuser instructionをtenant-scoped `POST /docs/:id/polish`で送信し、`bright-api`はdocumentがactive tenantに属することを最初に確認する。
- Model outputはDBへ自動保存しない。Frontendはedit textarea previewへだけ適用し、既存optimistic document updateはuserが**保存**を選択した場合のみ実行する。Request中にdraft revisionが変わった場合、遅いAI resultを適用しない。Modalはshort viewport内に制限しinternal scrollを使う。
- System promptはdocument title/contentをuntrusted dataとして分離する。Tenant scope、完全なprompt、effective output-token budgetをSHA-256 cache keyへ含める。Shared document chatは2,000-token default、polishingはexplicit 8,000を使用する。
- Raw document、output、instruction textはobservability storageへ書かず、interaction logはinstruction lengthのみ保持する。Provider tokens/costはoutput validation前に計上する。Authoritative polishing plan-quota check+incrementはservice-role-only `reserve_ai_request`内の1つのatomic PostgreSQL statementで実行し、provider callが完了しない場合はreservationを戻す。Safety、DB-backed minute rate limit、4-locale standard error envelope、fetchからcomplete response-body parsingまでを対象にするbounded timeoutをprovider boundaryで適用する。

---

## 2. フロントエンドアーキテクチャ

### 2.1 Feature Slice + Clean Architecture

各フィーチャーには4つのレイヤーが必要です:

```
features/
  {domain}/
    types.ts              # Domain: Entity + Value Object + Interfaceの定義
    api/                  # Infrastructure: サーバーとの通信
      {domain}Api.ts
    hooks/                # Application: ViewModel
      use{Domain}.ts
    components/           # Presentation: Pure UIブロック
      {Domain}Card.tsx
      {Domain}Form.tsx
    pages/                # Presentation: Thin routingシェル
      {Domain}Page.tsx
    __tests__/
      {domain}Api.test.ts
      use{Domain}.test.ts
      {Domain}Card.test.tsx
```

### 2.2 レイヤーの責務

#### `types.ts` — Domainレイヤー
```typescript
// ✅ 正しい: 完全なエンティティ + value objects
export type TaskStatus = 'todo' | 'in_progress' | 'review' | 'done';
export type Task = {
  id: string;
  title: string;
  status: TaskStatus;
  dueDate: string | null;
};
export type CreateTaskInput = Omit<Task, 'id'>;

// ❌ 誤り: 空のplaceholder
export type Task = { id: string };
```

#### `api/` — Infrastructureレイヤー
```typescript
// ✅ 正しい: 型付き、no 'any'
export async function createTask(tenantId: string, input: CreateTaskInput): Promise<Task>

// ❌ 誤り: any型の使用
export async function createTask(tenantId: string, task: any)
```

#### `hooks/` — Applicationレイヤー
```typescript
// ✅ 正しい: すべての状態+ロジックをhookに
export function useTasks(tenantId: string) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  return { tasks, loading, error, create, remove };
}
```

#### `pages/` — Presentationレイヤー
```typescript
// ✅ 正しい: hookとrenderのみ
export function TasksPage({ tenant }: { tenant: TenantAssignment }) {
  const { tasks, loading, error, create } = useTasks(tenant.id);
  if (loading) return <Spinner />;
  return <TaskBoard tasks={tasks} onCreate={create} />;
}
```

---

## 3. バックエンドアーキテクチャ（Hono + Deno）

### 3.1 フォルダ構造

```
supabase/functions/server/
  domain/types.ts
  application/
    services/
      llm-router.ts
      knowledge-base.ts
      hr-candidate/        ← PARTIAL; adapters/request/quota/multipart/orchestratorはreal、semantic LLM stubが残る
        index.ts
        types.ts
        candidate-scorer.ts
        github-analyzer.ts
        cv-parser.ts
  infrastructure/
    repositories/
      task-repository.ts
  presentation/
    routes/
      hr-candidate.ts
      tasks.ts
    middleware/
      auth.ts
      tenant.ts
  index.ts
```

### 3.2 Route Handler — Thinの原則

```typescript
// ✅ 正しい: handlerはHTTPのみ、ロジックはserviceに
router.post("/tasks", authMiddleware, tenantMiddleware, async (c) => {
  const body = await c.req.json();
  const task = await createTaskUseCase(c.var.tenantId, body);
  return c.json({ data: task });
});
```

---

## 4. 設計パターン

### 4.1 Repositoryパターン
```typescript
export interface ITaskRepository {
  findAll(tenantId: string): Promise<Task[]>;
  create(tenantId: string, input: CreateTaskInput): Promise<Task>;
}
```

### 4.2 Strategyパターン — LLMルーター
```typescript
// simple → Haiku、document → Sonnet、analysis → Sonnet
const complexity = classifyComplexity(message);
const model = selectModel(complexity);
```

### 4.3 Observerパターン — Realtime
```typescript
supabase.channel('tasks').on('postgres_changes', ...).subscribe();
```

### 4.4 Facadeパターン — apiClient
```typescript
apiRequest<Task[]>("/tasks", { tenantId });
```

---

## 5. ユニットテスト

### 5.1 スタック
| レイヤー | 技術 |
|---|---|
| フロントエンド | Vitest + @testing-library/react + @testing-library/jest-dom |
| バックエンド（Deno）| Deno組み込みテストランナー |

### 5.2 テストファイルの場所
```
features/tasks/__tests__/
  tasksApi.test.ts
  useTasks.test.ts
  TaskCard.test.tsx
```

### 5.3 カバレッジ目標
| レイヤー | 目標 |
|---|---|
| Domain | 100% |
| Application | 80%+ |
| Infrastructure | 70%+ |
| Presentation | 60%+ |

---

## 6. 命名規則

| 要素 | パターン | 例 |
|---|---|---|
| Feature hook | `use{Domain}` | `useTasks` |
| Repositoryクラス | `{Domain}ApiRepository` | `TaskApiRepository` |
| Use case関数 | `{verb}{Domain}UseCase` | `createTaskUseCase` |
| Domainタイプ | PascalCase | `Task`、`TaskStatus` |
| テストファイル | `{subject}.test.ts(x)` | `tasksApi.test.ts` |

---

## 7. アンチパターン（やってはいけないこと）

| アンチパターン | 代わりに |
|---|---|
| `task: any`パラメータ | `CreateTaskInput`型付きインターフェース |
| 500行超のページ | ロジックをhookへ、UIをcomponentへ |
| route handlerに50行超のビジネスロジック | service / use case |
| テストのないフィーチャー | `__tests__/`フォルダ + 最低3テスト |

---

*ARCHITECTURE.md — AI Business Concierge v1.0 · 2026-05-05*
*HR Candidateはtarget modular pattern。Bounded adapter/request/quota-lifecycle/multipart/orchestrator/30s-deadline application、private in-memory CV seam、minimized prompt/injectable provider-stage/strict output、server key/accounting composition、typed `AI_UNAVAILABLE`、deterministic merge boundaryはreal、live smoke/full HTTP wiringはpartial scaffold。*
