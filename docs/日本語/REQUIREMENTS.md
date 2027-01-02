# AI Business Concierge – 要件定義

## 2027-01-02 JST — FA-10 — 財務レポートとKPIを本番公開

所有者承認のpush/deploy/smokeを完了。PR29 source f64effb16c85fc26624d3318e496e222ba42ce03 → first main0be9c467e89f9216d484b9e5c8e1768e0ed8776c; PR30 source b7f3ec7fe62d06e777e3f39248a8a12f5413717d → final application mainf20ea1301821f999040ec441b292fca6fbcd125e. Production54 migrations; bright-api89 ACTIVE, verify_jwt=false with verified app Auth, source SHA256 ef5141cd7e754ea2565f288e4c192d4007714cf6b34e02a4ef0ae75c07e5b29b. Netlify6b38ad2518de1ffa85c37b90 production ready/published2027-01-02T07:54:46.108Z,31s; commitf20ea1301821f999040ec441b292fca6fbcd125e.

最初のbrowser smokeでreport clientの/v1重複による404を検出。API/public passをbrowser成功と扱わず、PR30でrelative baseを/finance/reportsへ修正しgenerate/page/download URL regressionを追加。Targeted19/typecheck0、PR30/final main CI SUCCESS：frontend338/backend targeted372/PGlite75+51+45+68+45+56+50/deploy-env14/seedguards2/build/security12/audit0high-critical。以前のlocal backend384/3ignored/fresh54/16pgTAP519/ACL restore519/Auth36は別証跡。hotfixでDB/backend変更なし。

最終production real Auth/MFA/Edge/Chromium36/36 PASS。native4自社read、AAL1 export拒否、会計担当fresh MFA export/download、foreign tenant/actor/employee拒否、source stale409、正確な1500000.03 UI/CSV、7 reports/invalid scope/current revokeを検証。UZ/EN/RU/JA desktop/mobile8画面、names/noUUID/runtime/overflow、実UI CSV取得、HTTP/Auth/API interceptionなし。Public/artifact24/24：health200/anonymous401、production endpoints/CSP/HSTS、secret/JWTなし、report/MFA/source/CSS。各runでsynthetic5 Auth/membership削除、2tenant blocked、不変履歴保持。失敗runは合算しない。Postflight users0/membership0/active smoke tenants0。既存6demoのcode/status/version不変、DEMO_2active/v10維持。実企業・所有者の金銭操作、bank execution、auto demo seedなし。

migration20270101120000のみ、2 private forced-RLS、service RPCtrue/browserfalse/direct service readfalse。Protected schema/data/backend88 backups0600/root0700。既存collation/circularFKと3 advisor WARN維持、deny-all INFO55→57は想定内。Previewは既存staging projectのためproduction-only CSP assertion対象外、実production24はpass。Pages changed NEUTRALは情報のみ、必須gate成功。Provider/env/Auth-policy/dependency/Telegram変更なし、所有者16 artifacts hash維持・release対象外、ファイル・branch削除なし。

R-026 partial/FA-10 deployed。実Xalq/source/privacy-retention/professional/cutover、report physical retention/purge、accrual P&L/tax/FX/ERP B、FA-11/12未完了。5分expiryは物理削除ではなくreal-bank close blockerも維持。次は所有者production review、FA-11 scoped UX/source acceptanceは別scope。[PR29](https://github.com/sherzot/ai-business-concierge/pull/29), [PR30](https://github.com/sherzot/ai-business-concierge/pull/30), [final main CI](https://github.com/sherzot/ai-business-concierge/actions/runs/53268820681), [production deploy](https://app.netlify.com/projects/ai-business-concierge1/deploys/6b38ad2518de1ffa85c37b90). Evidence /tmp/ai-concierge-fa10-release/: production/local-proof.json,8 screenshots/browser-export.csv, artifact-proof.json, CI logs, protected backups, CHECKPOINT.md.

## 2027-01-02 JST — FA-10 — RP-D01…08承認、財務レポートとKPIをローカル実装

所有者がRP8決定とローカル実装・テスト・文書を承認。従来は計画のみ。財務→財務レポートとKPIに月次UZS残高、符号付き資金移動・内部振替・取消、AR/AP aging・未割当支払、確認済み支払予算対実績、銀行照合差額・範囲、承認済み締め履歴と現在の承認待ちを追加。Native4の自社範囲のみ、全read/export/downloadで現在のAuth/session/role/tenantを再確認。platform/JIT/HR/department/AI権限の自動追加なし。発生主義は維持、資金移動は利益ではなくCBU推計も記帳事実ではない。generic g1-07-v1と未提供KPIは維持。

追加migration20270101120000、ローカル計54。private forced-RLS不変report runs/eventsとservice-only finance_reports_command、finance lock内の整合的な集計とSQL exact decimal text。actor/scope/sourceに結び付く5分run、全条件合計と50行ページ、同一run再利用、stale409・期限・現在ACL・atomic fail-closed audit。CSV≤10000rows/5MiB、Auth/DB MFA≤300s、actor限定authenticated downloadとformula text対策。会計担当の出力権限は承認権限を付与しない。期限切れはアクセス拒否でありtechnical runsの物理削除ではない。retention/purgeは管理上の未完了gate。

現在記録によるlive値と承認済み過去snapshotを分離。旧numeric JSONはSQLで正確な文字列に抽出。未保存項目はnull/unavailable、現在値による補完・過去書換えなし。再開中・期限切れ期間は未確定。予算trendは同一policy/basis/modeの比較可能な完全な隣接確定月・無filterのみ。分母0はpercent=null、絶対差は維持。他の未証明trendはunavailable。4言語responsive、filters/drilldown/source/MFA、許可されたdashboard残高card。UUIDは表示しない。

最終検証：PGlite50、backend384 passed/既存3 ignored、frontend55files/337 passed、両typecheck0。Fresh54 migrations/16pgTAPfiles/519 PASS。ACL/ownerを維持したfull fresh dumpを別scratch DBへrestore、519 PASS。最初のpostgres restoreはSET ROLE ownershipで停止。新しい隔離DBに既存supabase_adminでACL/ownerを除去せず復元。本番restoreの主張なし。実local Auth/MFA/Edge/Chromium36 PASS、実Finance UI/CSV、native4/AAL1/foreign actor/tenant/revoke/stale、8 locale/viewport screenshots、runtime/overflowなし。synthetic5 Auth/membership削除、2tenant blocked、不変synthetic履歴保持。失敗したharness runを最終件数に加算しない。Build/security12/audit0high-critical/fmt/lint PASS。既存chunk/Browserslist警告維持。fixture/config/type/SQL aliasの初期問題は最終検証前に修正。

実Xalq CSV/source/privacy-retention/professional/cutover、accrual P&L/tax/FX/ERP B、FA-11/12は未完了。実銀行close blocker維持。R-026 partial：FA-10はlocal、最終記録production PR28/53/bright-api88はremote再検証なし。main ad40c73、commit/push/deploy/provider/Auth-policy/dependency/Telegram変更なし。所有者16 artifactsのhash維持。証跡/tmp/ai-concierge-fa10-impl/、final-browser/protected backup/CHECKPOINT.md。次は所有者local review、公開は別途明示許可。

Changed: supabase/migrations/20270101120000_finance_reports.sql; server index/routes/finance-reports{,.test}.ts/services/finance/reports{,.test}.ts; frontend FinancePage/ReportsWorkspace/reportsApi/tests/financeReportTranslations/i18n/RoleBasedDashboard/workplace.css; scripts/test-finance-reports.mjs; pgTAP/integration finance_reports; CI; canonical FA-10/README/AUDIT_KPI_CONTRACT and four-language DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE.

## 2027-01-01 JST — FA-10 — 財務レポートとKPIのローカル計画

所有者はFA-10の作業・不足点・証拠・計算式・権限・順序を依頼。文書のみ。[Canonical FA-10](../FINANCE_A_REPORTS_KPI.md)に10作業と未承認8判断RP-D01…08を整理。月次UZS register/cash flow、AR/AP aging、payment-budget actual、bank source state、closed snapshots、current finance queueを提案。実装・export・権限承認ではない。

確認したgap: generic g1-07-v1 Dashboard/Reportsはnative finance未接続、client CSVはaudited financial exportではない。Latest opening/register/bank viewは任意のhistorical knowledge APIではなく、effective-date ARAPもas-known snapshotではない。FA-09 close revision v1/v2とschema versionは別。保存snapshotにないmetricをlive rowsで補完しない。Numeric JSONはSQL exact decimal adapterが必要。Transfer/reversal lineageで二重計上を防ぎ、発生主義を維持。cashをrevenue/profit、FX estimatorをposted factとしない。missing/partial/stale/synthetic/readinessと比較可能性を区別。

Native finance4/current Auth/tenant/field ACL、department/HR/platform/JIT/AI自動grantなし。Ordinary readは追加checker/MFAなし、CSVはnative4+fresh read-export MFA/audit、10k rows/5MiB/5min handleの提案でRP-D06未承認。Accountantへapproval権限を与えないread-export step-upが必要。Consistent run/full-filter totals/drilldown/export、古いsnapshotにもcurrent ACL、fail-closed audit、raw CSV/HR/secretsなし。実Xalq CSV/privacy/source/professional/cutover/checker gateとreal-mode close blocker維持。R-026 partial/FA-09 deployed、FA-10 planned。次は8判断review後、別途local coding承認。

Baseline mainad40c73、記録済みPR28/53/bright-api88はremote再確認なし。app/SQL/config/DB/commit/push/deploy変更なし、test/build/migration/smoke未実施。Docs検証: local links、8判断/10作業、4言語、whitespace、owner16hash。Canonical FA-10/README/AUDIT_KPI_CONTRACT contextと4言語DEVLOG/STATUS/PLAN/REQUIREMENTS更新。SPEC/policy/ROADMAP/ARCHITECTURE変更なし。提案のみ。

## 2027-01-01 JST — FA-09 — 予算と会計期間をproduction公開

所有者承認のpush/deploy/smoke完了。[PR28](https://github.com/sherzot/ai-business-concierge/pull/28): source624daec5ea71278032da37b0a6e94deb75e37374 → application main4d792e90534e5a597301839d73779a0041858011。Production53 migrations、bright-api88 ACTIVE、既存verify_jwt=falseとアプリ側Auth確認を維持。source SHA256 a4f578c629d00bb883f7affd6f52b137d36fda57ce9739a017e96531f6a3a50c。Netlify6b37592b7c85bc50ab515de2 ready、published2027-01-01T07:44:07.140Z、25s、main一致。

Production43/43 PASS：synthetic実Auth/MFA/browser承認/replay/receipt、self/role/foreign/revoked拒否、pending freeze、parallel close200/409、scoped24h再開とopening変更拒否、不変v1/reclose v2と保存済み履歴snapshot。実銀行形式未検証ならreal-mode締め拒否。4言語desktop/mobile8例で氏名/no UUID/runtime/overflow、実maker UI作成・提出と独立checker UI承認を確認。Public/artifact21/21：health200/anonymous401、production-only endpoints/CSP/HSTS、no secret/JWTとbudget/basis/expiry/asOf公開。synthetic3 Auth/membership削除、2tenant blocked、不変履歴保持。Postflight users0/memberships0、既存6demo code/status/version不変、DEMO_2active/v10。実owner/会社代理の金融操作、bank execution、自動budget seedなし。

[PR CI53108075968](https://github.com/sherzot/ai-business-concierge/actions/runs/53108075968)・[main CI53108539280](https://github.com/sherzot/ai-business-concierge/actions/runs/53108539280) SUCCESS：backend360/frontend319/types0、PGlite75+51+45+68+45+56、deploy-env14/seedguards2/build/security12/audit0high-critical。既存local fresh53/15pgTAP488/ACL restore488/Auth40とproduction数は加算しない。適用は20270101080000のみ、5 BP forced-RLS、service RPCtrue/browserfalse/direct snapshot writefalse/旧4private cores servicefalse。public/private schema/dataと旧backend87 sourceを保護保存。並列backupの一時CLI login衝突は逐次retryで解消、既存collation/circularFK警告を保持。既存3advisor WARN不変、private deny-all INFOは意図通り。production-data restore実証ではない。

4言語DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE、canonical FA-09/policy/README更新。42source paths、既存16hash維持/除外、file/branch削除なし。backendはexact committed archive、frontendはmain Git CD、テスト後app source不変。provider/env/Auth-policy/extension/dependency/Telegram変更なし。evidence /tmp/ai-concierge-fa09-release/。

BP-D01…08承認済み。UZS payment budgetは発生主義方針とは別。実Xalq CSV/source/privacy-retention/professional/cutover/checker受入は未完了、syntheticは実銀行証明ではない。R-026 partial、FA-09 deployed、FA-10 reports/FA-11 scoped UX/FA-12 acceptance/ERP Bは別scope。次は所有者のproduction 予算と会計期間review、FA-10計画は新規依頼後。

## 2027-01-01 JST — FA-09 — BP-D01…08承認、予算と会計期間をローカル実装

所有者は8判断とローカル実装・テスト・文書更新を承認。従来は計画のみ。月次UZS業務支払予算、固定部門/分類ID、確認済み分類改訂、初回/現行予算、計上済み支出−関連reversal実績、超過警告、証拠確認付き締めと24時間の操作限定再開を追加。発生主義方針は維持。native finance4が自分の下書きを作成し、独立leader/company_adminが実Auth/DB MFA≤300sで承認。CAS/idempotency/receiptと監査・ロック・不変snapshotは同一transaction。HR/部門/platform/JIT/AI権限は拡張しない。

open → close_requested（書込停止）→ closed。FA-05…08 wrappersがoriginal/effect/carry-forward/coverage月を確認。再開は明示された操作だけ許可し、期限切れは未完了ロック、retryで延長しない。cascade/backdateなし。再締めv2はv1を保持し、承認済み締め詳細は保存snapshotを読む。承認済み未払/期限超過APは単独では締めを妨げずsnapshotに残る。partial/missing/zero/negative、-0.01を区別。4言語UIに金額・差額・氏名・証拠/MFA/preflight/期限/履歴とsynthetic表示。

検証: PGlite56/56、backend360/360（新規14）、frontend53files/319（新規13）、full typecheck0。fresh53 migrations/15pgTAPfiles/488 PASS、ACL保持の独立restoreと488検証は最終evidence参照。実local Auth/MFA/Edge/Chromium40/40: browser独立承認/replay/receipt、parallel close200/409、freeze/reopen/reclose、実maker UI作成・提出とchecker UI承認、8言語/viewport例、UUID/runtime/overflowなし。各runのsynthetic3 Auth/membershipを削除し、2tenantをblockedにして不変履歴を保持。重複run数は加算しない。build/security12/audit0high-critical/fmt/lint PASS、既存chunk/Browserslist警告あり。初期selector/fixture assertion/SQL alias問題は最終検証前に修正。

実Xalq CSV/source/privacy-retention/professional/cutover/checker承認は未完了。銀行口座のreal-mode締めはブロックし、syntheticは実銀行証明ではない。submittedはwithdraw/newで置換。Department Head限定閲覧、accrual actual、forecast/FX/ERP B/statutory closeは別scope。R-026 partial、FA-09はlocalのみ。記録済みproduction PR27/52/bright-api87は再検証していない。既存local DBをresetせず、fresh replayは専用scratchだけ。実会社/demoデータを保持。

変更: migration20270101080000、server budget route/service/tests/index、frontend API/workspace/tests/translations/i18n/FinancePage/presentation/styles、PGlite/pgTAP/local-only integration、CI、canonical FA-09/policy/READMEと4言語DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE。baseline main0a840c8、未commit、既存16hash不変。evidence /tmp/ai-concierge-fa09-impl/。commit/push/deploy/provider/Auth-policy/Telegram/dependency変更なし。次は所有者のlocal Finance → 予算と会計期間review、実証拠gateと別途公開承認。

## 2027-01-01 JST — FA-09 — 予算・会計期間のローカル計画

オーナーがbudget/actual/close/reopenの作業・権限・ルールを依頼。ドキュメントのみ。[ウズベク語canonical計画](../FINANCE_A_BUDGET_PERIODS.md)：10作業、未承認BP-D01…08、native-role/ownership/MFA、immutable budget baseline/revisions、deterministic actual/completeness、preflight/close-request freeze/atomic snapshot/lock、latest-period scoped reopen/deadline/reclose。既存accrual+別cash-flow、UZS、月次/暦年/Asia-Tashkentを維持。

新提案BP-D02：最初は独立した営業支払予算、reviewed posted expenseからlinked reversalsを控除。Accrual cost/P&L actualや会計方針変更ではありません。Accrual actualはrecognition mapping/professional fixturesまでunavailable。Transfer/opening/loan-capital/unclassified/ARAP/bank-match二重計上なし、zero/missing/partial/negative netを区別。Basis/nameは未承認。Native4 finance roles、独立leader/company_adminがbudget/close/reopen承認、fresh MFA≤300秒を提案。Department/AI/platform/JIT grant自動拡張なし。

Source確認：category/department/cost_centerはfree text、stable dimensions/mapping・budget/owner close/reopen/snapshot API/UIなし。Private finance_locked_periodsは存在、FA-05 opening/carry-forwardとFA-06/07/08 original/effect/coverage periodsは統一lifecycle guardが必要。Closeはdraft/submitted conflicts、classification/source/bank readiness/chronologyに依存、approved open debt自体はblockerではありません。24h scoped reopen/expiry locked-incomplete/no auto cascade/backdate、old snapshots immutableを提案。実Xalq CSV/privacy/source gate未完、synthetic reconciledは実銀行readyを意味しません。R-026 partial、FA-09 planned。次BP-D01…08 review、その後別local coding許可。

Baseline main0a840c8。既存PR27/production52/bright-api87は今回のremote検証ではありません。App code/SQL/config/DB/push/deploy変更なし、tests/build/migration/smoke未実施。Docs checks：9local links、8decision IDs、10work IDs、4言語、whitespace、owner15files/generated deno.lock unchanged。Canonical FA-09/READMEと4言語DEVLOG/STATUS/PLAN/REQUIREMENTS更新。SPEC/ROADMAP/ARCHITECTURE/policy変更なし、design提案でruntime/policy承認ではありません。

## 2027-01-01 JST — FA-08 — CSV取込と銀行照合をproductionへ公開

オーナー承認のpush/deploy/smoke完了。[PR27](https://github.com/sherzot/ai-business-concierge/pull/27): source0482a713660700e8c38e5b71d2f672f7404b639f → mainb6db8feea6a2a08bc2401b78722b299e4d9bc057. Production52 migrations; bright-api87 ACTIVE, verify_jwt=false, source SHA256 f8fa6da3f726f64d167dd0010ac6c71173c6333920bb23c7fad2899114f3d65f. Netlify6b3745e27306bbda33e9fc8b ready, published2027-01-01T06:21:47.192Z, 23s. Assets /assets/index-sz27yFXK.js / /assets/index-D95i0wpT.css.

Production smoke49/49 PASS：独立synthetic tenants、実browser CSV upload/独立fresh-MFA accept/match/replay/receipt、private original download/BOM、UI file input-submitと別leader UI approval。Coverage/opening/closing、cash二重計上なし、unmatch、matched cash reversal禁止、match/match・match/reversal200/409、tenant/employee/revoked-membership拒否を検証。4言語desktop/mobile detail/names/noUUID/runtime/overflow PASS。Public/artifact18/18：health200、anonymous401、production-only endpoints/CSP/HSTS、secret/JWTなし、bank contractと実形式の制限公開。Synthetic Auth3名/memberships削除、2tenants blocked、immutable finance/audit履歴保持。既存6demo accounts/実tenant data維持、bank demo自動seedなし。Bank fund execution/owner代理金融操作なし。UI承認前にcontrolled synthetic checkerの実MFAのみ更新。

[PR CI53099632162](https://github.com/sherzot/ai-business-concierge/actions/runs/53099632162) + [main CI53099925332](https://github.com/sherzot/ai-business-concierge/actions/runs/53099925332): SUCCESS — backend346/frontend306/types0; PGlite75+51+45+68+45, deploy-env14/seed guards2, build/security12/audit0high-critical. 旧local fresh52/pgTAP14files/454、ACL scratch restore454、real Auth/browser48・Finance84証跡保持。Migration20270101052714のみ適用：7 private forced-RLS tables、service RPCtrue/browserfalse/direct original readfalse/old cash-account core servicefalse。Protected public/private schema/dataとbackend86 sourceをbackup、production-data復元演習の主張なし。既存collation/circular-FK warnings保持。Advisor既存public.vector/outdated index_advisor/leaked-password protection disabled WARN、private deny-all INFO43→50想定内、新WARNなし。Provider/env/Auth-policy/extension/Telegram変更なし。

制限維持：synthetic-csv-v1は実Xalq banki export未検証。銀行/RC-D01…08承認済み、sanitized mapping/coverage/privacy-retention/professional/source/cutover/checker reviewは残件。Bank API/external accounting/FX/auto cash adjustment/historical-status snapshot API/ledgerなし。R-026 partial、完全なreal-bank/Finance A acceptanceではありません。

4言語DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE、canonical FA-08/policy/README更新。Source44paths、owner15files hash維持、generated untracked deno.lockは保持して除外。Exact committed archiveからdeploy、テスト後コード変更なし。証跡/tmp/ai-concierge-fa08-release/ logs/proofs/8screenshots/protected backups。次はowner production Finance → 銀行照合review、匿名化実Xalq CSV/mapping/real-data gates、その後FA-09 scope。

## 2027-01-01 JST — FA-08 — RC-D01…08承認、Xalq banki CSV/照合をローカル実装

オーナーがRC-D01…08を承認、Xalq bankiを選択しlocal implementation/tests/docsを許可。[Canonical契約](../FINANCE_A_RECONCILIATION.md)：UTF-8 CSV≤5MiB/10000rows、immutable private source/rows、draft→submit→独立fresh-MFA acceptance、exact1:1 match、full unmatch、duplicate/overlap/coverage/差異。Import/match/unmatchはcash/AR/APを変更しません。FA-06 reversal/opening、FA-07 allocation guard、tenant/native4 role/session/ownership/platform-deny、atomic audit/receiptを維持。Original CSVはprivate PostgreSQL evidence、importerまたはleader/company_adminのみauthenticated/audited APIでdownload、public Storage bucketなし。Checkerに具体的line/effect/source/date/amount/nameを表示。4言語UIと既存guardメッセージ。

Local検証：PGlite45/45、backend346/346（新規targeted11）、frontend全51files/306、最終Finance11files/84、両typecheck0。Fresh52 migrations/pgTAP14files/454、ACL scratch restore454 PASS。最終real local Auth/MFA/Edge/Chromium48/48：browser upload/accept/match/replay、UI file input-submit-independent approval、BOM/private download、tenant/employee/revoke deny、match/match・match/reversal200/409、no double cash、unmatch、4言語desktop/mobile/noUUID/runtime/overflow。旧41/45/45は合算せず保持。Build/security12/audit high-critical0 PASS、local advisorは既存public.vector WARNのみ。Chunk/Browserslist継続、setup/env/SQL alias問題は最終検証前に修正。

制限：synthetic-csv-v1は実Xalq banki export形式では未検証。銀行は選択済み、sanitized format/source/coverage/privacy-retention/professional/cutover/checker reviewは残件。Bank API/external accounting/FX/ledger有効化なし。Draft sourceはimmutable、修正は新upload/旧pending withdraw。Stable-ID duplicate拒否、no-ID候補は行別distinct/reasonと独立承認が必要。Overlapはfull statusを禁止。Reconciledは入力期間/templateのみ、asOfは現在のserver read、任意historical-status snapshot APIなし。R-026 partial、FA-08 local、既存production記録FA-07/PR26/51/bright-api86は今回remote再検証なし。Commit/push/deployなし。

変更：migration20270101052714、backend reconciliation route/service/tests/index・accounts/transactions errors、frontend API/workspace/tests/translations/FinancePage/i18n/guard messages、PGlite/pgTAP/local-only integration、CI、canonical FA-08/policy/README、4言語DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE。Baseline main435cca3、既存計画とowner15files hash維持。元local DB resetなし、不足source migrationsを補い52のみ適用、history repairなし。Synthetic Auth/memberships削除、blocked tenantsのimmutable履歴保持。証跡/tmp/ai-concierge-fa08/ logs/proofs/screenshots/protected backup、production restoreの主張なし。次は匿名化実Xalq CSV mapping/privacy/source/pilot review、公開は別許可。

## 2027-01-01 JST — FA-08 — 銀行明細照合のローカル計画

オーナーが作業・権限・matching・承認ルールの計画を依頼。ドキュメントのみ。[ウズベク語canonical計画](../FINANCE_A_RECONCILIATION.md)：10作業、未承認RC-D01…08、tenant/role/ownership/private evidence、safe import/dedup/overlap、手動exact1:1 match、独立checker/fresh MFA、full unmatch、FA-06/07 reversal/opening/period依存関係。銀行照合とdebt/payment allocationは別で、cash/AR/AP金額は変えません。

推奨初期scope：owner選択の1銀行、UZS bank account、UTF-8 CSV adapter一つ。5MiB/10000rowは提案値。Bank/format/retentionは未承認。XLSX/PDF/API、tolerance/split、auto cash adjustment、FX/ledger、外部accounting connectorは後続。今回の計画依頼はDeferred FA01-D-06を自動承認しません。Native4 finance roles、独立leader/company_admin、batch accept/match/unmatch承認にfresh MFA≤300秒を提案、self approval禁止。Closed-period mutationは別policyが必要、FA-06 today-onlyをbackdateへ拡張しません。

Targeted source searchではnative Finance statement/import/reconciliation API/UI/modelなし。Opening bank_statement referenceと旧SaaS billing reconciliationは別機能です。依存順10作業とparsing/ACL/Storage/dedup/race/audit/as_of/UI/restore acceptanceを記載。R-026 partial、FA-07 deployed/FA-08 planned、professional/source/cutover/checker/privacyは残件。次はRC-D01…08 review、銀行と匿名化format選定、その後別途local coding許可。

Baseline main435cca3。既存production51/bright-api86/PR26記録は今回のremote検証ではありません。Application code/SQL/config/DB/push/deploy変更なし、tests/build/migration/smoke未実施。Docs checks：local links、8decision IDs、10work IDs、4言語、whitespace、owner15files hash変更なし。Canonical FA-08、README、4言語DEVLOG/STATUS/PLAN/REQUIREMENTSを更新。SPEC/ROADMAP/ARCHITECTURE/policyは変更せず、design提案でruntime/provider承認ではありません。

## 2027-01-01 JST — FA-07 — AP-D01…08承認、AR/APローカル実装完了

オーナーが8決定を承認。従来は計画のみでしたが、UZS売掛金/買掛金、取引先、確認済みposted-payment binding、部分/全額many-to-many割当、full unlinkをローカル実装しました。Invoice/allocationは現金を二重計上しません。独立したleader/company_admin承認、fresh MFA≤300秒、tenant/role/ownership、immutable audit/idempotency、active allocationがあるFA-06 reversalの禁止を維持。Finance → 債権債務と支払でAR/AP、利用可能支払、取引先、申請、aging/as-of、支払リンク詳細を4言語表示。AP-D01…08は未決事項ではありません。[Canonical契約](../FINANCE_A_AR_AP.md)。

検証：PGlite68/68、backend335/335 (329+6、新規targeted12)、frontend全49files/298tests、最終影響範囲9files/76tests、両typecheck0。Fresh51migrations、pgTAP13files/420 PASS。ACL付きdumpを別ローカルscratch DBへ復元し420tests成功。最終real local Auth/MFA/Edge/Chromium138/138、allocation/cash reversal競合88/88、以前の147/147証跡保持。重複runは合算しません。Build/security12 PASS、audit high/critical0。既存chunk/Browserslist/public.vector WARNは継続。Production復元・本番準備完了の主張ではありません。

制限：UZS/manual reference evidence、承認済み取引先の名称変更/archiveを提供、type/referenceはimmutable。新旧posted cashとも別途reviewed bindingが必要。Trade目的は人が確認し、既知loan/capital/advance/internalカテゴリは禁止。Detailは最新100links/linksMore、全履歴はpaged proposals、summaryは全filter対象。FX/import/bank execution/tax/ledgerとprofessional pilot/source/cutover/checkerは残件。R-026 partial、FA-07はlocalのみ。最新記録のproductionはFA-06で今回はremote再検証なし。Commit/push/deployなし。

変更：migration20261231154821、backend finance-arap route/service/tests/index、FA-06 reversal wrapper/route、frontend AR/AP API/workspace/tests/translations/FinancePage、PGlite/pgTAP/real integration、CI、canonical FA-07、README、4言語DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE。Baseline main163cf3f、既存計画とowner15files保持。証跡/tmp/ai-concierge-fa07/ logs/proofs/screenshots/protected backup。次はlocal UX/pilot review、公開は別途オーナー許可が必要。

## 2027-01-01 JST — FA-07 — AR/APと支払紐付けのローカル計画

オーナーは計画のみ依頼。[ウズベク語canonical計画](../FINANCE_A_AR_AP.md)：10作業、8未承認AP-D01…08、tenant/role/owner権限、独立checker+fresh MFA、immutable obligation/allocation、partial/full many-to-many limits、full unlinkとFA-06 reversal guard、stable counterparty/legacy cash binding、unallocated過払い、日付/aging/as-of、acceptance tests。Invoice/allocation承認で二重cash effectは作らない。新提案はowner/accountant/security未承認、TX-D01…08はFA-07の承認ではない。

コードgap確認：FA-06 counterpartyはfree text、cash reversalにallocation guardなし。Stable identity/bindingと共有locks/guardsがreal linkingの前提。FA-07 planned、R-026 partial/deployed FA-06維持。次は8決定review、その後別implementation許可。Professional pilot/source/cutover/reviewer gateは未完。

Baseline main163cf3f、production50/bright-api85/PR25は既存証跡で新runtime検証ではない。Application test/build/DB/migration/smoke/push/deployなし。6 local links/8 decision IDs/10 work IDs/4言語status-devlog-plan-requirements/whitespace確認、owner15files保持。新canonical計画、README indexの古いFA-06 planning label、4言語DEVLOG/STATUS/PLAN/REQUIREMENTS更新。SPEC/ROADMAP/ARCHITECTURE/policy変更なし、新policy承認なし。


## 2027-01-01 JST — FA-06 — 入金・出金・振替をproductionへ公開

[PR25](https://github.com/sherzot/ai-business-concierge/pull/25)：source3bdd931186b0953440a9152765386b8020da2829 → main85c60bf0a9f101a23f3d168d24f6d76eb9049e2c。許可済push/deploy/smoke完了。20261231133601のみ適用：production50、browser RPCfalse/service RPCtrue/direct service effect writefalse。bright-api85 ACTIVE、verify_jwt=falseとverified Auth boundary維持。source SHA256f0d05e6136b78c5a994e13dee03ab3e90b9737e1e3e97c8468aaa1b320d81cf8。Netlify6b3673cd551d856c7a30b1bd ready、published2026-12-31T15:25:32.442Z、29秒。Assets /assets/index-BCLrIWCF.js / /assets/index-cim_7erK.css。

Production smoke41/41 PASS：別synthetic tenants、3種類の実browser posting/replay、source/MFA/maker/employee/cross-tenant deny、transfer conservation、reversal race200/409、overdraft rollback、opening guard、氏名、4言語desktop/mobile/detail/runtime/overflow。Public/artifact15/15 PASS：health200/anonymous401/isolation/no secret-JWT/new UI-API。オーナー/実会社代理の金融操作や銀行送金なし。3 synthetic Auth/memberships削除、2 smoke tenants blocked、不変finance/audit/effects保持。既存demo/real data保持、visible demoへの新取引自動seedなし。

[PR CI52989773240](https://github.com/sherzot/ai-business-concierge/actions/runs/52989773240)、[main CI52990208696](https://github.com/sherzot/ai-business-concierge/actions/runs/52990208696) SUCCESS：backend323/frontend287/types0/PGlite45+51+75/deploy-env14/seed guards2/build/security/audit0 high-critical。Local101/fresh50/pgTAP361/scratch restore361証跡維持。Public/private backupとv84 source保護保存、production restore未実施。Circular FK/data-onlyと既存collation warning保持、remote constraints/collation/roles変更なし。初回Python archive非互換でempty-source deploy拒否、active backend変更なし。その後exact Git archiveから成功、owner copies除外。

4言語DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTUREとcanonical FA-06更新。Source release43paths、owner15files hash変更なし。証跡/tmp/ai-concierge-finance-tx-release/ logs/proofs/8 screenshots、protected backup。Provider/env/secret/Telegram/dependency変更なし。R-026 partial、UZS transactions deployed、FX/import/AR/AP/ledger後続。次owner production Finance → Transactions review、real-pilot professional/source/cutover/checker gateとnext scopeは別。


## 2026-12-31 JST — FA-06 — TX-D01…08承認、取引をローカル実装

オーナーが8/8決定とlocal implementation/test/docsを承認。push/deploy禁止。UZS入金/出金/振替、独立checker+MFA≤300s、atomic posting/audit、full reversal、overdraft禁止、本日タシケント日付のみ、period guardを実装。Posted source referenceはtenant内で一意、split/importは後続。Opening不変、posted transactionがあればopening correction/reversal禁止。4言語UI、opening/register balance分離、氏名、receipt/retry。

検証：PGlite45、backend CI set317（new targeted12）、types0、final frontend47files/287tests（MFAとタシケント日付境界を含む）。Fresh50 migrations/pgTAP12files/361、real local Auth/MFA/Edge/Chromium101（3 browser posting、overspend race、reversal200/409、4言語desktop/mobile）。Build/security12/audit0 high-critical PASS。初回frontend env不足はCI placeholdersで解消、旧browser selector更新。最終SQLはfresh replay/PGliteで検証。ACL付きfresh dumpを別scratch DBへbuilt-in supabase_adminでrestoreし12files/361 pgTAP PASS。初期clean/schema/restricted-postgres Realtime restore失敗後、正しいbootstrap/admin/grantsで成功。Production data restoreではない。Advisorsは既存public.vector WARNのみ。

Baseline main4be7287、オーナー15files保持。CI、migration/pgTAP/PGlite、transaction route/service/tests、real integration、frontend API/UI/tests/translations、accounts register projection、MfaPanel optional helpText、canonical FA-06と4言語DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE更新。証跡/tmp/ai-concierge-finance-tx/ logs/proof/screenshots。Synthetic local Auth/memberships削除、immutable historyはblocked tenantsに保持、DB/volumes保持。R-026 partial：transactionsはlocal、productionは既存accounts/estimator。Push/deploy/remote DB/provider/env/secrets/Telegram変更なし。次はowner local UX review、実pilot専門家/source/cutover/checker gate、公開は別許可。


## 2026-12-31 JST — FA-06 — 入金・出金・口座間振替のローカル計画

オーナーの許可は計画のみ。[ウズベク語canonical FA-06計画](../FINANCE_A_TRANSACTIONS.md)に10作業、8未承認決定TX-D01…08、tenant/owner/role権限、fresh MFA/独立checker、atomic transfer/approve-post/reversal、balance/overdraft/date/period/opening連携の不変条件とacceptance testsを記載。新defaultはowner/accountant/security承認前の提案。R-026 partial、transactions planned。Bank execution/import/FX/AR/AP/ledgerは後続。次：8決定review、その後別途coding許可。Baseline main4be7287、既存49 migrations/bright-api84/PR24記録は新runtime検証ではない。Docsのみ、application test/build/DB/smoke/push/deployなし。Docs links/IDs/diffを確認。Canonical計画と4言語README/DEVLOG/STATUS/PLAN/REQUIREMENTS更新、オーナー15paths保持。Architecture/SPEC/ROADMAP/policy変更なし。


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


## 2026-12-28 — 承認済みの目標要件（planned）

50–200名のSMB向けAI-native Business OS / Digital Workplace。日常業務はロール別の自社ワークスペース内で実施。Telegramのbot/channel/group/webhook/API/connectorをすべて対象外にし、内製Messenger、Inbox、通知、AI Concierge、Tasks、Approvals、Docs、Reportsに置換する。他の業務データ連携は個別審査で残せる。

| ID | Capability | Status | Acceptance / scope |
|---|---|---|---|
| R-023 | Role-Based Workspace | Partial — deployed | 5 native role と分離 platform metadata dashboard を scoped API/ACL で deploy。Real browser59/59 PASS。完全な native workflow は残る。 |
| R-024 | Native collaboration | Planned | 内製メッセージ、告知、通知、承認・scope付きrealtime |
| R-025 | Digital Workplace editors | Planned | 文書版管理/ACL/承認、安全な表計算、export/workflow |
| R-026 | Finance A | Partial — FA-10 deployed | RP-D01…08 approved; source-backed UZS reports/KPI/CSV-MFA, PR29+30/mainf20ea1301821f999040ec441b292fca6fbcd125e, migration54/bright-api89/Netlify6b38ad2518de1ffa85c37b90; production36+artifact24 PASS. Real Xalq/source/privacy-retention/professional/FA-11…12/accrual P&L/ERP B remain. [FA-10](../FINANCE_A_REPORTS_KPI.md), [STATUS](STATUS.md). |
| R-027 | ERP B / Payroll | Planned | 貸借一致、非公開給与、独立承認、国別検証 |
| R-028 | Verified reports & decisions | Partial — operational data-truth guard deployed | Scoped current counts/provenance and unavailable finance/health/trends; production smoke45/45. Finance/report snapshots/decision register remain planned. [Contract](AUDIT_KPI_CONTRACT.md). |
| R-029 | Security & permission design | Partial — G1-01..07 + JIT/MFA/ownership deployed | Production46 migrations、bright-api80、実 browser/Auth smoke36/36。Enrollment/step-up UI、JIT request/independent approval/revoke、明示 unowned-resource review。実 owner mapping/recovery/removal/retention/共通 atomic actor/outcome は残る。 |
| R-030 | Landing UX 3.0 | Partial — deployed | 4言語 LP・synthetic demo を deploy、public4 variants PASS。完全な native onboarding・追加 UX feedback は残る。 |
| R-031 | Telegram sunset | Planned | Public LP/contact CTA のみ削除。Backend dependency retirement は未実施。 |

[BUSINESS_OS_DESIGN.md](../BUSINESS_OS_DESIGN.md) · [ADR-001](../adr/ADR-001-native-workplace.md) · [ADR-002](../adr/ADR-002-privileged-access.md) · [ADR-003](../adr/ADR-003-finance-erp.md)

> Existing capability rows below are recorded MVP evidence; the planned target does not change their runtime state. R-003 is platform subscription billing. Status rows above distinguish implemented partial/local capabilities from planned scope.

このドキュメントはプロジェクトの要件と今後の方向性を定義します。新機能を追加する際はこのドキュメントを参照してください。

> 2026-08-22更新。現在snapshot: [STATUS.md](STATUS.md)。Status: Done、Partial、Skeleton、Planned。

---

## 1. 現状（MVP）

### 1.1 認証・ロール
- [x] Supabase Auth（メール/パスワード）
- [x] マルチテナント: `tenants`、`user_tenants`
- [x] ロール: super_admin、sub_admin、company_admin、leader、hr、accounting/accountant、department_head/manager、employee
- [x] ロールベースアクセス: `canAccess(module)`
- [x] テナント切り替え

### 1.2 モジュール
- [x] Reports – KPI、ヘルススコア、日次レポート
- [x] Inbox – 統合受信ボックス（メール/Telegram）
- [x] Tasks – ボード/リスト、CRUD
- [x] HR – ケース、アンケート
- [x] Docs – リスト、検索、インデックス
- [x] Integrations – Email/AmoCRM/旧Telegramの既存基盤、rollout中止、R-031 planned
- [x] AI Concierge – チャット、ツール
- [x] Settings – プロフィール、言語

### 1.3 技術スタック
- フロントエンド: React + Vite + TypeScript
- バックエンド: Supabase Edge Function（Hono）
- DB: Supabase Postgres
- デプロイ: Netlify + Supabase

---

## 2. 今後の要件（優先度順）

### 2.1 高優先度
| ID | 要件 | 説明 | モジュール |
|----|------|------|----------|
| R-001 | リアル受信ボックス統合 | Email（Resend）webhook – 部分実装済み ✅ | Inbox |
| R-002 | Supabase Realtime | Done (MVP) / G1-06 deployed | Previous production release44/v78; local G1-07 regression28/28 WS PASS. [STATUS](STATUS.md). |
| R-015 | Task assignment notifications | Done (MVP) / G1-06 deployed | Scoped task/document/HR notification permissions; latest local G1-07 regression PASS; no new production change. |
| R-016 | HR Candidate Analysis | Partial。Provider-independent/mock-provider boundaries、typed `AI_UNAVAILABLE`、30s deadline、quota/accounting、frontendはready（backend HR 101/101、frontend 12/12）。Live smoke、active route、full flowが残る | HR |
| R-017 | AI rate limiting | Partial。Polishing daily reservationとHR tenant minute/day/concurrency leaseはservice-role-only PostgreSQLでrace-safe。HR denial/success/error/cleanup lease lifecycleを`finally`で検証し、staging HR pgTAP 22-case runner success。Production rollout、他endpointのunified policy、`Retry-After`が残る | Backend |
| R-018 | AI cost tracking | Partial; loggingあり、tenant dashboard/enforcementが残る | Backend |
| R-019 | Vector Search (RAG) | Partial; vector/embedding基盤あり、explicit tool/citationsが残る | Docs |
| R-020 | Admin Dashboard | Partial; core pagesあり、billing/advanced agentsが残る | Admin |
| R-021 | AI書類メーカーbinary output | Production / authenticated acceptance green。実PDF/DOCX、embedded Noto Sans JP、O(n) PDF wrap、binary-before-DB publish、private immutable Storage、lease/CAS、restrictive RLS、60s signed URLは稼働中。Authenticated DOCX/PDF downloadsはgreen、direct Storage `400`、cross-tenant `404`、delete `200`、authoritative residue 0/0/0、final fixture 0/0/0/0/0。Smart CDN invalidationには最大60秒かかり得る | Docs |
| R-022 | AI文書作成polishing preview | Partial。Tenant-scoped endpoint、current-draft input、untrusted-data prompt、full-body timeout、atomic quota、stale-draft protection、viewport scrolling、scoped cache、4-locale UXはlocal/CI green。Frontendはproduction、stagingは37/37・`bright-api` v11。Stagingに`ANTHROPIC_API_KEY`がなくreal-provider smokeは`503 AI_UNAVAILABLE`。Secret設定とproduction backend rolloutが残る | Docs |
| R-003 | 課金/支払い | サブスクリプション、プラン、支払い履歴 | 新規 |
| R-004 | Audit log | Partial — G1-07 deployed | Metadata-only new writes, canonical application actor, append-only/strict intent-read audit verified production; historical retention and atomic human actor/outcome remain. |
| R-005 | エクスポート/インポート | Excel、CSVエクスポート、一括インポート | Reports、Tasks |

### 2.2 中優先度
| ID | 要件 | 説明 | モジュール |
|----|------|------|----------|
| R-006 | プッシュ/通知 | ブラウザプッシュ、メール通知 | すべて |
| R-007 | モバイル対応 | Partial PWA shell; deep offline sync/pushが残る | すべて |
| R-008 | 多言語対応拡張 | Done: uz、ru、en、ja | Settings |
| R-009 | カスタムブランディング | テナント別ロゴ・カラー | Settings |
| R-010 | API レート制限 | Partial: AI protectionあり、unified API policyが残る | Backend |

### 2.3 低優先度
| ID | 要件 | 説明 | モジュール |
|----|------|------|----------|
| R-011 | SSO / OAuth | Google、Microsoftログイン | Auth |
| R-012 | MFA / 2FA | Partial — deployed TOTP enrollment/step-up UI と実 AAL2/browser smoke。Recovery/removal・広範 acceptance は残る。 | Auth |
| R-013 | Advanced analytics | Partial — provenance guards deployed | ACL-scoped current operational counts; versioned clients reject missing/partial sources instead of fabricated zeros; immutable snapshots/drilldown remain planned. |
| R-014 | Webhook送信 | 外部システムへのイベント送信 | Integrations |

---

## 3. 要件追加のルール

新しい要件を追加する際:
1. **ID** – `R-XXX`形式（次の番号）
2. **説明** – 簡潔・明確
3. **モジュール** – どのモジュールに属するか
4. **優先度** – 高 / 中 / 低
5. **依存関係** – 他の要件への依存

---

## 4. アーキテクチャ原則

- **Feature-based** – 各モジュールは独自の`features/`フォルダに
- **API-first** – まずバックエンドのエンドポイント、次にフロントエンド
- **ロールベース** – 各モジュールは`canAccess`をチェック
- **テナント分離** – すべてのデータは`tenant_id`で分離
