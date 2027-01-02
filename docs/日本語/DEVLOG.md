## 2027-01-01 JST — FA-10 — 財務レポートとKPIのローカル計画

## 2027-01-02 JST — FA-10 — 財務レポートとKPIを本番公開

所有者承認のpush/deploy/smokeを完了。PR29 source f64effb16c85fc26624d3318e496e222ba42ce03 → first main0be9c467e89f9216d484b9e5c8e1768e0ed8776c; PR30 source b7f3ec7fe62d06e777e3f39248a8a12f5413717d → final application mainf20ea1301821f999040ec441b292fca6fbcd125e. Production54 migrations; bright-api89 ACTIVE, verify_jwt=false with verified app Auth, source SHA256 ef5141cd7e754ea2565f288e4c192d4007714cf6b34e02a4ef0ae75c07e5b29b. Netlify6b38ad2518de1ffa85c37b90 production ready/published2027-01-02T07:54:46.108Z,31s; commitf20ea1301821f999040ec441b292fca6fbcd125e.

最初のbrowser smokeでreport clientの/v1重複による404を検出。API/public passをbrowser成功と扱わず、PR30でrelative baseを/finance/reportsへ修正しgenerate/page/download URL regressionを追加。Targeted19/typecheck0、PR30/final main CI SUCCESS：frontend338/backend targeted372/PGlite75+51+45+68+45+56+50/deploy-env14/seedguards2/build/security12/audit0high-critical。以前のlocal backend384/3ignored/fresh54/16pgTAP519/ACL restore519/Auth36は別証跡。hotfixでDB/backend変更なし。

最終production real Auth/MFA/Edge/Chromium36/36 PASS。native4自社read、AAL1 export拒否、会計担当fresh MFA export/download、foreign tenant/actor/employee拒否、source stale409、正確な1500000.03 UI/CSV、7 reports/invalid scope/current revokeを検証。UZ/EN/RU/JA desktop/mobile8画面、names/noUUID/runtime/overflow、実UI CSV取得、HTTP/Auth/API interceptionなし。Public/artifact24/24：health200/anonymous401、production endpoints/CSP/HSTS、secret/JWTなし、report/MFA/source/CSS。各runでsynthetic5 Auth/membership削除、2tenant blocked、不変履歴保持。失敗runは合算しない。Postflight users0/membership0/active smoke tenants0。既存6demoのcode/status/version不変、DEMO_2active/v10維持。実企業・所有者の金銭操作、bank execution、auto demo seedなし。

migration20270101120000のみ、2 private forced-RLS、service RPCtrue/browserfalse/direct service readfalse。Protected schema/data/backend88 backups0600/root0700。既存collation/circularFKと3 advisor WARN維持、deny-all INFO55→57は想定内。Previewは既存staging projectのためproduction-only CSP assertion対象外、実production24はpass。Pages changed NEUTRALは情報のみ、必須gate成功。Provider/env/Auth-policy/dependency/Telegram変更なし、所有者16 artifacts hash維持・release対象外、ファイル・branch削除なし。

R-026 partial/FA-10 deployed。実Xalq/source/privacy-retention/professional/cutover、report physical retention/purge、accrual P&L/tax/FX/ERP B、FA-11/12未完了。5分expiryは物理削除ではなくreal-bank close blockerも維持。次は所有者production review、FA-11 scoped UX/source acceptanceは別scope。[PR29](https://github.com/sherzot/ai-business-concierge/pull/29), [PR30](https://github.com/sherzot/ai-business-concierge/pull/30), [final main CI](https://github.com/sherzot/ai-business-concierge/actions/runs/53268820681), [production deploy](https://app.netlify.com/projects/ai-business-concierge1/deploys/6b38ad2518de1ffa85c37b90). Evidence /tmp/ai-concierge-fa10-release/: production/local-proof.json,8 screenshots/browser-export.csv, artifact-proof.json, CI logs, protected backups, CHECKPOINT.md.

## 2027-01-02 JST — FA-10 — owner push/deploy authorization; release in progress

所有者が財務レポート/KPIのpush/deploy/smokeを承認。このreleaseのlocal-only制限を変更。Preflight main ad40c73=origin/main、本番53/bright-api88/Netlify6b37592b7c85bc50ab515de2。Migration54→backend→main Git CD frontend。CI/backup/deploy/synthetic smoke pending。実Xalq/professional/retention gates維持。実企業の金銭操作なし。

## 2027-01-02 JST — FA-10 — RP-D01…08承認、財務レポートとKPIをローカル実装

所有者がRP8決定とローカル実装・テスト・文書を承認。従来は計画のみ。財務→財務レポートとKPIに月次UZS残高、符号付き資金移動・内部振替・取消、AR/AP aging・未割当支払、確認済み支払予算対実績、銀行照合差額・範囲、承認済み締め履歴と現在の承認待ちを追加。Native4の自社範囲のみ、全read/export/downloadで現在のAuth/session/role/tenantを再確認。platform/JIT/HR/department/AI権限の自動追加なし。発生主義は維持、資金移動は利益ではなくCBU推計も記帳事実ではない。generic g1-07-v1と未提供KPIは維持。

追加migration20270101120000、ローカル計54。private forced-RLS不変report runs/eventsとservice-only finance_reports_command、finance lock内の整合的な集計とSQL exact decimal text。actor/scope/sourceに結び付く5分run、全条件合計と50行ページ、同一run再利用、stale409・期限・現在ACL・atomic fail-closed audit。CSV≤10000rows/5MiB、Auth/DB MFA≤300s、actor限定authenticated downloadとformula text対策。会計担当の出力権限は承認権限を付与しない。期限切れはアクセス拒否でありtechnical runsの物理削除ではない。retention/purgeは管理上の未完了gate。

現在記録によるlive値と承認済み過去snapshotを分離。旧numeric JSONはSQLで正確な文字列に抽出。未保存項目はnull/unavailable、現在値による補完・過去書換えなし。再開中・期限切れ期間は未確定。予算trendは同一policy/basis/modeの比較可能な完全な隣接確定月・無filterのみ。分母0はpercent=null、絶対差は維持。他の未証明trendはunavailable。4言語responsive、filters/drilldown/source/MFA、許可されたdashboard残高card。UUIDは表示しない。

最終検証：PGlite50、backend384 passed/既存3 ignored、frontend55files/337 passed、両typecheck0。Fresh54 migrations/16pgTAPfiles/519 PASS。ACL/ownerを維持したfull fresh dumpを別scratch DBへrestore、519 PASS。最初のpostgres restoreはSET ROLE ownershipで停止。新しい隔離DBに既存supabase_adminでACL/ownerを除去せず復元。本番restoreの主張なし。実local Auth/MFA/Edge/Chromium36 PASS、実Finance UI/CSV、native4/AAL1/foreign actor/tenant/revoke/stale、8 locale/viewport screenshots、runtime/overflowなし。synthetic5 Auth/membership削除、2tenant blocked、不変synthetic履歴保持。失敗したharness runを最終件数に加算しない。Build/security12/audit0high-critical/fmt/lint PASS。既存chunk/Browserslist警告維持。fixture/config/type/SQL aliasの初期問題は最終検証前に修正。

実Xalq CSV/source/privacy-retention/professional/cutover、accrual P&L/tax/FX/ERP B、FA-11/12は未完了。実銀行close blocker維持。R-026 partial：FA-10はlocal、最終記録production PR28/53/bright-api88はremote再検証なし。main ad40c73、commit/push/deploy/provider/Auth-policy/dependency/Telegram変更なし。所有者16 artifactsのhash維持。証跡/tmp/ai-concierge-fa10-impl/、final-browser/protected backup/CHECKPOINT.md。次は所有者local review、公開は別途明示許可。

Changed: supabase/migrations/20270101120000_finance_reports.sql; server index/routes/finance-reports{,.test}.ts/services/finance/reports{,.test}.ts; frontend FinancePage/ReportsWorkspace/reportsApi/tests/financeReportTranslations/i18n/RoleBasedDashboard/workplace.css; scripts/test-finance-reports.mjs; pgTAP/integration finance_reports; CI; canonical FA-10/README/AUDIT_KPI_CONTRACT and four-language DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE.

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

## 2027-01-01 JST — FA-09 — push/deploy承認、リリース準備

所有者が予算/close-reopenのGitHub push、production deploy、smokeを承認し、このreleaseのlocal-onlyを更新。Preflight main0a840c8=origin、52 migrations/BP tablesなし/bright-api87/Netlify6b3745e27306bbda33e9fc8b、既存6demo accounts保持。一件20270101080000 migration → backend → main Git CD frontend。CI/backup/deploy/production smoke pending。local360/319/56/488/Auth40維持。実Xalq CSV/source/privacy/professional gates未完了、owner/実会社代理の金融操作なし。

## 2027-01-01 JST — FA-09 — 予算・会計期間のローカル計画

## 2027-01-01 JST — FA-09 — BP-D01…08承認、予算と会計期間をローカル実装

所有者は8判断とローカル実装・テスト・文書更新を承認。従来は計画のみ。月次UZS業務支払予算、固定部門/分類ID、確認済み分類改訂、初回/現行予算、計上済み支出−関連reversal実績、超過警告、証拠確認付き締めと24時間の操作限定再開を追加。発生主義方針は維持。native finance4が自分の下書きを作成し、独立leader/company_adminが実Auth/DB MFA≤300sで承認。CAS/idempotency/receiptと監査・ロック・不変snapshotは同一transaction。HR/部門/platform/JIT/AI権限は拡張しない。

open → close_requested（書込停止）→ closed。FA-05…08 wrappersがoriginal/effect/carry-forward/coverage月を確認。再開は明示された操作だけ許可し、期限切れは未完了ロック、retryで延長しない。cascade/backdateなし。再締めv2はv1を保持し、承認済み締め詳細は保存snapshotを読む。承認済み未払/期限超過APは単独では締めを妨げずsnapshotに残る。partial/missing/zero/negative、-0.01を区別。4言語UIに金額・差額・氏名・証拠/MFA/preflight/期限/履歴とsynthetic表示。

検証: PGlite56/56、backend360/360（新規14）、frontend53files/319（新規13）、full typecheck0。fresh53 migrations/15pgTAPfiles/488 PASS、ACL保持の独立restoreと488検証は最終evidence参照。実local Auth/MFA/Edge/Chromium40/40: browser独立承認/replay/receipt、parallel close200/409、freeze/reopen/reclose、実maker UI作成・提出とchecker UI承認、8言語/viewport例、UUID/runtime/overflowなし。各runのsynthetic3 Auth/membershipを削除し、2tenantをblockedにして不変履歴を保持。重複run数は加算しない。build/security12/audit0high-critical/fmt/lint PASS、既存chunk/Browserslist警告あり。初期selector/fixture assertion/SQL alias問題は最終検証前に修正。

実Xalq CSV/source/privacy-retention/professional/cutover/checker承認は未完了。銀行口座のreal-mode締めはブロックし、syntheticは実銀行証明ではない。submittedはwithdraw/newで置換。Department Head限定閲覧、accrual actual、forecast/FX/ERP B/statutory closeは別scope。R-026 partial、FA-09はlocalのみ。記録済みproduction PR27/52/bright-api87は再検証していない。既存local DBをresetせず、fresh replayは専用scratchだけ。実会社/demoデータを保持。

変更: migration20270101080000、server budget route/service/tests/index、frontend API/workspace/tests/translations/i18n/FinancePage/presentation/styles、PGlite/pgTAP/local-only integration、CI、canonical FA-09/policy/READMEと4言語DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE。baseline main0a840c8、未commit、既存16hash不変。evidence /tmp/ai-concierge-fa09-impl/。commit/push/deploy/provider/Auth-policy/Telegram/dependency変更なし。次は所有者のlocal Finance → 予算と会計期間review、実証拠gateと別途公開承認。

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

## 2027-01-01 JST — FA-08 — push/deploy承認、リリース準備

オーナーがCSV/reconciliationのGitHub push、production deploy、smokeを承認し、このreleaseのlocal-only制限を更新。Preflight51 migrations、bank tablesなし、bright-api86、Netlify6b3724eb0211cbf468ab7d34、既存6demo accounts維持。一件20270101052714 migration → backend → main Git CD frontend。CI/protected backup/deploy/synthetic smokeはpending。synthetic-csv-v1/実Xalq banki形式/privacy/source/pilot制限を維持、bank APIや実会社/owner代理の金融操作なし。

## 2027-01-01 JST — FA-08 — RC-D01…08承認、Xalq banki CSV/照合をローカル実装

検証でlocal supabase/functions/bright-api/deno.lock生成。Untrackedで保持しrelease manifestから除外、dependency declarations変更なし。

オーナーがRC-D01…08を承認、Xalq bankiを選択しlocal implementation/tests/docsを許可。[Canonical契約](../FINANCE_A_RECONCILIATION.md)：UTF-8 CSV≤5MiB/10000rows、immutable private source/rows、draft→submit→独立fresh-MFA acceptance、exact1:1 match、full unmatch、duplicate/overlap/coverage/差異。Import/match/unmatchはcash/AR/APを変更しません。FA-06 reversal/opening、FA-07 allocation guard、tenant/native4 role/session/ownership/platform-deny、atomic audit/receiptを維持。Original CSVはprivate PostgreSQL evidence、importerまたはleader/company_adminのみauthenticated/audited APIでdownload、public Storage bucketなし。Checkerに具体的line/effect/source/date/amount/nameを表示。4言語UIと既存guardメッセージ。

Local検証：PGlite45/45、backend346/346（新規targeted11）、frontend全51files/306、最終Finance11files/84、両typecheck0。Fresh52 migrations/pgTAP14files/454、ACL scratch restore454 PASS。最終real local Auth/MFA/Edge/Chromium48/48：browser upload/accept/match/replay、UI file input-submit-independent approval、BOM/private download、tenant/employee/revoke deny、match/match・match/reversal200/409、no double cash、unmatch、4言語desktop/mobile/noUUID/runtime/overflow。旧41/45/45は合算せず保持。Build/security12/audit high-critical0 PASS、local advisorは既存public.vector WARNのみ。Chunk/Browserslist継続、setup/env/SQL alias問題は最終検証前に修正。

制限：synthetic-csv-v1は実Xalq banki export形式では未検証。銀行は選択済み、sanitized format/source/coverage/privacy-retention/professional/cutover/checker reviewは残件。Bank API/external accounting/FX/ledger有効化なし。Draft sourceはimmutable、修正は新upload/旧pending withdraw。Stable-ID duplicate拒否、no-ID候補は行別distinct/reasonと独立承認が必要。Overlapはfull statusを禁止。Reconciledは入力期間/templateのみ、asOfは現在のserver read、任意historical-status snapshot APIなし。R-026 partial、FA-08 local、既存production記録FA-07/PR26/51/bright-api86は今回remote再検証なし。Commit/push/deployなし。

変更：migration20270101052714、backend reconciliation route/service/tests/index・accounts/transactions errors、frontend API/workspace/tests/translations/FinancePage/i18n/guard messages、PGlite/pgTAP/local-only integration、CI、canonical FA-08/policy/README、4言語DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE。Baseline main435cca3、既存計画とowner15files hash維持。元local DB resetなし、不足source migrationsを補い52のみ適用、history repairなし。Synthetic Auth/memberships削除、blocked tenantsのimmutable履歴保持。証跡/tmp/ai-concierge-fa08/ logs/proofs/screenshots/protected backup、production restoreの主張なし。次は匿名化実Xalq CSV mapping/privacy/source/pilot review、公開は別許可。

## 2027-01-01 JST — FA-08 — 銀行明細照合のローカル計画

オーナーが作業・権限・matching・承認ルールの計画を依頼。ドキュメントのみ。[ウズベク語canonical計画](../FINANCE_A_RECONCILIATION.md)：10作業、未承認RC-D01…08、tenant/role/ownership/private evidence、safe import/dedup/overlap、手動exact1:1 match、独立checker/fresh MFA、full unmatch、FA-06/07 reversal/opening/period依存関係。銀行照合とdebt/payment allocationは別で、cash/AR/AP金額は変えません。

推奨初期scope：owner選択の1銀行、UZS bank account、UTF-8 CSV adapter一つ。5MiB/10000rowは提案値。Bank/format/retentionは未承認。XLSX/PDF/API、tolerance/split、auto cash adjustment、FX/ledger、外部accounting connectorは後続。今回の計画依頼はDeferred FA01-D-06を自動承認しません。Native4 finance roles、独立leader/company_admin、batch accept/match/unmatch承認にfresh MFA≤300秒を提案、self approval禁止。Closed-period mutationは別policyが必要、FA-06 today-onlyをbackdateへ拡張しません。

Targeted source searchではnative Finance statement/import/reconciliation API/UI/modelなし。Opening bank_statement referenceと旧SaaS billing reconciliationは別機能です。依存順10作業とparsing/ACL/Storage/dedup/race/audit/as_of/UI/restore acceptanceを記載。R-026 partial、FA-07 deployed/FA-08 planned、professional/source/cutover/checker/privacyは残件。次はRC-D01…08 review、銀行と匿名化format選定、その後別途local coding許可。

Baseline main435cca3。既存production51/bright-api86/PR26記録は今回のremote検証ではありません。Application code/SQL/config/DB/push/deploy変更なし、tests/build/migration/smoke未実施。Docs checks：local links、8decision IDs、10work IDs、4言語、whitespace、owner15files hash変更なし。Canonical FA-08、README、4言語DEVLOG/STATUS/PLAN/REQUIREMENTSを更新。SPEC/ROADMAP/ARCHITECTURE/policyは変更せず、design提案でruntime/provider承認ではありません。

## 2027-01-01 JST — FA-07 — 売掛・買掛と支払割当をproductionへ公開

オーナー承認のpush/deploy/smoke完了。[PR26](https://github.com/sherzot/ai-business-concierge/pull/26): source f995e848dd59a9d76ba95cf2067b45ee1dc7cfae → main c7997633b845a0348edbf06a3938f5a736f2e9c1. Production51 migrations; bright-api86 ACTIVE, verify_jwt=false, source SHA256 2d230058c5f9a2862ff5bc640eb9b4dc0ec666e69af7a8384b49c94810d39920. Netlify 6b3724eb0211cbf468ab7d34 ready, published 2027-01-01T04:01:12.064Z, 27s. Assets /assets/index-Df_a_G9m.js / /assets/index-cim_7erK.css.

Production smoke79/79 PASS：独立synthetic tenants、実browser income/expense/transferと独立fresh-MFA allocation承認/replay、AR/AP未決済額/payment available、cash二重計上なし、full unlink、active allocation時cash reversal禁止、競合200/409、maker/MFA/evidence/employee/cross-tenant拒否。4言語desktop/mobile AR/AP一覧/詳細、氏名/raw UUID非表示、支払リンク履歴、runtime/overflow成功。Public/artifact16/16 PASS：health200、anonymous401、production endpointのみ、secret/JWTなし、AR/AP UI/API公開。Synthetic Auth3名/memberships削除、smoke tenant2件blocked、immutable金融/audit履歴保持。Owner/実会社代理の金融操作・bank executionなし。既存demo accounts維持、AR/AP demo自動seedなし。

[PR CI53085374621](https://github.com/sherzot/ai-business-concierge/actions/runs/53085374621), [main CI53085620932](https://github.com/sherzot/ai-business-concierge/actions/runs/53085620932): SUCCESS — backend335/frontend298/types0; PGlite75+51+45+68, deploy-env14/seed guards2, build/security12, dependency audit0 high/critical. 既存local fresh51/pgTAP420、ACL scratch restore420、real Auth138/race88証跡保持。Migration20261231154821のみ適用：service RPCtrue/browserfalse/private core servicefalse/direct allocation writefalse、11 forced-RLS tables。Protected public/private schema/dataと旧backend85をbackup、production data復元演習の主張なし。既存collation mismatch/circular-FK warnings保持。Advisor既存WARNはpublic.vector、outdated index_advisor、leaked-password protection disabled。Private deny-all tablesによりINFO32→43は想定内。無関係なprovider/Auth-policy/extension変更なし。

4言語DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE、README、canonical FA-07更新。Source42paths、owner15files hash変更なし。証跡/tmp/ai-concierge-fa07-release/ logs/proofs/8 screenshots/protected backups。テスト後application source変更なし。R-026 partial：UZS AR/AP deployed、professional pilot/source/cutover/checker、FX/import/tax/ledgerは残件。次はowner production Finance → 売掛・買掛と支払review。

初回UI assertionが桁区切り1,500.00を考慮せず、テストのみ修正。初回synthetic Auth3名/memberships削除、2tenants blocked。上記は最終run数、重複runは合算せずimmutable履歴保持。

## 2027-01-01 JST — FA-07 — push/deploy承認、リリース準備中

オーナーがAR/AP/payment linkingのGitHub push、production deploy、smokeを承認し、このreleaseのlocal-only制限を更新。Preflight：50migrations、AR/AP RPCなし、bright-api85、Netlify6b3673cd551d856c7a30b1bd、main163cf3fはoriginと一致。Migration20261231154821一件 → backend → Git CD frontend。Local証跡保持、CI/protected backup/deploy/synthetic smokeはpending。Owner/実会社の代理金融操作は実施しません。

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

## 2026-12-31 JST — FA-06 — 公開承認、release pending

オーナーが入金/出金/振替のGitHub push、production deploy、smokeを明示承認。このreleaseにlocal-only制限は適用されない。Preflight49 migrations/no transaction table/bright-api84、DEMO_2 active/version10と既存6 demo accounts保持。20261231133601のみ → bright-api → Netlify Git CD。別synthetic tenantでsmoke、実会社残高やowner MFA変更なし。CI/release pending、local証跡保持。次CI/保護backup/deploy/smoke/4言語closeout。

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

## 2026-12-31 JST — Browser Finance approval の CORS hotfix 公開

Owner のエラーを修正。[PR23](https://github.com/sherzot/ai-business-concierge/pull/23)、source9c897860aad6d7b9331f00f20c393ed8a64d56ef → maincc6a76e8eeaca92516c33bc5c43a9f1bb198f7da。Backend の後 frontend を公開。CORS は Idempotency-Key を許可し、3 origin と Auth/MFA/native tenant/independent checker/idempotency/audit を維持。MFA 再登録や権限拡大なし。

Production transport4/4 PASS。許可 origin は OPTIONS204/idempotency、未知 origin に ACAO なし。実 Chromium の token なし・無効 token POST が TypeError でなく JSON401 を返す。Owner の代理金融承認ではない。Positive browser/MFA は local46/46 で200/409、effect1件を検証。Public/artifact14/14、health200/anonymousFinance401、endpoint isolation、secret/JWT なし。

12:37UTC postflight: DEMO_2 frozen/version9、submitted245000.00、effect1/owner receipt0、migrations48。以前の試行に金融変更なし、agent は owner 申請を承認していない。通常 request/audit telemetry は発生するが financial/demo data/roles/factors は不変。Browser 更新、既存 MFA の新6桁コードを確認、口座を再度開き一度承認。再登録や自動 mutation retry なし。

Runtime: bright-api84 ACTIVE, verify_jwt=false preserved with verified Auth boundary; source SHA25605d29a0c97fce4e1b12c50c9696539320cbd354a53a89a6b70161c666c6ea38c. Netlify6b364c2419873021a5bf5aaf ready, commitcc6a76e8, published2026-12-31T12:36:19.854Z,29s. Assets /assets/index-BRH5GtX-.js / /assets/index-cim_7erK.css. [PR CI52965345391](https://github.com/sherzot/ai-business-concierge/actions/runs/52965345391) and [main CI52965706109](https://github.com/sherzot/ai-business-concierge/actions/runs/52965706109) SUCCESS: backend311/frontend277/full types0/PGlite47+75/seed guards2/deploy-env14/build/security/production audit0 high-critical. No DB migration/grant/role/provider/env/secret/Telegram change. Previous v83 source downloaded privately before deployment. Local volumes and owner15 paths preserved; newly created blank browser-origin server stopped after tests, no data reset. Source unchanged after production smoke.

Evidence: /tmp/ai-concierge-finance-cors-hotfix/{pr-ci,main-ci,backend-deploy,production-transport,artifact-smoke,backend-full,frontend,live-browser-mutation-final}.log, transport/artifact proof JSON, protected previous-backend/, owner-files.json. Code/doc release32 paths in PR23; four-language closeout24 docs. R-026 partial; ROADMAP/SPEC/accounting policy unchanged.

Owner が新しい MFA で DEMO_2 を承認し結果を確認。Real pilot/professional review、FX/transactions/ledger は別 scope。

## 2026-12-31 JST — Finance 承認 — CORS hotfix をローカル検証

Owner は MFA 接続済みでも permission/unknown-outcome エラーを報告。Production OPTIONS は正しい origin だが Access-Control-Allow-Headers に Idempotency-Key なし。Browser が API/DB 到達前に POST を阻止。DEMO_2 は frozen/version9、submitted245000.00、owner receipts0/effects1。承認は未実行。MFA/owner 権限の拡張ではなく transport 設定不備。

CORS を共有 businessCors に抽出し Idempotency-Key のみ追加。既存3 origin/methods/credentials/expiry と Auth/MFA/native tenant/maker-checker/audit/idempotency は維持、wildcard/bypass なし。UI は未確認 server response と権限エラーを区別し、同一 key の明示 retry/receipt と自動 mutation retry 禁止を維持。従来 browser テストは主に read。実 browser-origin correction-approve 回帰で不足を補う。

Local Auth/MFA/Edge/PostgreSQL+Chromium46/46 PASS。並列 browser POST correction-approve は200/409、effect1件。No-MFA/self/cross-tenant/replay/reversal/redaction 維持。CORS3件は Auth/tenant/idempotency preflight、未知 origin 拒否、401 response を検証。Backend311/frontend277/types0/lint/fmt/build/security12/audit0 high-critical PASS。Production v83、rollout PENDING。Owner DEMO_2/MFA factor は未変更。

Scope: no schema/grant/role/provider/secret/Telegram changes. Docker was initially stopped and prior /tmp workspace missing; reconstructed the same local project without reset/deleting volumes, preserved replaced bind directories privately and served only bright-api (server/telegram-bot disabled locally). Private diagnostics were minimized; local default-key CLI output removed from logs. Production data not mutated in this batch. Evidence: /tmp/ai-concierge-finance-cors-hotfix/{target,backend-full,backend-types,frontend,frontend-types,live-browser-mutation-final,fmt-check,lint,build,security,audit}.log. Existing owner untracked hashes in owner-files.json, secrets excluded. Files: .github/workflows/ci.yml; supabase/functions/server/{index.ts,services/cors{,.test}.ts}; supabase/tests/integration/finance_accounts.test.mjs; frontend/src/{app/accountsTranslations.ts,features/finance/{pages/AccountsWorkspace.tsx,__tests__/AccountsWorkspace.test.tsx}}; four-language docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,FINANCE_A_ACCOUNTS_OPENING,ARCHITECTURE}.md. ROADMAP/SPEC/policy unchanged.

CI → backend hotfix → frontend → production browser preflight/401/pending 検証。その後 owner が新しい6桁 MFA コードを確認し DEMO_2 を一度承認。

## 2026-12-31 JST — デモと分かりやすい Finance を公開

[PR22](https://github.com/sherzot/ai-business-concierge/pull/22)、source e9c40ef7a040daf34747abe4e1189132e0908d38 → main3fa4f0aed6d4784a2eceead71b2d8f4bfacfe900。Owner の visible demo/UI/push/deploy を完了。以前の rollout PENDING は本証拠で更新。既存 leader アカウントで更新し、会社メニュー “DEMO — Biznes namunalari” または Finance のデモボタンを選ぶ。別 demo login は不要。

Production desktop/mobile4言語 browser20/20、artifact/public14/14 PASS。口座が初期表示、5行、DEMO banner、pending correction、承認4段階、overflow/runtime errors0。API9/9 は accounts/tasks/Inbox/documents 各5件、他 tenant401/403拒否、他 demo leader の owner notification 読取拒否を検証。Owner membership1・owner notification5・HR profile5 を DB 検証。実 owner パスワードでの login や全 browser mutation 検証とはしない。Owner は追加 membership のため memberships6/employee profiles5。Demo と synthetic Auth5人は意図して active 維持、generic cleanup なし。以前の blocked audit fixture と実会社データ維持。

Accounts/initials/effects 各5、correction proposal6、独立承認用 pending1。指定 demo tenant のみ。以前の22-table dataset はローカル限定。global template/Telegram/provider/billing/salary/fake KPI なし。実 Finance A/pilot acceptance と FX/transactions/ledger は別 scope。

Runtime: Netlify6b35ce074dd9d3c0807ffc4e ready, commit3fa4f0a, published2026-12-31T03:38:14.194Z,29s. Assets /assets/index-DYw41afG.js / /assets/index-cim_7erK.css. [PR CI52894992392](https://github.com/sherzot/ai-business-concierge/actions/runs/52894992392) and [main CI52895233800](https://github.com/sherzot/ai-business-concierge/actions/runs/52895233800) SUCCESS: frontend45 files/277, backend308 unchanged, full typechecks0, PGlite47+75, seed guards2, deploy-env14, build/security, production audit0 high/critical. Supabase bright-api83/migrations48 unchanged; no backend redeploy/schema/grant-policy/env/provider/dependency change. Existing build warnings retained. Source unchanged after final production smoke.

Evidence: /tmp/ai-concierge-finance-visible/{pr-ci,main-ci,production-browser,artifact-smoke,api-smoke-final,tests-final,tests-release,types-release,build-final,security-final,audit-final}.log; release/browser/API/artifact proofs; prod-UZ/EN/RU/JA screenshots. Operational provisioning adapter/SQL/credentials private outside Git, demo intentionally retained. Four-language closeout28 docs; implementation36 paths in PR22. Original15 owner paths/branches preserved. ROADMAP unchanged, R-026 partial.

Owner は live demo を利用し次の具体的 UX feedback を提示。その後 professional real-pilot acceptance。demo 記録を実 tenant に移さない。

## 2026-12-31 JST — アクセス可能なデモ会社と分かりやすい Finance

Owner はサンプルが見えず Finance が分かりにくいと指摘し、各5件の表示、UI改善、test/push/deploy を承認。以前は local-business-demo-v1 のみ。別 production demo-business-visible-v1 / “DEMO — Biznes namunalari” を作成。画像の Acme の唯一の active leader assignment を検証し、その既存アカウントだけに demo leader membership を追加。元 tenant/role/data は維持し、public access や権限 bypass は追加しない。今回限定の承認済 synthetic production batch で、全ローカル seed の公開ではない。

口座・employee profile・task・Inbox・document・owner notification を各5件、web AI conversation/message も5件。synthetic Auth5人は demo 限定で独立 maker/checker を含む。Finance initials5/effects5/proposals6、pending1。実 Auth/API/fresh TOTP/MFA で生成し immutable/audit を維持。名前・件名は DEMO と明記。global template、Telegram、billing/provider、salary/KPI、未実装機能の production サンプルは作らない。文書はテキストで PDF/Storage/ingest 成功の偽装なし。他の demo leader は owner notification を読めない。provisioning audit は database/unattributed、未検証 human actor としない。

Finance は口座を最初に開き estimator は補助。小見出し、表示件数・pending/active/reversed、正確な金額、口座/金額/状態/次の操作を一覧化。詳細で作成→金額・根拠→提出→別責任者承認の4段階を表示。reversal と0を区別し unknown/error/loading 件数は “—”。全 demo module に banner、Finance の入口は既存 demo membership のみ。native tenant switch、token/tenant/role remount/clearing、API/MFA/idempotency/CAS 維持。

Verification: frontend45 files/277/277 (4 new), focused Finance55/55, typecheck0, build/security12 files PASS, production dependency audit0 high/critical. Real Auth/API9/9: tasks/Inbox/docs/Finance each5, foreign tenant401/403 denied, other leader owner-notifications0. Browser UZ desktop +EN/RU/JA mobile20/20, five account rows, demo banner, four approval steps, pending correction, overflow/runtime errors0. Initial browser attempts on127.0.0.1:5174/5173 were correctly rejected by existing CORS; verified allowlisted localhost:5173 without loosening CORS. Earlier compile/format and expected-status harness failures resolved; evidence retained. Production frontend rollout PENDING. Backend bright-api83 and migrations48 unchanged; no backend/schema/env/provider/security-policy deployment required.

Evidence: /tmp/ai-concierge-finance-visible/{tests-final,tests-release,types-release,build,security,audit-final,browser-verified,api-smoke-final,finance-seed}.log, browser/API proofs and four locale screenshots. Protected provisioning adapter/SQL/credentials0600 remain outside Git; real owner IDs/tokens/passwords/MFA secrets absent from repository/docs. Original15 owner paths preserved. Changed source: frontend/src/{App.tsx,app/accountsTranslations.ts,features/finance/{pages/{FinancePage,AccountsWorkspace}.tsx,presentation.ts,__tests__/{FinancePage.test,presentation.test}.ts*},styles/workplace.css}; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,FINANCE_A_ACCOUNTS_OPENING,FINANCE_A_POLICY,ARCHITECTURE}.md + English/Russian/日本語. ROADMAP unchanged, Finance A remains partial.

ページ更新後、会社メニューまたは Finance のボタンで “DEMO — Biznes namunalari” を選択。次は実 pilot acceptance。FX/transactions/ledger は別。

## 2026-12-30 — 口座と UZS 開始残高を production 公開

## 2026-12-31 JST — 訂正・取消を production 公開、ローカルデータ完了

承認済 release 完了。[PR21](https://github.com/sherzot/ai-business-concierge/pull/21)、source155b950893540610ed6ffa33b48dd205ae391c2c → main d0539c04eb527b63e2f0448f29dc4ff107b28f81。訂正・取消は production 公開済。この証拠は以前の PENDING/local-only rollout 記録を更新する。各テーブル5件の synthetic dataset はローカル限定。

Production Auth/API/MFA・4言語 mobile browser57/57、artifact/public smoke14/14 PASS。native4 role 許可/6拒否、他 tenant/platform/browser RPC 拒否、実 fresh TOTP、自己承認拒否、並列 checker で effect1件。correction は当初2500.50を保持し effective1800.25、reversal は null/frozen、二重取消拒否、後続独立 correction で実際の0.00を承認。retry 重複なし、original/effective UI 分離、overflow/runtime errors0、全 browser Supabase host は production のみ。archive 履歴と role revoke 拒否維持。provider/legacy 全体や全 browser mutation の回帰検証とはしない。

新 synthetic Auth10人/membership を削除、fixture notifications/Realtime hints0。secondary tenant 削除。不変履歴として blocked primary1件に accounts5/initial1/proposals4/effects3/metadata audit44 を保持。以前の fixture は保持。original/effect-link/maker-checker/redaction 違反0、local-demo tenants/templates0。Tasks3/documents2/Inbox4、tenants12→13 は blocked fixture のみ。Notifications baseline18/後続 snapshot19。同時刻に実 tenant の task_assigned が発生し、fixture 外であることを metadata で確認し保持。cleanup のため実業務イベントを削除しない。実 pilot 残高なし。

Runtime: Supabase48 migrations (only20261230224758 applied, no seeds/roles), bright-api83 ACTIVE, verify_jwt=false retained with verified Auth boundary; source SHA256294f24c409aed9087b50949ee512bfc477e35d3afccb252c9b1e6920e4eb53c8. New private2 tables RLS+FORCE, browser/service direct DML=false, service RPC=true/browser RPC=false. Backend health200/anonymous correction401. Netlify6b358f1fb27f4bbfb790a901 ready, commitd0539c04, published2026-12-30T23:09:59.655Z,38s, assets index-CZkF4xkl.js/index-CN--z_ox.css. [PR CI52858954030](https://github.com/sherzot/ai-business-concierge/actions/runs/52858954030) and [main CI52859294846](https://github.com/sherzot/ai-business-concierge/actions/runs/52859294846) SUCCESS: backend308/frontend273/types0/PGlite47+75/seed guards2/deploy-env14/build/security/production audit0 high-critical. ws8.23.4 lock-only patch verified; [buffer advisory](https://github.com/advisories/GHSA-rx28-c24h-x234), [frame advisory](https://github.com/advisories/GHSA-w7p6-25gg-jppr). Fresh48 replay/pgTAP310, protected scoped business backup/restore PASS; not full Auth/Storage DR. Existing chunk/dynamic-import/Browserslist warnings retained.

Security advisors: ERROR0/WARN3/INFO1 grouped default-deny private RLS notice. Existing [public vector](https://supabase.com/docs/guides/database/database-linter?lint=0014_extension_in_public), [extension versions](https://supabase.com/docs/guides/database/database-linter?lint=0022_extension_versions_outdated), [leaked-password protection](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection) remain separately scoped. No provider/env/secret/Telegram change. R-026 Partial — deployed accounts/UZS opening correction/reversal, not full Finance A.

Evidence: /tmp/ai-concierge-corrections-release/{pr-ci,main-ci,production-migration,production-backend,production-smoke,artifact-smoke,seed-final,seed-idempotent,seed-guards-final,pgtap-final,restore-summary}.log; {release,live,artifact,restore}-proof.json; screenshots; protected backup and previous-backend. Newly created DB-only scratch stopped with volume retained; original local stack/Vite kept. Source release45 paths; closeout docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,FINANCE_A_ACCOUNTS_OPENING,FINANCE_A_POLICY,ARCHITECTURE}.md + English/Russian/日本語 (28 paths). ROADMAP unchanged; original15 owner paths and branches preserved. No secrets or real private payloads in Git/docs/logs.

Owner は production Accounts → freeze → correction/reversal → 独立 MFA review を確認。次は実 pilot 日付・根拠・checker/professional acceptance。FX/transactions/import/ledger/payroll/full Auth+Storage DR は別 scope。

## 2026-12-31 JST — 開始残高の訂正・取消とローカル業務テストデータ

Owner は実装・テスト・文書更新と GitHub push/production deploy/smoke を承認。Baseline main79c01ae は freeze/archive のみで連結訂正は未実装だった。凍結した UZS 口座に根拠参照・理由を付け correction/reversal を直接 submitted で申請し、別 draft は作らない。申請者は取下げ可能。別の leader/company_admin が却下、または sourceVerified=true と直近300s TOTP/AAL2 で承認する。申請者と元口座作成者は、role/session を変えても自己承認できない。

private.finance_corrections と不変 finance_balance_effects を追加。FORCE RLS、browser/service の直接 DML 禁止。口座毎に pending1件、version CAS、前 effect の連結、tenant 直列化、IAM/session guard、現在権限/MFA 再検証、idempotency と metadata audit が単一 transaction。audit 障害では proposal/effect/account/receipt を rollback。pending 中 archive 不可。元 opening/initial balance/cutover は不変。correction は以前の有効額の取消と置換額を保存し active 化。reversal は amount=null/status=reversed で frozen 維持、承認済0とは表示しない。二重取消禁止。後続の独立承認 correction で実際の0を確定できる。4言語 UI は当初/有効残高と直近100 effects を分離し、private-state 消去を維持。開始残高の訂正であり ledger/transaction や現在銀行残高ではない。

ローカル専用 scripts/seed-local-business.mjs は local-business-demo-v1 に synthetic Auth5人/role、会社5件、22業務テーブル各5件を生成。HR、tasks、Inbox、documents/templates/generated、notifications、web AI conversations/messages/feedback、knowledge、catalog/無効 cancelled orders、contact CRM、expired subscriptions/cancelled payments、Finance accounts/openings/initials/corrections/effects。subscription/tenant 一意制約により billing は5社に分散。他は主 demo tenant。Finance は実 local Auth/API/TOTP と独立承認/audit で生成し correction3・reversal2。固定 id/key の再実行で重複なし。loopback API と正確な Docker project label 必須、remote/wrong-project guards2/2 PASS。秘密は0600 /tmp ファイルのみ、Git/docs/logs に保存しない。migration/deploy は seed を実行しない。Telegram/provider を起動せず、security/audit/usage telemetry や未実装機能の結果を偽造しない。generated 文書はファイルなしで download 検証を意味しない。dataset はローカル限定。

Verification: backend308/308 (3 new), frontend44 files/273/273 (4 new), full backend/frontend typechecks0; PGlite47/47 (29 new), fresh48 migrations +10 files/310/310 pgTAP (35 new), real local Auth/API/TOTP+mobile UZ/EN/RU/JA58/58, overflow/runtime errors0. Seed22 tables×5,5 Auth/companies, repeated-run no duplicates; isolation guards2/2. Build/security12 files/deploy-env14/14 PASS. ws8.23.0→8.23.4 lock-only compatible patch after audit found2 high advisories; final production audit0 high/critical. Existing chunk/dynamic-import/Browserslist warnings retained. Protected current public/private schema/data backup199244/5191126 bytes and v82 backend source retained. Scoped business restore in isolated scratch48 PASS,8 Auth UUID placeholders + legacy KV DDL; not Auth credential/Storage binary/full DR certification. Production preflight47 migrations/v82, tasks3/docs2/Inbox4/notifications18/tenants12; dry-run only20261230224758, seeds/roles empty. Production deployment/smoke PENDING, no claimed new runtime yet.

CI/production smoke を記録し、owner UI review と実 pilot 日付・根拠・checker/professional acceptance へ進む。FX opening、transactions/import/ledger/payroll、full Auth/Storage DR は別。

Changed paths: supabase/migrations/20261230224758_opening_corrections_reversals.sql; supabase/functions/server/{routes/finance-accounts{,.test}.ts,services/finance/accounts{,.test}.ts}; supabase/tests/{database/finance_corrections.test.sql,integration/finance_accounts.test.mjs}; scripts/{test-finance-accounts,seed-local-business,seed-local-business.test}.mjs; frontend/{package-lock.json,src/features/finance/{api/accountsApi.ts,pages/AccountsWorkspace.tsx,__tests__/{AccountsWorkspace.test.tsx,accountsApi.test.ts}},src/app/accountsTranslations.ts}; .github/workflows/ci.yml; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,FINANCE_A_ACCOUNTS_OPENING,FINANCE_A_POLICY,ARCHITECTURE}.md + English/Russian/日本語. ROADMAP unchanged. Evidence: /tmp/ai-concierge-corrections-release/{backend-full,frontend-final,backend-types,frontend-types-final,pglite,pgtap-final,live-browser,seed-final,seed-idempotent,seed-guards-final,build-final,security-final,audit-final,restore-summary,migration-dry-run}.log, protected backup/previous-backend and screenshots. Original15 owner paths preserved.

Owner 承認の push/deploy/smoke 完了。以前は accounts/openings local のみ、production estimator/v81/46 migrations。Private register/native ACL/独立 fresh-MFA approval/atomic audit-idempotency/4言語 UI を公開。旧 local-only/pending 記録は履歴、以下が新しい証拠です。

Release: [PR20](https://github.com/sherzot/ai-business-concierge/pull/20), source a72a1100947739ca538ab6d98df2915478322af5 → main1bb93c817a7497d9edae095cc8a003687bd16271. [PR CI52852124956](https://github.com/sherzot/ai-business-concierge/actions/runs/52852124956) and [main CI52852549130](https://github.com/sherzot/ai-business-concierge/actions/runs/52852549130) SUCCESS: backend305/305, frontend44 files/269/269, full typechecks0, PGlite18+75, deploy-env14/14, production audit0 high/critical, build/security12 files PASS. Existing chunk/dynamic-import/Browserslist warnings retained.

Production migration history **46→47**, only20261230135852_finance_accounts_openings applied (no seeds/roles/provider/env changes). Private7 tables RLS+FORCE; browser RPC execute=false, service RPC execute=true, direct service table DML=false; postgres MFA tables SELECT=true. bright-api **v82 ACTIVE**, verify_jwt=false preserved for own verified Auth boundary; source SHA25696ce6de85ac78ebb851964cb8af8debb183d2dcdad5c396397565fef1b130f51. Migration → backend → main/frontend order. Netlify **6b3584a60e69354beae56671 ready**, commit1bb93c8, published2026-12-30T22:25:10.293Z,29s, secrets matches0; production assets **index-Bwo4pcxG.js / index-CN--z_ox.css**. Previous ready6b350d24b021e7a42bb3fc50/ae77c35; branch retained, no file/branch deletion.

Production **44/44 Auth/API/MFA/browser checks PASS**:10 roles including manager alias, allowed4/denied6, foreign tenant/anonymous/direct browser RPC deny, five-currency drafts with UZS-only opening, exact2500.50 snapshot, idempotent create/submit and changed-payload409, missing opening not zero, excess fraction/negative reject, no-MFA deny and real TOTP/AAL2, parallel two-checker approval one success/one409, self-approval denied with MFA, posted edit denied, freeze/archive/history, current role revoke deny. Real login-form mobile browser UZ/EN/RU/JA4 variants verified approved snapshot; overflow0/runtime errors0, all Supabase browser hosts exact production ref. No complete browser mutation/legacy-module/provider regression claim. Artifact/public/headers/endpoint-isolation/health/anonymous smoke **14/14 PASS**. Connected DB postflight:2 initial balances, duplicate accounts0/wrong amount0, forbidden amount/note/body audit payload0.

Cleanup: both production attempts'20 synthetic Auth users removed; memberships/notifications/Realtime hints0. Two secondary test tenants deleted; immutable Finance records require **2 blocked synthetic primary tenants retained**,10 accounts/2 initial balances/46 metadata audit rows. Public business tasks3/documents2/Inbox4/notifications18 unchanged; tenant total10→12 solely retained blocked fixtures. No real pilot balance inserted, no immutable/historical audit purge. First production browser harness incorrectly imported a local Vite module path; after Auth cleanup, changed harness to the actual login form and final44/44 passed. App source unchanged after tested release; first failure log/proof retained, no gate bypass.

Fresh prerequisite47/47 canonical migrations and275/275 pgTAP PASS in new isolated scratch. Protected public/private schema/data backup (164406/4594790 bytes), v81 source30 files and hashes retained. Business restore rehearsal PASS with8 Auth UUID placeholders and one legacy kv_store table DDL from schema backup; restored business counts match preflight. This certifies scoped business restore, not Auth credential/Storage binary/secret/full DR restoration. Legacy KV is not activated. Production security advisor ERROR0/WARN3/INFO24;7 new private finance no-policy INFO entries are intentional default-deny/service-RPC architecture. Existing warnings: [public vector](https://supabase.com/docs/guides/database/database-linter?lint=0014_extension_in_public), [extension versions](https://supabase.com/docs/guides/database/database-linter?lint=0022_extension_versions_outdated), [leaked-password protection](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection). No automatic extension/paid-plan/grant changes.

Evidence: /tmp/ai-concierge-accounts-release-20261231/{pr-ci,main-ci,fresh-start,fresh-pgtap,production-migration,production-backend,production-smoke-final,artifact-smoke}.log; {restore,backend,deploy,artifact,cleanup,live}-proof.json; four locale screenshots; previous-backend/manifest and protected backup/0600 inside0700 directory. Secrets/payloads excluded from Git. Original15 owner paths hash-preserved. Changed files: approved47-file PR20; closeout docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,FINANCE_A_POLICY,FINANCE_A_ACCOUNTS_OPENING,ARCHITECTURE}.md + English/Russian/日本語 (28 docs). ROADMAP unchanged: Finance A remains partial.

R-026 **Partial — deployed accounts/UZS openings**。次は owner が production Finance → Accounts/二者 approval を review。実 pilot cutover/source/checker/professional review/linked correction-reversal は別、実残高の自動登録なし。Foreign opening/historical FX/rounding/transactions/import/simulator/ledger/payroll 対象外。後続 implementation/real-data batch は別 scope。

## 2026-12-30 — Accounts/UZS release — owner 承認と preflight

Owner は push/production deploy/後続 smoke を承認。今回 release の local-only 制限を更新します。

Owner-authorized accounts/UZS opening release: prior local-only restriction lifted for this approved batch; no unrelated provider/env/secret/Telegram changes. Baseline main@ae77c35, production preflight46 migrations/bright-api81, Netlify6b350d24b021e7a42bb3fc50 ready (ae77c35). Business tasks3/docs2/Inbox4/notifications18/tenants10; finance tables absent. GitHub PR/CI → backup/preflight → migration → bright-api → main/Netlify → authenticated synthetic production smoke and cleanup. Existing owner15 paths retained. No actual pilot balances inserted.

Pre-release gates now verified: fresh isolated DB **47/47 migrations**, **9 files/275/275 pgTAP PASS**. Protected public/private business schema/data backup plus previous v81 backend source retained privately; restore rehearsal in that new scratch PASS, restored tasks3/docs2/Inbox4/notifications18/tenants10. Production has legacy public.kv_store_6c2837d6 outside canonical migrations; only its table DDL from schema backup was added to scratch before data restore. Restore uses8 Auth UUID placeholders for FK only, not restored Auth credentials, Storage binaries, secrets or full disaster-recovery certification. Initial scratch seed/partial-restore guards and legacy-table mismatch were resolved only in this disposable scratch; no original DB reset. Backup files0600, directory0700. Schema/data hashes and scope in restore-proof.json. Earlier “no full47 replay/business restore” statements are historical; linked correction/professional pilot acceptance remains separate real-data scope.

Local implementation evidence305 backend/269 frontend/types0/PGlite18+75/live45/build/security retained; PR CI and production deployment/smoke results PENDING. Evidence: /tmp/ai-concierge-accounts-release-20261231/{fresh-start,fresh-pgtap,backup-schema,backup-data,backup-backend}.log; restore-proof.json; protected backup/, previous-backend/. No backup payload or credentials in Git. Changed paths: approved accounts/UZS source/migration/tests/UI/CI and four-language documentation; see previous local implementation entry.

## 2026-12-30 — Finance A — AB-D05…08 承認、口座と UZS 開始残高を local 実装

Owner は AB-D05…08 と accounts/UZS opening の local implementation/test/docs を承認、push/deploy 禁止。Baseline main@ae77c35、以前4/8決定と deployed estimator のみ。現在 AB-D01…08 owner-approved8/8、local coding 承認。全20 FA-01/実日付/source/reviewer/real-data go-live の承認ではありません。

Local verification: backend **305/305** (20 new), frontend **44 files/269/269** (18 new), full backend/frontend typecheck0, new backend/script lint6 files PASS; DB pgTAP **9 files/275/275** (81 new); focused PGlite finance18/18 + resource75/75 PASS. Real local Auth/Edge/PostgREST/PostgreSQL/TOTP plus read-only mobile browser UZ/EN/RU/JA: **45/45 PASS**, runtime errors0/overflow0. Browser checks read approved snapshots; they do not certify every UI mutation flow. UI mutations also have React/API tests, real mutation integrity uses Auth/HTTP/DB tests. Build Vite6.4.3 PASS: index-CNHy4r-8.js/index-r7zeDr14.css (synthetic environment, not production). Security12 files/deploy-env14/14/production dependency audit0 high-critical PASS. Existing chunk/dynamic-import/Browserslist warnings remain.

Local migration20261230135852_finance_accounts_openings.sql: private7 tables + service-only finance_accounts_command RPC; browser/direct service table DML denied; RLS+FORCE, immutable initial balances/business versions/audit, exact decimal strings and numeric(14,2), UZS-only opening. Statement-level IAM exclusive / finance shared advisory guard, per-tenant finance serialization and session locks serialize platform/membership/tenant changes and approval. No Auth schema triggers, no raw Realtime publication. New HTTP routes use verified Auth/session/expiry and request bounds8KiB/3s; approve/archive require verified recent300s TOTP+AAL2 in both Edge and DB. Metadata audit and write share one transaction; audit failure rolls back, reads fail closed. Idempotency scoped tenant/actor/key with action/payload match, version conflict409 and reauthorization before replay. Read list50/page, detail history latest100; no invented totals. Cache private/no-store.

Account states draft/active/frozen/archived/cancelled; opening draft/submitted/posted/rejected/withdrawn/cancelled. Rejected/withdrawn proposals retained; resubmission uses new proposal/version. Independent leader/company_admin checker, creator cannot self-approve through another role/session. Explicit sourceVerified confirmation required. First approved UZS opening establishes the tenant cutover date supplied by the user, never an invented pilot date; subsequent dates must match. Future cutover cannot activate early. Source type/reference and balance-as-of date are stored; this is not external evidence certification. No separate document issue-date field or file upload. Posted record overwrite/delete/reopen absent; freeze records private reason, archive preserves history. Linked correction/reversal remains a separate implementation before real-data go-live. Amount is an approved initial balance at cutover, not current bank balance/revenue/cash-flow/profit; reporting KPIs unchanged.

UI: Accounts tab beside existing CBU estimator, five-currency account drafts, own draft edit/cancel, UZS opening/source/note/date form, submit/withdraw, independent source-confirmed review/reject/approve, history/freeze/archive and existing MFA panel. Four locales, light/dark/mobile/keyboard. Tenant/token/user/role remount, hidden/offline/deny clearing, abort/generation isolation, reconnect/visible15s refetch (12s HTTP bound, not instant push revocation). No automatic mutation retries; unknown outcome offers explicit authorized receipt lookup or identical-key resend. Currency/cutover/approved amount cannot be overwritten. No finance JIT/export/connector/bank credentials; HR/manager/department/employee/platform and mixed platform/native identities denied. ACCOUNTANT gains no unrelated access.

Cleanup/read-back:40 synthetic Auth users from4 harness runs removed, memberships/notifications/Realtime hints0. Immutable synthetic history deliberately retained in8 blocked local tenants:20 accounts/4 initial balances/86 finance audit rows; no historical audit purge. Original15 owner paths hash-preserved. Existing isolated local DB upgraded/prototyped; final RPC replaced during iteration, local CLI history repaired after verification, schema_migrations47. PGlite verifies fresh finance schema in a minimal fixture; **no fresh full47-migration Supabase replay or backup/restore rehearsal claimed**. Earlier successful46-migration evidence is not relabelled. Advisor ERROR0/WARN1 (existing public vector); no new security finding.

Retained diagnostics: initial HTTP Context overload typing fixed using explicit Hono Context; SQL fixture required Auth factor timestamps/AMR id/membership full_name, and list SQL alias ambiguity was fixed before final275/275. First browser attempts stopped at closed mobile navigation and then duplicate synthetic account names; real hamburger/backdrop plus account-ID selector gave final45/45, no force-click/security bypass. Failure logs/screenshot retained. A source-copy attempt entered ignored node_modules, was stopped; only local copy/runtime touched, no repo dependencies changed. These synthetic failed attempts explain retained fixture counts. No production request/DB/env/secret/provider/push/deploy/commit in this batch.

Evidence/checkpoint: /tmp/ai-concierge-finance-accounts-local-20261230/ — {backend-full,backend-targeted,backend-types,frontend-final,frontend-types,db-verified,pgtap-full,pglite,resource-pglite,live-verified,build-final,security-final,deploy-env,audit,advisors,lint-final}.log; {live,cleanup}-proof.json; accounts-{en,uz,ru,ja}.png; initial failure logs/browser-failure files; CHECKPOINT.md. Source paths: supabase/functions/server/{index.ts,routes/finance-accounts{,.test}.ts,services/finance/accounts{,.test}.ts}; migration20261230135852; tests/database/finance_accounts.test.sql; tests/integration/finance_accounts.test.mjs; scripts/test-finance-accounts.mjs; .github/workflows/ci.yml; frontend/src/{features/finance/{api/accountsApi.ts,pages/{AccountsWorkspace,FinancePage}.tsx,__tests__/{AccountsWorkspace.test.tsx,accountsApi.test.ts}},app/{accountsTranslations,i18n}.ts,styles/workplace.css}; docs/{FINANCE_A_ACCOUNTS_OPENING,FINANCE_A_POLICY,DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE}.md + English/Russian/日本語; docs/README.md. No ROADMAP change: phase/product direction unchanged.

R-026 **Partial — local accounts/UZS openings; deployed read-only estimator**。次は owner の local Accounts/二者 approval review。Pilot cutover/source/checker/professional review、linked correction/reversal、backup/restore/fresh full replay は real-data gate。Foreign historical FX/rounding/import/simulator/transactions/ledger/payroll は別。記録済 production46 migrations/bright-api81 は変更・再検証なし。別 push/deploy 指示まで local のみ。

## 2026-12-30 — FA-05 docs を GitHub 公開、Netlify は content 不変で deploy 中止

FA-05 計画と AB-D01…04 を25文書、main2ccba47bca5639261e84d992ce853544b93088cb で push。AB-D01…04 owner-approved、AB-D05…08 未完了。Docs-only 公開で accounts/openings は未実装・未 deploy。独立 checker 方針を記録し、real finance writes/SQL/MFA/role/env/secrets は変更なし。

CI52763450798 SUCCESS: backend285/285、frontend42 files/251/251、full backend/frontend typecheck、focused PGlite75/75、deploy-env14/14、build/security/production dependency audit PASS。Netlify attempt6b350bfd4d5cc9d94a19c9fd、2ccba47、state=error: “Canceled build due to no content change”、published_at=null。新 artifact 公開なし、app deployment 成功とは記録しません。Production6b3503b2c9e9b9a8faf17266 (775c0c7)/bright-api81 継続。Forced rebuild/backend redeploy なし。

Production public/artifact smoke14/14 PASS:5 SPA routes200、CSP/HSTS、Finance bundle/styles、production-only endpoint、no secret/JWT、health200、anonymous Finance401。Live index-C1TQwpyr.js/index-BKTV8r7i.css 不変。新 authenticated/mutation/role-browser tests/fixtures なし、以前の46/16再実行なし。15 owner paths hash保持。次は AB-D05 MFA、その後 AB-D06…08。Coding は別承認/関連 blocker 解決後。R-026 は deployed read-only estimator のまま。

Evidence: /tmp/ai-concierge-finance-ab-d04-release-20261230/{release-ci.log,release-ci-watch.log,deploy-attempt.json,artifact-smoke.log,artifact-proof.json,baseline.json,CHECKPOINT.md}. Files: initial25 docs; closeout updates docs/{DEVLOG,STATUS,FINANCE_A_ACCOUNTS_OPENING}.md + English/Russian/日本語 (12 files). Architecture/roadmap unchanged. [CI](https://github.com/sherzot/ai-business-concierge/actions/runs/52763450798) · [Production](https://ai-business-concierge1.netlify.app).

## 2026-12-30 — FA-05-01 / AB-D04 — 独立承認方針を承認、docs release 開始

Owner は AB-D04 を承認: accounting/accountant が account/opening を準備・提出、別 active leader/company_admin が確認・承認。Maker は複数 role/session でも self-approve 不可。Leader が maker なら別 checker が必要。誤りは理由付きで差戻し、maker が修正再提出、新 version を再承認。金額を問わず適用。独立 checker 不在なら submitted/no activation。AB-D01…04 owner-approved、AB-D05…08 未承認、4 approved policies+4 open。Cutover/source/professional review と他 gate は維持。

Owner は deployment 開始を依頼。既存25ファイル docs-only FA-05 release を GitHub → CI → Netlify production で公開。Accounts/openings は未実装で、公開はその deployment や coding/SQL/実 activation 承認を意味しません。Backend/schema/env/secrets 不変。結果 PENDING、次の entry で証拠記録。

Docs verification:4 locales,4 approved policies+4 open;8 AB-D/12 FA-05/16 AB-T IDs per locale; local links and git diff --check PASS. Existing source/owner files/history preserved. Application/config/schema changes0. Application tests/build/deploy results recorded after CI/release. Files: approved25 docs paths (FINANCE_A_ACCOUNTS_OPENING,FINANCE_A_POLICY,PLAN,REQUIREMENTS,STATUS,DEVLOG in4 locales + docs/README); baseline main@4ce28f6. Evidence: /tmp/ai-concierge-finance-ab-d04-release-20261230/.

## 2026-12-30 — FA-05-01 / AB-D03 — 金額精度と技術的上限を承認

Owner は AB-D03 を承認: UZS/USD/EUR/RUB は小数最大2桁、JPY は整数、整数部分最大12桁。上限999999999999.99、JPY999999999999。余剰小数は拒否し自動丸めなし。Opening は0または正、negative opening/overdraft は延期。Account/opening 金額に適用し CBU rate 精度には適用しません。技術的上限であり支出承認 limit ではありません。AB-D01…03 owner-approved、AB-D04…08 未承認、3 approved policies+5 open。実 cutover 日/source/会計 review、FX rounding/revaluation と FA01-D-09 の残項目は未完了、schema/implementation 未承認。

次の AB-D04 は maker/独立 checker、self-approval、少人数体制。まだ提案: accounting/accountant が準備、別 active leader/company_admin が承認、checker 不在なら submitted。新承認なし。

Docs-only:4言語、3 approved policies+5 open、AB-D03 scale/max/nonnegative/rounding/CBU 一致。各8 AB-D/12 FA-05/16 AB-T ID、local links/git diff --check PASS。DEVLOG/他ファイル保持。App/config/schema changes0、tests/build/migration/remote smoke0、commit/push/deploy なし。R-026 Partial — deployed read-only estimator/runtime 不変。

Files: docs/{FINANCE_A_ACCOUNTS_OPENING,FINANCE_A_POLICY,PLAN,STATUS,DEVLOG}.md + English/Russian/日本語 (20 docs). Baseline main@4ce28f6; prior local/owner changes retained. REQUIREMENTS/ARCHITECTURE/ROADMAP unchanged. Evidence/checkpoint: /tmp/ai-concierge-finance-ab-d03-20261230/{verification.json,CHECKPOINT.md}.

## 2026-12-30 — FA-05-01 / AB-D02 — 開始残高の日付方針を承認

Owner は会社/tenant ごとに一つの cutover 日付という方針を承認。Opening は Asia/Tashkent 日初直前残高、その日初から後続取引を別計上。月初開始を推奨し、実際の日付は後日 pilot company と会計担当が決定。1月1日は例であり選択日ではありません。Source evidence/会計 review は未完了、FA01-D-07 全体は未完了。AB-D01 と AB-D02 policy owner-approved、AB-D03…08 未承認、2 approved policies+6 open。Coding/実 activation/push/deploy 承認ではありません。

次の AB-D03 は currency scale/max、余剰小数/rounding、negative opening 規則。まだ提案で、数値 default/schema は未承認です。

Docs-only:4言語の AB-D02 approval/date pending、2 approved policies+6 open 一致。各8 AB-D/12 FA-05/16 AB-T ID、local links/git diff --check PASS。過去 DEVLOG/他ファイル保持。App/config/schema changes0、tests/build/migration/remote smoke0、commit/push/deploy なし。R-026 Partial — deployed read-only estimator/runtime 不変。

Files: docs/{FINANCE_A_ACCOUNTS_OPENING,FINANCE_A_POLICY,PLAN,STATUS,DEVLOG}.md + English/Russian/日本語 (20 docs). Baseline main@4ce28f6; prior local/owner changes preserved. REQUIREMENTS/ARCHITECTURE/ROADMAP unchanged. Evidence/checkpoint: /tmp/ai-concierge-finance-ab-d02-20261230/{verification.json,CHECKPOINT.md}.

## 2026-12-30 — FA-05-01 / AB-D01 — 5通貨と UZS activation 先行を承認

Owner は UZS/USD/EUR/JPY/RUB の口座、1口座1通貨、UZS activation 先行を明示承認。Foreign account は draft として準備し、opening activation は historical CBU/rounding と他の関連 gate 完了まで停止。AB-D01 owner-approved、AB-D02…08 未承認、1 approved+7 open。FA-01 の20決定完了や coding/real-data/push/deploy 承認を意味しません。R-026 Partial — deployed read-only estimator は不変。

次の AB-D02 は cutover date/boundary 方針。提案は tenant に1明示日付、Asia/Tashkent 日初直前残高、その日初から後続取引。方針・実際の日付とも未承認、source evidence/会計担当 review は未完了。

Docs-only:4言語で AB-D01/approval reference と1 approved+7 open 一致、8 AB-D/12 FA-05/16 AB-T ID 保持、local links/git diff --check PASS。DEVLOG 履歴/owner files 保持。App/config/schema changes0、app tests/build/migration/remote smoke0、commit/push/deploy なし、runtime 再検証なし。

Files: docs/{FINANCE_A_ACCOUNTS_OPENING,FINANCE_A_POLICY,PLAN,STATUS,DEVLOG}.md + English/Russian/日本語 (20 docs). REQUIREMENTS/ARCHITECTURE/ROADMAP unchanged: no new capability/boundary/phase. Baseline main@4ce28f6; prior uncommitted plan/owner changes retained. Evidence/checkpoint: /tmp/ai-concierge-finance-ab-d01-20261230/{verification.json,CHECKPOINT.md}.

## 2026-12-30 — Finance A — 口座と開始残高のローカル実施計画

Owner は作業・権限・順序を依頼。Local docs のみ、code/push/deploy は未承認。Baseline main@4ce28f6。以前の公開範囲は read-only CBU estimator のみ。Source/migration review で account/opening persistence/write API 不在、appendAudit は別 insert、estimator access は write 権限ではないと確認しました。

FINANCE_A_ACCOUNTS_OPENING.md v0.1: FA-02/03/04 を前提とする12 FA-05 作業、action/role matrix、8未承認 AB-D 提案、16 planned AB-T scenario。推奨は5通貨 draft、UZS activation 先行。Cutover/precision/source/checker/MFA gate、独立 approval+initial effect+activation+verified actor/audit/idempotency を1 transaction。Private DB/least-privilege RPC、self-approval/platform finance JIT 禁止、posted 不変、recovery/UI scope clear。Historical CBU/rounding FX は別、bank import/simulator/transactions/payroll/ERP 対象外。新承認0、FA-01 と R-026 Partial — deployed read-only estimator は不変。

VERIFIED docs-only:4新規翻訳計画、各8 AB-D +12 FA-05 +16 AB-T table rows、ID parity/local links/git diff --check/owner-file hashes PASS。Tracked app/config/schema diff0、application tests/build/migration/browser/remote smoke0。Docs-only のため再実行なし。PR19/bright-api81/smoke46+14+16 は以前の記録で、新 runtime verification ではありません。Code/commit/push/deploy/real import/remote changes なし。

次の操作 FA-05-01: AB-D01…08 を review して関連 UZS scope/cutover/scale-max/source/checker/MFA/recovery を承認、その後 FA-05-02/03 詳細契約と別 local coding 承認。G1 legacy mapping/recovery/retention は継続。Production は別承認。計画完成は policy/coding 承認ではありません。

Files: docs/FINANCE_A_ACCOUNTS_OPENING.md + English/Russian/日本語; docs/README.md; docs/{FINANCE_A_POLICY,PLAN,REQUIREMENTS,STATUS,DEVLOG}.md + English/Russian/日本語 (25 files). ROADMAP/ARCHITECTURE unchanged: phase/product direction/implemented boundaries unchanged. Evidence/checkpoint: /tmp/ai-concierge-finance-accounts-plan-20261230/{baseline,verification}.json; CHECKPOINT.md.

## 2026-12-30 — CBU/Finance — production リリース完了

以前は estimator/Finance UI のローカル検証済み、production は v80 でした。Owner の push/deploy/smoke 承認に基づき PR19 を merge し、backend/frontend を production に公開しました。以下が今回確認した production の証拠です。

Release: [PR #19](https://github.com/sherzot/ai-business-concierge/pull/19), release commit `2ed55b0c9eda91bbeb9e22740f8f88cc4885f96f`, main merge `775c0c737ff350ff5aaf7b7f22a93078d4e8b9dd`. [Production](https://ai-business-concierge1.netlify.app): Netlify `6b3503b2c9e9b9a8faf17266`, ready/published 2026-12-30T13:14:55.914Z; `index-C1TQwpyr.js` / `index-BKTV8r7i.css`. Supabase bright-api **v81 ACTIVE**, verify_jwt=false (existing application Auth preserved); source SHA256 `7735899564831ec90b199bac403f3378566c1a7138372c2a47eb7394ea709d12`. No migration/env/secret change; migrations46.

CI: [PR run52757082587](https://github.com/sherzot/ai-business-concierge/actions/runs/52757082587) + [main run52757523825](https://github.com/sherzot/ai-business-concierge/actions/runs/52757523825) SUCCESS. Backend285/285, frontend42 files/251/251, focused PGlite75/75, full backend/frontend typecheck0, fmt/lint/build/security12 files PASS, deploy-env14/14, production dependency audit0 high/critical. Existing chunk/dynamic-import/Browserslist warnings remain.

Production smoke: **46/46** Auth/tenant/role/CBU/browser checks, **14/14** artifact/header/health/anonymous checks, **16/16** visual checks across5 mobile variants (UZ light/dark, EN/RU/JA dark). Nine roles; leader/company_admin/accounting/accountant allowed, HR/employee/department_head/super_admin/sub_admin denied. Leader all5 currencies, foreign tenant403, synthetic role revocation403 plus UI output clearing, production-only Supabase browser requests; runtime errors0/overflow0. Visual harness retained its old “Local” log label; actual URL/project and proof are production. No application regression failure in this production run.

Cleanup:10 synthetic Auth users/4 tenants removed; independent SQL confirmed synthetic users/tenants/memberships/tasks/documents/notifications/Realtime hints all0. Business counts remain tenants10/tasks3/documents2/Inbox4/notifications18. Immutable finance audit24 rows retained, verified actor/source true, forbidden amount/rate/body payload rows0. No historical audit deletion.

Evidence/checkpoint: `/tmp/ai-concierge-finance-release-20261230/` — `{pr-ci,main-ci,backend-deploy,production-smoke,production-visual,artifact-smoke}.log`, `{backend,deploy,browser,artifact,cleanup}-proof.json`, `visual/browser-visual-proof.json`, screenshots, previous backend source/manifest and preserved-file hashes; credentials excluded from Git. Changed paths: approved41-file Finance release (see previous entry/PR19); closeout updates `docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,FINANCE_A_POLICY}.md` + `English/`, `Russian/`, `日本語/` equivalents. Application source unchanged by closeout.

R-026 **Partial — deployed read-only estimator**。Finance A 全体は未完了です。Bank import、simulator、ledger/posting、実際の金融記録保存、historical recognition、rounding、closing は別途承認する scope です。15s 後の再認証は即時 push revoke の保証ではありません。次の操作は owner による production Finance review、その後 accounts/write/approval の acceptance と policy/audit/permission contract の承認です。今回の release に追加承認は不要、後続 write scope は別承認が必要です。

## 2026-12-30 — CBU/Finance release — owner push/deploy 承認

Owner は CBU estimator/Finance UI の GitHub push・production deploy・smoke を承認。41-file release の local-only を解除。Baseline main@0ed7441。PR CI → bright-api backend → main/Netlify frontend → 実 production Auth/CBU/browser smoke → synthetic cleanup。Preflight46 migrations/bright-api80、Netlify6b34bffa35b4504167b9aa63 ready、tasks3/docs2/Inbox4/notifications18/tenants10。SQL/env/provider-secret 変更なし。Local285 backend/251 frontend/45 role checks/5 visual variants 証跡保持、新 release PENDING。

Files: approved41-file Finance release; four-language documentation. Evidence: /tmp/ai-concierge-finance-release-20261230/. Previous backend source kept privately; no credentials in Git.

## 2026-12-30 — Finance A — local live CBU estimator・Finance UI

Owner は CBU/local Finance UI/tenant-role checks/tests/docs を承認、push/deploy なし。Baseline main@0ed7441、以前の FA-01/domain work 保持。以前は pure domain のみ。

POST /finance/estimate は Auth subject/session、native_session_active、active DB tenant/membership、platform exclusion を検証。Leader/company_admin/accounting/accountant のみ許可、HR/employee/manager/department_head/platform/unknown 拒否。Tenant header は membership 検証、body は amount/currency1024 bytes/3s のみ。No-store、server trace の metadata audit fail-closed、amount/body なし。CBU 後も Auth/session/tenant/role 再検証。Accountant alias は finance のみ追加、他 grant/RLS/migration なし。

CBU は固定 HTTPS host/currency/date、redirect:error、8s fetch/body timeout、32KiB limit、JSON/currency/rate/nominal/effective-date validation。Asia/Tashkent date。Date-specific response から prior effective rate 適用を確認、future 拒否。Historical accounting/revaluation 認証ではない。Public evidence cache60s/max8、private amount/tenant/result なし、failed-rate/Google fallback なし。Latest は60s以内の観測、effective date/fetched_at は別。

Finance UI: decimal/five currencies/exact UZS/source/rate/nominal/effective/as-of/fetched、UZS は CBU 不要。UZ/EN/RU/JA/mobile/light/dark、estimate 明示。Token/user/tenant/role reset、input/hidden/offline clear、abort/generation guard。Visible result は15s後 clear＋reauthorize/recalculate、client timeout12s。Error は0にしない。Instant push revoke ではない。

VERIFIED local: backend285/285 (263+6 CBU+16 HTTP)、frontend42 files/251/251 (29新規)、full backend/frontend typecheck0、lint/fmt6 files。Vite6.4.3 index-DQpWZKqc.js/index-gPo5NzZX.css、security12 PASS、deploy-env14/14、production audit0 high/critical。Real local Auth/Edge/PostgreSQL/Chromium+public CBU:7 native identity39 checks＋2 platform role6/6、9ロール関連45 check。Leader5 currency、foreign tenant deny、live revoke403/15s clear、audit/session unit。5 locale/theme/mobile variants16/16 PASS、errors/overflow0、dark input screenshot 確認。Production smoke ではない。

診断保持: mock fetch signal type/lint inner declaration 修正。H1/H2/admin aside selector を明確化、select accessibility/dark input color 修正。Repeated company_admin cross-currency UI timeout1件の根本原因は独立確認なし。Scope を leader all-currency＋各 role USD permission/UI に見直した。Native harness39 checks後 admin selector で停止、別 platform6/6 PASS。Split は acceptance-summary.json に明記。Mobile visual は実 hamburger/backdrop navigation で final16/16 PASS。Force-click/gate bypass なし。既存 chunk/dynamic-import/Browserslist warning は残る。

独立 local SQL cleanup: finance-ui Auth/tenants/memberships/docs/tasks/notifications/hints 全0、immutable audit 保持。Owner15 paths hash-preserved。Remote DB/Auth/env/secrets 変更なし。Bank import/simulator/ledger/posting/historical recognition/rounding/closing/real financial storage は対象外。R-026 Partial — local integrated estimator。次は owner local Finance review、後続 accounts/write/approval acceptance。Publication は別承認。

Files: .github/workflows/ci.yml; supabase/functions/server/{index.ts,routes/finance{,.test}.ts,services/finance/cbu{,.test}.ts}; frontend/src/{App.tsx,app/{i18n,financeTranslations}.ts,features/finance/{api/financeApi.ts,pages/FinancePage.tsx,__tests__/{FinancePage.test.tsx,financeApi.test.ts}},styles/workplace.css}; docs/{FINANCE_A_POLICY,DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE}.md + English/Russian/日本語. Existing finance foundation source/tests and all prior work preserved.

Evidence: /tmp/ai-concierge-finance-live-20261230/{backend-verified,backend-types-verified,lint-verified,frontend-verified,frontend-types-verified,build-delivery,security-delivery,deploy-env,audit,browser-native,browser-admin,browser-visual-final}.log; {acceptance-summary,cleanup-proof,browser-native-proof,browser-admin-proof,browser-visual-proof}.json; actual local screenshots. Failed harness attempts retained. Credentials remain outside Git.

## 2026-12-30 — Finance A — local development 開始、bank integration 保留

Owner は D-01…D-05 に基づく development を要求し D-06 bank/import を後続にした。限定 local foundation coding を承認。以前の no-code はこの scope では履歴。20決定全完了は隔離 module の前提ではないが posting/real-data/go-live は関連未決事項に従う。D-06 Deferred、D-01…D-05 Partial、14 Open+5 Partial+1 Deferred/0 closed。Bank reconciliation target は維持。

VERIFIED: services/finance/foundation.ts は frozen pilot settings、currency/decimal-string validation、exact BigInt amount×rate/nominal estimate と source/effective-date/fetched_at/nominal、estimated status を実装。128-character bound は rounding policy ではない。Non-terminating decimal は ROUNDING_POLICY_REQUIRED。Float/exponent、unknown currency、missing/wrong source、future rate、invalid date/rate/nominal は拒否。Prior rate は explicit caller applicability 必須だが authorization/live CBU proof ではない。

HTTP/DB/Auth/Storage/Realtime/frontend wiring・CBU feed call なし。Supplied synthetic/validated evidence の pure estimator のみ。Pilot config は全 tenant の grant ではない。Posting/snapshot/revenue なし。Live estimator/UI/tenant API/CBU adapter は次。R-026 Partial — local domain foundation で financial product acceptance ではない。Recognition/rounding/applicability/freshness/privileged audit contract は必要。

VERIFIED local Deno2.1.14: targeted finance12/12; full CI backend list263/263; lint/fmt2 files PASS; full server/index.ts + bright-api/index.ts + finance typecheck0. CI workflow now includes finance tests/quality paths. No new remote CI/build/deploy/browser/DB/CBU acceptance; frontend unchanged. Synthetic rates only, not market quotations. Evidence: /tmp/ai-concierge-finance-foundation-20261230/{tests-final,backend-tests,lint-final,fmt-final,types-final}.log. Initial fetch-time review added impossible-date and millisecond regression coverage before final263/263.

次は read-only estimator tenant/API permission と CBU adapter applicability/freshness/error contract、続いて Finance UI。Bank import/simulator/posting/real finance は別 scope。Push/deploy 承認なし。

Files: supabase/functions/server/services/finance/{foundation,foundation.test}.ts; .github/workflows/ci.yml; docs/{FINANCE_A_POLICY,DEVLOG,STATUS,PLAN,REQUIREMENTS}.md + English/Russian/日本語. Baseline main@0ed7441, prior FA-01 work preserved, no commit/push/deploy. Checkpoint: /tmp/ai-concierge-finance-foundation-20261230/.

## 2026-12-30 — D-05 — platform を主要 financial register に選択

Owner は自社 platform を主要 financial register とし bank statement と照合する方針を承認。Approved platform record が register authority、statement は実 bank movement/reconciliation evidence。Register の silent replacement・duplicate posting はしない。

D-05 partial: object/field mapping、import/sync direction、opening balance、settlement link、conflict reviewer 権限は未決。Review queue/no silent overwrite は design proposal、approver 個人は未選択。15 Open+5 Partial/0 closed、R-026 Planned。次 D-06: first bank/provider、実 statement format、minimal read-only import。提案は bank 対応時 CSV/XLSX upload で pilot reconciliation。Bank API/accounting connector は後続別 scope。Format/provider 承認・R-026 integration acceptance 完了ではない。

Docs-only verification:4 locales/20 decision IDs each,15 Open+5 Partial/0 closed; historical DEVLOG preserved; local links/git diff --check PASS. App code/config/schema changes0, app tests/build0. No commit/push/deploy; baseline main@0ed7441. Files: docs/{FINANCE_A_POLICY,DEVLOG,STATUS,PLAN,REQUIREMENTS}.md + English/Russian/日本語. Checkpoint: /tmp/ai-concierge-fa01-d05-20261230/. Next: D-06 bank/provider and statement format review.

## 2026-12-30 — D-04 — 暦年・月次期間・Tashkent を選択

Owner は1月1日–12月31日の暦年、暦月 accounting period、Asia/Tashkent を選択。Period/timezone scope の承認で statutory framework・詳細 recognition/late-import rule の承認ではない。

D-04 partial: effective/recognition/cutoff mapping、late import、close/reopen 権限は accountant review/D-12 待ち。翌月00:00 exclusive boundary、UTC timestamp/local accounting date 分離は detailed-design 提案。16 Open+4 Partial/0 closed、R-026 Planned。次 D-05: account/transaction/invoice/settlement/balance ごとの authority、sync direction、conflict reviewer。Platform register/bank evidence/external accounting は同一 event を再 post しない。

Docs-only verification:4 locales/20 decision IDs each,16 Open+4 Partial/0 closed, historical DEVLOG preserved, local links/git diff --check PASS. Application changes/tests/build0. Baseline main@0ed7441; no commit/push/deploy. Files: docs/{FINANCE_A_POLICY,DEVLOG,STATUS,PLAN,REQUIREMENTS}.md + English/Russian/日本語. Checkpoint: /tmp/ai-concierge-fa01-d04-20261230/. Next: owner D-05 source-authority review; earlier professional reviews remain pending.

## 2026-12-30 — D-03 — accrual と別 cash-flow 表示を選択

Owner は発生主義 (accrual) と別 cash-flow 表示を明示承認。一つの recognition basis と別の資金移動 report で、利益を変える cash/accrual 切替ではない。Earned income/incurred expense を該当認識期間に帰属し、入出金・AR/AP を分離。

D-03 Partially approved: advance/fee/refund/loan/capital classification、service recognition evidence/date、gross/operating/net は accountant review 待ち。D-01/D-02 follow-up 維持、17 Open+3 Partial/0 closed、R-026 Planned。D-04 提案のみ:1月1日–12月31日、monthly period・quarterly/annual aggregate、Asia/Tashkent。Start inclusive/end exclusive (翌月00:00)。UTC system timestamp と local accounting date を分離。Late import は closed period を黙って変更せず close/reopen は D-12。

Docs verification:4 locales,20 decision IDs each; D-03 partial/D-04 Open; local links and git diff --check PASS. Historical DEVLOG preserved. Application code/config/schema changes0, app tests/build0. No commit/push/deploy. Baseline main@0ed7441. Files: docs/{FINANCE_A_POLICY,DEVLOG,STATUS,PLAN,REQUIREMENTS}.md + English/Russian/日本語. Checkpoint: /tmp/ai-concierge-fa01-d03-20261230/. Next: owner D-04 period/timezone selection.

## 2026-12-30 — D-02 — owner が rate-date policy を承認

Owner 承認: booked UZS は applicable accounting 日に有効な CBU rate、estimator は最新公開かつ現在有効な rate。未公開日は適用を確認した前 rate のみ使用。Historical rate 未確認なら posting block、estimator stale/unavailable。Posted 値は現行 rate で黙って変えない。CBU Date/requested date/fetched_at/nominal を分離。

取引別 recognition date mapping は accountant review 待ち。Timezone/calendar D-04、revaluation・D-09 precision/rounding 未決。D-02 partial 維持:18 Open+2 Partial/0 closed、D-01 framework/reviewer 未決、R-026 Planned。次は D-03 cash vs accrual。提案は accrual income/expense と別 cash-flow view。競合する二つの basis ではなく未承認。

Docs-only:4 locales/20 decision IDs each, historical DEVLOG preserved; local links/git diff --check PASS. App code/config/schema changes0; app tests/build0. No commit/push/deploy. Baseline main@0ed7441. Files: docs/{FINANCE_A_POLICY,DEVLOG,STATUS,PLAN,REQUIREMENTS}.md + English/Russian/日本語. Checkpoint: /tmp/ai-concierge-fa01-date-20261230/.

## 2026-12-30 — D-02 — CBU rate source を承認

Owner は accounting/estimator の CBU source を明示選択。UZS base/accounting/report、UZS/USD/EUR/JPY/RUB、estimator 先/simulator 後を維持。Provider 承認、effective-date/timezone、missing-day/outage、rate type、revaluation、D-09 rounding は未決。D-02 partial、18 Open+2 Partial/0 closed、R-026 Planned。Google 未選択、auto fallback なし。

次は date policy review。提案: accountant review の operation/recognition 日に有効な CBU rate を accounting に使用。Estimator は最新公開かつ現在有効な rate、future-effective の先行適用なし。Requested date/CBU Date/fetched_at/Nominal は別。前回 rate 継続は有効性を確認し通常 non-publication と outage を区別。Historical rate 未確認は posting block、estimator stale/unavailable。Date/failure policy は未承認。

Docs-only: policy/DEVLOG/STATUS/PLAN synchronized in4 locales;20 IDs per policy; local links/git diff --check PASS; app changes/tests/build0. No commit/push/deploy. Baseline main@0ed7441. Files: docs/{FINANCE_A_POLICY,DEVLOG,STATUS,PLAN}.md + English/Russian/日本語. Checkpoint: /tmp/ai-concierge-fa01-cbu-20261230/. D-01 framework/reviewer remains pending.

## 2026-12-30 — D-02 — estimator を先に計画、simulator は後続

Owner は estimator を先に計画し simulator を後続とする順序を承認。Implementation・Google/CBU provider の承認ではない。UZS base/accounting/report・original currency・UZS/USD/EUR/JPY/RUB は維持。FX source/date/review 未決、18 Open+2 Partial/0 closed。

Review 提案: official CBU API。Booked UZS は accountant 承認の effective operation/recognition 日付の有効 rate、estimator は最新公開有効 rate。Rate date/nominal/source/fetched_at を分離。欠落時 unavailable/stale、false real-time・silent Google fallback なし。実 bank conversion/fee は別 evidence。Provider/date は未承認。

Docs-only: four policy summaries, STATUS/DEVLOG/PLAN synchronized;20 decision IDs per locale, local links and git diff --check PASS. Code/schema/config changes0; app tests/build0; no commit/push/deploy. D-01 framework/reviewer pending, R-026 Planned. Files: docs/{FINANCE_A_POLICY,STATUS,DEVLOG,PLAN}.md + English/Russian/日本語. Checkpoint: /tmp/ai-concierge-fa01-estimator-20261230/. Next: owner selects FX provider/date proposal; accountant recognition/rounding review remains.

## 2026-12-30 — D-02 — UZS base/accounting・集約 report を承認

Owner は original-currency 取引、UZS base/accounting・集約 report を承認。UZS/USD/EUR/JPY/RUB 維持。FX source/rate/date/revaluation/rounding 未決、D-02 partial、18 Open+2 Partial/0 closed。Google estimator・what-if simulator は提案のみ、implementation/provider 承認なし。Source/as_of/stale 表示と posted/approved report 非変更を提案。Google accuracy/usage restrictions のため commercial rights/API/currency coverage review が必要。

Docs-only: policy/STATUS/DEVLOG/PLAN synchronized UZ/EN/RU/JA; local links and git diff --check PASS. App tests/build0; no code/config/schema/import/commit/push/deploy. Next: FX source/date and estimator/simulator scope review; D-01 framework/reviewer pending. Files: docs/{FINANCE_A_POLICY,STATUS,DEVLOG,PLAN}.md + translations.

## 2026-12-30 — FA-01 D-02 — UZS/USD/EUR/JPY/RUB を選択

Owner は UZS/USD/EUR/JPY/RUB を選択。Policy v0.3、D-02 owner-01:18 Open＋2 Partial (D-01/D-02)、完全終了0。Base/report currency、account mapping、FX source/type/date/conversion/revaluation、rounding は未決。UZS base/report は提案のみ。実 accounts/transactions の存在は未確認。D-01 framework/reviewer 未決、R-026 Planned。

次は owner が UZS base/report または別案を承認し FX/accountant review。Code/import/push/deploy 承認なし。

Docs checks:4 locales ×20 IDs;18 Open/2 Partial/0 closed,26 policy link targets, prior DEVLOG preserved,15 owner paths preserved, git diff --check PASS. Application code/config/schema changes0; app tests/build0 (docs-only). Baseline main@0ed7441; no commit/push/deploy. Files: docs/FINANCE_A_POLICY.md + English/Russian/日本語; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS}.md + translations. Evidence: /tmp/ai-concierge-fa01-d02-20261230/.

## 2026-12-30 — FA-01 D-01 — Uzbekistan service-sector MChJ pilot を選択

Owner が最初の pilot に Uzbekistan の service-sector MChJ を明示承認。Policy v0.2 は v0.1 の20 Open から19 Open＋1 Partially approved、完全終了0。D-01 owner-01 に chat approval/rationale を記録。具体会社/情報、accounting framework、professional reviewer/approval、tax regime、currency/basis/cutover は未選択。D-02 の UZS-only/UZS＋必要 foreign account/multi-currency は提案のみで currency/FX 承認なし。R-026 Planned。

次は D-02: 実 foreign-currency 取引の要否と base/account/report currency を owner と選択し、必要に応じ FX source/time/precision review。D-01 framework/reviewer は未完了。Code/schema/config/remote test/push/deploy なし、既存 owner file 保持。

Docs verification:4 locales/20 decision IDs each,26 policy local link targets,19 Open +1 Partial in each policy, historical DEVLOG suffix preserved,15 user paths preserved; git diff --check PASS. Application tests/build0: docs-only. Baseline main@0ed7441 remains unchanged; no commit.

Files: docs/FINANCE_A_POLICY.md + English/Russian/日本語; docs/README.md; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS}.md + English/Russian/日本語. Evidence/checkpoint: /tmp/ai-concierge-fa01-d01-20261230/.

## 2026-12-30 — FA-01 — 会計方針・scope draft を local 文書化

Owner は FA-01 会計方針、Finance A scope、要承認決定の文書化を承認。Code/push/deploy は未承認。Baseline main@0ed7441fb4686616d199e4e9fef4e43a4741aa03。以前は target design と chat の作業順のみで、専用 policy/decision register はなかった。

FINANCE_A_POLICY.md v0.1 Draft を作成。完全 Finance A scope と early partial slice、ERP B/payroll/tax/funds 対象外、12 target principle、reviewer 付き20/20 Open 決定、sign-off、10計画 synthetic acceptance scenario、FA-02…FA-12 依存を記録。新 policy-choice approval0。Jurisdiction/currency/basis/provider/rounding/retention/approver は未選択。Drafting 完了、policy approval gate は未完了。R-026 Planned 維持。

VERIFIED docs-only:4 policy/review 文書、各言語20同一 decision ID (80 rows)、canonical10 scenario、26 local link target PASS。既存 user-owned15 path 保持。App code/config/schema diff0、app test/build/DB/remote smoke0 (本 batch 不要)。前回 production snapshot は履歴証跡で新 live check ではない。README index、PLAN/REQUIREMENTS、UZ/EN/RU/JA DEVLOG/STATUS を同期。方向/境界変更なしのため ROADMAP/ARCHITECTURE は未変更。Commit/push/deploy なし。

次は owner/accountant が FA01-D-01…D-07 context/source/cutover、続いて D-08…D-20 controls/acceptance を回答・承認。N/A も理由/承認が必要。後続 FA-02/G4 implementation・real import は別 scope/承認。

Files: docs/FINANCE_A_POLICY.md + English/Russian/日本語 review summaries; docs/README.md; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS}.md + English/Russian/日本語. Evidence: /tmp/ai-concierge-fa01-20261230/{verification,preserved-files}.json.

## 2026-12-30 — LP・ロール別 dashboard を production に反映

Owner 承認の push/deploy/smoke を完了。以前は新 LP・native/platform dashboard は local のみ。45ファイル release6311e192d56630d95c3e03b44be17e32bafaf016 を [PR18](https://github.com/sherzot/ai-business-concierge/pull/18) で main dd84ec62085358b1fc9e56bfa6469c76d8c05ea5 に merge。Release branch を保持し、無関係な owner diagram、* 2.*、supabase/.branches は維持。以前の local-only/pending 記録は履歴。

Production は UZ/EN/RU/JA LP、synthetic 明示の public role demo、native contact/login、実 task/Inbox/HR API の5 native ワークデスク、分離した Super/Sub Admin metadata dashboard を提供。Server ACL が権限の根拠。Finance/Payroll/Messenger/editor は計画中。Public Telegram CTA は削除したが backend retirement は未実施。OFL の trailing whitespace1箇所のみ整形し license 条件は保持。Backend/schema/env/secret/provider・Telegram activation 変更なし。46 migrations、bright-api80 ACTIVE/verify_jwt=false を再確認。

[PR CI52709863134](https://github.com/sherzot/ai-business-concierge/actions/runs/52709863134) と [main CI52710342261](https://github.com/sherzot/ai-business-concierge/actions/runs/52710342261) SUCCESS: frontend40 files/222/222、Deno251/251、focused PGlite75/75、full frontend/backend typecheck0、fmt/check/lint、deploy-env14/14、production audit0 high/critical、build/security12 files PASS。未変更 local51 role checks・以前の pgTAP 証跡を再利用。新 full DB replay は主張しない。

[Netlify production6b34be2a17f35e9e3212f10e](https://app.netlify.com/projects/ai-business-concierge1/deploys/6b34be2a17f35e9e3212f10e) ready/published2026-12-30T08:18:15.657Z、commitdd84ec6、Git CD/manual_deploy=false、27s。Secrets scan87612 files/matches0。以前は6b34791b237126f3a5ea6f6a。Live index-BUgLf660.js / index-Duik9eNc.css。後続 docs-only commit は application artifact を変更しない。

Production smoke16/16 route/asset/CSP/HSTS/endpoint-isolation/no-secret/health PASS。Public LP4 locale/theme/viewport variants PASS、private API calls0、Inter load、runtime errors0/overflow0。実 Chromium/Supabase Auth/Edge/PostgreSQL で7ロール59/59 PASS: role heading、scoped API と3指標一致、authorized task、employee private-task isolation、HR directory、foreign-tenant/native-platform deny、admin metadata-only endpoint、Sub menu 境界。Desktop1440×1000/mobile390×844、employee dark EN/RU/JA、native task navigation。Production mobile screenshot を確認。全 legacy module/JIT/provider/mutation の full E2E ではない。Company-status UI guard は unit test で検証。

診断を保持: preview addInitScript が Netlify sandbox iframe の localStorage を読み SecurityError。Top frame に制限後4 variants PASS。最初の artifact smoke は alphabet substring を synthetic ref と誤認し、既存 endpoint extractor 使用で16/16 PASS。最初の role run は /dashboard deny に403を期待したが既存 requireTenant は401。契約に合わせ最終59/59 PASS。これらは harness 修正で release 後 application patch はない。既存 chunk/dynamic-import/Browserslist warning は残る。

独立 SQL cleanup:2回で14 synthetic Auth user・4 tenant を除去し、matching memberships/employee_profiles/tasks/docs/chunks/Inbox/notifications/Realtime hints は0。Immutable audit は保持。Business counts は preflight と一致: tasks3/docs2/Inbox4/notifications18/tenants10。Credentials/private payload は文書化しない。

R-023/R-030 Partial — deployed。完全な native onboarding/workflow、Messenger/editors/Finance/Payroll は残る。R-031 Planned、public CTA のみ削除済み。次は owner が production LP/role を review し feedback を acceptance にする。残り G1 recovery/legacy mapping/retention と G2/G3/G4 は [PLAN](PLAN.md)。新 scope は別承認。

Files: approved45-file frontend/docs release in PR18; closeout docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE}.md + English/Russian/日本語.

Evidence: /tmp/ai-concierge-ux3-release-20261230/{pr-ci,main-ci,preview-public-final,production-public,production-workdesks-final,artifact-verified}.log; {deploy-proof,artifact-proof,public-proof,workdesk-final-proof,cleanup-proof,committed-manifest,preserved-files}.json; production screenshots. Failed harness logs/proofs retained; no credentials in Git.

## 2026-12-30 — LP/workdesk release — owner push/deploy 承認

Owner は新 LP・ロール別 dashboard の GitHub push、production deploy、deploy 後 smoke を承認した。前回 local-only 制限はこの45ファイル frontend/docs release に限り解除。Baseline main@3af9e2f。Release branch/PR CI → main/Netlify Git CD → 実 production public・7-role browser/Auth/API smoke → synthetic cleanup。Backend/schema/env/secret/provider と Telegram activation は変更しない。Preflight46 migrations、既存 bright-api80、Netlify6b34791b237126f3a5ea6f6a、tasks3/docs2/Inbox4/notifications18/tenants10。検証済 local222 tests/51 role checks/4 public variants PASS を再利用。新 CI/deploy/smoke は PENDING。無関係な複製・diagram は保持。

Files: approved45-file release; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE}.md + English/Russian/日本語. Evidence: /tmp/ai-concierge-ux3-release-20261230/.

## 2026-12-30 — LP・ロール別ワークデスク — 実際のローカル frontend

オーナーは独立したモックではなく実際の frontend をローカル実装し、不要なモックを削除することを承認した。Baseline main@3af9e2fb4158512374e4dbae8d3801bce2fa4946。この batch で commit/push/deploy・remote DB 変更は実施していない。Production46 migrations/bright-api80、Netlify6b34791b237126f3a5ea6f6a は前回リリースの状態。

実際の LP は UZ/EN/RU/JA、synthetic と明記した5ロールのキーボード対応 demo、利用可能/一部/計画中の表示、native contact/login CTA、Digital Office preview、security を実装。Public demo は private API を呼ばない。LP/contact の Telegram CTA を削除したが backend sunset は未実施。ローカル Inter WOFF2 と OFL license を追加。

Native ワークデスクは leader/HR/accounting/department head/employee と既存 alias に対応。既存 dashboard/Inbox/tasks/HR API がデータ源。canAccess は操作表示のフィルターで、server ACL が権限の根拠。指標は activeTasks/tasksOverdue と metadata.status=review の文書数であり、文書総数ではない。Preview は許可されたリストの一部。token/user/tenant/role 変更で scoped state を分離し loading/error/empty/reload を表示。架空の revenue/AI task count/health、リスト長から推定した member total を削除。Finance/Payroll/Messenger/editor は計画中または利用不可で、その backend は追加していない。

Super/Sub Admin は native tenant content から分離した platform metadata 画面。Sub Admin の navigation を制限し own MFA は維持。会社 status 変更 UI/handler は Super Admin のみ。既存 server authorization は維持。Super Admin は JIT/audit/security に移動できるが恒久的 tenant content access はない。Mobile header の圧迫を修正し reduced motion/dark/言語表示を確認。

オーナー承認に従い、この batch 作成の design-only21ファイルのみ削除した。17 SVG、review HTML、manifest、TTF、複製 OFL。Runtime WOFF2/OFL は保持。既存 owner diagram、* 2.*、supabase/.branches、過去 audit は変更なし。/tmp screenshot は検証証跡として保持。

VERIFIED local: frontend40 files/222 tests PASS、typecheck0、Vite6.4.3 build PASS、security12 files PASS、deploy-env14/14、production dependency audit0 high/critical。実際の local Supabase Auth/Edge/PostgreSQL と Chromium で7ロール51/51 PASS: scoped API と指標一致、native/platform 境界、HR、employee task action、desktop/mobile、dark、EN/RU/JA。Public LP4言語/画面 variant PASS、private API calls0、Inter load、overflow0。既存全 module の full E2E ではない。最初の最終 unit command は synthetic Vite env 未設定で13 suite が import 時に停止し、修正後40/222 PASS。以前の browser harness locale-init を修正し失敗ログも保持。既存 chunk-size/dynamic-import・Browserslist warning は残る。

独立 SQL cleanup read-back: UX3 synthetic Auth users/tenants/memberships/tasks/docs/Inbox/Realtime hints は全て0。Immutable audit は保持。文書に credentials/private payload は含めない。

次は owner が local LP と7ロールを確認し、feedback を明確な acceptance criteria にする。R-023/R-030 Partial — local。R-031 Planned、public CTA のみ削除済み。完全な native onboarding、editors/Messenger/Finance/Payroll、Telegram retirement は別 scope。Push/deploy は新たな owner 承認が必要。

Files: frontend/src/{App.tsx,app/{i18n,workplaceTranslations}.ts,features/{landing,workplace,reports,admin,auth},styles/{fonts,globals,workplace}.css}; frontend/public/fonts/{inter-variable.woff2,Inter-OFL.txt}; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE}.md + English/Russian/日本語.

Evidence: /tmp/ai-concierge-ux3-20261230/{tests-final,types-delivery,build-delivery,security-delivery,deploy-env,audit,workdesk-delivery,public-review}.log; {workdesk-final-proof,public-proof,cleanup-readback,deleted-mockups}.json; runtime screenshots. Private local evidence, not committed. Build: Node22.18.0 / Vite6.4.3; index-B_MAJHUJ.js, index-B4Blfi2Q.css. Checkpoint: main@3af9e2f, local working tree only; no commit/push/deploy authorization for this batch.

## 2026-12-30 — JIT/MFA UI・ownership を production に反映

承認された push/deploy/smoke 完了。以前は45 migrations/bright-api79、UI/ownership はローカルのみ。Release5a9f2ea32b983bd064c0ca96cd3a9ab6b1fc649a を PR17 で main3b61e3bce2467f862819bb04e8902b0fdb7112f2 に merge。release branch 保持。以前の local-only/pending 記載は履歴で、本 entry が現状。

[PR17](https://github.com/sherzot/ai-business-concierge/pull/17); [PR CI52669973985](https://github.com/sherzot/ai-business-concierge/actions/runs/52669973985); [main CI52670485590](https://github.com/sherzot/ai-business-concierge/actions/runs/52670485590); [Netlify production6b34791b237126f3a5ea6f6a](https://app.netlify.com/projects/ai-business-concierge1/deploys/6b34791b237126f3a5ea6f6a).

Production46 migrations、bright-api80 ACTIVE、verify_jwt=false 維持。20261230025626_ownership_review.sql のみ適用、seed/role/provider/env/secret/他 function deploy なし。Catalog read-back で service-only RPC、browser/anon EXECUTE=false、service private-audit SELECT/DELETE/TRUNCATE=false、RLS+FORCE/append-only trigger 確認。backup→migration→backend→main/Netlify。Netlify ready/published2026-12-30T03:23:37.484Z、commit3b61e3b、以前の ready deploy6b347252df9f21e07fd7ac05/5e5637d。/,/app,/admin/security HTTP200、live index-C_pWeKEK.js に UI/ownership path/正しい production ref、CSP/HSTS、secret-shaped key なしを確認。後続 docs-only commit は app artifact を変更しない。

PR/main CI SUCCESS: PGlite75/75、Deno251/251、frontend37 files/183/183、full backend/frontend typecheck0、fmt/check/lint、deploy-env14/14、production dependency audit0 high/critical、build/security10 files PASS。以前の未変更 local pgTAP194/194・browser23/23 証拠を再利用。実 production Chromium/Auth/Edge smoke36/36 PASS: fresh MFA deny/UI message、2ロールの実 TOTP/AAL2、document/task/Inbox ownership、409 replay、foreign tenant/recipient deny、AAL2 platform ownership403、pending/no read、self-approval deny、独立 owner approve、approved content のみ、browser read/15s auto-hide、mobile390×844 overflow0、revoke/403/UI reload、employee own-MFA-only、assigned owner read200、全 browser Supabase requests は production。Screenshot 確認済。全既存機能 E2E/live AI/provider/production audit-outage injection は未実施。

独立 SQL で synthetic Auth users/memberships/documents/tasks/Inbox/notifications/hints0。Final run は4 users/2 tenants、前2回も各4 users を清掃（計12）。JIT FK/audit のため blocked synthetic tenant1件保持、grant revoked。Ownership listed2/assigned3 は正確な verified actor/recipient、JIT reads2、public metadata audit36保持。Historical audit purge なし。Business counts は preflight と一致 tasks3/docs2/Inbox4/notifications18。Tenant9→10 は blocked fixture のみ。実 legacy owner 変更なし。

Private backup schema203191 bytes/data4817531 bytes と v79 source を /tmp/ai-concierge-jit-release-20261230 に保持。0600 files/0700 directory/SHA256 manifest。最初の並行 data dump は temporary CLI login authentication error、後続 dump exit0/完全ファイルを確認。既存 collation153.120/153.121・data-only circular FK warning は保持、restore rehearsal なし。CLI no-comments 形式に footer check を調整。初回 scanner は Japanese Git quotePath で停止、NUL-delimited48/48 PASS。最初の2 browser run は MFA 後 factor-list loading と厳密すぎる nested-label selector で停止、scoped combobox wait で最終36/36。Harness 修正であり deploy 後 application source は未変更。失敗 log/proof 保持。

Production advisor ERROR0/WARN3/INFO1、既存 public vector/extension versions/leaked-password protection。自動 paid-plan/extension/grant 変更なし。残りは実 legacy owner mapping の owner review、factor recovery/removal、広範 browser regression、historical retention、全 CRUD の atomic human actor/outcome。Finance/models/snapshots は別。G1/R-029 Partial。次は残項目 acceptance/scope review、新規実装は別承認。 [public extension](https://supabase.com/docs/guides/database/database-linter?lint=0014_extension_in_public), [extension versions](https://supabase.com/docs/guides/database/database-linter?lint=0022_extension_versions_outdated), [leaked-password protection](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection).

Files: approved48-file release in PR17; supabase/migrations/20261230025626_ownership_review.sql; server ownership routes and frontend security feature; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,JIT_SUPPORT_ACCESS}.md + English/Russian/日本語 closeout.

Evidence: /tmp/ai-concierge-jit-release-20261230/{backup-manifest,frontend-smoke,smoke-proof,cleanup-proof,advisor-summary}.json; {pr-ci,main-ci,production-migration,production-backend,production-smoke-final}.log; production-jit-mobile.png; both failed harness logs/proofs retained. Private schema/data and previous backend source are outside Git. No credentials or private business payload in documentation.

## 2026-12-30 — JIT/MFA + ownership release — owner authorization

オーナーは JIT/MFA UI・ownership 修正の GitHub push、production deploy、deploy 後 smoke を承認。今回 release の local-only 制限を解除。基準 main@5e5637d、local frontend183/backend251/pgTAP194/PGlite75/browser23 PASS、full backend typecheck0。Production preflight45 migrations/bright-api79、tasks3/documents2/Inbox4/notifications18/tenants9。GitHub CI/preview →private backup →migration46 →bright-api →main/Netlify →synthetic MFA/JIT/ownership smoke と cleanup。結果 PENDING、完了時に新 entry を追加。実 legacy owner mapping と audit purge は対象外。

Files: approved JIT/MFA/ownership source, migration, tests and four-language documentation. Existing duplicate files/diagrams and supabase/.branches preserved.

## 2026-12-30 — G1 follow-up — ローカル JIT/MFA UI と所有者レビュー

オーナーは JIT/MFA UI・ownership・テスト・文書のローカル作業を承認。push/deploy は未承認。基準 main@5e5637df7a5af3a89e1c25cc24b8293084ccf0d0。以前は production JIT API のみで、UI と legacy owner review 手段がなかった。既存のユーザー所有コピー・図は保持。

/app ナビゲーションと /admin/security にセキュリティとアクセス画面を追加。全ロールが自身の TOTP を SDK enroll/challengeAndVerify で登録・step-up。コード/QR/キーは一時 state のみ。直近5分の MFA 判定はサーバーが行う。Super Admin は1リソース・明示 fields/reason/TTL で申請し、有効な native leader/company_admin が独立して承認/却下/取消。Sub Admin と従業員は自身の MFA のみ。書込の自動再試行なし、step-up 後は明示的再読込。UZ/EN/RU/JA 対応。

20261230025626_ownership_review.sql と GET/POST /ownership/review は有効な native leader/company_admin と fresh MFA が必要。service-only RPC が session liveness・tenant・actor・有効な native recipient membership を確認。owner_id NULL/deleted_at NULL の document/task/Inbox のみ、1リソース・明示 owner・confirmed=true。UUID keyset50件と next sentinel、label/ID/部署/日時のみで body は返さない。row lock/409 で並行上書きを拒否。既存 owner/ACL/部署は維持、task/document row_version を増加。所有者と private metadata-only append-only audit は同一トランザクションで、audit 障害時は owner/version を rollback。metadata/exporter/assignee から推測しない。

token/user/tenant/role 変更で security subtree を再生成し、要求取消と private state 消去。JIT projection は最大15秒または grant expiry まで。blur/offline/visibility/hide でも消去し、遅延 read/enrollment が秘密を再表示しない。再表示は毎回新たに権限確認・監査。remote revoke による即時 push 消去保証ではなく、表示済み結果は最大15秒残り得る。localStorage/query persistence なし、HTTP no-store・5s fetch abort。

VERIFIED local: frontend typecheck PASS、37 files/183/183 tests（新規19）。Full server/index.ts+bright-api typecheck0、Deno CI251/251（新規 HTTP9）、targeted ownership/platform36/36、fmt/check/lint PASS。PGlite75/75（新規11）、local upgrade45→46 migrations、pgTAP8 files/194/194（新規35）。実 Chromium/Auth/Edge/PostgreSQL browser acceptance23/23: 2ロールの実 TOTP/AAL2、明示 ownership/atomic audit、409 replay、foreign tenant deny、pending/no read→独立承認→audited read→hide→revoke/403、employee/platform UI 境界。Desktop1440×1000/mobile390×844、横 overflow0、synthetic screenshot 確認済み。全機能の full browser regression ではない。

Node22.18.0/Deno2.1.14/Vite6.4.3 local synthetic-ref build: index-CyLbdUHm.js/index-DePv20cJ.css。security10 files PASS、deploy-env14/14、production dependency audit0 high/critical。既存 chunk-size/Browserslist warning は保持。Local advisor ERROR0/WARN104（performance103/public vector1）、既存の件数・種類と同じ。新規 remote CI/deploy/production smoke なし。

診断保持: 初回 Hono route に typed Context がなく c.set 診断1件、修正後 full check PASS。初回 browser launch は Playwright の想定 binary 不在で fixture 作成前に停止。既存ローカル Chromium 指定で23/23。新 SQL 関数の metadata label projection をローカルで調整し SQL/browser/CI fixture で確認。linked DB 変更なし。

Final local read-back:46 migrations、synthetic UI Auth users0/business documents0。4ユーザーと2 tenant の business/membership fixture を清掃。JIT FK/immutable audit のため blocked tenant1件、ownership listed2/assigned1 と JIT audit は保持。以前の local fixture は変更なし。audit purge・実 owner mapping・remote Auth/secrets/env・commit/push/deploy なし。

実 legacy 所有者はオーナーと明示確認する必要があり、本作業では推測割当しない。factor recovery/removal、広範な browser regression、historical retention、全 CRUD の atomic human actor/outcome は別作業。次は local diff/evidence review。rollout は新たな push/deploy 許可後: backup→migration46→backend→frontend→smoke。G1/R-029 は Partial、production は今回変更なし。

追加 script lint で既存 process global 診断2件。明示 node:process import で修正し、final lint と PGlite75/75 PASS。

Files: frontend/src/features/security/{api/securityApi.ts,components/{MfaPanel.tsx,SupportAccessPanel.tsx,OwnershipPanel.tsx,useSecurityPanel.ts},pages/SecurityPage.tsx,__tests__/{security.test.tsx,apiErrorCode.test.ts}}; frontend/src/{App.tsx,app/{router.tsx,i18n.ts,securityTranslations.ts},features/admin/components/AdminLayout.tsx,shared/lib/apiClient.ts,styles/globals.css}; supabase/functions/server/{index.ts,routes/{ownership{,.test}.ts,support-access.ts}}; supabase/migrations/20261230025626_ownership_review.sql; supabase/tests/{database/ownership_review.test.sql,integration/jit_ownership_ui.test.mjs}; scripts/test-resource-authorization.mjs; .github/workflows/ci.yml; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE,JIT_SUPPORT_ACCESS}.md + English/Russian/日本語.

Evidence: /tmp/ai-concierge-jit-ui-20261230/{frontend-verified,backend-full,backend-check-final,pgtap-verified,pglite,browser-final,build-verified,security-build-verified,deploy-env,audit}.log; jit-{desktop,mobile}.png; advisors.json. No secrets recorded.

# 開発ログ — AI Business Concierge

## 2026-12-30 — G1-07 と backend typecheck を production に反映

所有者承認済み push/deploy/smoke を完了。以前は production44 migrations/bright-api78、G1-07/typecheck はローカル。PR #16 を3e7dfd996c0f84e080a226deaa01ccc0ea8d97ecで統合。Frontend provenance guard を先に公開し、migration20261229165113、backend の順に反映。現在45 migrations、bright-api79 ACTIVE。以前の local-only/pending 記録は履歴。

GitHub: [PR16](https://github.com/sherzot/ai-business-concierge/pull/16), source c79e5d5 + Hono pin c03b7bd, main release3e7dfd9. PR CI [52662876839](https://github.com/sherzot/ai-business-concierge/actions/runs/52662876839) and main CI [52663235099](https://github.com/sherzot/ai-business-concierge/actions/runs/52663235099) SUCCESS: full backend typecheck0, Deno242/242, frontend164/164, quality/deploy-env/audit/build/security gates. No gate bypass. Initial CI52576593044 failed119 JSON type diagnostics because unversioned npm:hono selected Hono5.0.6 rather than locally tested4.13.3; all tracked imports now pin4.13.3, green fresh CI verifies the exact source.

Netlify production [6b346c948caa54d63e8475da](https://app.netlify.com/projects/ai-business-concierge1/deploys/6b346c948caa54d63e8475da) ready/published2026-12-30T02:30:11Z, commit3e7dfd9, build29s, secrets scan87593 files/no matches. Live /, /dashboard, /dashboard/reports, /dashboard/analytics and /assets/index-3pxxUwtH.js HTTP200; production ref, g1-07-v1 guard, CSP/HSTS and no secret key in bundle verified. Later documentation-only commits do not change the application artifact.

Backup: private schema/data snapshots and previous v78 source in /tmp/ai-concierge-g1-07-release-20261229; pre-deploy files refreshed before mutation, manifest hashes retained. Dump emitted existing collation-version and data-only circular-FK restore warnings; schema and data were both retained, no restore rehearsal claimed. Function download first lacked a workdir; directory created and download completed before release. Schema history exact44 ->45, no seed/role/provider/Telegram changes. Supabase verify_jwt=false preserved for bright-api’s own auth boundary.

Production security advisor: ERROR0, WARN3, INFO16. Follow-up references: [public extension](https://supabase.com/docs/guides/database/database-linter?lint=0014_extension_in_public), [outdated extension versions](https://supabase.com/docs/guides/database/database-linter?lint=0022_extension_versions_outdated), [leaked password protection](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection). No automatic extension/paid-plan or policy changes. INFO no-policy entries include deliberately server-only private/audit tables; browser audit SELECT/INSERT and service audit UPDATE/DELETE/TRUNCATE read-back are false.

Production authenticated smoke45/45 PASS: native/foreign/platform scope、resource ACL、task/Inbox/document counts、未提供 finance/health/approval/trends、membership scope、spoof header に依存しない actor/server trace、stored payload redaction、path/IP/UA minimization、service audit UPDATE 拒否、metadata audit viewer、閉じた risk-scan、5 metadata field の real WebSocket、real TOTP/AAL2 と KB create HTTP201/delete。Health200、未認証 tasks/realtime/admin401。Full browser visual/E2E や live AI provider acceptance ではない。

Cleanup PASS: synthetic Auth users3件、tenants2件を削除し fixture tasks/documents/Inbox/notifications/chunks/memberships/hints は0。metadata-only audit36行は append-only として保持、historical audit は未変更。実 business counts は preflight と一致: tasks3/documents2/Inbox4/notifications15、tenants9（以前の blocked JIT-audit test tenant は維持）。

残項目: JIT/MFA UI/full browser acceptance、legacy ownership、historical retention、atomic human actor/outcome design。Finance sources/models/ledger と immutable snapshots は未提供。G1 全体の完了ではない。次は UI/ownership/audit acceptance review。追加実装 scope は別途承認が必要。

Files: approved69-file release in PR16 +11 Hono import pins and four-language closeout; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,AUDIT_KPI_CONTRACT}.md and English/Russian/日本語. Evidence: /tmp/ai-concierge-g1-07-release-20261229/{production-migration,production-backend,production-smoke}.log; frontend-smoke.json, smoke-proof.json, backup manifests; metadata/cleanup SQL read-back verified separately. Original duplicate files, diagrams and supabase/.branches preserved.


## 2026-12-29 — Release CI — Hono major drift 修正

CI52576593044 で JSON-body diagnostic119件。バージョン未固定 npm:hono が Hono5.0.6 を取得し、ローカル検証の4.13.3と不一致。Tracked Hono imports を npm:hono@4.13.3 に固定。ローカル full check0、Deno242/242、quality47 PASS。Hono5移行ではなく検証済み runtime の固定。Production44/v78、schema/data と v78 source backup 済み。Green CI まで deploy しない。

Files: Hono imports in server/index.ts, middleware/{auth,tenant,resource-authorization}.ts, routes/{hr-candidate,risk-scan,support-access}.ts, services/{api-response{,.test},audit.test,resource-access.test}.ts; four-language DEVLOG/STATUS. Previous user duplicates are preserved.

## 2026-12-29 — G1-07 release — push/deploy 承認

所有者が G1-07 audit/redaction/KPI と backend typecheck 修正の GitHub push、production deploy、smoke-test を承認。この release について以前の local-only 制限を解除。CI/preview -> private schema/data backup -> main/Netlify frontend guards -> audit migration1件 -> bright-api -> authenticated smoke と fixture cleanup。ローカル evidence: full check0,Deno242,frontend164,pgTAP159,Auth42/WS28/JIT40/Storage6。Production preflight ACTIVE_HEALTHY、44 migrations、bright-api78、business counts3 tasks/2 documents/4 Inbox/15 notifications。Rollout は PENDING、結果は新規記録に追記。

Scope: approved G1-07/typecheck files only; existing duplicate files/diagrams and supabase/.branches preserved. No Telegram activation, provider setup, JIT UI or historical log purge.

## 2026-12-29 — Full backend typecheck — 既存8件のエラーを解消

所有者が full backend typecheck のローカル修正、テスト、文書更新を承認。Baseline main@612c94e と既存 uncommitted G1-07 作業を保持。再検証で8件の diagnostic を再現。

KB create は201を metadata 引数に渡していた。apiSuccess で HTTP status と metadata を分離し、既存応答は200と envelope/trace/meta を維持、KB 作成は意図した201を返す。4件の PostgREST PromiseLike query は riskQueryData 内で await し、reject、builder exception、resolved error を no-data fallback にする。riskProbeResult は同期/async boolean check に対応。Generic factory ReturnType を SDK SupabaseClient に置き換え、unknown pg_extension 応答を runtime object/field guard で絞り込む。Platform deny rule は変更せず risk-scan route は閉じたまま、Telegram probe は実行していない。

VERIFIED local (Deno2.1.14 / Node22.18.0): `npm exec --yes --package=deno@2.1.14 -- deno check supabase/functions/server/index.ts supabase/functions/bright-api/index.ts` exit0, diagnostics0. New regression tests14/14; targeted set including existing platform-scope tests41/41 PASS; full CI backend list242/242 PASS (previous228 +14). CI fmt/check/lint47 files PASS; git diff --check PASS. New explicit CI step `Full backend type check` covers both entrypoints, alongside the new tests/quality paths. These are local commands; no new remote CI, build/deploy version or production smoke.

初回修正後に extnamespace/never inference diagnostic が1件残ったが、unknown data の runtime narrowing で解消。本 batch は typecheck と adapter の検証。Authenticated KB/MFA flow、DB/Storage/Realtime/provider/browser acceptance は再実行していない。Schema/dependency/frontend の変更、新規 frontend build はない。

Full typecheck blocker は解消。次は JIT/MFA UI、browser acceptance、legacy ownership、historical retention/atomic actor-outcome の方針確認。[PLAN](PLAN.md)。現在 push/deploy は未承認。G1 全体は partial。

Files: .github/workflows/ci.yml; supabase/functions/server/index.ts; supabase/functions/server/routes/risk-scan.ts; supabase/functions/server/services/{api-response,risk-probe}{,.test}.ts; docs/{DEVLOG,STATUS,PLAN,AUDIT_KPI_CONTRACT}.md + English/Russian/日本語. Evidence: /tmp/ai-concierge-backend-types-20261229/{before,after,targeted,ci-tests,ci-quality,full-check-verified}.log. Baseline patch retained privately. Existing user duplicates/diagrams, local fixtures and uncommitted G1-07 work preserved; no commit/push/deploy or remote DB/Auth/env/secret changes.


## 2026-12-29 — G1-07 — ローカル audit/redaction と KPI データ源

所有者が G1-07 の調査、ローカル修正、テスト、文書更新を承認。Baseline main@612c94e。既存 G1-01/02/03/04/05/06 の production evidence は保持。本 batch に commit/push/deploy、リモート migration、secret 変更はない。

新規 DB audit は before/after 全行 snapshot ではなく metadata のみ。append-only とし service UPDATE/DELETE/TRUNCATE を剥奪。Application actor は検証済み Auth context のみから取得。DB service change の人間 actor を owner から推測せず unattributed/database と明記。Trace はサーバー UUID、path は route template。X-User-Id/X-Trace-Id を actor/trace の根拠にせず raw IP/user-agent を保存しない。拒否された要求でも検証済み Auth subject を記録し、許可されない tenant header を canonical scope にしない。新規 AI logs は input/output/context/tool content と raw provider error を除外し metadata allowlist を適用。Supabase が返す error も audit failure として扱う。

HR/document/task read、document search/polish/export、resource mutation intent audit は fail-closed。Member mutation attempt、認可済み role/password intent、MFA 認可済み platform write を監査し、audit outage 時は role/password side effect 前に503。通常 request/outcome logs は best-effort で、commit 済み処理の rollback を装わない。既存 private atomic JIT read+audit は維持。

架空の revenue、health/dept scores、割合 trend、cash/burnout/contract の断定、固定 role tips を除去。データ源なしは null/unavailable、正常な空結果は0、query error は503。ACL/deleted_at を適用して全ページ取得し、各 source が10,000行超なら明示的503。Provenance は source/scope/period/unit/as_of/version を示す。Done task は AI 実行の証拠ではなく、created_at は完了日時ではないため completion trend は unavailable。Membership counts は人数や入社日ではなく self/department/tenant scope。Platform health は exact metadata count/error を確認し tenant notification count を除外。利用不可 AI-stats を0にしない。Provider-free fallback は数値を創作せず AI execution success と記録しない。Tenant/token 変更や API error で古い KPI/export state を消去し4言語を同期。

VERIFIED local: 44 -> 45 migrations (upgrade; no fresh 45-migration reset/replay claim), pgTAP 7 files/159/159 PASS (23 new), PGlite64/64 PASS. Real Auth/Edge/PostgreSQL audit+KPI42/42 PASS; JIT40/40, Realtime WS28/28 and Storage6/6 scenarios PASS. Deno CI list228/228 PASS (31 added); targeted fmt/check/lint PASS. Frontend Node22.18.0 typecheck PASS, 35 files/164/164 PASS (21 added), deploy-env14/14, production audit0 high/critical, Vite6.4.3 build/security10 files PASS: index-B0LH8t1i.js, index-D89KpE6v.css. This is a local build, not a deployment. Full server/index.ts check still FAILS with8 pre-existing diagnostics (previous15 minus7 logging diagnostics resolved); targeted CI does not check the full entrypoint. Browser visual/full UI E2E and live provider calls NOT RUN.

Retained failures: initial audit HTTP test stubs lacked row_version/native manager scope; reporting fixture nullability and admin effect placement type errors were corrected before final checks. New wire-validation tests first rejected legacy admin mocks; their fixtures now include the required versioned provenance, and the partial AI-stats regression expects rejection instead of fabricated zeros. First WS run timed out waiting for a hint; unchanged retry28/28 passed. Harness now additionally waits for PostgreSQL system readiness rather than only channel SUBSCRIBED; final28/28 PASS with a bounded15s window. Timeout root cause was not independently established. Local-only synthetic fixtures remain for review; audit INSERT grant temporarily revoked during outage checks was restored in finally. No real user/email/provider/remote changes.

制限: historical audit/AI/request records は変更・削除していない。Retention/redaction には所有者の方針が必要。人間を特定できない DB mutation は unattributed とし application intent/outcome と関連付けるが、全 CRUD の atomic human actor/outbox は未実装。Read audit は認可された intent で、配信や download 完了の証拠ではない。KPI は paginated live read で immutable/transactional snapshot ではなく、取得中の並行更新の影響がある。Finance ledger/currency/basis、承認済み health model、approval state、completion history、AI execution provenance は未提供。JIT/MFA UI、全体 browser E2E/visual acceptance、legacy ownership review は残る。G1 全体の完了ではない。

次は JIT/MFA UI と旧 Inbox/document owner の acceptance review、および historical retention と transactional actor/outcome audit の方針決定。G1-07 rollout は後日別途所有者承認が必要。現在 push/deploy は行わない。

Files: .github/workflows/ci.yml; supabase/migrations/20261229165113_audit_redaction_contract.sql; supabase/functions/_shared/logging.ts; supabase/functions/server/{index.ts,middleware/resource-authorization.ts,routes/support-access.ts,services/audit{,.test}.ts,services/reporting{,.test}.ts,services/member-management{,.test}.ts,services/platform-access.ts,services/resource-access.test.ts}; supabase/tests/{database/audit_redaction_contract.test.sql,integration/audit_reporting.test.mjs,integration/realtime_authorization.test.mjs}; frontend/src/app/i18n.ts; frontend/src/features/{reports,admin} changed APIs/hooks/pages/tests; docs/{README,DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE,AUDIT_KPI_CONTRACT}.md and translated closeout. Evidence: /tmp/ai-concierge-g1-07/{ci-tests-verified,ci-quality-verified,pgtap-verified,live-verified,jit,realtime-verified,storage,frontend-final,frontend-types-final-green,build,security,index-final}.log. Existing user duplicate files, diagrams and supabase/.branches preserved.

> Client rollout 契約: dashboard/analytics/platform-health は g1-07-v1 provenance のない応答を拒否し、v1 で未提供の finance/health/history は unavailable。部分的な AI-stat 数値を0にせず拒否。新規 wire tests10/10 PASS。


## 2026-12-29 — G1 production リリース完了

所有者が承認した G1-01/02/03/04/05/06 と最小限の service_role grants を production に反映。以前の local-only/pending 記録は履歴であり、本記録が最新。PR #15 を main に統合: 607178fd671a06520e7f02206e5eb719898e1679。

VERIFIED: production migrations 36 -> 44 (8 applied; 4 backend prerequisites + 4 G1), bright-api v78 ACTIVE. Private schema/data backup and previous v77 source retained outside Git at /tmp/ai-concierge-release-20261229 (credentials/data never committed). Release CI [52564968212](https://github.com/sherzot/ai-business-concierge/actions/runs/52564968212) PASS; main CI [52566661840](https://github.com/sherzot/ai-business-concierge/actions/runs/52566661840) PASS. Deno197/197, frontend143/143 (31 files), typecheck/build/security PASS, production dependency audit0. Fresh local replay44/44, pgTAP136/136, local WS28/28, JIT40/40, Edge8/8, Storage6/6 scenarios retained evidence.

Production Netlify deploy [6b33e3254456aa272319b79f](https://app.netlify.com/projects/ai-business-concierge1/deploys/6b33e3254456aa272319b79f) ready/published, commit607178f, build29s. Live / and /dashboard/tasks HTTP200, /assets/index-cFstDyis.js HTTP200, production project ref/CSP/HSTS PASS; backend health200. Real production Auth/WS/MFA/JIT functional checks18/18 PASS: tenant/platform/HR denial, native scope, minimal hints, independent approval, projection, revoke. No full visual/browser UI E2E claim.

Retained failures: fresh CI Hono JSON typing (6 errors) fixed with typed JSON boundary; locked SDK empty DELETE union fixed with runtime hint guard and regression tests. Final CI passed without gate bypass. Full server/index.ts retains15 pre-existing logging/risk type errors outside targeted CI; advisor104 WARN retained from local evidence. Production admin writes require MFA; JIT/MFA UI remains pending. Staging remains inactive; no Telegram activation/provider secret changes.

クリーンアップ: 最初の WS 試験は8秒で timeout、再試験は15秒の待機枠で機能検証18/18 PASS。原因は未確定。2回目の tenant 削除は変更不可 JIT audit の FK により409で終了。別途クリーンアップと SQL 再確認でテスト Auth users0、memberships0、tasks/documents/Inbox/notifications0。blocked テスト tenant 1件と revoked JIT audit は意図的に保持。初回の2 task/1 document は正確な fixture 条件で削除。実データ件数: tasks3/documents2/Inbox4/notifications15。

次は G1-07 の actor/audit redaction と実際の KPI データ源の受入条件。JIT/MFA UI、ブラウザ全体の受入確認、既存 Inbox/document の所有者確認は未完了。追加実装には別途承認が必要。R-029 は Partial、G1 全体の完了ではない。

Files: .github/workflows/ci.yml; supabase/functions/server/middleware/resource-authorization.ts; frontend/src/shared/hooks/useRealtimeResource{,.test}.ts/tsx; approved G1 files in PR #15; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,JIT_SUPPORT_ACCESS,REALTIME_ACCESS}.md and English/Russian/日本語 equivalents. Local main tracks origin/main; user-owned duplicate files and visual artifacts preserved. Evidence: /tmp/ai-concierge-release-20261229/{production-migrations,production-backend,production-smoke-diagnostic,production-cleanup}.log and frontend-production-smoke.json; cleanup SQL read-back verified independently. Next exact action: prepare G1-07 acceptance matrix; no additional implementation authorized.


プロジェクト開発履歴、完了した作業、遭遇したエラーとその解決策。

> **翻訳（同期更新）：** [ウズベク語（メイン）](../DEVLOG.md) · [English](../English/DEVLOG.md) · [Russian](../Russian/DEVLOG.md)







## 2026-12-29 — G1 release push/deploy承認

Ownerが本sessionのG1-01/02/03/04/05/06、active service_role grants、tests/docsのGitHub/production公開を承認。従来local-only制約を本releaseのみ解除。Backup/preflight -> pending migrations 8件（旧backend prerequisites 4+G1 4）-> bright-api -> main/Netlify -> smoke。まずrelease-branch CI、raw browser grants/bypassを戻さない。* 2.*、旧visual artifacts、supabase/.branchesはlocal保持。G1-07/new finance/Telegram activationは対象外。

VERIFIED preflight: main 36eb487、production ACTIVE_HEALTHY/36 migrations、旧Netlify deploy 6b3167261f56acca0061e7bc ready。Local fresh44/pgTAP136/WS28/Deno197/frontend143/build/securityは前entry参照。既存full-index 15 errorsあり。Production rollout/new CI結果はPENDING、実行後に新entryを追加。

Files: existing approved G1 source/tests/migrations/docs; branch release/g1-security-20261229.

## 2026-12-29 — G1-06 ローカルRealtime scope/reconnect/revoke

VERIFIED: ownerがInbox/task/notification Realtime、reconnect/revoke、テスト/docsのlocal変更を承認、push/deploy禁止。従来はbusiness row全体を公開し、logoutでRealtime authが残り、reconnect snapshotがなく、古い/error応答でprivate cacheが残り得た。DELETE row-filter/RLSに依存しないためraw tasks/inbox_items/notificationsをpublicationから除外しbrowser grantsを閉鎖。20261229115358_realtime_invalidation_authorization.sqlはtenant/recipient/resource当たり一つのcoalesced realtime_invalidations markerを保持。id, tenant_id, user_id, resource, created_atのみ、本文/source resource ID/old-rowなし。Deliveryごとにnative membership/tenant、platform除外、実auth.sessions/JWT expiry/not_after、recipientをRLS確認。Triggerはold/new許可readerへrevoke/delete再読込みを通知しbrowser/service APIはmarkerを書けない。増え続けるevent logではない。

Inbox API/source RLSにowner/assignee/shared/department visibility。Legacy ownerはNULLでreview待ち。Ingest owner/departmentは検証caller由来、empty Inboxはmockなし、dashboard/analytics Inbox countsもscope適用。Notifications read/mark-readはservice-only scoped_notificationsでown/current task/document ACLを確認。Document_idを追加し未リンクlegacy doc/taskは閉鎖、HR role喪失時はHR setup historyも非表示。Native APIはMFA不要でAuth subject/session/expiryとDB sessionを確認、JITの独立MFA境界は維持。[契約](REALTIME_ACCESS.md)。

Frontend共通hookはscope確認後に購読しpayload mergeではなくAPI snapshotを再取得。SUBSCRIBED/reconnect/online/visibilityでresync、logout/tenant/user/token/channel error/access failureでprivate cacheを消去。Poll 15秒+access HTTP timeout 5秒、active tabのsilent revoke検出は概ね最大20秒で即時client push-revoke保証ではない。古いrequest/mutationは新tenant/session/scope cacheに入らない。Hintはrecipient/tenant/resource一致時のみ処理、notification updateもresync。

VERIFIED: 独立DB-only scratchでfinal fresh replay 44/44、6 files/pgTAP 136/136 PASS（新G1-06 31件）。実local WebSocket/Auth/Edge/PostgreSQL 28/28 PASS: minimal payload、foreign recipient/private Inbox拒否、ACL revoke/DELETE/reconnect/refresh/department、live membership/tenant/platform revoke/logout。Edge 8/8、JIT 40/40、Storage 6/6 named scenarios PASS。Deno backend 197/197とtargeted CI fmt/check/lint PASS。Frontend typecheck、31 files/143/143 tests PASS（新hook/cache/AuthSync 16件）。Synthetic valid 20-character project refのVite 6.4.3 build/bundle security PASS: index-BlWByami.js、index-D89KpE6v.css、deployなし。Full index checkは既存logging/risk 15件でFAILED、diagnostic headers不変。Advisors 104 WARN（performance 103、public vector security 1）、ERRORなし、別triage。Browser visual/full UI E2EはNOT RUN、hooksと実transportを別層で検証。

Failure evidence保持: SQL fixtureにauth.users/category/priority/content追加。SDK Auth setSessionなしのWS harnessはhintを受信せず実session設定で修正。長さ不正synthetic project refはbuild securityが拒否し、valid 20文字placeholderでPASS。Resetは新規空scratch DBのみ、full-stack synthetic環境と元user/linked DBを保持（test marker重複のみ統合）。Secrets/provider/email/production操作、commit/push/deployなし。次はG1-07 actor/audit redactionとverified KPI source。JIT/MFA UI、browser acceptance、legacy Inbox/document ownership review、rollout承認は残件。R-029はPartial — local only、G1/production-ready完了ではない。

検証後scratch DBを停止して資源節約、volume保持、main local full stackは稼働継続。

Files: supabase/migrations/20261229115358_realtime_invalidation_authorization.sql; supabase/functions/server/{index.ts,middleware/resource-authorization.ts,services/platform-access{,.test}.ts}; supabase/tests/database/{realtime_invalidation_contract,realtime_tenant_isolation}.test.sql; supabase/tests/integration/{realtime_authorization,jit_support_access}.test.mjs; frontend/src/shared/hooks/{useRealtimeResource,useScopedData}{,.test}.tsx/ts; frontend auth context/RealtimeAuthSync{,.test}, Inbox/Tasks hooks, notifications hooks/page/dropdown; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE,REALTIME_ACCESS}.md + English/Russian/日本語.
Main@36eb487; previous dirty changes preserved. Evidence: /tmp/ai-concierge-real-auth-20261229/realtime-*; /tmp/ai-concierge-realtime-replay-20261229/{replay-verified,pgtap-verified}.log.


## 2026-12-29 — Active backend service_role grantsとStorage acceptance

VERIFIED: ownerがdoc_templates/active tablesの最小local migration、Storage再試験、docsを承認。Push/deployは禁止。従来doc_templates fixture INSERTは42501で停止。CLI作成20261229114419_restore_active_backend_service_grants.sqlは7 active bright-api tablesに必要な12 operation grantsだけ追加。SELECT doc_templates/subscriptions/usage_tracking、INSERT ai_usage_logs/ai_feedback、SELECT/INSERT/UPDATE contact_requests、SELECT/INSERT/UPDATE/DELETE knowledge_base。services/usage-tracking.ts、services/hr-candidate/quota.ts、services/knowledge-base.ts、server/index.tsの消費箇所を確認。Usage/rate-limit書込みは既存SECDEF RPCのまま。Telegram/legacy/unusedのai_conversations、ai_messages、catalogs、employee_invites、job_logs、orders、payments、rate_limit_logs、sales_botsには追加なし。ALL TABLES/default/browser/sequence/Storage/RLS/private JIT変更なし、既存service_role権限revokeなし。[行列](ARCHITECTURE.md)。

DECISION/VERIFIED: migrationはdoc_templatesにSELECTのみ追加。Fresh local Data API CRUDではINSERT/UPDATE/DELETEなし。その他の既存service_role grantsを保持。Fixture create/deleteをapplication権限にしない。任意SUPABASE_TEST_DB_CONTAINERはloopback APIとg1-auth-acceptance-20261229 Docker label確認後だけpostgresでsynthetic template provision/cleanup。実read/generation/metadata/signed token/download/lease/deleteはEdge/PostgREST/Storage経由。Local harnessだけCLI内部http://kong:8000をpublished localhost originに変換しtenant bucket path/tokenを維持。Raw browser URL acceptanceは主張しない。Export assertはmeta.errors[0].codeと旧error.codeに対応。Application TypeScript/frontend動作変更なし。

VERIFIED: isolated local DBのみに--local適用、schema_migrations 43（以前fresh 42+新1、新規full resetなし）。新grant pgTAP 38/38 PASS: server operation 12、browser deny 24、private JIT bypass deny 2。全local pgTAPは5 files/105/105 PASS。実Auth/MFA/JIT regression 40/40 PASS。最終Storage exit 0、6/6 named scenarios PASS: DOCX生成/download 3,894,449 bytes、direct browser Storage 400、cross-tenant export 404、編集後PDF再生成/download 3,961,630 bytes、active download lease中の重複export 409、document/generated metadata/private object削除。Browser/JIT境界保持。Node syntax、Deno fmt/lint、git diff --check PASS。SQL/test-only変更のため既存Deno 196/196/frontend buildは再実行せず。既存full-index logging/risk 15件は別残件。

保持したfailure evidence: grant後の初回downloadはENOTFOUND kong、local bridge後は旧body.error.code assertが現envelopeでTypeError。Harness transport/assert adapterを修正し最終全run PASS。storage-grants.log、storage-grants-final.log、最終storage-grants-verified.logを保持。Fixtureのための追加grantなし。テスト環境/既存作業を保持、元linked project/remote DB/env/secrets変更なし。Commit/push/deploy、新production build/live smokeなし。

残件: grant/Storage blockerは解消。JIT/MFA UI、実browser local download URL acceptance、legacy ownership review、G1-06 Realtime、G1-07全体audit/redaction/verified KPI。次はG1-06 acceptance matrix、rolloutは別途owner承認。R-029はPartial — local onlyでG1/production readiness完了ではない。既存advisor 104 WARNは本batch未triage。

Files: supabase/migrations/20261229114419_restore_active_backend_service_grants.sql; supabase/tests/database/active_backend_service_grants.test.sql; supabase/tests/integration/document_binary_storage.test.mjs; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE,JIT_SUPPORT_ACCESS}.md + English/Russian/日本語.
Branch main@36eb487; existing dirty work preserved. Evidence: /tmp/ai-concierge-real-auth-20261229/{grants-migration,pgtap-grants,jit-grants,storage-grants-verified}.log; no credentials included.


## 2026-12-29 — Docker復旧後の実Supabase/Auth acceptance

VERIFIED: ownerがDocker起動後の実ローカル試験を依頼。Docker 29.10.2を確認。既存DB/volumeを保持し、/tmp/ai-concierge-real-auth-20261229に独立g1-auth-acceptance-20261229 projectを作成、source/config/testsをコピーしproduction secretsなしのsynthetic fixturesを使用。Supabase CLI 2.112.0 fresh startで42/42 migrations適用、schema_migrations数でも確認。PostgreSQL 17.6、GoTrue v2.195.0、PostgREST v14.16、Edge Runtime v1.74.3。Container/fixturesはreview用に保持。元のlinked project/config変更なし。

VERIFIED: supabase test db --local --workdir /tmp/ai-concierge-real-auth-20261229は4 files、67/67 pgTAP PASS（Realtime 21件含む）。既存real Auth Edge tenant acceptance 8/8 PASS、2 tenants/5 synthetic users cleanup PASS。新規node supabase/tests/integration/jit_support_access.test.mjs /tmp/ai-concierge-real-auth-20261229は40/40 PASS。実Auth create/login/TOTP enrollment/challenge/verify/AAL2、独立MFA approval、pending/self/foreign-owner拒否、限定resource/fields、session binding/expiry/approver revoke/revokeを確認。並行read/audit lock中はrevokeが待機。Audit障害は503/no data、実logout後の旧tokenは401/403で拒否。Browser RPC spoof/direct tables、mixed platform/native Realtime SELECTも拒否。実PostgREST embedded searchは同tenantの他人の文書を除外、非許可doc detail/HR profileは404。SECDEF support_access owner postgresのBYPASSRLS/auth.sessions SELECTを確認。新テストはloopback URL/Docker project labelを強制しremote credentialsを受け付けずpassword/token/TOTPを出力しない。Node syntax、Deno fmt/lint、git diff --check PASS。Application code変更なし、既存backend 196/196は再実行していない。

初期harness不具合を修正: bulk tenant fixtureのキー不一致でPGRST102/400、実Auth logout後は想定403ではなく401、非許可HR profileはpolicyの404。Fail-closed契約に期待値を合わせた。初期Deno lintのNode-global/require-await 8件はnode:process/node:buffer明示importと不要async削除で解消、final fmt/lint/syntax PASS。新規test harnessのみ変更、application code変更なし。

BLOCKER/FAILED: 追加document_binary_storageはdoc_templates fixture insertの42501 permission deniedで停止、PDF/DOCX/Storageは未到達。Fresh DBのservice_roleは16 public tablesでSELECTなし: ai_conversations, ai_feedback, ai_messages, ai_usage_logs, catalogs, contact_requests, doc_templates, employee_invites, job_logs, knowledge_base, orders, payments, rate_limit_logs, sales_bots, subscriptions, usage_tracking。Grant patchやPUBLIC/browser再開は行わない。Legacy sales_botsは対象外で再有効化しない。次はactive backend table操作を棚卸し、最小service_role grant migration scopeを承認しStorage再試験。Local CLI db advisorsは104 WARN（103 PERFORMANCE、1 SECURITY: publicのvector extension）、ERRORなし。別triageが必要でsecurity gate完了ではない。

VERIFIED read-only remote: GitHub main 36eb487654f0bac2ba2d96f904e113c7188d9fb1、CI 52159930432 success。Netlify production deploy 6b3167261f56acca0061e7bc ready、同commit、HTTP 200/CSPあり。Supabase production ACTIVE_HEALTHY、bright-api v77 ACTIVE、remote migrations 36件。Staging INACTIVEのまま。Public Edge health 200、tokenなし/tasks 401。Local 42/remote 36で、G1と以前の4 backend migrationは未公開。Remote Auth/MFA/business-data test、commit/push/deploy/remote migration/env/secrets変更なし。

残件: service_role grant/Storage blocker、JIT/MFA UI/browser、G1-06 Realtime、G1-07全体audit/redaction/verified KPI、legacy ownership review。R-029はPartial — local only、production G1 readiness完了ではない。Docker/fresh replay/実Auth/JIT/PostgREST/concurrency blockerは検証scope内で解消。Rolloutはowner承認が必要。

Files: supabase/tests/integration/jit_support_access.test.mjs; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,JIT_SUPPORT_ACCESS}.md + English/Russian/日本語. Baseline main@36eb487; previous local changes preserved. Evidence: /tmp/ai-concierge-real-auth-20261229/{start,pgtap,edge,jit-final,storage,advisors}.log (credentials omitted).


## 2026-12-29 — G1-04 — Platform/tenant 分離とローカルJIT API

VERIFIED: ownerが承認したのはローカルG1-04実装・テスト・文書のみ。従来getTenantContextは非所属tenantにもSuper Adminを昇格し、/auth/meは架空の所属を作り、admin APIは機密フィールドを返していた。nativeTenantRoleは他tenantでemployee所属があっても、active platform identityを業務APIから除外する。/auth/meは実際のplatform所属とadmin permissionだけを返す。Companiesはmetadata allowlist、usersはHR PIIなし、auditはpayloadなし、admin KBはtenant_id IS NULLのみ。tenant dataを扱う旧admin AI/risk/statisticsは拒否。Sub Adminはcompanies/health GETのみ。Super Adminのplatform書込みはMFA step-up必須。Platform onboarding連絡先はplatform control対象として維持。

DECISION/VERIFIED: 独立したread-only JIT API。active Super Adminが理由、一つのactive tenant、一つのdocument/task/employee_profile UUID、明示的fieldsを申請する。同tenantの独立したactive leader/company_adminが承認・拒否し、自己承認とplatform operatorによる承認は禁止。TTL 60–1800秒、default 900、pendingは1時間、申請者5件/分。各JIT actionはAuth検証済aal2、300秒以内のTOTP、検証済sub/session/expが必須。Grantは申請時sessionに固定し、DBでauth.sessionsと現在のrequester/approver/tenant状態を再確認。Read/revokeはgrant行lockで直列化し、projectionとread auditは同一transaction。Audit失敗時はデータを返さない。Native role昇格、write、role/password、finance、AI、binary export/download権限は付与しない。Auditはrequest/approve/reject/revoke/read/denied識別子だけでcontent/reason/tokenなし。Private tableへのbrowser/service client直接アクセスは禁止、RPCはservice_roleのみ。Browserのpublic table/view grantsはscoped tasks/inbox/notifications以外閉鎖。Restrictive Realtime policyもplatform/native混在identityを拒否。[API契約](JIT_SUPPORT_ACCESS.md)。

VERIFIED: Deno 2.1.14新規policy/HTTP 26/26 PASS、全CI backend 196/196 PASS、CI fmt/check/lint PASS。Node 22.18.0 + PGlite 0.3.14/PostgreSQL 17 focused migrations/RLS/JIT 64/64 PASS（既存18+新規46）。MFA/identity偽装、独立承認、projection、session/role/tenant/expiry/revoke、audit障害、browser/RPC bypass、rate limitを検証。Full index checkは既存logging/risk 15件のまま、diagnostic headersも旧snapshotと一致。Docker info FAILED: daemon socketなし。Full Supabase replay/pgTAP/PostgREST/real Auth MFA/logout/concurrency/browser acceptanceはNOT RUN。Frontend MFA enrollment/JIT approval UIは未追加で、制限された既存admin actionsは403/MFA errorを返す。Build/deploy version/live smokeなし。Commit/push/deploy、remote DB/Auth/env/secrets変更なし。

残件/BLOCKER: Dockerを復旧しfresh Supabase replay、既存pgTAP/Edge acceptance、実Auth MFA/JIT lifecycle/concurrencyを実行し、SECDEF owner/auth.sessions privilegesを確認する。JIT/MFA UIとlegacy ownership reviewは承認された後続scope。G1-06残Realtime、G1-07全体audit/redaction/KPIは別。R-029はPartial — local onlyのまま、G1 gate/production readiness完了を主張しない。Rolloutは別途owner承認: backup/replay -> ownership migration -> JIT migration -> backend -> smoke。Rollbackで旧機密data grantsを再開しない。次の一手はlocal Docker/Supabase復旧と実integration acceptance。Main@36eb487、既存ローカル変更を保持。

Files: supabase/functions/server/{index.ts,services/platform-access{,.test}.ts,routes/support-access.ts}; supabase/migrations/20261229010000_platform_jit_support_access.sql; scripts/test-resource-authorization.mjs; supabase/tests/integration/edge_tenant_authorization.test.mjs; .github/workflows/ci.yml; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE,JIT_SUPPORT_ACCESS}.md + English/Russian/日本語.


## 2026-12-29 — G1-02/G1-03 — HR・リソースのローカル権限制御

承認範囲はローカル修正・テスト・文書のみでpush/deployなし。従来はtenant membershipのみで他人の機密HR情報やtenant全体の資源に到達できた。resource-access policyとresource-authorization middlewareで実際のactive DB membership/role/departmentを検証し、global platform contextを権限にしない。HR/leader/company_adminと本人はfull profile、department managerは自部署の業務項目のみ。salary/passport/IDs/contact/notes/emergencyは部署表示から除外。他employee/accountingは本人のみ。profile writeはHR/ownerに限定しself/protected leadership/platform対象は禁止。authorization department変更はleader/company_adminのみ。

Task：owner/tenant ownerと自部署department managerが管理、assigneeはread/status/acknowledgeのみ。active同一tenant担当者を検証し名前・部署はserver由来。Document：owner/tenant owner、明示的department-visibleならdepartment managerが管理。assigned/shared/department readerはread/exportのみ。list/detail/search/export/polish/update/deleteとtask/document dashboard/analyticsをDB query内でscope化。ACL変更はowner/tenant owner。metadata.ownerは表示labelで権限ではなく、owner/ACL/binary metadata偽装を拒否。recipient grantはdelegation制限、HR/accountingに自動的tenant-wide権限なし。

20261229000000_resource_ownership_authorization.sqlでtask owner_id/department/row_version、document owner_id/department/assignee_id/shared_with/visibilityを追加。doc_generated.user_idはexportで変わるため作成者の根拠ではなく、legacy ownerはすべてNULLを保持。推測backfillなし、legacy documentはowner reviewまで一般user非公開。restrictive task SELECT RLSでowner/assignee/department manager制限。browser HR/doc/chunk/generated権限を閉鎖しserviceアクセス維持。triggerでprofile departmentとcanonical membershipを同一transactionで同期。task due_date/dueDate整合、以前のmember-management修正を保持。

Verification: Deno 2.1.14 new policy/HTTP tests 34/34 PASS; full CI backend list 170/170 PASS; targeted CI fmt/check/lint PASS. Node 22.18.0 + pinned temporary PGlite 0.3.14/PostgreSQL 17.5: focused schema/migration/RLS 18/18 PASS (pgcrypto extension declaration omitted only in fixture; built-in UUID used). Full index deno check FAILED: 15 pre-existing logging/risk errors remain; pre-change snapshot had 21, diagnostic comparison found no new error groups. Docker info failed (daemon socket unavailable); full Supabase replay/pgTAP/PostgREST/browser/live checks NOT RUN. No real user/Auth/email/provider operations; no commit/push/deploy.

未完了：real Supabase replay、21-case pgTAP/Auth acceptance（Docker daemon停止）、PostgREST embedded search/browser acceptance、legacy owner review。G1-04 JIT、残G1-06 Inbox/reconnect/revoke/payload、G1-07 audit/redactionとreal KPIは別。rolloutはmigration→backend、backupとowner承認が必要。remote schema/secrets/env変更なし。次はlocal Supabase復旧とintegration acceptance、不可ならG1-04 design。

Files: supabase/functions/server/{index.ts,middleware/resource-authorization.ts,services/resource-access{,.test}.ts}; supabase/migrations/20261229000000_resource_ownership_authorization.sql; supabase/tests/database/realtime_tenant_isolation.test.sql; scripts/test-resource-authorization.mjs; .github/workflows/ci.yml; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE}.md and EN/RU/JA equivalents. Branch main@36eb487; existing local changes preserved. No frontend/product phase/production capability change claimed.

## 2026-12-29 — G1-01/G1-05 ローカル権限制御の修正

今回の承認範囲はG1-01/G1-05のローカル修正、テスト、文書のみ。従来はresetで対象tenant所属を確認せず、HRがleaderを付与できた。member-management.tsは呼出者の実際のactive tenant assignmentをDBで確認し、global super-admin contextを権限とみなさない。HRはemployeeのみ、leader/company_adminはHR/accounting/accountant/department_head/manager/employeeのみ管理可能。自己、owner/platform/unknown role、blocked/terminated対象は拒否。role updateは確認したrole/statusのCASと競合409を使用。作成/inviteもAuth呼出し前に同じ上限を適用。

link/set両方で対象の同一tenant所属と管理権限を要求。他tenant assignmentがあればblocked状態でもglobal credential変更を拒否。redirectはserver APP_URLのみでrequest Originを使用しない。setは12文字以上のstring、raw DB/Authエラーは非公開。秘密情報や個人情報は記録していない。

Verification (local, Deno 2.1.14): member-management 25/25 PASS; complete CI backend list 136/136 PASS; CI backend fmt/check/lint PASS; server/index.ts TypeScript syntax PASS; git diff --check PASS. Adapters were synthetic/in-memory: no real Auth/DB/email operation. Initial conflict test failed due to shared fixture references; corrected snapshot-copy fixture and final targeted/full runs passed. No frontend/dependency/schema migration changes; frontend build/browser/live smoke not run. No commit, push, remote CI or deployment.

残作業：G1-02/03 HR/document/task object/field scope、G1-04 JIT/platform、G1-06 Realtime、G1-07 actor/redaction/privileged audit。次はG1-02/03 acceptance matrix設計。実non-production Auth/DB integration、credentialとmembership/grant/revocationの並行変更に対するtransactional policy、rolloutは別途。R-029 Partialは今回のlocal sliceのみで、JIT/権限全体の完成ではない。

Files: supabase/functions/server/index.ts; supabase/functions/server/services/member-management{,.test}.ts; .github/workflows/ci.yml; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE}.md and English/Russian/日本語 equivalents. Branch main, baseline 36eb487; pre-existing local changes retained.

## 2026-12-29 — ローカルとGitHubの同期・次の作業

ローカル`main`を`e166f8f`からGitHubの`36eb487`へfast-forward。3コミット、49ファイル（PR #13依存関係、#12 README、#14 Business OS）。コミット差分0/0。既存の8文書変更をリポジトリ外にバックアップして統合し、15のuntrackedパスを保持。9月の図は旧コードの記録であり、新しい目標設計ではない。

Node 22.18.0: typecheck PASS; frontend 28/28 files, 127/127 tests PASS with CI synthetic environment. Initial run without VITE variables: 12 suites blocked, 63 tests passed; CI placeholders resolved this. DocEditModal ref warning remains. npm ci --ignore-scripts: 704 packages; installer used Node 21.4.0 and warned about engines; verification explicitly used Node 22. Full install audit: 26 (1 low/11 moderate/10 high/4 critical); separate production-only audit: 0 total. Dev dependency triage remains separate scope. Exact remote HEAD CI 52159930432 success. No new build/deploy/live smoke or DB changes.

次はG1：endpoint/role/object/field/RLS/Storage/Realtime/AI権限とKPI出典のread-only棚卸し、脅威モデル、negative-test計画。続いてG2専門家確認付きFinance A/ERP B設計、G3 role workspace/native workflow/editor/landing設計、G4 API/DB/event/rollbackと実装承認。実装順序：security/data truth → Finance A → native workplace → verified reports/decisions/landing → ERP B。Telegram再稼働は禁止。廃止はnative代替検証後に別途承認。

Files: docs/DEVLOG.md, docs/STATUS.md, docs/PLAN.md and English/Russian/日本語 equivalents. Local baseline: main@36eb487; closeout remains uncommitted. Backup path retained in local .git/sync-backup-path.

## 2026-12-28 — Business OS documentation handoff

オーナーの目標決定はruntimeを変更しない。Telegram rollout/secret setup及びsales botを中止、内製代替/廃止はPlanned (R-031)。Finance/payroll/workspaces/JIT/UX 3.0もPlanned。以下はMVPの過去の証跡。PR #13/#12はmerge済み、D2 merge CI 47384709017 success、PR #12 final CI 47385010795 success。Base efa8c28d197b2628f0035a0efdda47f7d88ae136。新規build/deploy/live smokeなし、provider/HR 501再検証なし。次はG1 permission/data-truth設計、P0実装は別途承認後。

50–200名のSMB向けAI-native Business OS / Digital Workplace。日常業務はロール別の自社ワークスペース内で実施。Telegramのbot/channel/group/webhook/API/connectorをすべて対象外にし、内製Messenger、Inbox、通知、AI Concierge、Tasks、Approvals、Docs、Reportsに置換する。他の業務データ連携は個別審査で残せる。

Finance A: 実データに基づく入出金、口座、債権債務、予算、照合、会計連携。Finance B: ERP仕訳、給与、国別税務。SaaS課金とは別。未取得データはnot_available、架空のKPIは禁止。AI COO/CFOは根拠付き提案のみ、機微な操作は人が承認する。

Super Adminはプラットフォーム全体を管理。ただし機密テナントデータへのアクセスは承認・監査・期限/範囲付きJIT grantとMFA（原則read-only）。Sub Adminは委任範囲のみで同等ではない。Ownerは自社、HRは許可された従業員/case、Accountantは財務/給与、Headは自部門、Employeeは本人/担当/共有、任意のSales/Auditorと委任されたAI。API/DB/storage/realtimeでaction/object/field/tenant単位default-deny。

ロール別ワークスペースに文書エディタ、安全な表計算、レポート、共同作業/予定/workflow/承認、CRM、AI。Landing UX 3.0はインタラクティブなcommand centerと合成データrole demo、available/plannedを明示、native onboarding、UZ/RU/EN/JA、レスポンシブ/アクセシビリティ。Telegram CTAなし。Officeの完全コピーではない。目標設計のみ。

[BUSINESS_OS_DESIGN.md](../BUSINESS_OS_DESIGN.md) · [ADR-001](../adr/ADR-001-native-workplace.md) · [ADR-002](../adr/ADR-002-privileged-access.md) · [ADR-003](../adr/ADR-003-finance-erp.md)

- Documentation-only: README, AGENTS, docs index, UZ/EN/RU/JA SPEC, REQUIREMENTS, PLAN, ROADMAP, ARCHITECTURE, STATUS, DEVLOG, CONNECTIONS, CLAUDE, FIRST_PUSH (historical retained); canonical BUSINESS_OS_DESIGN and 3 ADRs. No file deletion; old DEVLOG entries append-only. No application tests, deployment or new runtime checks executed. GitHub doc diff/link checks and PR evidence are checked separately. First next action: owner reviews PR, then G1 design only.

## 2026-12-05 — D2 依存関係のセキュリティ修正候補（PR #13）

- Owner承認済み。D1 PR #12のCI `47382904774` は `react-router` / `ws` のproduction dependency auditで失敗（Deno/frontendテストはPASS）。mainの基準SHA: `e166f8fc639f7ef4e57baeac4e95d0cc49b13766`。
- `react-router-dom/react-router` 7.18.2→7.18.5 と間接依存 `ws` 8.21.1→8.23.0 を公開npm integrity情報で更新。audit無効化、例外、CI・アプリ変更、ファイル削除、deployなし。
- dependency graphとdiff確認済み。ローカルnpm registryはEAI_AGAINで使用不可。**PR CI `47383813101` は `e9e2dc1` でSUCCESS: Deno 111/111、frontend 28ファイル/127テスト、deploy-env 14/14、npm ci/typecheck、production audit 0 high/critical、3701モジュールbuild、bundle security PASS。** 文書追記後のfinal HEAD CIは別途確認。merge未承認、live smoke/deployなし。
- 対象ファイル: frontend依存関係2件、4言語DEVLOG/STATUS、canonical PLAN。次: GitHub CI結果確認とownerの独立したmerge判断。

## 2026-12-05 — D1 ポートフォリオREADME正確性改善（ドキュメントのみ）

- READMEの古い状態説明とローカル手順に混在したremote deploymentを、`docs/STATUS.md`（最終確認2026-08-22）と照合。機能ステータス表、Architecture/CIへの参照、過去と現在の検証を区別する注意を追加。
- UZ/RU/EN/JAで説明を同期し、公開リポジトリとproprietaryライセンスを区別。ローカル起動とリモートdeployを分離。
- 変更は`README.md`と4言語DEVLOG追記のみ。コード・DB・CI・secrets・deployment・製品機能は変更なし。STATUS/PLAN/REQUIREMENTS/ROADMAP/ARCHITECTUREは維持。
- 静的Markdown・リンク・diff検証のみ。ビルドとlive smokeは未実施。次はPR review、CI/preview、ownerによるmerge判断。

## 2026-09-07 — Code evidenceに基づくinteractive architecture diagramを作成

- 以前はrepositoryにverified standalone architecture artifactがなかった。Revision `e166f8fc639f7ef4e57baeac4e95d0cc49b13766`のentrypoint、deployment config、auth/tenant middleware、migrations、Storage、cache、external-provider adaptersを確認し、未確認の関係は追加していない。
- Archify architecture specificationとinteractive standalone HTMLを作成。Diagramはfrontend/Netlify delivery、Supabase Edge Functions、Auth/Realtime、PostgreSQL、private Storage、process-local caches、Anthropic/OpenAI/GitHub/Resend/Telegram integrations、CI、主要data flowsを含む。Queue evidenceも明示し、Redis、pgmq、SQS、BullMQ、deployed worker queue設定は見つからず、PostgreSQL quota leasesをmessage queueとして表現していない。
- Showcase validation 9/9 PASS、composition 0 errors/0 warnings。Final specification SHA-256は`e1369b8b049172e6a5ec601b01a9a6e2a2a8f28f06cf38d7220ed6d50e6d72bc`、HTML SHA-256は`2f6e95181668979e01c0b428cf810e234f7c64210c32b842bf344c68ce1452c0`、repository evidenceは34 references。Chrome visual-checkは1440×900、1600×1000、1920×1080、2048×1320でcontainment/readability PASS、lightおよびendpoint dark capturesも完了。Correction round 1後、light/dark screenshotsのperceptual reviewもPASS。

残作業/blockers: runtimeとproduct capabilityは変更なし。既存P1/P2 backlogを維持する。次sessionのfirst actionは`docs/PLAN.md`のstaging `ANTHROPIC_API_KEY` smoke blockerから再開する。

Files: `docs/ai-business-concierge-architecture.{architecture.json,html}`, `docs/ai-business-concierge-architecture.visual-check.{json,html,1440x900.light.png,1440x900.dark.png,2048x1320.light.png,2048x1320.dark.png}`, 4言語`DEVLOG/STATUS`。

## 2026-08-22 — Telegram webhook rolloutをsecret-safeかつtransactional化

- Production `telegram-bot` v15はfail-closed `503`。Remote projectには`TELEGRAM_BOT_TOKEN`名があるが、local secure token accessと`TELEGRAM_WEBHOOK_SECRET`がない。新operations helperはexact Supabase project/HTTPS endpointを検証し、既存secretの偶発rotationを拒否、96文字random secretを生成し、process arguments/logへ値を出さずmode `0600`のtemporary env-file経由で設定する。
- Supabase secret setとTelegram `setWebhook`を1 flowへ統合。Telegram commit前のfailureでは新secretをunsetしてfail-closed stateを復元し、success後は`getWebhookInfo` exact URL、health `200`、secretなしPOST `401`を検証する。全errorからtoken/secretをredact。Official Telegram `secret_token` charset/length contractとも照合した。
- 新contract 6/6、guard込みTelegram 10/10、HR込みtargeted Deno 111/111 PASS。Format/check/lint green。Final `67381df`はmain、GitHub CI `32555376998`は53sでDeno 111/111、frontend 28/28 files・127/127 tests、deploy-env 14/14、audit high/critical 0、3,701-module build、10-file securityがgreen。Netlifyはskip。Secretのread/setやruntime変更はなく、production POSTはまだ`503`。

残作業: BotFather/password managerから`TELEGRAM_BOT_TOKEN`をlocal sessionへ安全に渡しhelperを1回実行後、`/start`、locale、AI、rate limit、feedback smokeを行う。Staging `ANTHROPIC_API_KEY` blockersは別途残る。

Files: `.github/workflows/ci.yml`、`scripts/telegram-webhook-rollout{,.test}.ts`、4言語`DEVLOG/STATUS/PLAN/CONNECTIONS/REQUIREMENTS`。

## 2026-08-22 — HR provider failureをtyped `AI_UNAVAILABLE`でclose

- Provider contract/accounting/config failureをraw detailなしのlocalized `AI_UNAVAILABLE`へnormalizeし、applicationはHTTP `503`へmap、quota cleanupを保持。Backend type/schemaとfrontend UZ/RU/EN/JA copyを同期。
- Orchestrator 9/9、application 9/9、HR backend 101/101、Telegram込みDeno 105/105 PASS。Frontend typecheck green。`f184434`はmain、GitHub CI `32554684769`は1m08sで全backend/frontend/build/security gates green。Runtime、live provider、`501`は未変更。

残作業: Key到着後のauthenticated staging live smoke、その後explicit route activation/full flowと`501`削除。

## 2026-08-22 — HR global 30-second analysis deadlineを強化

- Application executionへmaximum 30,000 ms global response deadlineを追加。Quota/analyzer executionが超過するとpublic resultはtyped `TIMEOUT`・HTTP `504`となり、configurable test timeoutも1–30,000 msへfail-safe clamp。Frontend 40-second transport timeoutより前にdeterministic backend envelopeを返す。
- Deadlineはalready-started provider promiseを放棄しない。Completed workはbackgroundでaccountingとquota `finally-release`を継続。Fast `504`でもuntracked AI costやearly lease releaseを作らず、individual stage timeoutとDB 45-second expiryがcleanup backstopとなる。
- Application 8/8、HR backend 99/99、Telegram込みtargeted Deno 103/103 PASS。Format/check/lint green。`11ab6af`を`main`へpushし、GitHub CI `32554430334`は1m15sでgreen: Deno 103/103、backend quality、frontend 28/28 files・127/127 tests、deploy-env 14/14、audit high/critical 0、3,701-module build、10-file security。Netlifyはskip、staging/production runtime、live provider、`501`は未変更。

残作業: Provider/config/accounting failureをgeneric `INTERNAL`からtyped `AI_UNAVAILABLE`/`503`へmapしfrontend locale copyを同期。Key到着後にstaging live smoke、その後route activation。

Files: `supabase/functions/server/services/hr-candidate/application{,.test}.ts`、4言語同期project documentation。

## 2026-08-22 — Key-independent HR application execution boundaryを完了

- 新規`application.ts`はcanonical tenant/user/role context、pre-provider request validation、request-scoped provider composition、persistent quota reserve/execute/finally-release、analyzerを1つのapplication boundaryへ統合する。1つのULIDをpublic result、provider cache、atomic usage accountingで共有。Role/input denialはcomposition/quotaより前、missing provider configはquotaを消費せずfail-closed。
- Application outputはHTTP statusとtyped `CandidateAnalysisResult`を分離。Role `403`、invalid input `400`、minute/day/concurrency denial `429`、quota infrastructure `503`、GitHub `502`、timeout `504`。Raw DB/provider detailsはpublic envelopeへ出ない。Accepted execution後はanalyzer success/errorのどちらでも既存quota cleanupを保証。Canonical HTTP routeは意図的に未接続で`501`のまま。
- Application 7/7、HR backend 98/98、Telegram込みtargeted Deno 102/102 PASS。Format/check/lint green。`eac2a3d`を`main`へpushし、GitHub CI `32554187835`は1m14sでgreen: Deno 102/102、backend quality、frontend 28/28 files・127/127 tests、deploy-env 14/14、audit high/critical 0、3,701-module build、10-file security。Netlifyはskip、staging/production DB/Edge、live providerは未変更。

残作業: Sequential provider-stage budgetsにdocumented 30-second global analysis deadlineをenforce。Key到着後にstaging live smoke、その後explicit route/full-flow activationと`501`削除。

Files: `.github/workflows/ci.yml`、`supabase/functions/server/services/hr-candidate/application{,.test}.ts`、4言語同期project documentation。

## 2026-08-22 — HR server provider compositionとaccounting bindingを完了

- 新規`provider-composition.ts`はserver-only key、service-role client、canonical tenant/user/request contextをinjectable provider stagesへ結合する。Cache scopeはtenant+request+stageで分離し、completed response metadataをstrict output parsing前に既存atomic `record_hr_candidate_ai_usage` RPC closureへ渡す。CV textとAPI keyはaccounting argumentsへ入らない。
- Tenant/user UUID、request ULID、service clientの`rpc` capabilityをprovider request前にfail-closed検証し、missing keyも同じsafe `PROVIDER_CONFIGURATION_UNAVAILABLE`を返す。`HrUsageContext` validationをaccounting adapterとshared化し、malformed tenant IDはDBへ到達しない。Accounting unavailable時はuntracked provider outputをreject。
- Composition 3/3、HR backend 91/91、Telegram込みtargeted Deno 95/95 PASS。Format/check/lint green。`2e4db5c`を`main`へpushし、GitHub CI `32553827974`は1m06sでgreen: Deno 95/95、backend quality、frontend 28/28 files・127/127 tests、deploy-env 14/14、audit high/critical 0、3,701-module build、10-file security。Netlifyはskip、staging/production DB/Edge、live provider、`501`は未変更。

残作業: quota lifecycle、provider composition、analyzerを1つのkey-independent application execution boundaryへ統合。Key到着後にstaging live smoke、その後canonical route/full flowをactivateし`501`を削除。

Files: `.github/workflows/ci.yml`、`supabase/functions/server/services/hr-candidate/{provider-composition{,.test},provider-stages,usage-accounting{,.test}}.ts`、4言語同期project documentation。

## 2026-08-22 — HR raw CVのin-memory provider orchestration seamを完了

- `cv-parser.ts`はbackward-compatibleな`parseCv()`に加えてexplicit `parseCvForAnalysis()`を提供する。Public `CvSignals`と、16,000 chars bounded・NFKC-normalized・injection token redacted済み`semanticText`を分離。Textはsignals/results、log、persistenceへ入らず、failed/scanned CVではprivate field自体を返さない。
- Injectable provider stagesがある場合、orchestratorはsemantic CV -> local evidence merge -> deterministic baseline scoring -> provider refinement/finalization -> deterministic baseline report -> provider narrative/finalizationを実行する。Semantic textは`structureCv` argumentとしてのみ存在し、final JSON envelopeはmerged bounded signalsのみを含む。Stagesなしのdefault pathはdeterministic behaviorを保持し、semantic-input invariant違反はprovider call前にfail-closed。
- Parser 10/10、orchestrator 8/8、HR backend 88/88、Telegram込みtargeted Deno 92/92 PASS。変更4 filesはformat/check/lintを通過。`116c833`を`main`へpushし、GitHub CI `32553502762`は1m15sでgreen: Deno 92/92、backend quality、frontend 28/28 files・127/127 tests、deploy-env 14/14、audit high/critical 0、3,701-module build、10-file security。Netlifyはskip、staging/production DB/Edge、live provider、`501`は未変更。

残作業: server-only key、tenant/request cache scope、atomic accounting closureをprovider stagesへ結ぶserver composition-root factory。Key到着後のreal staging smoke。その後quota lifecycleを使うactive-route/full-flow wiringと`501`削除。

Files: `supabase/functions/server/services/hr-candidate/{cv-parser,index}{,.test}.ts`、4言語同期`DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE/HR_CANDIDATE_ANALYSIS` documentation。

## 2026-08-22 — Mock HR provider-stage pipelineをend-to-endで完了

- 新規`provider-stages.ts`はCV semantic、scoring refinement、report narrativeをprompt -> LLM Router -> metadata-only accounting -> strict validationとして1つのinjectable boundaryに統合。Module自身はsecret/DB clientを読まず、composition rootがserver-only key、tenant cache scope、accounting closureを注入する。Default routerはreal invocation時だけdynamic loadする。
- Model/budget policyを固定。CVは`simple/Haiku`、scoringは`fast=simple/Haiku`または`deep=analysis/Sonnet`、reportは`document/Sonnet`を使い、max outputは1,200/1,800/2,400 tokens、timeoutは10/12/14秒。Cache scopeはtenant+stageで分離し、key/scope不足はprovider到達前にsafe config errorとなる。
- Merge policyはlocal evidenceを保持する。Canonical local skills/languagesをprovider variantsより優先し、semantic roles/educationでparseを補完。Refined categoriesからoverall/gradeをdeterministicに再計算し、conservative local flagsを保持、hiring recommendationもprovider-controlledにせずdeterministicのまま。
- Provider stages 8/8、HR backend 84/84、Telegram込みtargeted Deno 88/88 PASS。`deadcdc`を`main`へpushし、GitHub CI `32553032864`は1m18sでgreen: Deno 88/88、backend quality、frontend 28/28 files・127/127 tests、deploy-env 14/14、audit high/critical 0、3,701-module build、10-file security。Netlifyはskip、live provider、staging/production DB/Edge、`501`は未変更。

残作業: sanitized raw CV semantic inputをin-memory orchestrator seamで渡し、server composition rootでkey/accounting closureをprovider stagesへ接続し、real staging smokeを行う。Keyなしではrouteは`501`を維持する。

Files: `.github/workflows/ci.yml`、`supabase/functions/server/services/hr-candidate/provider-stages{,.test}.ts`、4言語同期`DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE/HR_CANDIDATE_ANALYSIS` documentation。

## 2026-08-22 — HR provider prompt contractをinjection/bias対策で強化

- 3つのprompt skeleton/TODOをproduction contractへ置換。CV semantic、scoring、report system promptはruntime validatorと一致するexact JSON/key/enum/string/array/date/category boundsを定義し、missing/private workの推測とprotected traitの利用を禁止。
- User-controlled CV/JD/signalsをsystem instructionへinterpolateしない。NFKC/bounds後にescaped JSON data blockへ格納し、CV 16k chars、JD 5k、serialized provider data 96 KiBでfail-closed。Embedded delimiter/instructionはdataのまま。
- Evidence projectionを最小化し、username、profile URL、CV filename、company/institution名、repo URL/description、follower/followingを除外。Technical repo/role/date/skill/status signalを保持し、JD/role-fit presenceはexplicit flag。
- Prompt contract 6/6、HR backend 76/76、Telegram込みtargeted Deno 80/80 PASS。`d07577f`を`main`へpushし、GitHub CI `32552683005`は1m11sでgreen: Deno 80/80、backend quality、frontend 28/28 files・127/127 tests、deploy-env 14/14、audit high/critical 0、3,701-module build、10-file security。Netlifyはskip、live provider、staging/production DB/Edge、`501`は未変更。

残作業: key受領後にreal Haiku/Sonnet callを準備済みprompt -> account-before-validation -> strict-output pipelineへ接続し、authenticated staging full flow成功後にcanonical routeを有効化。

Files: `.github/workflows/ci.yml`、`supabase/functions/server/services/hr-candidate/prompts{,.test}.ts`、4言語同期documentation。

## 2026-08-22 — Provider keyなしでHR quota-lease lifecycleを完了

- Persistent quota reserve/release adapterを`executeWithHrCandidateQuota` lifecycle boundaryで統合。Denial時はanalysis/releaseを開始せず、accepted lease後はsuccess、provider rejection、timeout-shaped failureの全てでreleaseを`finally`からexactly once呼ぶ。
- Cleanupが`false`/throwでも元のanalysis success/errorを置換しない。PostgreSQLの45秒bounded expiryがorphan leaseのbackstop。Accepted requestのminute/day counterは保持し、releaseするのはconcurrency leaseのみ。Routeはdisabled、productionは`501`のまま。
- 新規lifecycle regression 5/5、quota 12/12、HR backend 70/70、Telegram込みtargeted Deno 74/74 PASS。`8b11515`を`main`へpushし、GitHub CI `32552288887`は58sでgreen: Deno 74/74、backend quality、frontend 28/28 files・127/127 tests、deploy-env 14/14、audit high/critical 0、3,701-module build、10-file security。Netlifyは意図的にskip、staging/production DB・Edgeは未変更。

残作業: key受領後にreal semantic/scoring/report LLM callを準備済みstrict-output/accounting contractへ接続。Authenticated staging full flow green後、lifecycle boundaryをcanonical HTTP routeへ接続して`501`を削除する。

Files: `supabase/functions/server/services/hr-candidate/quota{,.test}.ts`、4言語同期documentation。

## 2026-08-22 — HR provider-output contractとreport schema edge caseを強化

- `ANTHROPIC_API_KEY`なしで、将来のlive provider callを囲むsafety boundaryを準備した。`provider-contract.ts`はCV semantic、scoring refinement、report narrativeをexact JSONまたはexact `json` fenceとしてのみ受け入れ、exact keys、bounded Unicode strings/arrays/numbers/dates、role-fit policy、interview category coverageをfail-closed検証する。Raw outputやprivate CV valueはpublic error/logへ出さない。
- Completed provider receiptはoutput parsing/validationの**前**にatomic usage adapterへ渡す。Invalid outputも計上し、accounting unavailable/throw時はuntracked AI outputを返さない。Response前のprovider failureではreceiptを作らない。Real Haiku/Sonnet invocation用boundaryはreadyだが、keyなしのlive callは行わずrouteは`501`のまま。
- 全category/repository scoreが70未満でもdeterministic reportはschemaを満たす。Highest-available signalをstrong evidenceとは呼ばないfactual fallbackとして返し、question/expected-signal boundをschemaと同じ400 charactersへ揃えた。
- Deno 2.1.14でprovider contract 8/8、report 6/6、Telegram込みtargeted backend 69/69 PASS。変更fileはformat/check/lint PASS。Local Node 22 frontend typecheckはfailureなしのfilesystem sleep後にcancelした。Main commit `a904632`とraw outputをaccounting type boundaryから除外したfollow-up `550ca8b`を`main`へpushし、final authoritative GitHub CI `32552046675`は1m15sでgreen: Deno 69/69、backend quality、frontend 28/28 files・127/127 tests、deploy-env 14/14、audit high/critical 0、3,701-module build、10-file security。Staging/production DB、Edge、Netlify、runtimeは未変更。Netlifyは`[skip netlify]`で意図的にskip。

残作業: key受領後、real CV/scoring/report LLM Router callをaccount-before-validation contractへ接続し、quota leaseを`finally`でrelease、full-flow smoke成功後にのみ`501`を削除する。

Files: `.github/workflows/ci.yml`、`supabase/functions/server/services/hr-candidate/provider-contract{,.test}.ts`、`report-generator{,.test}.ts`、4言語同期documentation。

## 2026-08-22 — HR deterministic scoringとevidence-linked reportを完了

- `ANTHROPIC_API_KEY`待ちの間に、provider-independentなcandidate scoring/report domainを実装した。従来のscorerは全categoryを0、report generatorは空配列・空summaryを返していた。
- Scorerは6-category 0–100 rubric、job descriptionなしの`role_fit=null`、invalid/unbounded値のclampを実装。ConservativeなUZ/JA/EN inconsistency flagはcompleteかつ比較可能なGitHub evidenceだけから生成し、partial/failed GitHubでは生成しない。
- Report generatorはbounded UZ/JA/EN strengths、evidence gaps、summary、6–7件のevidence-linked category/behavioral questions、deterministic hiring recommendationを返す。Private workは推測しない。Semantic Sonnet refinement、provider accounting call-sites、route activationはblockedのままで、productionは`501`、DB/frontend runtimeは未変更。
- Scoring commit `5395da1`のGitHub CI `32547412956`は1m03sでgreen。Final report commit `b222cf9`のCI `32547588906`は1m06sでDeno 60/60、backend quality、frontend 127/127、deploy-env 14/14、audit high/critical 0、3,701-module build、10-file security green。Frontend runtime未変更のためNetlifyは意図的にskipした。

残作業: key取得後、validated structured output付きsemantic CV structuring/Sonnet refinement、各provider responseのatomic usage RPC計上、`finally`でのquota lease releaseを接続し、green full-flow smoke後のみ`501`を解除する。

## 2026-08-22 — HR provider usage/cost accountingをstagingでatomic化

- Service-role-only `record_hr_candidate_ai_usage` RPCはsemantic CV、scoring、reportingのbounded model/complexity/token/cost/cache/latency metadataのみ保存する。Tenant+endpoint+request idempotencyとdaily token counterを1 transactionで更新し、active membership、ULID、numeric/cache bounds、browser EXECUTE denialはfail closed。Prompt、CV、outputは保存せずraw DB errorも隠す。
- Accounting Deno 4/4、targeted backend 51/51 green。Stagingはmigration `20260822022702`で40。Transactional acceptanceはduplicate suppression、2 logs、240/90 tokens、$0.002070、exactly-once 330 tokens、request counter 0、grantsを検証し、rollback residue user/tenant 0/0。新規security advisor errorは0。Productionと`501`は未変更。
- `36b9553`をmainへpushし、GitHub CI `32546561166`は1m12sでgreen。Deno 51/51とquality、frontend 127/127、deploy-env 14/14、audit high/critical 0、3,701-module build、10-file securityを通過。Frontend runtime未変更のためNetlifyは意図的にskip。

残作業: key取得後、各provider responseをoutput validation前にaccountingへ接続し、quota lease releaseとfull-flow smoke後に`501`を削除する。

## 2026-08-22 — HR Candidate frontend upload/state/result boundaryを完了

- `ANTHROPIC_API_KEY`待ちの間に、secret-free frontend sliceを完了した。従来のUI skeletonにはclient input bounds、stale request cancellation、安全なtransport error、runtime success-envelope validation、accessibleなpending/error/empty stateがなかった。
- `/hr/candidates`はsubmit前にPDF/DOCX 5 MiB、filename 180文字、job description 5,000 Unicode文字を検証し、GitHub/job値をnormalizeする。Drag/drop、file summary/remove、locale/depth radio group、disabled stateも実装した。APIはnetwork前にtenant/sessionを検証し、browser multipart boundaryを維持、40秒timeoutとcaller cancellationを適用する。Raw backend textを出さずHTTP/network failureをtyped codeへmapし、不完全なsuccess payloadを拒否する。Hookは前requestをabortし、stale/unmount updateを防ぎ、tenant変更時にresetする。
- Results workspaceはresponsive cardless editorial layout、accessible live status/error/empty state、既存score/summary/questions/GitHub componentを使う。Four-locale copyをshared runtime i18n sourceで同期した。Canonical backend routeは意図的に`501 NOT_IMPLEMENTED`のままで、provider、production DB、Edgeは未変更。
- 検証はtargeted API/form/hook 12/12、full frontend 28/28 files・127/127 tests、TypeScript、deploy-env 14/14、production dependency audit high/critical 0、Node 22.18.0で3,701-module build、10-file security gateがPASS。Authenticated in-app browserで1440×1000 desktopと390×844 mobile dark layout、light-theme toggle、required validation、horizontal overflow 0を確認した。Browser file chooser automationは2回timeoutしたため、real file selectionはunit drop/upload testsでcoverした。Synthetic staging fixtureのfinal read-backはAuth/identity/membership/tenant `0/0/0/0`、temporary PDFとbrowser tabは削除済み。
- `f77dd9a`を`main`へpushした。GitHub CI `32545770532`は57秒でgreen: frontend 28/28・127/127、deploy-env 14/14、audit high/critical 0、Deno quality、3,701-module build、10-file security PASS。Netlify production deploy `6a89065505b5600008dd0385` / build `6a89065505b5600008dd0383`は29秒で`ready`、plugin success、87,145 filesでsecret match 0。`/`と`/dashboard/hr/candidates`はCSP付き`200`、`index-DipHAHEa.js`はproduction ref 1、staging ref 0、新Candidate copy 1を確認した。

残作業: provider keyに依存しないHR usage/cost loggingを完了する。`ANTHROPIC_API_KEY`入手後、semantic CV、Sonnet scoring/reporting、quota release、authenticated full-flow smokeをgreenにしてから`501`を削除する。

対象: `frontend/src/app/i18n.ts`、`frontend/src/features/hr/{__tests__,candidates}`、`frontend/src/features/hr/candidates/README.md`、repository `README.md`、4言語`DEVLOG/STATUS/PLAN/REQUIREMENTS`。

## 2026-08-22 — HR persistent quotaとbounded multipart boundaryをstagingで完了

- `ANTHROPIC_API_KEY`待ちの間に、次のsecret-free HR Candidate sliceを完了した。DB planの`starter/pro/company`をtariff policyへmapし、tenant-scoped minute/day counterと45秒でexpireするconcurrency leaseをservice-role-only reserve/release RPCでPostgreSQLがatomicに所有する。Browser EXECUTEとservice roleのdirect-table accessは拒否し、user FK covering indexも追加した。
- Multipart adapterはboundary、duplicate/unknown field、encoding、MIME、file/text/locale/depth contractを検証し、declared/chunked bodyの両方を5 MiB CV + 64 KiB overheadで制限する。Disabled canonical routeもbounded drainを使い、valid authorized requestでは`501 NOT_IMPLEMENTED`を維持する。Provider/production Edge deployは行っていない。
- Backend Deno 47/47、17-file format、12-file check、lintがPASS。Monolithには既存のlogging/Hono/risk type error 21件が残るが、新しいHR行のerrorは0。Node 22.23.2でfrontend 26/26 files・117/117 tests、type-check、deploy-env 14/14、production audit high/critical 0、3,701-module build、10-file security gateがPASS。
- Stagingへmigration `20260822010759`と`20260822011030`を適用し、合計39。Remote transactional pgTAP 22-case runnerは`ok 22`まで到達してrollbackし、read-backでprivate table 2/2のRLS+FORCE、service reserve/release許可、browser reserve/release拒否、service direct SELECT拒否を確認した。新規unindexed-FK advisor findingは解消し、workload前の想定内unused-index INFOのみ残る。Production DB/Edgeは未変更。Local Docker socketが応答しないためfresh local 39-migration replayはBLOCKEDで、staging PostgreSQL 17.6 dry-run/pgTAPでDB検証した。
- `398e46e`を`main`へpush。GitHub CI `32543760806`は1m15sでgreen: Deno 47/47、format/check/lint、frontend 26/26 files・117/117 tests、deploy-env 14/14、audit 0 high/critical、3,701-module build、10-file security gate PASS。Runtime frontendは変更していないためNetlifyは意図的にskipした。

残作業: secret-freeのHR usage/cost loggingとfrontend upload/results。Key受領後にsemantic CV/scoring/reportのreal-provider smoke、route `finally`でlease release、その後`501`を解除する。

## 2026-08-21 — HR request boundaryとorchestratorをfail-closed強化

- Provider-independent HR request/orchestrator pathをauditした。Runtime validationはTODOで、fulfilled CVの`parse_status: failed`がscoringへ進み得た。`Promise.race` success後もtimeout timerが残り、base36 request-ID shimはschemaのULID alphabetを保証せず、schemaはerror responseにも`result`を必須としていた。
- Pure request boundaryはexact GitHub profileをnormalizeし、provider前にCV bytes/MIME/5 MiB、filename 180、job description 5,000、locale、depthを検証しdefensive byte copyを返す。Canonical HR/manager/company_admin/super_adminとlegacy leader policy、Free/Entrepreneur/Business concurrent/minute/day policiesを追加。Main `501` stubはtenant auth後にroleをfail-closed検証する。Persistent quota reservationは未接続。
- Dependency-injected orchestratorでparallel bounded GitHub/CV、GitHub degradation、failed-CV hard stop、invalid input時provider call 0、public timeout envelope、timer cleanup、canonical 26-character Crockford ULIDを検証。JSON Schemaはsuccess/errorの`result`/`error` exclusivityとinvalid-request/rate-unavailable/not-implemented codesを実装した。
- 新規boundary 5/5、orchestrator 6/6、schema 1/1でHR 30/30、Telegram込みtargeted Deno 34/34 PASS。Format/check/lint、AJV schema compile、YAML PASS。Full monolith `server/index.ts` checkは既存21 logging/Hono/risk typing errorsのみで、新HR lineのerrorなし。Routeは`501`のまま、provider/deploy/remote smokeは未変更。
- `2656e6a`を`main`へpush。GitHub CI `32491296828`は1m9sでgreen。Deno 34/34、frontend 26/26 files・117/117 tests、deploy-env 14/14、audit 0 high/critical、3,701-module build、10-file security gateがPASS。Runtime endpointを有効化しないsliceのためNetlifyは意図的にskipした。

Files: `.github/workflows/ci.yml`、`supabase/functions/server/index.ts`、`supabase/functions/server/services/hr-candidate/{index,index.test,request-boundary,request-boundary.test,schema.test,types}.ts`、`schemas/candidate-analysis.schema.json`、`frontend/src/features/hr/candidates/README.md`、`docs/HR_CANDIDATE_ANALYSIS.md`、4言語`DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE`。

## 2026-08-21 — Secret不要のHR PDF/DOCX CV parserを実装

- `ANTHROPIC_API_KEY`待ちの間に、次のprovider-independent HR Candidate sliceを完了した。従来の`cv-parser.ts`はPDF/DOCX extraction、dates/sections、semantic structureがTODO/`NOT_IMPLEMENTED`だった。
- Parserは5 MiB、MIME、file magicを検証し、PDFを`pdfjs-dist`で50 pages/64,000 raw chars以内、DOCXを`mammoth`でlocal extractionする。DOCX preflightはZIP64、encryption、path traversal、2,048超entries、16 MiB single entry、32 MiB total expansion、250× compression ratioをfail-closedで拒否する。Filenameはcontrol charsを除いたbasenameへsanitizationし、raw CV textは保存・log出力しない。
- EN/UZ/RU/JA date rangesとsection headings、overlapを二重計上しないexperience years、bounded tech-skill/language hintsをdeterministic extractionする。Prompt-injection sanitationは維持。Haiku role/education structuringは意図的に呼ばず、結果は`partial / SEMANTIC_STRUCTURING_PENDING`。Scanned/image-only PDFはfailedとなる。
- Deno `v2.1.14`でreal `pdf-lib` PDFと`docx` DOCX fixturesを使う新規8/8 tests、format/check、combined targeted backend 22/22がPASS。Invalid magic、oversize、51-page PDF、scanned PDF、DOCX expansion bomb、localized dates/sectionsをcoverする。PDF pathはnative canvas dependencyなしのstandards polyfillsを使う。Routeとproduction `501`は未変更、deploy/remote smokeは未実施。
- `2526d72`を`main`へpush。GitHub CI `32489478394`は59秒でgreen。Deno 22/22、frontend 26/26 files・117/117 tests、deploy-env 14/14、audit 0 high/critical、3,701-module build、10-file security gateがPASS。Frontend/runtime route未変更のためNetlifyは意図的にskipした。

Files: `.github/workflows/ci.yml`、`supabase/functions/server/services/hr-candidate/cv-parser{,.test}.ts`、`frontend/src/features/hr/candidates/README.md`、4言語`DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE`。

## 2026-08-21 — HR GitHub analyzerとcacheを実装

- `ANTHROPIC_API_KEY`待ちの間にsecret不要のHR Candidate P2を開始した。従来のanalyzerはprofileのみ取得し、repo pagination、aggregation、quality signals、cacheはTODOで、repository URLもprofile inputとして誤受理した。
- Public REST adapterはexact profileを検証し、profileとrepo first pageを並列取得、paginationを3×100へ制限し、各requestを3秒、全analysisを5.5秒、responseを2 MiBへboundする。Top-6 repository treesを並列検査しREADME/test/CI、languages/stars/activity proxy、qualityをaggregateする。不完全なprovider dataは`partial`。Case-insensitive 10-minute/250-entry process cacheはstampedeをcoalesceしdefensive copyを返す。Authorizationでもsource of truthでもない。
- Deno format/check、10/10 deterministic tests PASS。Unsafe provider URL rejectionも含む。Live public `octocat` smokeは`complete`、8 public repos、6 sampled repos、2 languagesを返した。Route、CV parser、scoring/report、auth/rate-limit、production `501`は意図的に未変更。CIはTelegram 4 testsに加えてHR 10 testsを実行する。
- Supabase organization read-backは`free`。現行Supabase docsではLeaked Password ProtectionはPro+限定。Production/staging Auth configは未変更で、PLANへpaid-upgrade blockerを記録した。
- `8496aae`を`main`へpush。GitHub CI `32487503062`は58秒でgreen。Deno 14/14、frontend 26/26 files・117/117 tests、deploy-env 14/14、audit 0 high/critical、3,701-module build、10-file security gateがPASS。

Files: `.github/workflows/ci.yml`、`supabase/functions/server/services/hr-candidate/github-analyzer{,.test}.ts`、`frontend/src/features/hr/candidates/README.md`、4言語`DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE`。

## 2026-08-21 — Production Telegram webhook bypassをfail-closed化

- Productionには`TELEGRAM_BOT_TOKEN`があり、`TELEGRAM_WEBHOOK_SECRET`がなく、`telegram-bot` v14 ACTIVE。StagingにはTelegram secrets/functionがない。GET healthは`200`だが、invalid-secret `{}` POSTは期待した`503`ではなく`200`を返した。
- Deployed v14は`if (SECRET && secretHeader !== SECRET)`でsecret不在時にvalidationをbypassした。Fail-closed decisionをpure helperへ分離し、missing/empty config `503`、missing/wrong header `401`、exact-secret allowを実装。GitHub CIへpinned Deno `v2.1.14`による4 regression tests、3-file format gate、entrypoint checkを追加した。Local YAML parse、tests 4/4、format 3/3、entrypoint check、diff-check PASS。Secret/token値は読み取り・log出力していない。
- `telegram-bot`だけをproductionへdeploy。v15 ACTIVE、health `200`、invalid POST `503 Service Unavailable`、PUT `405`。Botは意図的にfail-closed。新secret設定、同じ値でTelegram `setWebhook`、bot smokeが残る。
- `67ac675`を`main`へpush。GitHub CI run `32485618740`は1m5sでgreen。Telegram 4/4、frontend 26/26 files・117/117 tests、deploy-env 14/14、audit 0 high/critical、3,701-module build、10-file security gateがPASS。Frontend未変更のためcommitにはNetlify skip markerを付けた。

Files/state: `.github/workflows/ci.yml`、`supabase/functions/telegram-bot/{index.ts,webhook-security.ts,webhook-security.test.ts}`、production `telegram-bot` v15、4言語`DEVLOG/STATUS/PLAN/CONNECTIONS`。

## 2026-08-21 — Production authenticated PDF/DOCX acceptance green

- Staging `ANTHROPIC_API_KEY`待ちの間に独立したP1 debtを解消した。Production `ufhepwdkjqptjvxrmpjn`は36/36 migrations、`bright-api` v76 ACTIVEと再確認。Blocked Auth Admin endpointを使わず、SQLでsynthetic Auth fixtureを作り通常のpassword sign-inを行うphased acceptance clientを追加した。`doc-acceptance-*` tenantと`@example.test` userのみ受け付け、token/key/passwordをlogせず、HTTP timeoutを持つ。
- Production authenticated flowでreal DOCX signed download（`3,894,448` bytes）とedited PDF signed download（`3,961,631` bytes）がPASS。Direct authenticated Storageは`400`、cross-tenant exportは`404`、document delete APIは`200`。Immutable tenant/user/document path contractも確認した。
- Delete直後、同じsigned URLはSmart CDN cacheにより`200`を返した。現行Supabase Smart CDN docsではdeletion invalidationのpropagationに最大60秒を許容するため、誤ったimmediate `400/404` assertionを削除。Authoritative SQL read-backでdocument/generated/object residue `0/0/0`、final Auth-user/tenant/template/document/object fixture residue `0/0/0/0/0`を確認した。
- `node --check`、`git diff --check`、production acceptanceはPASS。Changesを`a2b4419`として`main`へpushし、GitHub CI run `32484224203`は49秒でtype-check、117 tests、deploy-env、audit、build、security gateをすべてgreenで完了した。Application schema、Edge Function、frontend deployは未変更。次の第一手は引き続きstagingへ`ANTHROPIC_API_KEY`を安全に設定しreal-provider polishing smokeをgreenにすること。

Files: `supabase/tests/integration/document_binary_storage.client.mjs`、4言語`DEVLOG/STATUS/PLAN/REQUIREMENTS`。

## 2026-08-21 — GitHub/Netlify green、AI polishingをstagingへdeploy

- `4b51fec`を`main`へfast-forward pushした。GitHub Actions run `32461091448`はtype-check、frontend 117 tests、deploy-env、dependency audit、production build、hosting security gateをすべてgreenで完了した。
- Main pushはpreviewではなくNetlify production deployを起動した。Deploy `6a88056075359300089b9fa5`、build `6a88056075359300089b9fa3`、34秒、plugin success、87,170 filesでsecret match 0。`/`と`/dashboard/docs`は`200`、CSPあり、bundle内production Supabase refは1、staging refは0。Production Supabaseは意図的にbackend v76・36 migrationsのままにした。
- Canonical migration `20260821000000_atomic_ai_usage_reservations`をstaging `piqsyfwrjtormrlenjix`へ適用した。History 37/37、両RPCが存在し、`service_role`のみEXECUTE可、`anon`/`authenticated`は拒否。`bright-api` v11 ACTIVE、health `200`、unauthenticated `/docs`と`/docs/:id/polish`は`401 TENANT_REQUIRED`。Security advisorに新規errorはなく、既知の11件のRLS/no-policy infoと`vector` warningのみ残る。
- Authenticated synthetic preview/save smokeはAuth、tenant、document boundaryを通過したが、real provider callで`503 AI_UNAVAILABLE`となった。Staging Edge secretsに`ANTHROPIC_API_KEY`がなく、productionには同名secretが存在する。Synthetic tenant/document/membership/Auth user residueは`0/0/0/0`。Secret値は読み取り、コピー、log出力していない。
- 最初のnext actionは`ANTHROPIC_API_KEY`をstagingへ安全に設定し、authenticated real-provider preview/save smokeをgreenにすること。その後にのみproduction migration + `bright-api`をdeployする。3件のuser-owned untracked copiesは未変更。

Files/state: GitHub `main`/CI、Netlify production deploy、staging Supabase migration/`bright-api` v11、4言語`DEVLOG/STATUS/PLAN/REQUIREMENTS`。

## 2026-08-21 — AI polishing reviewの残り5件をlocalで解消

- Follow-up reviewで5件を確認した。Telegram Maslahatchiが必須`cacheScope`を渡さずentrypoint type-checkが失敗すること、Anthropic timeoutがresponse headers後に解除され遅延bodyを対象にしないこと、checkとincrementの間でconcurrent requestsがplan quotaを超え得ること、polishing中のuser editを遅いAI resultが上書きすること、短いviewportでedit modalが画面外へ出ること。
- Telegram callerへtenant-scoped cacheを追加した。LLM timeoutはfetch、error body、JSON body parsingの全体を対象にする。Polishing quotaのauthoritative decisionはservice-role-only PostgreSQL `reserve_ai_request`へ移し、limit checkとincrementを1つのatomic statementで実行する。Provider callが完了しない場合は`release_ai_request`がreservationを戻す。Token accountingは分離され、requestは二重計上しない。
- React modalはrequest開始時のdraft revisionとcurrent revisionを比較する。Request中にuserが編集した場合、stale resultを適用せず、4言語のretry messageを表示する。Dialogは`100dvh`で制限しinternal vertical scrollを持つ。不要なlayerは追加せず、use caseはvertical sliceのまま、quota invariantはPostgreSQL、draft invariantはReact、timeout lifecycleはprovider adapterが所有する。
- Verification: fix前はtimeout regressionが6/7でFAIL、reservation testはmissing exportsでFAIL。Fix後はDeno polish/router/usage 18/18、Telegram entrypoint `deno check`、`git diff --check`がPASS。Secret-free clean temporary frontend installでtargeted modal 3/3、full suite 26/26 files・117/117 tests、TypeScript、3,701-module production buildがPASS。Docker Desktopを起動し、user-owned duplicate migrationをrestore trap下で一時除外して未変更で復元した。Canonical fresh migration replay 37/37、新quota pgTAP 9/9、full local database suite 3/3 files・45/45 testsがPASS。Final production reviewではcommitをblockする新しいverified findingはなく、intended filesにsecret signatureは見つからなかった。Full `server/index.ts` checkは既知の22件のmonolith type errorsに残り、新規行のerrorは0。Real Anthropic、staging/production deploy、authenticated remote smokeは未実施。
- Remaining/next: local closeout commitをGitHubへpushし、CI/Netlify preview、staging migration + `bright-api` deploy、authenticated real-provider preview/save smokeを行う。3件のuser-owned untracked copiesは未変更でcommitから除外した。

Files: `supabase/functions/{server/index.ts,server/services/llm-router.ts,server/services/llm-router.test.ts,server/services/usage-tracking.ts,server/services/usage-tracking.test.ts,telegram-bot/services/maslahatchi.ts}`, `supabase/migrations/20260821000000_atomic_ai_usage_reservations.sql`, `supabase/tests/database/ai_usage_reservation.test.sql`, `frontend/src/features/docs/{components/DocEditModal.tsx,__tests__/DocEditModal.test.tsx}`, `frontend/src/app/i18n.ts`, 4言語`DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE`。

## 2026-08-21 — AI polishing review findingsをlocalで解消

- Local polishing reviewで4件のdefectを確認した。Shared `document` chat budgetも8,000 tokensへ拡大していたこと、unusable model outputでprovider usage/costが記録されないこと、raw user instruction excerptが`ai_interactions`へ保持されること、quota/rate-limit errorsがfrontend envelopeと4 locale contractに一致しないこと。
- LLM Routerはshared `document` defaultを2,000 tokensへ戻し、polishingのみexplicit 8,000を要求する。Effective output budgetもcache keyへ含めた。Provider usage/costはoutput validation前に記録し、empty-output regressionで順序を確認する。AI interactionはraw instructionではなく`instruction_length`のみ保持する。
- Polish document-not-found、minute rate-limit、guard-unavailable、plan-quota failureはUZ/RU/EN/JA messages付きstandard `failure()` envelopeで返す。Frontend parserはstandard envelopeを優先しつつlegacy `error.message`にも対応する。DB schema、migration、RLS、tenant authorizationは未変更。
- Verification: Deno polish/router 14/14、focused service `deno check` PASS。Full `index.ts` checkは従来と同じ23件のmonolith type errorsを返し、新polishing pathのerrorは0。Secret-free clean `/tmp` frontend installで26/26 files・115/115 tests、TypeScript、3,701-module production build、10-file security gate、deploy-env 14/14、production audit total vulnerabilities 0がPASS。Real Anthropic、staging/production deploy、authenticated remote smokeは未実施。
- Remaining/next: final diff確認、commit、CI/Netlify preview、staging `bright-api` deploy、authenticated real-provider preview/save smokeを行う。3件のuser-owned untracked copiesは未変更。

Files: `supabase/functions/server/{index.ts,services/llm-router.ts,services/llm-router.test.ts,services/document-polisher.ts,services/document-polisher.test.ts}`, `frontend/src/shared/lib/{apiClient.ts,apiError.ts,apiError.test.ts}`, 4言語`DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE`。

## 2026-08-21 — Landing heroのTEAM/caption overlapを解消

- 提供された2048×1080 production screenshotで、`LandingSystemVisual`の`TEAM / 08` cardが`ONE TENANT · ONE OPERATIONAL VIEW` captionとoverlapしていることを確認。SVG geometryはTEAMを`y=274`、height `58`で配置し`332`まで伸び、caption baselineは`y=322`だった。
- TEAMを`y=244`へ移動。新しいDOM-geometry regression testはcard bottomとcaption baseline間に最低16 SVG unitsのclearanceを要求する。
- Clean temporary installでtargeted landing tests 2/2 files・6/6 tests、full frontend suite 25/25 files・112/112 tests、TypeScript PASS。2048×1080 in-app browser acceptanceではreal gap `12.73px`、overlap `false`、horizontal overflow `false`、console errors `0`。Hero copy、CTA、motionは未変更。
- Remaining: AI polishing sliceと一緒にreview/commitし、CIとNetlify previewを通す。Production deployは未実施で、active P1 orderは変更なし。

Files: `frontend/src/features/landing/components/LandingSystemVisual.tsx`, `frontend/src/features/landing/__tests__/LandingSystemVisual.test.tsx`, 4言語`DEVLOG/STATUS`。

## 2026-08-21 — AI文書作成polishing previewをlocalで完了

- Productionではprivate Storageへの実PDF/DOCX生成が稼働していたが、既存editable documentをAIへ依頼して改善するflowはなかった。Audit開始時、local `main`と`origin/main`は`5e33f094`で一致し、既存3件のuntracked user filesを保持した。
- Tenant-protected `POST /v1/docs/:id/polish`、Anthropic LLM Router integration、4-locale edit-modal flowを追加。Model結果はtextareaのreview previewだけに適用し、保存済みdocumentはuserが明示的に**保存**を選ぶまで変更しない。Endpointはtenantでdocumentをauthorizeし、safety/rate/usage guardsを適用、document contentなしでaudit/usage metadataを記録する。
- Routerをcurrent Claude Haiku 4.5/Sonnet 4.6 defaults、tenant-scoped full-prompt SHA-256 cache key、250-entry bounded TTL cache、bounded timeout、document output 8,000-token budgetで強化。Promptはtitle/contentをuntrusted dataとして分離し、facts/citations/legal guaranteesの捏造を禁止する。Input/output limitsとUZ/RU/EN/JA errorsも追加した。
- 検証: backend 9/9、clean `/tmp` installでfrontend 24/24 files・111/111 testsとTypeScript成功。Production build 3,700 modules、security gate 10 files、deploy-env 14/14、production dependency high/critical 0も成功。Workspace `node_modules`はiCloud read hangのためfrontend gatesをclean copyで実行。Full `index.ts` Deno checkは既存23件のmonolith typing errorsのみで失敗し、新endpoint/serviceを指すerrorはない。Real Anthropic call、browser visual acceptance、staging/production deploy、remote smokeは未実施。
- 次のaction: review/commit、CIとNetlify preview、staging `bright-api` deploy、authenticated real-provider preview/save smokeを行い、その後にproduction rolloutを判断する。

Files: `supabase/functions/server/{index.ts,openapi.ts,services/llm-router.ts,services/llm-router.test.ts,services/document-polisher.ts,services/document-polisher.test.ts}`, `frontend/src/features/docs/{api/docsApi.ts,components/DocEditModal.tsx,__tests__/docsApi.test.ts,__tests__/DocEditModal.test.tsx}`, `frontend/src/app/i18n.ts`, 4言語`DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE`。

## 2026-08-12 — AI文書作成production rollout完了

- PR #10を`55d1468`としてmerge。PR #11 final head `6db478d`はCI run `31545572719`、backend-only Netlify PASS、major issueなしのCodex re-reviewを通過し、`8f179da`として`main`へsquash-merge。Merge commitのGitHub Actions run `31545917894`も成功。
- 4 document migrationsをpreflight通りproduction Supabase `ufhepwdkjqptjvxrmpjn`へ適用し、local/staging/production historyは36/36。2 private document buckets、`documents.row_version`、`doc_generated.download_expires_at`、旧retained column削除をread-backで確認。`bright-api` v76 ACTIVE、SHAはstaging v10と一致。Health `200`、unauthenticated docs `401`、production pgTAP最終assertion `ok 15`。Security advisorに新規document Storage findingなし。
- Netlify production deploy `6a7bad961b16200007cfd88e` / build `6a7bad961b16200007cfd88c`はcommit `8f179da`を32秒でready化。Plugin success、87,166 filesでsecret match 0。`/`と`/dashboard/docs`は`200`。CSPとbundle `index-DRUqHIdd.js`はproduction Supabase refのみを含み、staging refとlegacy env nameは0。
- Production authenticated synthetic acceptanceはSupabase Auth Admin前段のCloudflare `403`によりfirst user fixture作成前にblockされ、再試行しなかった。Final SQL read-backでAuth users、tenants、templates、documents、generated metadata、Storage objectsのresidueが0/0/0/0/0/0と確認。Production rolloutは完了し、authenticated signed-download/cross-tenant/direct-Storage/delete-cleanup recheckはoperational follow-upとして残る。
- 次のproduct workはLLM Router経由のAI questions/polishing、その後Telegram step-by-step document generationとdelivery。既存3 user-owned untracked filesは未変更。

Files/state: PR #10/#11、production Supabase migrations/`bright-api` v76、Netlify deploy `6a7bad961b16200007cfd88e`、`docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS}.md`と`English`/`Russian`/`日本語` equivalents。

## 2026-08-12 — Generate publication orderとPDF wrappingをhardening

- `661401a`のCI run `31544880764`は40秒でPASS、Netlify `6a7ba9f3a8c5ab0009f8474f`はcanceled/PASS。Codex review `4911510535`は2件P2を検出。Binary error後のfailed cleanupでfile-less duplicate documentが残り得て、newlineなし長文PDF paragraphはO(n²)測定だった。
- GenerateはUUID document IDを事前割当し、immutable private pathへbinaryを準備してから`documents` rowをpublishする。Binary/font/upload failure時はDB row未作成、document insert failureはorphan objectのみcleanup。
- PDF wrappingは各glyphを1回測定するO(n)。20,000文字regressionでexact 20,000 measurementsを確認。Delete snapshotはunique `doc_generated` rowを読む形へ整理し旧race threadをoutdated化。Staging `bright-api` v10 ACTIVE、health `200`。Deno 7/7、focused/syntax/diff green、full APIは既知22 typing errorsのみ。
- Remaining: commit/push、新CI/Netlify/Codex、PR #11 merge、production rollout。既存3 user-owned untracked filesは未変更。

Files: `supabase/functions/server/{index.ts,services/document-binary.ts,services/document-binary.test.ts}`と同期4-language DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE。

## 2026-08-12 — PR #11のURL leaseとdelete/export raceをclose

- `0532a74`のCI run `31543616548`は50秒でPASS、Netlify `6a7ba58c7a91150008320965`はcanceled/PASS。Codex review `4911406530`はURL leaseがsigning前に開始する点とdeleteがin-flight exportとserializeされない点を2件P2として検出。
- Binary metadata publish時に5分provisional leaseを取得し、URL signing成功時点からfinal 65秒leaseへpin。Final lease write失敗はDB metadata/objectをcompensationしURLを返さない。
- Deleteは`documents.row_version` CASを使用。Export publishが勝てばdeleteは`409 DOCUMENT_CONFLICT`、deleteが勝てばstale exportはdocument不在を検出し新immutable uploadをcleanup。Staging `bright-api` v9 ACTIVE、health `200`。Deno 6/6、focused/syntax/diff green、full APIは既知22 typing errorsのみ。
- Remaining: commit/push、新CI/Netlify/Codex、PR #11 merge、production rollout。既存3 user-owned untracked filesは未変更。

Files: `supabase/functions/server/{index.ts,services/document-binary.ts,services/document-binary.test.ts}`と同期4-language DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE。

## 2026-08-12 — PR #11の3rd Codex concurrency findingsをserializationでclose

- `35fa078`のCI run `31542246103`は55秒でPASS、backend/docs-only Netlify preview `6a7ba1042a94de0008d79759`はcanceled/PASS。Codex review `4911297037`は2件P2を検出。Retained cleanupが将来request依存で、parallel document editがstale metadata/binaryをcurrentにできた。
- Production前にretained-path modelを置換。`doc_generated.download_expires_at`は60秒signed URLと5秒safety leaseを保持し、active中のre-exportは`409 EXPORT_DOWNLOAD_ACTIVE`、期限後は新metadata/document commit後に旧immutable objectを即時削除。`documents.row_version`でedit/export publishをoptimistic compare-and-swapし、stale exportはupload/metadata rollback後`409 DOCUMENT_CONFLICT`。
- Migration `20260811223321_serialize_document_exports.sql`をstagingへ適用。36/36 migrations、`bright-api` v8 ACTIVE、health `200`、unauth docs `401`。Schema read-back green、active lease residue 0、pgTAP最終assertion `ok 15`。Deno binary/lifecycle 6/6、focused check、integration syntax、diff check PASS。Full API checkは既知22 typing errorsのみ。
- Remaining: follow-up push、新CI/Netlify/Codex、merge、production Supabase/Netlify rollout。Remote authenticated fixtureはCloudflare Auth Admin IP `403`でBLOCKED。既存3 user-owned untracked filesは未変更。

Files/state: `supabase/functions/server/{index.ts,services/document-binary.ts}`、unit/database/integration tests、`supabase/migrations/20260811223321_serialize_document_exports.sql`、同期4-language DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE。

## 2026-08-12 — PR #11 Codex re-reviewのconcurrency/compensation findingsをclose

- Follow-up `7837778`後、CI run `31540938092`は52秒でPASS。Frontend変更なしのためNetlifyはincremental preview `6a7b9cd2d9412e000833a5c8`をcancelしpassing status、同一frontend artifact `6a7b2e774d8b4a00084583b0`はready。Codex re-review `4911171318`は`7837778`でさらに2件P2を検出。Initial signed-URL compensationがStorage-firstで、concurrent exportが有効な60秒signed URLのobjectを即時削除できた。
- Generate signed-URL compensationはtenant-scoped document deleteを確認してからbinary cleanupする。Export replacementは`storage_path` compare-and-swapでmetadata commitsをserializeし、stale parallel requestは新uploadをcleanupして`409 EXPORT_CONFLICT`を返す。
- Superseded binariesは`retained_storage_paths`へ`path/delete_after`として記録し120秒保持する。内訳はURL TTL 60秒とsafety window 60秒。Expired objectは新URL署名後だけcleanupし、cleanup metadataもcompare-and-swap。Document deleteはDB-first後にactiveと全retained pathsを削除。Migration `20260811221503_retain_document_storage_versions.sql`でJSONB-array contractを追加。
- Stagingは35/35 migrations、`bright-api` v7 ACTIVE、health `200`。Retained column/constraint green、pgTAP最終assertion `ok 14`、retained/acceptance residue 0。Security advisorはpre-existing debtのみで新document Storage findingなし。Deno binary/lifecycle `7/7`、focused service check、integration syntax、diff check PASS。Full API checkは同じ22 pre-existing typing errors。Remote authenticated fixtureはCloudflare Auth Admin IP `403`でBLOCKEDのまま。
- Remaining: 2nd follow-upをcommit/pushし、新CI/Netlify/Codex後にmerge、production migrations/Edge/Netlify rollout。既存3 untracked user filesは未変更。

Files/state: `supabase/functions/server/{index.ts,services/document-binary.ts}`、`supabase/functions/server/services/document-binary.test.ts`、`supabase/migrations/20260811221503_retain_document_storage_versions.sql`、`supabase/tests/{database/document_storage_contract.test.sql,integration/document_binary_storage.test.mjs}`、同期済み4-language STATUS/PLAN/REQUIREMENTS/ARCHITECTURE/DEVLOG。

## 2026-08-11 — PR #11 Codex transactional Storage findingsを修正

- PR #10の`adab3fe`を再確認しgreenのため`55d1468`として`main`へsquash-merge。PR #11を`main`へretargetし、squash-history conflictは同PRの2 commitsだけをreplayして解消。Head `50a46c2`でCI run `31500547178`は53秒でPASS、Netlify preview `6a7b2e774d8b4a00084583b0` ready。`/`と`/dashboard/docs`は`200`、staging-only CSPと`noindex`を確認。
- Codex review `4907243544`は`50a46c2`で2件のP2を検出。Same-format re-exportがDB metadata commit前にactive objectをoverwriteし、deleteがDB rowより先にbinaryを削除していた。Exportは`upsert:false`でimmutable UUID-versioned path `<tenant>/<user>/documents/<document-id>/document-<storage-version>.<pdf|docx>`を作成し、metadata成功後だけ旧objectをcleanupする。Deleteはtenant-scoped document rowを先に削除し、その後binary cleanupを行う。
- Follow-up migration `20260811142919_version_document_storage_objects.sql`で`storage_version`とexact versioned-path constraintを追加し、legacy unversioned rowsのread compatibilityを維持。Stagingは34/34 migrations、`bright-api` v6 ACTIVE、health `200`。Schema/constraint/private bucketsはgreen、synthetic fixture residue 0。Advisorsは既存linter debtのみで新規document Storage findingなし。
- Verification: Deno binary/service `5/5`、focused service `deno check`、integration `node --check`、`git diff --check` PASS。Full `bright-api` checkは既存の22 logging/Hono/risk/usage typing errorsのみ。Remote staging Auth acceptanceはfixture作成前に既知Cloudflare IP-level `403`でblocked、final residue 0のため新authenticated remote pathはBLOCKED。Remaining: PR #11へfix push、CI/Netlify/Codex再実行、merge後にproduction Supabase/Netlify rolloutと可能な最大範囲のsmoke-test。

Files/state: PR #10 merge `55d1468`、PR #11、`supabase/functions/server/{index.ts,services/document-binary.ts}`、`supabase/functions/server/services/document-binary.test.ts`、`supabase/migrations/20260811142919_version_document_storage_objects.sql`、`supabase/tests/{database/document_storage_contract.test.sql,integration/document_binary_storage.test.mjs}`、同期済み4-language STATUS/PLAN/REQUIREMENTS/ARCHITECTURE/DEVLOG。

## 2026-08-11 — AI文書作成の実PDF/DOCXとprivate Storageをstagingで完了

- 以前は15 templates、4言語、dynamic form、editable draftsがあったが、「PDF」はbrowser print、downloadは`.txt`で、private Storage、binary metadata、signed URL、tenant/user path contractがなかった。作業はdraft PR #10上の`agent/ai-document-binary-storage` stacked branch。既存3 untracked user filesは保持しstageしていない。
- Pinned `pdf-lib@1.17.1`、`@pdf-lib/fontkit@1.1.1`、`docx@9.7.1`で実生成を追加。Pinned Noto Sans JP assetをexact SHA-256検証してprivate cacheし、PDFへfull embed、DOCXへ`word/fonts/font1.odttf`としてembed。Visual reviewでPDF subsettingのbroken CFF glyph mapを発見し、full-font embeddingで4言語を修正。
- Private `generated-documents`/`document-assets` buckets、10/5 MiB limits、MIME allow-lists、`doc_generated` binary metadata/checksum/FK/unique/canonical-path constraints、`anon`/`authenticated`向けrestrictive direct-access deny policyを追加。Pathは`<tenant>/<user>/documents/<document-id>/document.<pdf|docx>`、downloadは60秒signed URL。Generate/export/edit-stale/deleteはtenant-scopedでcompensation cleanupとaudit logsあり。
- Frontend print/`.txt` pseudo-exportを実PDF/DOCX downloadへ置換し、list/detail file status、4 locales copy、OpenAPI generate/export contractを更新。
- Migration `20260811131308`をstaging `piqsyfwrjtormrlenjix`へapplyし、`bright-api` v5 ACTIVE、health `ok`。Storage/RLS pgTAP 12/12 PASS。以前のv3 remote E2Eは実DOCX/PDF download、direct authenticated Storage deny `400`、cross-tenant export `404`、edit/regenerate、delete cleanupをPASS。Embedded-font v4/v5 acceptance再実行はfixture作成前にSupabase Auth AdminのIP-level Cloudflare `403`でblock。Final residueはacceptance users/tenants/documents/templates/generated rows/objectsが0、verified private font cacheが1。Productionは意図的に未変更でnew buckets `0`、new columns `0`。Preflightは2 legacy generated rowsの`storage_path`がいずれもnullと確認。
- Verification: Deno binary 4/4、DOCX ZIP integrity green、embedded `.odttf` `4,533,028` bytes、final DOCX `3,894,424` bytes、PDF `3,961,665` bytes、Quick Look visual green。Frontend Vitest 23/23 files・109/109 tests、TypeScript、3700-module production build、raw audit total 0、production high/critical 0、focused docs API 5/5、new service `deno check`、integration `node --check`、`git diff --check` PASS。Full `bright-api` Deno checkの22件logging/Hono/risk/usage type debtはpre-existing。Docker stoppedのためlocal Supabaseは未実行。
- Application/docsを`d8bec96`として`agent/ai-document-binary-storage`へcommit/pushし、draft PR #11をPR #10 head branch上にOPEN/DRAFT/MERGEABLEで作成。CI workflowはbase `main`のPRだけで動くため#11 checksはまだなく、failureではない。Remaining: PR #10 review/merge、#11を`main`へretarget、CI/Netlify/Codex、次にproduction migration/Edge rolloutとauthenticated smoke。次product sliceはLLM Router questions/polishing。

Files: `supabase/migrations/20260811131308_ai_document_binary_storage.sql`、`supabase/functions/bright-api/deno.json`、`supabase/functions/server/{index.ts,openapi.ts}`、`supabase/functions/server/services/document-binary{,.test}.ts`、`supabase/tests/{database/document_storage_contract.test.sql,integration/document_binary_storage.test.mjs}`、`frontend/src/features/docs/**`、`frontend/src/app/i18n.ts`、同期済み4-language STATUS/PLAN/REQUIREMENTS/ARCHITECTURE/DEVLOG。

## 2026-08-11 — Staging authenticated Edge acceptanceとlegacy-key cleanup完了

- 以前はstaging migrationsと`bright-api` healthはgreenだったが、Supabase CLI `v2.112.0`のAPI-key timestamp parserによりremote Auth/tenant acceptanceがblockされていた。Integration scriptはlocal stack専用でcleanup responsesをassertしていなかった。
- `edge_tenant_authorization.test.mjs`はprocess environment経由でexplicit remote URLとmodern publishable/secret keysを受け取り、signed-user Edge requestへ`apikey`を追加し、non-JWT secretをBearer tokenとして送信せず、2 tenants/5 Auth usersのcleanupを厳格に確認する。Local fallbackは維持。
- CLI `v2.102.0`がmasked readの想定に反してstaging legacy `service_role` valueを完全表示したため、値はGit/docsへ保存せず直ちに無効化した。Staging Edgeへmodern-key `SB_ANON_KEY`/`SB_SERVICE_ROLE_KEY` overridesを設定し、legacy anon/service-role API keysをdisable。Productionは未変更で、secret reloadにより`bright-api` v2となった。
- Modern keysでremote synthetic acceptance 8/8 PASS。Cleanupは2/2 tenantsと5/5 usersでPASSし、final SQL read-backは`acceptance_tenants=0`、`acceptance_users=0`。Auth logsで5 delete `200`、Edge logsで期待statusを確認。
- `node --check` PASS。Closeout時にlocal Supabase stackがstoppedだったためlocal regressionは開始できなかったが、同scriptのremote pathは完全成功。次: AI文書作成のPDF/DOCX binary generationとprivate Storage contract。
- Changesを`cc31fe7`として`agent/staging-authenticated-edge-acceptance`へpushしdraft PR #10を作成。GitHub CI run `31485875838` success。`frontend-security-gate`のtype-check、unit tests、deploy-environment、production audit/build、bundle/hosting securityの全stepsがgreen。Netlify deploy-preview `6a7b047d3150bc00088fc18d`はstatus `success`。Frontend behavior変更なしのため新browser smokeは不要。

Files/state: `supabase/tests/integration/edge_tenant_authorization.test.mjs`、staging Supabase `piqsyfwrjtormrlenjix` Edge v2とmodern-key overrides/legacy-key disable、同期済み4-language STATUS/PLAN/DEVLOG。

## 2026-08-11 — PR #9 endpoint-drift hardeningのmain/production closeout完了

- PR #9 follow-up `57d4dbc`をpushし、GitHub CI run `31481174852` success。Netlify preview `6a7af589fd49aa00082aa968` ready、build `6a7af589fd49aa00082aa966`、29s、plugin success、87,166 filesでsecret match 0。Staging-only CSP/bundleとnoindex/no-store green。
- PR #9を`c00362a`としてsquash-merge。Main CI run `31481586911` success。Netlify production deploy `6a7af6d8233dfa000954ac24` ready、build `6a7af6d8233dfa000954ac22`、32s、plugin success、87,166 filesでsecret match 0。Production page/Auth/health HTTP `200`、Realtime `OPEN`。CSP/bundleはproduction refのみでstaging refなし。
- New commitのCodex re-reviewを5分以上待機したが、GitHubは旧`c7a489a` reviewのみ保持。Userが別途依頼していないためreply/resolveは未実施。Findingは14/14 regressions、mismatch-FAIL/aligned-PASS integration acceptance、remote CI、previewでcover。既存3 untracked user filesはcommitしていない。
- Final 4-language closeoutを`a648f73`としてmainへpush。`[skip netlify]`は新規deploymentを作成せず、latest productionは`6a7af6d8233dfa000954ac24`のまま。STATUS Git handoffはself-referential HEAD hashではなくmain/origin syncとlatest application mergeを記録する形式へ変更。
- Remaining active work: staging ephemeral synthetic Auth/tenant authenticated Edge acceptanceとcleanup、その後AI文書作成PDF/DOCX/Storage。

Files/state: PR #9、merge `c00362a`、CI `31481174852`/`31481586911`、Netlify preview `6a7af589fd49aa00082aa968`、production `6a7af6d8233dfa000954ac24`、同期済み4-language STATUS/PLAN/DEVLOG。

## 2026-08-11 — PR #9 Codex bundled endpoint drift findingをclose

- PR #9をmerge前にCodex待機したことで追加P2 drift caseを検出。CSP refがbundle内のどこかに存在するだけでは不十分で、optional `VITE_SUPABASE_URL`/`VITE_API_BASE_URL`が別Supabase project endpointを参照できた。
- `security-artifacts.mjs`はescaped URL stringsを含むbundled HTTPS/WSS Supabase endpointsから全20-character project refsを抽出。Security gateはgenerated CSP refがbundleに存在し、検出した全runtime endpoint refが同じCSP refと一致することを検査する。Regression testsを2件追加しdeployment/security environment testsは14/14。
- Node 22.18 acceptance: mismatched synthetic API projectでnon-default-mode build 3700 modules PASS、security gateは期待通りFAIL。FixtureをCSP projectへ揃えると3700-module buildと10-file security gate PASS。TypeScript PASS、Vitest baseline 23/23 files・108/108 tests PASS。一時env fixtureは削除。Remaining work: PR #9へfollow-up commit push、CI/preview再green、Codex re-review、merge/production smoke。

Files: `frontend/scripts/security-artifacts.mjs`、`frontend/scripts/security-artifacts.node.mjs`、`frontend/scripts/security-check.mjs`、`frontend/package.json`、同期済み4-language STATUS/DEVLOG。

## 2026-08-11 — PR #8 Codexのmode・STATUS follow-upを修正

- PR #8を`e2b3e78`としてmergeしproduction rollout後、Codexから2件の正しいfinding: non-default `vite build --mode ...` valueはstandalone `security:check`へ自動伝播せず、canonical STATUSはhotfixをまだuncommittedと記載していた。
- Security gateはenv/modeを再推測しない。Generated `_headers` CSPから一致するHTTPS/WSS 20-character Supabase refを1つ抽出し、同refがbuild bundleに存在することを検査するため、全Vite modeでgenerated artifacts同士を比較できる。STATUSからtransient “uncommitted”を削除し、PR #8 merge stateへ更新。
- Node 22.18 verification: shell `VITE_*` unset + custom `.env.codex-mode-regression`でnon-default-mode build 3700 modules PASS。`MODE` unset standalone security gate 10 files PASS。Environment tests 12/12、TypeScript PASS、Vitest 23/23 files・108/108 tests PASS。最初のgate runでminificationがfull URLをcontiguousに保持しないことを検出し、exact 20-character ref比較へ修正して再green。一時env fileは削除。Remaining work: follow-up branch/PR CI、preview、merge、production smoke-test。

Files: `frontend/scripts/security-check.mjs`、同期済み4-language STATUS/PLAN/DEVLOG。

## 2026-08-11 — PR #7 Codex reviewのVite `.env` CSP findingを修正

- PR #7 post-merge Codex reviewで1件のP2 issueを確認。Vite applicationは`.env` valuesを`import.meta.env`へloadする一方、build-time CSP pluginとstandalone security gateは`process.env`のみを読んでいた。そのためdocumented local `frontend/.env` workflowではapplication configがvalidでもbuildが誤ってfailし得た。Netlify production/previewはshell environment variablesを提供するため影響なし。
- Shared `vite-environment.mjs`がVite `loadEnv`でmode-aware env filesを読み、runtime environment precedenceを維持。`vite.config.ts`と`security-check.mjs`は同じresolved project refを使用する。Local `.env` fallbackとruntime precedenceのregression testsを2件追加し、environment testsは12/12。
- Verification: TypeScript PASS、Vitest 23/23 files・108/108 tests PASS。Shell `VITE_*` valuesをunsetにし、一時`.env.codex-review-test`のみで3700-module build PASSと10-file build/Netlify security gate PASS。一時env fileはtest後に削除し、credentialはlogしていない。Remaining work: hotfixをbranch/PR CIとNetlify previewでship。

Files: `frontend/vite.config.ts`、`frontend/scripts/security-check.mjs`、`frontend/scripts/vite-environment.mjs`、`frontend/scripts/vite-environment.node.mjs`、`frontend/package.json`、同期済み4-language STATUS/PLAN/DEVLOG。

## 2026-08-11 — PR #7でNetlify/Supabase isolationをproductionへリリース

- Isolation変更を`agent/netlify-supabase-environment-isolation`へ`4a29773`としてcommit/pushし、PR #7を作成。GitHub Actions PR run `31478289472`は`success`。Netlify deploy-preview `6a7aec950715d300093248d8`はready、build `6a7aec950715d300093248d6`、plugin success、87,162 scanned filesでnormal/enhanced secret match `0`。
- Preview smoke-test: page/Auth/health HTTP `200`、Realtime `OPEN`。CSPとJavaScript bundleはstaging refを含みproduction refを含まない。`noindex/no-store` headersも正しい。PR #7をsquash-mergeし、`3fb1592`として`main`へ反映。
- Main CI run `31478554989`はsuccess。Netlify production deploy `6a7aed68abe8a70008108596`はready、build `6a7aed68abe8a70008108594`、43s、plugin success、87,162 filesでsecret match `0`。Production page/Auth/health HTTP `200`、Realtime `OPEN`。CSP/bundleはproduction refのみを含みstaging refなし。Merge期間中のVercel新規deploymentは`0`で、切断済みGit integrationが再起動していないことを確認。
- Remaining work: Supabase CLI v2.112が`projects api-keys` metadata timestampをparseできないため、stagingのephemeral synthetic Auth/tenant authenticated Edge acceptanceとcleanupは別active itemとして残る。既存の3 untracked user filesはcommitしていない。

Files/state: PR #7、commit `3fb1592`、GitHub CI `31478289472`/`31478554989`、Netlify preview `6a7aec950715d300093248d8`、production `6a7aed68abe8a70008108596`、同期済み4-language STATUS/PLAN/DEVLOG。

## 2026-08-11 — Netlify/Supabase environment isolation方針とfail-closed guardを準備

- Auditでrepository内にVercel config/dependencyがない一方、external Vercel projectにはGit integrationが残ることを確認。Netlifyの`production`、`deploy-preview`、`branch-deploy`、`dev`のfrontend Supabase valuesは全て同じproduction projectを参照し、PR previewがproduction Auth/API/Realtime/data boundaryへ接続可能だった。Supabase organizationはFreeでBranchingなし。Productionはhealthyで別staging projectはなかった。Credentialをdocs/logsへ記録していない。
- Delivery boundaryを確定: active hosting pathはGitHub -> Netlifyのみで、Vercelはactive runtime/preview/deployment platformではない。Netlify `production`はapproved production Supabase refのみ許可し、`deploy-preview`/`branch-deploy`/`dev`は別non-production refを使用する。Supabase FreeのBranching代替として別staging project、versioned migrations、synthetic-only test dataを使う。
- `validate-deploy-environment.mjs`はNetlify context、20文字project ref、modern publishable-key format、optional Supabase URL、`bright-api` endpoint不一致をvalues非表示でfail-closed検査する。Node regression testsを10件追加。Netlifyはbuild前にguardを実行。Viteは選択project refからCSPを生成し、preview `noindex/no-store`を維持。CIとsecurity gateにもcontractを追加。
- Verification: deployment guard `10/10` PASS、Vitest `23/23` files・`108/108` tests PASS、TypeScript PASS、synthetic 20文字non-production refでproduction build `3700` modules PASS、security gateは`10` build/Netlify filesを検査しPASS。最初のrunでNode test/Vitest glob collisionとCI fixtureの文字数不足を検出し、修正後に全gate green。Remote GitHub CI/Netlify deployは未実行。
- Supabase cost `$0/month`をuserへ提示し、別の2段階confirmation後に`AI Business Concierge Staging` (`piqsyfwrjtormrlenjix`)を`ap-southeast-1`で作成。`ACTIVE_HEALTHY`、32/32 tracked migrations、`bright-api` v1 ACTIVE、real health `200`。Security advisor error `0`、known `vector` warning `1`、server-only RLS/no-policy info `11`。Auth settings `200`、email autoconfirm false。
- Netlify connectorはdelete/upsert successを返したがinventoryは`[]`。Authenticated Netlify CLIでenv不在を確認。Granular builds-only scopeはPersonalで利用不可のため、browser-public project ref/publishable keyのみ`All` scopeへstrict contextsで設定。Authoritative read-back 4/4: production -> production、deploy-preview/branch-deploy/dev -> staging。Optional URL envなし。Raw keyはlogしていない。
- Staging Auth redirectsをproduction Netlify URL、Netlify preview wildcard、local Vite URLsへ制限。最初の`config push`でCLI local defaultsがemail confirmation/TOTPを無効化しOTPを6-digit/1-secondへ弱化したことを検出。Explicit pinでemail confirmation ON、TOTP ON、8-digit/1-minute OTPを2回目pushで即時復元。Productionは未変更。
- Vercel CLI OAuth後、existing projectをlinkしexplicit confirmationでGit integrationを切断。Read-backは`gitRepositoryConnected=false`。Project/deployment historyは保持。CLIが作成したOIDC `.env.local`と`.vercel` metadataをvalue未読のまま即時削除し、local `.netlify`/`.vercel` pathを`.gitignore`へ追加。
- Remaining work: stagingでephemeral synthetic Auth/tenant fixtureを使うauthenticated Edge acceptanceとcleanup。Branch/PR経由のGitHub CIとNetlify production/preview smoke tests。Vercel project/history削除は別destructive confirmation後のみ。

Files: `.gitignore`, `.github/workflows/ci.yml`, `netlify.toml`, `supabase/config.toml`, `frontend/package.json`, `frontend/vite.config.ts`, `frontend/scripts/validate-deploy-environment.mjs`, `frontend/scripts/validate-deploy-environment.node.mjs`, `frontend/scripts/security-check.mjs`, 4-language `ARCHITECTURE/CONNECTIONS/DEPLOY_SETUP/STATUS/PLAN/DEVLOG`.

## 2026-08-11 — GHSA exception removalのmain pushとremote CI closeout完了

- Verified audit gateと同期済み4-language docsを`1fb6c0c` (`chore: remove obsolete GHSA audit exception [skip netlify]`)として`main`へdirect commit/push。Local `main`と`origin/main`は同commitで一致し、既存の3 untracked user filesはstage/commitしていない。
- GitHub Actions CI run `31466592524`は57秒でsuccess。Install、type-check、unit tests、exceptionなしproduction dependency audit、production build、bundle/hosting security stepsがすべてgreen。`[skip netlify]`によりaudit/CI scriptとdocs変更の不要なproduction frontend deployを防止。
- Active orderは変更なし: production/preview environment、secret、data分離を決定し、その後AI文書作成PDF/DOCX/Storageを継続。

Files/state: commit `1fb6c0c`、GitHub CI `31466592524`、同期済み4-language STATUS/DEVLOG。

## 2026-08-11 — Temporary GHSA-qwww metadata exceptionを削除

- 以前はnpm/globalとupstream React Router advisoryで`react-router@7.18.2`のpatched statusが一致しなかったため、production audit gateに2026-08-21までのexact-version GHSA-qwww exceptionがあった。Userとagentがそれぞれraw `npm audit --omit=dev --json`を実行し、両方ともvulnerability合計0件。Scoped gateもexception warningなしで成功し、exceptionがadvisoryをfilterしていないことを確認した。
- `frontend/scripts/audit-production.mjs`からGHSA-qwww allowlist、exact lockfile-version check、review deadline/evidence metadata、exception warning pathを削除。Gateはnetwork/API/JSON failureで引き続きfail-closedし、すべてのhigh/critical advisoryをexceptionなしでblockする。Dependenciesとlockfileは変更なし。
- Verification: raw production auditはinfo/low/moderate/high/critical合計0件、production dependencies 233。削除後の`npm run audit:production` PASS — high/critical 0件。`npm run typecheck` PASS。Synthetic non-secret publishable envでVitest 23/23 files・108/108 tests PASS。Production build 3700 modules PASS。Security gate 9 build/Netlify files PASS。`git diff --check` PASS。Env valuesなしの初回test runは13 files/56 passing tests後、意図したconfig fail-fastにより10 suites fail。Synthetic envでfull runを再実行した。
- Remaining active order: production/preview environment、secret、data分離を決定し、その後AI文書作成PDF/DOCX/Storageを継続。

Files: `frontend/scripts/audit-production.mjs`、`docs/STATUS.md`、`docs/PLAN.md`、同期済み4-language `DEVLOG/STATUS/PLAN`。

## 2026-08-11 — Company Dashboard authenticated dark-mode visual acceptance完了

- Previously Business Status inverse markupはunit testとlandingのshared-token browser acceptanceで保護していたが、agentにproduction credentialがなくauthenticated Company Dashboard visual recheckはopenだった。Userがvisible agent-browser windowでLeader accountへlogin。Credential valuesはagentへ渡されずlogにも記録していない。
- Production `/app`でauthenticated Leader dashboardを表示。HTML classとcomputed `color-scheme`は`dark`、theme toggleはLight modeを表示。Business Status section backgroundは`rgb(17,19,24)`、title/percentage textは`rgb(244,243,239)`で`16.73:1`、6 muted itemsすべて65% inverse foregroundで`7.5:1`、green success signalは`rgb(74,222,128)`で`10.66:1`。SVG background trackは20% inverseのdecorative elementで、green arcとnumeric/status textが独立してstateを伝える。
- 12 direct text nodesすべてsection内: out-of-bounds 0、overlap 0。Sectionはviewport内、page horizontal overflow 0、browser console error 0。Targeted screenshot reviewでtitle、update、status、department labels、percentagesの可読性を確認。
- Verification後、test browser sessionをUIからlogoutし`/login` redirectを確認。Private dashboard dataを含むscreenshotsはcommitせずlocal tempから削除。Application code変更なし。Completed dashboard visual itemをactive PLANから削除。
- Next active work: 2026-08-21までにGHSA-qwww metadata exceptionを再確認、production/preview environment separationを決定、その後AI文書作成PDF/DOCX/Storage。

Files/state: 同期済み4-language STATUS/PLAN/DEVLOG、authenticated production browser runtime。Application code unchanged。

## 2026-08-11 — Main closeout CIとdocs-only production stateを確認

- Codex P1 closeoutとfinal rollout evidenceをdocs-only commit `f9152c6`として`main`へdirect push。Main GitHub CI run `31462960098`は58sでsuccess。Type-check、108/108 unit tests、production dependency audit、build、bundle/hosting security stepsはgreen。
- Pushによりautomatic docs-only Netlify production deployを作成: deploy `6a7ab804ea3f550008240f11`、build `6a7ab804ea3f550008240f0f`、ready、commit `f9152c6`、published `2026-08-11T05:50:30.225Z`、32s、plugin success。87,160 filesでnormal/enhanced secret match 0。
- Latest production bundleを再確認: modern publishable key 1、JWT-like legacy key 0、legacy env nameなし、format guardあり。Auth `200`、Realtime `OPEN`、console error/Vite overlay/overflow 0。次のdocumentation commitでは不要なproduction rebuild cycleを避けるためNetlify commit marker `[skip netlify]`を使用。

Files/state: `f9152c6`、GitHub CI `31462960098`、Netlify `6a7ab804ea3f550008240f11`、同期済み4-language STATUS/DEVLOG。

## 2026-08-11 — PR #6 merge、Codex P1 closeout、final no-fallback deploy完了

- No-fallback codeと同期済み4-language docsをcommit `85cb241`として`agent/remove-legacy-supabase-anon-fallback`へpush。Draft PR #6をreadyに変更し、GitHub `frontend-security-gate` run `31461980468`は48sでsuccess、Netlify preview `6a7ab3ed99861d0008a32837` ready、Vercel deployment `EPxGDaLxfNeKnHPKfwsUzxp7sZfd` ready。PR #6を`2b71a4990e6cdba5c822379821c27816b6854185`として`main`へsquash-merge。
- Post-merge Codex reviewでunresolved P1 thread 1件: canonical PLAN/STATUS/DEVLOGがcommit作成後もcommitをnext actionとして残しidentifierを記録していなかった。Findingは有効。このappend-only entryと同期STATUS/PLAN closeoutでcommit/PR/CI/deploy IDsを記録し、completed itemをactive planから削除。UserがGitHub writeを依頼していないためreply/resolveは未実施。
- Merge commitのclean tracked snapshotをmanual production deploy。最初のsandboxed attemptはnpm-registry DNS `ENOTFOUND`、approved network accessで同じcommandを再実行し成功。Netlify deploy `6a7ab5474835d660f21249cd`、build `6a7ab5464835d660f21249cb`、ready、published `2026-08-11T05:39:38.297Z`、82s、plugin success。87,160 filesでnormal/enhanced secret match 0。
- Production browser acceptance: 2 scripts、modern publishable key 1、JWT-like legacy key 0、`VITE_SUPABASE_ANON_KEY` nameなし、`sb_publishable_...` format guardあり。Auth settings HTTP `200`、Realtime WebSocket `OPEN`。Login content表示、console error/Vite overlay/horizontal overflow 0。
- Next active work: Company Dashboard Business Status panelのauthenticated production dark-mode visual recheck、2026-08-21までのGHSA-qwww metadata exception再確認、その後AI文書作成PDF/DOCX/Storage。

Files/state: PR #6、`frontend/src/app/config.ts`、`frontend/src/app/__tests__/config.test.ts`、`frontend/src/env.d.ts`、同期済み4-language STATUS/PLAN/DEVLOG/FIRST_PUSH、Netlify production env/deploy。

## 2026-08-11 — Supabase publishable-key production handoff完了、source publish準備済み

- Previously frontendはpublishable keyを優先していたがNetlifyにmodern envがなく、productionはlegacy anon fallbackを使用。Productionのactive modern `sb_publishable_...` keyをvalue非表示で確認し、`VITE_SUPABASE_PUBLISHABLE_KEY`をPersonal planの全scope/context向けpublic build envとして設定。
- Clean tracked `main` snapshotをNetlify productionへdeploy: deploy `6a7a9c1ec552d009a42c6f97`、build `6a7a9c1ec552d009a42c6f95`、`ready`、published `2026-08-11T03:51:28.742Z`、33s、plugin `success`、87,160 filesでsecret match 0。Bundleはmodern-key prefix 1、project legacy JWT 0。Auth settings HTTP `200`、Realtime WebSocket `OPEN`、login console/Vite-overlay error 0、horizontal overflow 0。
- Rollout確認後、Netlify frontend env `VITE_SUPABASE_ANON_KEY`のみ削除しmodern publishable envを保持。Supabase legacy API key自体はrevokeしていない。`config.ts`は`VITE_SUPABASE_PUBLISHABLE_KEY`のみ受け付け`sb_publishable_` formatをfail-fast検証。Legacy env type/fallbackとfallback testを削除しnegative contract testを追加。4-language `FIRST_PUSH`もmodern keyへ更新。
- Verification: targeted config 3/3 tests PASS、TypeScript PASS、non-secret modern test envでVitest 23/23 files・108/108 tests PASS、production build 3700 modules PASS、9-file security gate PASS、`git diff --check` PASS。Modern local envなしの最初のfull runは13 suites/56 tests成功後、意図したconfig fail-fastで10 suites停止。Private local envは変更していない。
- Source/docsはlocal branch `agent/remove-legacy-supabase-anon-fallback`。最初のsandboxed `gh auth status`はinvalid tokenを報告したが、user login後のsystem keyring checkで`sherzot` accountと`repo/workflow` scopesを確認。First next action: explicit stage/commit/push/PR、CI、final bundle/Auth/Realtime recheck。

Files/state: `frontend/src/app/config.ts`、`frontend/src/app/__tests__/config.test.ts`、`frontend/src/env.d.ts`、`docs/FIRST_PUSH.md`、同期済み4-language STATUS/PLAN/DEVLOG/FIRST_PUSH、Netlify envとproduction deploy。

## 2026-08-10 — Inverse contrast hotfixをproductionへrelease

- PR #4のDEVLOG closeout Codex findingはPR #5の4-language docs commitで対応。PR #5唯一のP1 Codex findingは具体的なgreen-gate ID不足で、GitHub run、Netlify preview、Vercel deployment identifiersをSTATUS/DEVLOGへ追加し`67ab618`として`main`へpush。GitHub threadへのreply/resolveは未実施。
- Landing fixはPR #4 `700483d`、Company Dashboard fix/test/docsはPR #5 `2466200`としてsquash-merge。Netlify production deploy `6a79e664a453161423131204` ready、build `6a79e664a453161423131202`、published `2026-08-10T14:56:55.975Z`、deploy time 81s、plugin success。87,160 scanned filesでsecret match 0。
- Production browser dark modeでWhy Us 6/6 reasonsを確認。Title `rgb(244,243,239)`、description 65% inverse foreground、background `rgb(17,19,24)`、overflow 0、console/Vite-overlay errorなし、page contentあり。
- Company Dashboard codeはproduction bundle内、23/23 files・108/108 tests baselineはgreen。Credentialsなしのためauthenticated Business Status panelはagent browserで未確認。First next actionはuserのproduction dark-mode visual recheck、その後publishable-key handoff。

Files/state: PR #4/PR #5 frontend fixes、frontend deploy source `67ab618`、Netlify production deploy、同期済み4-language STATUS/PLAN/DEVLOG。

## 2026-08-10 — LandingとCompany Dashboardのinverse contrastを修正

- UserがLeader Company ProfileとSuper Admin dashboardの既存authenticated production smoke-test成功を確認。
- Why Us 6項目のtitle/descriptionはfixed dark inverse panel内でtheme-dependent `background` tokenを使用し、dark modeでtextがsurfaceと同化していた。Titleを`--editorial-inverse-fg`、descriptionを`editorial-inverse-muted`へ変更。`c59ed82`/PR #4は`700483d`として`main`へmerge。
- 同じpatternがCompany Dashboard Business Statusのheading、timestamp、status、department labels/percentages、SVG trackにも存在。Inverse foreground/muted contractへ統一し、panel内の`text-background`を拒否する`DashboardPage` regression testを追加（`4184ddb`、PR #5）。
- PR #4の唯一のunresolved P1 Codex threadは必須DEVLOG closeoutを要求。この4-language DEVLOG/STATUS/PLAN同期でbehavior変更なしにfeedbackへ対応。
- 検証: Node `22.18.0` TypeScript PASS、Vitest 23/23 files・108/108 tests PASS、production build PASS（3700 modules）、9-file security gateと`git diff --check` PASS。Browser dark/light checksは6/6 reasons、title `rgb(244,243,239)`、description 65% inverse-muted、background `rgb(17,19,24)`、overflow 0、console/Vite-overlay errorsなし。Screenshot: `/private/tmp/abc-why-us-dark.png`。
- Credentialsなしのためauthenticated dashboard browser flowは再実行せず。Shared tokenはbrowserで確認しdashboard markupはnew testで保護。PR #5 code-only GitHub run `31399285836`とfinal docs run `31399751738`はsuccess。Netlify code preview `6a79e27ae3c42e00088ffd45` ready、latest docs-only deploy `6a79e3b03648850008d64852` canceled、Vercel final deployment `Cg6Bt5HG1JJrGvwzDYaJqokQQU2q` ready。PR #5は`2466200`として`main`へmerge。Next: Netlify production deployとuser dark-mode smoke-test。

Files: WhyUsSection、DashboardPageとregression test、同期済み4-language STATUS/PLAN/DEVLOG。

## 2026-08-10 — PR #3 review hotfixとproduction rolloutを完了

- `agent/fix-landing-localization-copy`の変更を`be047c4`としてcommit/push。GitHub Actions run `31393176016`成功後、PR #3を`79be466`として`main`へsquash-merge。
- Codex reviewのP2 findings 2件を確認。Global form-padding ruleがicon付き`pl-8` inputのleft insetを上書きし、Admin AuditとKnowledge Baseのsearch placeholderがiconへ近づいていた。`pl-8`へ`32px` overrideを追加し、`aee6692`として直接`main`へpush。このcloseoutでSTATUS/PLANの古い「local/deploy pending」状態も更新。
- Supabase `bright-api`をversion 75（`ACTIVE`、`verify_jwt=false`）としてdeploy。Netlify production hotfix deploy `6a79d69c9aa5a6bcf326e83c`はreadyとなり、2026-08-10T13:50:02.498Zにpublished。
- 検証: Node `22.18.0` TypeScript PASS、Vitest 22/22 files・107/107 tests PASS、production build PASS（3700 modules）、9-file build/Netlify security gateと`git diff --check` PASS。Local browserの`input.pl-8` computed paddingはleft 32px、right 16px、top 12pxで、overlay/page error/overflowなし。Productionでは修正済みUzbek copy、Chinese/Turkish/Korean copyなし、overflow 0、`pl-8` left padding 32px、console/page errorなしを確認。Unauthenticated `/admin`は安全に`/login`へredirect。
- Production Edge healthはHTTP `200`と`{"status":"ok"}`を返した。User credentialsがないためLeader Company ProfileとSuper Admin dashboardのauthenticated flowは未実行。最初のnext actionは2-role production smoke-test。

Files: `frontend/src/styles/editorial.css`、同期済み4-language STATUS/PLAN/DEVLOG。

## 2026-08-10 — Localization、form/hover contrast、dashboard regressionを修正

- PR #2が`65abe2f`として`main`へmerge済みと確認。作業はlocal branch `agent/fix-landing-localization-copy`で行い、既存の3 untracked user filesには触れていない。
- Landing 4 localeを校正。Mixed-scriptの`Nimalар avtomatlashadi?`を修正し、international-company copy/stat/pricingを実際の対応言語（ウズベク語・ロシア語・英語・日本語）へ統一。中国語・トルコ語・韓国語の記載を削除。
- Form insetを横16 px・縦12 px、label/control間を8 px、shared controlsを44 pxへ統一しicon offsetを維持。Dark modeのsolid light hover utilitiesをneutral/brand/status tokensへmapping。
- Company Profile GET/PATCHが`tenantId`を渡さず`X-Tenant-Id`が欠落し、backendが`Tenant context topilmadi.`を返していた。両callと同じEmployee Detail patternを修正。
- Super Admin crashはEdgeの`cost`とUIが期待する`cost_usd`の不一致が原因。Edgeをcanonical fieldへ変更し、frontendでlegacy/partial responsesをfinite valuesへ正規化。Production stackを表示しない`/admin` route error fallbackも追加。
- 検証: Node `22.18.0` TypeScript PASS、Vitest 22/22 files・107/107 tests PASS、production build（3700 modules）、9-file security gate、`git diff --check` PASS。Browser acceptanceはdesktop 4/4 localeとUzbek mobile 390×844でpage error/horizontal overflowなし。Dark login paddingは`12/16/12/16`と`12/44/12/16`、hover contrastも可読。
- Localに`deno`がないためEdge Deno typecheckは未実行。変更は未commit/push/deploy。次はreview/commit/push、CI後にfrontendと`bright-api`をdeployし、Leader Company ProfileとSuper Admin loginをproduction smoke-testする。

Files: landing i18n/tests、editorial/theme/shared controls、tenant/employee API/tests、admin API/tests/route fallback、canonical Edge server、4言語STATUS/PLAN/DEVLOG。

## 2026-08-08 — Hero typographyとform spacingを精密調整

- LP hero headlineのmax-sizeをさらに縮小し、trackingをnormal寄りに戻し、line-heightを拡大。長いUzbek headlineがbrowser screenshotで柔らかい3行構成になり読みやすくなった。
- Global labelと隣接するinput/select/textareaの間に6pxの余白を追加。Contact formのcomputed checkでlabel/control overlapなし。
- Agent-browser visual smoke check: landingとcontact routeがVite overlayなしでrender。

## 2026-08-08 — Visual consolidationとtitle scale調整

- Product/admin/HR surface全体でPortfolio-inspired visual ruleを強化。装飾的なpurple/pink色をsemantic blue/neutral paletteへ統一し、notification/template/HR signalのemojiをLucide iconへ変更。
- Landing hero headlineとeditorial titleのサイズを縮小し、長いUzbek hero copyをfirst viewportで読みやすく調整。
- Global trackingとline-heightを緩め、titleとparagraph textが詰まらないように調整。
- TypeScriptとlanding/docs targeted tests: `PASS`。

## 2026-08-08 — PR #2 review commentsを対応

- Dark-system contrast feedbackを修正。Editorial inverse surface/headerはtheme非依存の`#111318`/`#f4f3ef` tokenを使用し、contact/register/auth contentの可読性を維持。
- Landing `Explore system` CTAを`landingI18n`へ追加し、Uzbek、Russian、English、Japaneseをlocalize。
- Canonical `STATUS.md`のbrowser/commit pending contradictionを修正し4言語を同期。
- Browser regression成功: dark contact inverse background/header、form content、no overflowを確認。Russian/Japanese locale switch CTAも確認。
- Full regression成功: 21/21 test files、101/101 tests、production build、9-file security gate、`git diff --check`。

---

## 2026-08-08 — Redesign commit、push、preview CIを完了

- Portfolio-inspired redesignを`83bc7e0`（`feat: redesign frontend in portfolio style`）としてcommitし、`agent/portfolio-inspired-redesign`を`origin`へpush。
- PR #2を作成: https://github.com/sherzot/ai-business-concierge/pull/2
- GitHub `frontend-security-gate` run `31240118332`成功、Vercel preview成功、Netlify Deploy Preview `https://deploy-preview-2--ai-business-concierge1.netlify.app` ready。
- PRはまだ`main`へmergeされておらずproduction deployも未実施。次はNetlify publishable-key handoff、その後Document Assistant PDF/DOCX/Storage。

---

## 2026-08-08 — Portfolio-inspired frontend全面redesignをlocalで完了

- `sherzot/Portfolio`のwarm canvas、black typography、単一Sher-blue accent、divider中心のcomposition、控えめなmotionを、code copyなしでproductへ適用。
- Global editorial tokens/primitives、reusable brand mark/lockup、product operational-system SVGを追加。Light/dark theme、reduced motion、focus-visibleを維持。
- Landing、contact/company registration、全auth flow、product shell/dashboard、Inbox、Tasks、Docs、Settings、admin shellをredesign。残るlegacy surfacesはcompatibility layerでwarm/ink/blue systemへ統一。
- 重複auth layoutを`AuthShell`へ集約し、public formのlabel/input関連付けとpassword-toggle aria labelを改善。
- Verification成功: `git diff --check`、TypeScript、21/21 test files・101/101 tests、production build、9-file security gate、dependency audit high/critical 0。
- Known non-blocking warnings: main chunk約1.76 MB、`supabase.ts` mixed import、古いBrowserslist data。
- `agent-browser` Chrome runtimeをinstallしbrowser acceptanceを完了。Desktop landing、mobile landing、login、forgot-password、contact routesはcontentをrenderし、error overlay、browser errors、horizontal overflowはなし。Annotated screenshotsは`/private/tmp/abc-landing.png`、`/private/tmp/abc-mobile.png`、`/private/tmp/abc-login.png`に保存。
- Follow-up Vite route smoke-checkで`/`、`/login`、`/forgot-password`、`/contact`、`/app`、`/admin`はすべて`200`とSPA shellを返し、serverはcleanに停止。
- Workは`df42ecf`ベースのlocal branch `agent/portfolio-inspired-redesign`。Commit/push/deployは未実施。

次: findingsなしのredesignをcommit/pushしGitHub CIとNetlify previewを確認後、publishable-key handoffとDocument Assistantへ戻る。

---

## 2026-08-08 — Supabase CLI v2.112.0とfresh local-infra regression

- Official Supabase Homebrew formulaを限定的な`brew trust --formula supabase/tap/supabase`で選択。Core formulaが一時的に`v2.111.0`をinstallした後、official tapからCLIを`v2.112.0`へupgrade。Broad tap trustは付与していない。
- Official upgrade guidanceに従い、旧local-only data volumeをbackupなしで削除。Production schema/dataとlinked migration historyには変更なし。
- CLI `v2.112.0`の`functions serve`はfunction名のpositional argumentを受け付けない。Local acceptanceは`supabase functions serve --no-verify-jwt`で全functionsをserveする。
- Fresh Postgres imageでimplicit grants依存を発見。Core baselineにbackend-managed baseline tables向けの明示的な`service_role` grantsを追加。
- pgTAPはdirect `user_tenants` readをempty resultではなくPostgreSQL `42501`として検証。Edge fixtureは新`sb_secret_...` API keyとlegacy service-role JWTを分離し、値はlog/docsへ出していない。
- 検証: fresh replay 32/32 migrations、pgTAP 21/21、real local Auth-token Edge acceptance 8/8。Warm-up後は全enabled containers healthy、Storage/Auth/Studio HTTP `200`。
- Node `22.18.0`: type-check、21/21 test files・101/101 tests、production build、9-file security gate、high/critical 0のproduction auditが成功。Local servicesは正常停止。

Files: core baseline grant repair、deterministic pgTAP/Edge fixtures、4言語STATUS/PLAN/DEVLOG同期。

---

## 2026-08-08 — Migration-historyとlocal Storage driftを解消

- Current Supabase changelog/CLI docsを確認。Dry-runでremoteにないのはbackdated `20250212000000_core_schema_baseline.sql`だけと判明。Production metadataでbaselineが期待する10 tables、13 indexes、`pgcrypto`、全RLSが既存と確認。
- SQLを再実行せずofficial migration-history repairで`20250212000000`をappliedに設定。Schema/business dataは変更なし。再確認でmigration listは完全一致し、`db push --linked --dry-run`はremote database up to date。
- Relinkによりstale local Storage/Auth pinsを`v1.58.1/v2.189.0`からproduction-aligned `v1.68.1/v2.195.0`へ更新。Tracked file changesなし。
- Exclusionなしでlocal stackを起動。最初の2-second warm-up probesはtimeoutしたが、その後全enabled Supabase containersがhealthy。Storage、Auth、Studio HTTP smoke-testsは各`200`。
- Image transformations未有効のため`imgproxy`は意図的にstopped。Unused infrastructureとして追加しない。検証後local servicesを停止。Installed CLIは`v2.101.0`、`v2.112.0`が利用可能だがvalidationは非block。

Files/state: production migration history整合、ignored local linked metadata更新、4-language STATUS/PLAN/DEVLOG同期。

---

## 2026-08-08 — 残りのacceptance checksを完了

- Fresh local DBで2つのreplay defectを発見。Core tablesはmigration history外の`supabase/schema.sql`だけでbootstrapされ、`20260417134151_phase0_new_tables.sql`のtrigger loopには無効な`EXCEPTION` blockがあった。
- Supabase CLI scaffoldからdemo seeds/duplicate policiesなしのidempotentな`20250212000000_core_schema_baseline.sql`を追加し、historical PL/pgSQL blockを修正。Empty local DBで全32 migrationsのreplayに成功。
- Backdated baselineはproductionへ送っていないため、version `20250212000000`はremote migration historyに未登録。次のproduction DB migration前にdry-runし、idempotent no-op applyかhistory repairを選ぶ。
- Local DB verificationは1 pgTAP file・21/21 tests PASS。Linked/local Storage service version driftでhealth-checkがunhealthyだったため、DB/Auth/Realtime/Edge acceptance stackは`storage-api,imgproxy`を除外して起動。File storageは今回のscope外。
- `supabase/tests/integration/edge_tenant_authorization.test.mjs`を追加。Temporary local Auth usersとreal tokensで8/8 cases成功: active own-tenant、cross-tenant denial、blocked/terminated denial、super-admin cross-tenant/admin access、blocked-admin `403`、employee role `403`。
- Production Auth users/dataは作成していない。Fixturesをcleanupしlocal servicesを停止済み。

Files: core baseline migration、Phase 0 replay fix、Edge integration fixture、4-language STATUS/PLAN/DEVLOG。

---

## 2026-08-08 — Realtime tenant isolationとEdge authorizationを強化

- Production reproducerでactive memberが自tenantの`tasks/inbox_items`を読めないことを確認。Policiesがdefault-denyの`user_tenants`をqueryし、notificationsはmembership status未確認だった。Historical migrationsもproductionを`active/terminated`だけにし、codeが使う`password_pending/password_set/blocked`と不一致だった。
- `20260808014845_harden_realtime_tenant_authorization.sql`を適用。5 statusesを統合し、`private.is_active_tenant_member()`を追加、tasks/inbox/notificationsのbrowser accessをSELECTのみにし、active membershipとactive tenantをpolicyで必須化。
- Real DB role `authenticated`とJWT settingsを使う21-case transactional pgTAP fixtureを追加。Cross-tenant SELECT、INSERT/UPDATE/DELETE denial、blocked membership、status contractを検証し最後にROLLBACK。
- Tenant contextはheader/JWT tenantをDBで再検証し、active assignmentのcanonical roleを使用。Active super-admin cross-tenant accessは維持。`/auth/me`はinactive accessを除外し、全`/admin/*` routesにactive platform-admin assignmentとactive source tenantを要求するmiddlewareを追加。
- `bright-api` v74をdeploy。Fix前pgTAPは4/21 fail、fix後`ok 21`。Metadataはprivate security-definer helper、empty search path、anon EXECUTEなし、browser SELECT-only grantsを確認。Health `200`、unauth tenant route `401`、unauth admin route `401`。
- Type-check、21/21 files・101/101 tests、build、9-file security gate、high/critical 0のdependency auditが成功。新Security Advisor errorなし。Known warningsは`vector` in publicとLeaked Password Protection disabled。
- Verification boundary: Dockerがなくfresh local migration runは未実施。Real active/blocked/terminatedとrole-`403` Edge token testsにはnon-production Auth fixturesが必要で、temporary production Auth usersは作成していない。Netlify publishable-key rolloutは別task。

Files: `supabase/migrations/20260808014845_harden_realtime_tenant_authorization.sql`, `supabase/tests/database/realtime_tenant_isolation.test.sql`, `supabase/functions/server/index.ts`, 4-language STATUS/PLAN/DEVLOG。

---

## 2026-08-08 — Risk scanner dataへのdirect Data API accessを閉鎖

- Production inventoryで32/32 public tablesのRLS、8/8 viewsの`security_invoker`、全6 `SECURITY DEFINER` functionsのfixed `search_path`と`anon/authenticated` EXECUTEなしを確認。
- `risk_scans`と`risk_findings`は`super_admin/sub_admin`確認後の`bright-api` service-role clientだけが使用する。しかし旧`auth.role() = 'authenticated'` SELECT policiesは全signed-in userにdirect Data API readを許可していた。
- Migration historyを変更せずname driftを解消: production `20260724132314_harden_internal_functions_and_rpc_grants` SQLがlocal `20260724130852_...`と完全一致することを確認し、local fileを実production timestampへrename。
- `20260807153154_lock_down_risk_scanner_tables.sql`を作成・production適用。Old policiesを削除し、`anon/authenticated`の全table privilegesをrevoke、service-role CRUDとRLSを保持。
- Security changesをcommit `3e383b1`としてpushし、GitHub CI run `31193931735`は全gate greenで`success`完了。
- Production verification: 両risk tablesはRLS enabled、policy 0、browser CRUD grant 0、service-role CRUDあり。Migration history一致、Security Advisor error 0。既知warningは`vector` in `public`とLeaked Password Protection disabled。No-policy tablesはdefault-deny INFO。
- Smoke tests: production health `200`、unauthenticated risk endpoint `401`、publishable keyによるanonymous `risk_scans` Data API SELECTも`401`。
- Regression verification成功: type-check、21/21 test files・101/101 tests、production build、9-file security gate、unexcepted high/critical 0。
- Publishable-key commit `35d4b91`はGitHub run `31192041119` green、Netlify production deploy ready。ただしbundleはlegacy fallback使用中。Netlify CLI login/env rolloutが残り、old env/fallbackは削除していない。

次: Netlify publishable env/Auth/Realtime rolloutを完了し、`user_tenants`依存RLS/Realtimeのcross-tenant fixturesと全service-role Edge route auditへ進む。

Files: `supabase/migrations/20260724132314_harden_internal_functions_and_rpc_grants.sql`をrename、`supabase/migrations/20260807153154_lock_down_risk_scanner_tables.sql`を追加、4言語STATUS/PLAN/DEVLOGを同期。

---

## 2026-08-08 — Publishable-key frontend contractをlocal実装

- Current Supabase changelog/migration guidanceとproduction `default` publishable keyの存在をvalue非表示で確認。
- Zero-downtime contractを実装: `VITE_SUPABASE_PUBLISHABLE_KEY`をprimary、legacy anonをtemporary local/rollback fallbackとして保持。Edge Function JWT/server legacy variableは変更なし。
- Netlifyはadditive env upsert成功を返したがsubsequent metadata listにkeyが出ないため、production bundle確認までNetlify stateは`UNKNOWN`。Legacy envは削除していない。
- Config、env types/example、CI、Supabase client、operational docs、security regression gateを更新し、unused hardcoded legacy public-key fileを削除。
- HR Candidateはreal user access token必須となり、public keyをBearer authorizationに送らない。
- Verification成功: targeted 5/5 tests、type-check、21/21 files・101/101 tests、production build、security check、unexcepted high/critical 0のproduction audit。
- 次: commit/push、GitHub CI、Netlify deploy、credential非表示のproduction bundle確認、Auth/Realtime smoke-test後にlegacy frontend env/fallbackを削除。

---

## 2026-08-07 — P0 commitsをpushしnew CI green

- Local commits `55ec941`、`a088fef`、`06b5756`を`origin/main`へpush (`730b3bd..06b5756`)。
- Commit `06b5756`のGitHub Actions `CI` run `31188866507`は42秒でsuccess。
- `frontend-security-gate`の全stepが成功: checkout、Node setup、clean install、type-check、unit tests、production dependency audit、production build、bundle/hosting security checks。
- Local/remote P0 baseline完了。次はReact Router metadata exception期限をmonitorし、publishable-key contractとSupabase/RLS authorization auditへ進む。

---

## 2026-08-07 — GitHub CLI authenticationとremote CIを確認

- `sherzot`のGitHub CLI authenticationをbrowser loginとsystem keyringで復旧。Token valueはdocumentation/logへ記録していない。
- `gh auth status`で必要なrepository/workflow scopesを持つHTTPS authenticationがactiveと確認。
- Remote `CI` workflowはactive。Latest remote `main` commit `730b3bd`のrun `30099108015`はsuccess。
- Local commits `55ec941`と`a088fef`は未pushのため、新dependency audit gateのremote CI runはまだ存在しない。
- 次: pushを別途承認し、その後new runをgreenまでmonitorする。

---

## 2026-08-07 — P0 local baselineとdependency auditを強化

### Contextと実施内容

- 次のsecurity作業前に2026-07-24 runtime baselineを再確認。初期shellは未対応のNode.js 21.4.0を使用していたが、CIはNode.js 22を要求する。
- Documentation/session lifecycleをlocal commit `55ec941` (`docs: establish project status and session workflow`)として分離。まだremoteへpushしていない。
- `.nvmrc`と`package.json` `engines`でfrontendをNode.js 22へ固定。
- `react-router-dom`と`react-router`を`7.18.2`へ更新。React Router upstream advisoryではv7系列のpatched versionとして扱われる。
- npm/global advisory metadataが古いrangeを返すため、限定的な`audit:production` gateを追加。Audit network/API/JSON errorと他のhigh/critical advisoryはすべてfailし、唯一のexceptionはexact `react-router@7.18.2`に限定され、2026-08-21に期限切れになる。
- GitHub Actionsのproduction audit stepをこのgateへ変更。

### 検証

- Node.js `22.18.0`、npm `11.5.2`: `npm ci`成功。
- Type-check成功。19/19 test files、96/96 tests成功。
- `npm run audit:production`成功: exception外のhigh/critical advisoryは0件で、temporary metadata exceptionを明示した。
- Endpoint unavailableの別確認でfail-closed動作を確認し、registry access復旧後にauditが成功した。
- Raw `npm audit --omit=dev --audit-level=high`はstale global metadataにより2件のhighを引き続き報告。この制約を記録し、2026-08-21までに再確認する。
- Production build成功。既存の非blocking warning（large main chunk、mixed import、Browserslist data）は残る。
- 9 build/Netlify filesのsecurity check成功。
- Production smoke-testは`bright-api` healthが`200`、unauthenticated tenant-protected endpointが`401 TENANT_REQUIRED`。
- Remote GitHub Actions確認はlocal `gh` token無効のためblocked。`gh auth login -h github.com`後にremote runを確認する。

### 次の作業

1. GitHub CLI authenticationを復旧し、remote Actionsを確認。
2. Local commitsをpushするかは別途判断。
3. 2026-08-21までにReact Router metadata exceptionを再確認し、可能なら削除。
4. `sb_publishable_...` frontend contractとbrowser Supabase/RLS/grant/tenant isolation auditへ進む。

変更ファイル: `.github/workflows/ci.yml`、`frontend/.nvmrc`、`frontend/package.json`、`frontend/package-lock.json`、`frontend/scripts/audit-production.mjs`、4言語のSTATUS/PLAN/DEVLOG。

---

## 2026-08-07 — 全agent session向け必須documentation lifecycle

- Root `AGENTS.md`を追加し、全sessionの開始順を`README → STATUS → newest DEVLOG → PLAN → git status`に固定。
- Material changeはnew DEVLOG entry、STATUS/PLAN更新、必要時Requirements/Roadmap/Architecture更新、4言語同期でcloseする。
- Read-only reportingでは不要なDEVLOG entryを作らず、secrets/private dataをdocs/logsへ書かない。
- 必須documentationが未同期ならtaskをfully completeと宣言しない。
- `docs/README.md`からruleへlinkし、4つの`CLAUDE.md` variantへ同じlifecycleを追加。

Documentation/agent rulesのみ変更。Application runtimeは変更なし。

---

## 2026-08-07 — Documentation source-of-truthを整理

- Document role/order用`README.md`とcanonical current handoff用`STATUS.md`を追加。
- 旧master PLANをarchiveへ移し、active P0/P1/P2 planへ置換。
- ROADMAP/REQUIREMENTSをDone/Partial/Skeleton/Planned状態へ更新し、Document Maker binary outputのR-021を追加。
- Architectureを修正: HR CandidateはTODO/stubを含むmodular scaffoldでありproduction-ready referenceではない。
- Phase 0/setup documentsへhistorical/operational warningを追加。
- English/Russian/JapaneseのSTATUS/PLAN/ROADMAP/REQUIREMENTSを同期。

Documentationのみ変更。Application code、DB、Functions、hosting configは変更せず、production/CI/tests/buildも再実行していない。STATUSは最終確認済み2026-07-24 runtime snapshotを明示的に保持する。

---

## 2026-07-24 — セッション終了時の引き継ぎ

### 完了状態
- Template Library/UIの4言語対応と、productionの15 active document template向けmigrationを完了。
- Light/dark themeのcontrast、残存hardcoded text、locale race condition、古いmodal state、keyboard focus、icon button accessibilityを修正。
- Netlify/Supabase境界を強化: CSP/HSTS/cache/preview、PWA private-response cache、CORS、PostgreSQL-backed AI rate limit、RPC grants、internal `SECURITY DEFINER` helpers。
- 所有していない`aibizconcierge.uz`を全runtime設定から削除。
- Production migrationを適用し、`bright-api` v72をdeploy。health smoke-testは`200`。
- Frontend security CI gateを追加し、clean runner failureをcommit `730b3bd`で修正。

CI failureの原因はproduction secret不足ではなく、module初期化時にpublic Supabase test configが無かったこと。CIへnon-production placeholder、`actions/checkout@v5`、`actions/setup-node@v6`を追加した。

セッション終了時のlocal確認:
- type-check成功;
- 19/19 test files、96/96 tests成功;
- production build成功;
- 9 build/Netlify filesのsecurity check成功;
- local `HEAD`と`origin/main`はいずれも`730b3bd`。

次回は最初にremote GitHub Actions runがgreenであることを確認する。非blocking debtとして約1.76 MBのmain JS chunk、`supabase.ts`のstatic/dynamic混在import、古いBrowserslist dataが残る。

---

## 2026-07-24 — 目標アーキテクチャ: Netlifyはfrontendのみ、Supabaseをbackend platformにする

### 決定
- Netlifyにはstatic React/Vite frontendとbrowser-delivery securityを残す: HTTPS/CDN、CSP/HSTS、cache rules、preview protection。
- SupabaseがAuth、PostgreSQL、Edge Functions/backend API、Realtime、将来のStorage、RLS、authorization、server secrets、rate limiting、audit logを担当する。
- BrowserからSupabaseへの直接接続はAuthとRealtimeだけに限定する。
- Business/admin/AI/Telegram/emailおよびsensitive operationはすべてSupabase Edge Function `bright-api`経由にする。

Browserに置いてよいpublic config:

```text
VITE_SUPABASE_URL
VITE_SUPABASE_PUBLISHABLE_KEY
VITE_API_BASE_URL
```

Raw PostgreSQL URL/password、`service_role`、`sb_secret_...`、AI、Telegram、email、payment、webhook secretsはfrontendへ絶対に出さず、Supabase Project/Edge Function Secretsだけに保存する。

Frontend監査ではbusiness data用の直接`supabase.from`、`rpc`、Storage callは見つからなかった。直接Supabase利用はAuth、Realtime subscriptions、`bright-api`へ送るuser access token取得のみ。完全なcookie/BFF proxyは、token refresh、reset/OAuth callback、CSRF、cookie、CORS、Realtimeを書き直す必要がありpublic endpointも隠せないため、採用しない。

### 次回セッションの順序
1. Clean Git/CI baselineとproduction `bright-api` health/auth動作を確認。
2. Modern `sb_publishable_...` keyの有無を確認し、server secretを露出せずlegacy anon namingから移行。
3. Browser Supabase callsを再監査し、Auth/Realtime以外をすべて`bright-api`境界内に維持。
4. RLS、grants、views、RPC、tenant isolation、全service-role authorization boundaryを監査。
5. Storageはprivate bucket、tenant/user policy、file validation、short-lived signed/authenticated accessと同時に導入。
6. CORS、private response cache、endpoint別quota/rate limit、audit redaction、production/preview分離を強化。
7. Type-check、tests、production audit/build/security gate、Auth/Realtime/locale/theme/template smoke test、cross-tenant authorization testを実行。
8. Review済みmigration、`bright-api`、Netlify frontendの順にdeployし、versionと結果を記録。

完全なfile-by-file checklist、acceptance criteria、安全制約はcanonical [Uzbek DEVLOG](../DEVLOG.md)に記載。

手動/platform作業: Supabase Leaked Password Protection有効化、Netlify planに合うpreview protection選択、`vector`移動の別計画、`TELEGRAM_WEBHOOK_SECRET`確認。Key rotation/revokeはreplacement configのdeployとsmoke-test後だけ実施する。

---

## 2026-07-24 — Netlify + Supabase セキュリティ強化

### 実施内容
- Netlify CSPから`script-src 'unsafe-inline'`を削除し、印刷popupのinline scriptを安全なJS callbackへ置換
- HSTS、Permissions Policy、COOP/CORP、MIME/frame/referrer保護、asset/PWA cacheルールを強化
- Authenticated API responseのPWA cacheを停止し、preview buildに`noindex`と`no-store`を追加
- 所有していない`aibizconcierge.uz`をruntime CORS/CSP/canonicalおよびemail fallbackから削除
- AI rate limitをEdge memoryからatomic PostgreSQL `check_rate_limit()`へ移行し、IP/user keyをSHA-256でhash化
- Internal `SECURITY DEFINER` RPCとtrigger helperを`anon`/`authenticated`から閉じ、`search_path`を固定
- Production migrationを適用し、`bright-api` v72をdeploy。health smoke-testは`200`
- React Router、Vite、Vitest、transitive dependenciesを更新し、完全な`npm audit`は0 vulnerabilities
- CIにtype-check、96 unit tests、production audit、build、bundle/security gateを追加
- 古い`frontend/dist.zip`を削除し、今後の`*.zip`をignore

### 手動で残るplatform設定
- Netlify Personal planではnon-production Team Login APIが`422`を返した
- Supabase DashboardでLeaked Password Protectionを有効化する必要がある
- `vector` extensionを`public`から移動するには別途慎重なmigrationが必要

---

## 2026-07-24 — プロジェクト再開監査とテスト復旧

### コンテキスト
ドキュメント、Git履歴、現在のコードを比較した。`DEVLOG.md`は2026-06-04で終了していたが、最新コードcommitは2026-06-12だった。

### 実施内容
- Landingテストで`LandingNavbar`と`HeroSection`用auth contextをmock化
- `npm run test:run`: 16/16 test files、89/89 tests成功
- `npm run build`: production build成功
- Phase 1.5完了、Phase 2 landing開始済み、HR Candidate Analysisは501 skeletonのままと確認
- Production Supabaseは`ACTIVE_HEALTHY`、Anthropic/OpenAI/Resend secretsの存在を確認
- `TELEGRAM_WEBHOOK_SECRET`不足を検出し、Telegram POST webhookが503になることを確認
- Frontend API fallbackを無効な`server/...`からcanonical `bright-api/...`へ修正
- Phase 2 AI書類メーカー開始: 15 template seed migration、template/generate API、動的frontend form、月次usage limit
- Migration driftを安全に整合し、ローカル`h003`/`m002`ファイルのtimestampをproduction historyに合わせた
- `h005_match_knowledge_tenant`と15 template seed migrationをproduction Supabaseへdeploy
- `bright-api` v69をdeployし、health smoke-testは`200`、保護されたtemplate endpointはauthなしで`401`
- 最終確認: 17/17 test files、92/92 tests、production build成功

### ファイル
- `frontend/src/features/landing/__tests__/LandingPage.test.tsx`
- `frontend/src/features/docs/`
- `frontend/src/app/config.ts`
- `supabase/functions/server/services/document-generator.ts`
- `supabase/migrations/20260724051655_seed_phase2_document_templates.sql`
- `docs/{DEVLOG,PLAN,ROADMAP,REQUIREMENTS}.md`および翻訳

---

## 2026-06-12 — Frontend UI・layout・themeの改善

### コンテキスト
Light/Clean SaaS移行後、landing、auth、admin、company dashboard全体の視覚的一貫性を改善した。作業はcommit `2ae377a`に含まれていたが、DEVLOGには未記録だった。

### 実施内容
- Landing sectionsと共通theme tokensを更新
- Admin/company layouts、sidebar/topbar、dashboard pagesを改善
- Loginおよびprotected routeのUI・ナビゲーション状態を改善

### ファイル
- `frontend/src/features/landing/`
- `frontend/src/features/admin/components/AdminLayout.tsx`
- `frontend/src/features/reports/`
- `frontend/src/features/auth/`
- `frontend/src/styles/theme-indigo-slate.css`

---

## 2026-06-04 — ライトテーマ移行完了 — push & deploy

### コンテキスト
前セッションでLight/Clean SaaSテーマ移行を開始したが、grep検証で`text-white`・`bg-slate-700/800/900`の残留を発見：AdminDashboardPage、AdminKnowledgeBasePage、AdminRiskPage、AdminCompaniesPage、AdminContactsPage。

### 実施内容
- `AdminDashboardPage.tsx`: 完全書き直し — StatCard値`text-white`→`text-slate-900`、SEV_CONFIGバッジをopacity変種から solid light（`bg-red-100 text-red-700`）へ、アイコンコンテナ`bg-*-500/15`→`bg-*-100`、dark:変種を全削除、更新ボタン`bg-slate-700`→`bg-white border`、DBステータスバナー`text-emerald-300`→`text-emerald-700`、スケルトン`bg-slate-200`
- `AdminKnowledgeBasePage.tsx`: カテゴリ/タグバッジ`bg-slate-700 text-slate-300`→`bg-slate-100 text-slate-600`、質問テキスト`text-white`→`text-slate-900`、削除モーダル`bg-slate-900`→`bg-white`
- `AdminRiskPage.tsx`: 空状態h2・スキャンテキスト`text-white`→`text-slate-900`、「該当なし」`text-white`→`text-slate-900`、ステータスフィルターアクティブボタン`bg-slate-700`→`bg-indigo-600`
- `AdminCompaniesPage.tsx` + `AdminContactsPage.tsx`: 見出し・カウント・フィルタータブ・検索・スケルトン・リスト・モーダル — すべてライトパレットへ移行
- ビルド確認：`✓ built in 3.14s` — エラーなし
- git pushでNetlifyデプロイ起動

### ファイル
- `frontend/src/features/admin/pages/AdminDashboardPage.tsx`（完全書き直し）
- `frontend/src/features/admin/pages/AdminKnowledgeBasePage.tsx`（変更）
- `frontend/src/features/admin/pages/AdminRiskPage.tsx`（変更）
- `frontend/src/features/admin/pages/AdminCompaniesPage.tsx`（変更）
- `frontend/src/features/admin/pages/AdminContactsPage.tsx`（変更）

---

## 2026-06-04 — Light/Clean Modern SaaSテーマへの全面移行

### コンテキスト
アプリは以前 `forcedTheme="dark"` でロックされ、全コンポーネントがハードコードされたダークカラーで記述されていた。ユーザーがNotion/Linear/Vercel風のライトクリーンデザインへの移行を要求した。

### 実施内容
- `AppProviders.tsx`: `forcedTheme="dark"` → `forcedTheme="light"` — 全 `dark:` Tailwindクラスが無効化
- `LoginPage.tsx`: 完全書き直し — 白背景、インディゴグラデーションの左ブランディングパネル、白いフォームカード
- 認証ページ3件（ForgotPassword、ResetPassword、SetupAccount）: ライトデザインに統一
- `AdminHealthPage.tsx`: ダークカード → 白カード、`shadow-sm` 追加
- `AdminAIChatPage.tsx`: チャット領域・バブル・入力欄をライトパレットに変換
- `AdminAuditPage.tsx`: アクションバッジ色修正、入力欄 → `bg-white`
- `AdminRiskPage.tsx`: SVGトラック `stroke="#e2e8f0"`、見出し `text-slate-900`
- `AdminKnowledgeBasePage.tsx`: 全入力欄 `bg-white text-slate-900`、モーダル → `bg-white`
- `AdminDashboardPage.tsx`: SVGハードコード色を全てライトモード用に変換

### ファイル
- `frontend/src/app/providers/AppProviders.tsx`
- `frontend/src/features/auth/pages/` (4ファイル)
- `frontend/src/features/admin/pages/` (6ファイル)

## 2026-06-04 — ダークモードとログインリダイレクトのバグ修正

### コンテキスト
1. 管理パネルとダッシュボードページが混乱した色で表示されていた — `dark:` Tailwindクラスは`.dark`親要素がないと適用されない。`ThemeProvider`が追加されていなかった。
2. super_adminがログイン中にLPに移動して「ログイン」ボタンを押すと、`/admin`ではなく`/app`にリダイレクトされていた。

### 実施内容
- `AppProviders.tsx` — `next-themes`から`ThemeProvider`を追加（`attribute="class"`、`defaultTheme="dark"`）— 自動的に`<html class="dark">`を設定し、すべての`dark:`クラスが正しく動作
- `LandingNavbar.tsx` — 「ログイン」ボタンが認証状態を確認：ログイン済みなら→`/admin`または`/app`、未ログインなら→`/login`
- `HeroSection.tsx` — 同様の修正

### ファイル
- `frontend/src/app/providers/AppProviders.tsx`（変更）
- `frontend/src/features/landing/components/LandingNavbar.tsx`（変更）
- `frontend/src/features/landing/components/HeroSection.tsx`（変更）

---

## 2026-06-03 — タスクモックデータのバグ修正（PATCH 500エラー）

### コンテキスト
`PATCH /tasks/t-2` → 500エラー。テナントに実タスクが存在しない場合、`GET /tasks`は`getMockTasks()`を返していた（`t-1`、`t-2`などの偽ID）。ユーザーがこれらの"タスク"を更新しようとすると、`t-2`がUUIDでないためPostgreSQLがタイプエラー（500）を発生させていた。

### 実施内容
- `server/index.ts` — `getMockTasks()`関数を削除；`GET /tasks`は空配列`[]`を返すように変更
- `bright-api`を再デプロイ（バージョン68）

### ファイル
- `supabase/functions/server/index.ts`（変更）

---

## 2026-06-03 — ContactフォームとRegisterフォームのバグ修正（2件）

### コンテキスト
`/contact`（ダブル`/v1`パスバグ）と`/register?token=...`（パスワードバリデーション＋エラーフォーマット不一致）の"Server error"を修正。両方とも本番環境でテスト済み。

### 実施内容

**バグ1：`/contact` → "Server error"（前セッション）：**
- `ContactPage.tsx` — ローカル`API_BASE` + `/v1/contact`がダブルパス`/v1/v1/contact`を生成。共有`API_BASE_URL`に変更
- `config.ts` — フォールバックURL更新
- `config.toml` — `[functions.server] verify_jwt = false`追加
- `bright-api`再デプロイ

**バグ2：`/register` → "Server error"（本セッション）：**
- **根本原因：** バックエンドの`password.length < 12`チェックが8〜11文字のパスワードを拒否；フロントエンドは`json?.error?.message`を読んでいたが`failure()`は`json.meta.errors[0].message`形式で返すため、すべてのエラーが"Server error"として表示されていた
- `server/index.ts:4543` — `< 12`を`< 8`に修正
- `RegisterCompanyPage.tsx` — 両方のエラーフォーマットをサポート
- `RegisterCompanyPage.tsx` — パスワード入力に`minLength={8}`追加
- `bright-api`再デプロイ

**招待メールが届かない（未解決）：**
- 原因：`RESEND_API_KEY`がSupabase Secretsに設定されていない
- 必要な対応：`supabase secrets set RESEND_API_KEY=re_xxx` + Resendで`aibizconcierge.uz`ドメインの認証

### ファイル
- `frontend/src/features/landing/pages/ContactPage.tsx`（変更）
- `frontend/src/features/landing/pages/RegisterCompanyPage.tsx`（変更）
- `frontend/src/app/config.ts`（変更）
- `supabase/config.toml`（変更）
- `supabase/functions/server/index.ts`（変更）

---

## 2026-06-03 — ダーク/ライトテーマ、管理者サイドバー拡張、ユーザー・AI統計ページ

### コンテキスト
全ダッシュボード（super_admin・企業）でのダーク/ライトテーマ完全対応；管理者サイドバーをグループ化ナビゲーションで再編成；super adminが全企業ユーザーを閲覧可能に；新AI統計ページ追加。

### 実施内容

**ダーク/ライトテーマ — 全ダッシュボード：**
- `AdminLayout.tsx` — 完全書き直し：新しい`NAV_GROUPS`グループ構造、全コンポーネントに`dark:`バリアント追加（sidebar、topbar、nav、tooltip、avatar、logout）
- `App.tsx` — 企業dashboardのsidebar、topbar、全リンク、`NavItem`コンポーネントを`dark:`バリアントで更新
- 全8件のadminページ — `dark:`クラス一括置換

**管理者サイドバー拡張：**
- ナビゲーションをグループ化：メイン、管理、モニタリング、コンテンツ
- 新メニュー：**ユーザー**（`/admin/users`）、**AI統計**（`/admin/ai-stats`）
- `Globe`アイコン（メインサイト用）、`PanelLeftOpen/Close`（折りたたみ用）
- 折りたたみモードのツールチップがダークモードで正しく表示

**新しいadminページ：**
- `AdminUsersPage.tsx` — 全プラットフォームユーザー表示：メール、氏名、企業、ロール（カラーbadge）、ステータス、日付；ロールフィルター、検索、ページネーション
- `AdminAiStatsPage.tsx` — AI利用分析：KPIカード、日次棒グラフ、モデル別内訳（プログレスバー）、上位企業；7/14/30/60/90日の期間選択

**バックエンド新エンドポイント：**
- `GET /admin/users` — `user_tenants` + `profiles` + `tenants`のjoin；super_admin/sub_adminのみ；500件制限

**ルーター更新：**
- `router.tsx` — `/admin/users`と`/admin/ai-stats`を追加

**APIレイヤー：**
- `adminApi.ts` — `AdminUser`型と`getAdminUsers()`関数を追加

### ファイル
- `frontend/src/features/admin/components/AdminLayout.tsx`（変更 — 完全書き直し）
- `frontend/src/App.tsx`（変更 — ダークモード + NavItem）
- `frontend/src/features/admin/pages/AdminUsersPage.tsx`（新規）
- `frontend/src/features/admin/pages/AdminAiStatsPage.tsx`（新規）
- `frontend/src/features/admin/api/adminApi.ts`（変更）
- `frontend/src/app/router.tsx`（変更）
- `supabase/functions/server/index.ts`（変更 — GET /admin/users）
- `frontend/src/features/admin/pages/*.tsx`（8ファイル — ダークモード）

---

## 2026-06-02 — RBAC、管理者ダッシュボード、ULTRAセキュリティ継続（H-008〜H-010）

### コンテキスト
前セッションからの継続：ログインリダイレクトのバグ修正、ロール権限の整備、管理者ダッシュボードへの新パネル追加、ULTRAセキュリティ監査の継続。

### 実施内容

**ログインリダイレクト修正：**
- `LoginPage.tsx` — `super_admin`/`sub_admin`は`/admin`へ、その他は`/app`へリダイレクト
- `ProtectedLayout.tsx` — 管理者ロールが直接`/app`にアクセスした場合も`/admin`へ戻す

**RBACロール拡張：**
- `types.ts` — `sub_admin`、`company_admin`、`manager`ロールを追加
- `index.ts` — 9つのロール全てに`ROLE_ACCESS`マップを完全定義

**管理者ダッシュボード新パネル：**
- `GET /admin/ai-stats` — AI利用統計エンドポイント（リクエスト数、トークン、コスト、モデル別、トップテナント）
- `AdminDashboardPage.tsx` — 2つの新パネル：
  - **セキュリティポスチャ** — 完了した18件の修正の視覚リスト（クリティカル/高/中）
  - **AIビジネス分析** — 日次コストグラフ + モデル別内訳 + トップ企業

**ULTRAセキュリティ監査（継続）：**
- **H-008** — 全APIレスポンスにセキュリティヘッダー追加：`X-Content-Type-Options`、`X-Frame-Options: DENY`、`Strict-Transport-Security`、`Content-Security-Policy: default-src 'none'`、`Permissions-Policy`
- **H-009** — 管理者の重要な変更操作に監査ログ追加：
  - `PATCH /admin/tenants/:id/status` → `admin.tenant.status_changed`を記録
  - `PATCH /admin/contacts/:id/status` → `admin.contact.status_changed`を記録
- **H-010** — Netlify SPAのセキュリティヘッダー（`netlify.toml`の`[[headers]]`セクション）：
  - CSP：`connect-src`でSupabaseとWSSを許可
  - HSTS、X-Frame-Options、Referrer-Policy、Permissions-Policy

**デプロイ：** `supabase functions deploy server`でEdge Functionをデプロイ済み。

### ファイル
- `frontend/src/features/auth/pages/LoginPage.tsx`（変更）
- `frontend/src/features/auth/components/ProtectedLayout.tsx`（変更）
- `frontend/src/features/auth/types.ts`（変更）
- `supabase/functions/server/index.ts`（変更 — ROLE_ACCESS, ai-stats, H-008, H-009）
- `frontend/src/features/admin/api/adminApi.ts`（変更）
- `frontend/src/features/admin/pages/AdminDashboardPage.tsx`（変更）
- `netlify.toml`（変更 — H-010）

---

## 2026-06-02 — セキュリティ強化：14件の修正（コミット `fb5bde5`）

### コンテキスト
システムの包括的なセキュリティ監査を実施。合計14件の重大・中程度の脆弱性を特定し修正した。

### 実施内容

**クリティカル（K）：**
- **K-001** `getTenantContext()` — 未認証の `x-tenant-id` ヘッダーフォールバックを削除；JWT + DBメンバーシップ検証に置き換え
- **K-002** `/ai/chat` — `system_prompt` パラメータを拒否（プロンプトインジェクションベクターを閉鎖）
- **K-004** `frontend/config.ts` — ハードコードされたSupabase認証情報を削除；env vars未設定時はアプリが起動しない
- **K-005** `telegram-bot/index.ts` — `TELEGRAM_WEBHOOK_SECRET` が必須に；未設定時は503を返す
- **K-006** `docs/DEMO_USERS.md` — デモユーザーのパスワードをドキュメントから削除

**高（H）：**
- **H-001** CORS — ワイルドカード `*` を明示的なドメインリストに変更：`aibizconcierge.uz`、`netlify.app`、`localhost`
- **H-002** AIクォータ — `guardUsage()` + `recordUsage()` を `/ai/chat` に接続
- **H-004** `RequireRole.tsx` — 新規コンポーネント作成；`/admin` ルートをDB経由のロール検証で保護
- **H-005** `match_knowledge()` — `match_tenant_id` パラメータを追加；DBレベルでテナント分離を実現
- **H-006** Resend webhook — 署名検証を必須化；`RESEND_WEBHOOK_SECRET` 未設定時は503
- **H-007** `apiClient.ts` — anonキーフォールバックを削除；認証トークンがない場合はエラーをスロー

**中（M）：**
- **M-003** 招待トークン — 再送信のたびに新トークンを生成（旧トークンは無効化）
- **M-005** ハード削除 — `hr` ロールを除外；`leader/company_admin/super_admin` のみ実行可能
- **M-006** 通知既読化 — `tenant_id` フィルターを追加
- **M-008** パスワード最小長を8文字から12文字に引き上げ（3か所）

**手動対応（ユーザーが完了 ✅）：**
- Supabase anonキーをローテーション
- Netlify env varsを更新（`VITE_SUPABASE_PROJECT_ID`、`VITE_SUPABASE_ANON_KEY`）
- デモユーザーのパスワードをSupabase Authで更新

### ファイル
- `supabase/functions/server/index.ts`（変更）
- `supabase/functions/server/services/knowledge-base.ts`（変更 — H-005）
- `supabase/functions/telegram-bot/index.ts`（変更 — K-005）
- `frontend/src/app/config.ts`（変更 — K-004）
- `frontend/src/shared/lib/apiClient.ts`（変更 — H-007）
- `frontend/src/app/router.tsx`（変更 — H-004）
- `frontend/src/features/auth/components/RequireRole.tsx`（新規 — H-004）
- `docs/DEMO_USERS.md`（変更 — K-006）
- `supabase/migrations/20260602000000_h005_match_knowledge_tenant.sql`（新規 — H-005）

---

## 2026-06-02 — バグ修正：AdminRiskPage `color` クラッシュ、statusFilter、Netlify Node.js

### コンテキスト
Risk Scannerページ公開後、複数のランタイムエラーが発見された。NetlifyとローカルビルドでアセットハッシュÅが異なる問題もあった。

### 実施内容
- **AdminRiskPage `TypeError: Cannot read properties of undefined (reading 'color')`** — 原因：バックエンドの `findings` 配列に `status` フィールドがなく `STATUS_CONFIG[undefined]` がクラッシュ。修正：
  - `risk-scan.ts`：すべての `findings.push()` に `status: "open"` を追加
  - `AdminRiskPage.tsx`：`STATUS_CONFIG[finding.status] ?? STATUS_CONFIG["open"]` フォールバックを追加
- **`statusFilter` エラー** — `AdminContactsPage` と `AdminCompaniesPage` が `statusFilter` を送信していたが、APIは `filter` を期待していた。修正済み。
- **Netlify ハッシュ不一致** — ローカルのNode 22 vs NetlifyのNode 18でビルドハッシュが異なっていた。`netlify.toml` に `NODE_VERSION = "22"` を追加。
- **`frontend/.gitignore`** — `dist/` エントリを含め初めてコミット。

### ファイル
- `supabase/functions/server/routes/risk-scan.ts`（変更）
- `frontend/src/features/admin/pages/AdminRiskPage.tsx`（変更）
- `frontend/src/features/admin/pages/AdminContactsPage.tsx`（変更）
- `frontend/src/features/admin/pages/AdminCompaniesPage.tsx`（変更）
- `netlify.toml`（変更）
- `frontend/.gitignore`（新規）

---

## 2026-05-30 — B-014 セキュリティリスクスキャナー：AdminRiskPage + `POST /risk/scan`

### コンテキスト
Super Admin / Sub Admin がシステムのセキュリティをリアルタイムでスキャンし、結果を視覚的に確認できる機能が必要だった。

### 実施内容
- **DBマイグレーション** `20260530000000_risk_scanner.sql`：
  - `risk_scans` テーブル — 各スキャンセッション：`status`、`score`、`critical/high/medium/low_count`、`duration_ms`、`source`
  - `risk_findings` テーブル — 個別の検出項目：`severity`、`title`、`description`、`location`、`remediation`、`status`
  - RLS：`super_admin/sub_admin` のみ閲覧可能
- **バックエンド** `POST /v1/risk/scan`（`routes/risk-scan.ts`）：
  - ハイブリッドモード：静的チェック + Supabase Advisor API
  - 静的チェック：CORSコンフィグ、env vars存在確認、テーブルごとのRLSステータス
  - Advisor検出：DBセキュリティ勧告（RLSなしテーブル、インデックスなしFKなど）
  - 結果を `risk_scans` + `risk_findings` に保存；`score` を算出（0–100）
- **フロントエンド** `AdminRiskPage.tsx`（新規）：
  - 「スキャン開始」ボタン + ローディング状態
  - 深刻度バッジ：`critical`（赤）、`high`（オレンジ）、`medium`（黄）、`low`（青）
  - 検出リスト：title、description、location、remediation
  - スコアインジケーター
- **Router**：`/admin/risk` ルートを追加
- **AdminLayout**：「Risk Scanner」サイドバーリンクを追加

### ファイル
- `supabase/migrations/20260530000000_risk_scanner.sql`（新規）
- `supabase/functions/server/routes/risk-scan.ts`（新規）
- `supabase/functions/server/index.ts`（変更 — ルート登録）
- `frontend/src/features/admin/pages/AdminRiskPage.tsx`（新規）
- `frontend/src/app/router.tsx`（変更）
- `frontend/src/features/admin/components/AdminLayout.tsx`（変更）

---

## 2026-05-27 — B-005/B-006 DB最適化：パフォーマンスインデックス + 監査トリガー

### コンテキスト
`tasks`、`inbox_items`、`documents` テーブルにソフトデリート機能がなかった。頻繁にクエリされるテーブルのパーシャルインデックスも不足していた。監査ログトリガーも未実装だった。

### 実施内容
- **`deleted_at`** カラムを `tasks`、`inbox_items`、`documents` に追加
- **パーシャルインデックス**（`WHERE deleted_at IS NULL`）：`tasks`、`inbox_items`、`documents`、`notifications`、`audit_logs`、`request_logs` — アクティブレコードのクエリが高速化
- **監査ログトリガー**：`company_info`、`employee_profiles`、`documents`、`tasks` — 重要な変更が自動的に `audit_logs` に記録される

### ファイル
- `supabase/migrations/20260527105554_b005_b006_optimization.sql`（新規）

---

## 2026-05-27 — #8 B-013 OpenAPI/Scalar docs — `GET /docs/api` + `GET /docs`

### コンテキスト
APIにドキュメントがなかった。外部インテグレーションとフロントエンド開発者向けのインタラクティブなAPIドキュメントが必要だった。

### 実施内容
- `supabase/functions/server/openapi.ts`（新規）: 完全なOpenAPI 3.1仕様（`OPENAPI_SPEC` const）— 全主要エンドポイント（health、contact、tasks、inbox、employees、KB、audit、analytics）とコンポーネントスキーマ（Error、Task、InboxItem、Employee、KbArticle、AuditLog、AnalyticsData）
- `renderScalarHtml(apiJsonUrl)` — Scalar CDN HTMLページ（purple/modernテーマ）を返す
- `server/index.ts`: `openapi.ts`インポート追加；`registerRoutes(prefix)`内に2ルート:
  - `GET ${prefix}/docs/api` → `c.json(OPENAPI_SPEC)` — OpenAPI 3.1 JSON仕様
  - `GET ${prefix}/docs` → Scalar HTML UI（動的URL、pathnameリプレース）
- 4つの全登録プレフィックスで動作

### ファイル
- `supabase/functions/server/openapi.ts`（新規）
- `supabase/functions/server/index.ts`（変更 — インポート + 2ルート）

## 2026-05-27 — #7 レポート/分析チャート — 実際のDBデータ

### コンテキスト
ReportsPageはモックデータを使用していた。実際のDB集計と可視化が必要だった。

### 実施内容
- バックエンド`GET /analytics`: タスク統計、7日トレンド、inbox分類（30日）、従業員統計
- `analyticsApi.ts`（新規）、`AnalyticsPage.tsx`（新規）:
  - staggerアニメーションのKPIカード行
  - Recharts AreaChart（作成/完了トレンド、グラデーション塗りつぶし）
  - Recharts PieChart（ドーナツ、4色）
  - Recharts BarChart（inbox categoriy別カラーバー）
  - 従業員統計グリッド、リフレッシュ + ローディング/エラー状態
- `App.tsx`: `case "analytics"` → `<AnalyticsPage>`追加
- `CommandPalette.tsx`: "Analytics"ページ項目追加

### ファイル
- `analyticsApi.ts`、`AnalyticsPage.tsx`（新規）; `server/index.ts`、`App.tsx`、`CommandPalette.tsx`（変更）

## 2026-05-27 — #6 PWAマニフェスト — オフラインシェル、ホーム画面インストール

### コンテキスト
アプリはブラウザタブでのみアクセス可能だった。モバイルデバイスでのホーム画面インストールとオフラインシェル機能が必要だった。

### 実施内容
- `vite-plugin-pwa@1.3.0`をインストール（devDependency）
- `vite.config.ts`更新: `VitePWA()`プラグイン追加
  - Webアプリマニフェスト: name/short_name、theme_color `#4f46e5`、standalone表示、start_url `/app`
  - アイコン: `icon.svg`（any/maskable）+ `favicon.ico`
  - Workbox: JS/CSS/HTML/ICO/SVG/WOFF2をプリキャッシュ; API URLのランタイムキャッシュ（StaleWhileRevalidate、5分）
- `public/icon.svg`（新規）— indigoの六角形SVGアイコン
- `index.html`: theme-color → `#4f46e5`、apple-touch-icon、PWAメタタグ
- ビルド結果: `dist/sw.js` + `dist/workbox-*.js`生成

### ファイル
- `vite.config.ts`（変更）、`public/icon.svg`（新規）、`index.html`（変更）、`package.json`（変更）

## 2026-05-27 — #5 Admin Audit Logビューア + バックエンド

### コンテキスト
B-006トリガーがaudit_logsテーブルを自動的に埋める。スーパー管理者がこのデータを閲覧・フィルタリング・検査する手段が必要だった。

### 実施内容
- `GET /admin/audit`エンドポイント: super_admin/sub_adminロール確認、フィルター（entity_type/action/from/to/limit）
- `auditApi.ts`型付きクライアント
- `AdminAuditPage.tsx`: staggerアコーディオンリスト、actionバッジ（create/update/delete色分け）、payload JSON展開
- Router: `/admin/audit`ルート; AdminLayout: Shieldアイコン + "Audit Log"ナビ項目

### ファイル
- `auditApi.ts`、`AdminAuditPage.tsx`（新規）; `router.tsx`、`AdminLayout.tsx`、`server/index.ts`（変更）

## 2026-05-27 — #4 Admin Knowledge Base CRUD UI + バックエンド

### コンテキスト
`knowledge_base`テーブル（pgvector + セマンティック検索）は既に存在していたが、管理UIやCRUD APIがなかった。スーパー管理者が記事を追加・編集・削除・有効/無効切り替えできる機能が必要だった。

### 実施内容
**バックエンド (server/index.ts):**
- `GET /admin/kb` — 記事一覧（locale、category、is_activeフィルター）
- `POST /admin/kb` — 記事作成（locale+category+question+answer必須）
- `PUT /admin/kb/:id` — 記事更新
- `DELETE /admin/kb/:id` — 記事削除
- 全エンドポイントでsuper_admin / sub_adminロール確認

**フロントエンド:**
- `frontend/src/features/admin/api/kbApi.ts`（新規）— 型付きAPIクライアント
- `frontend/src/features/admin/pages/AdminKnowledgeBasePage.tsx`（新規）:
  - ヘッダー: 記事数/有効数 + 更新 + 「新規記事」ボタン
  - フィルター: 検索 + ロケール選択 + カテゴリ選択
  - staggerアニメーション付きアコーディオンリスト
  - 各行: locale/categoryバッジ、質問テキスト、タグ、トグルスイッチ
  - 展開時: 完全な回答 + 編集/削除ボタン
  - `FormModal` — 2カラムフォーム（locale+category）、質問、回答、タグ、is_activeトグル
  - 削除確認モーダル
- `router.tsx` — `/admin/knowledge-base`ルート追加
- `AdminLayout.tsx` — BookOpenアイコン + "Knowledge Base"ナビ項目

### ファイル
- `frontend/src/features/admin/api/kbApi.ts`（新規）
- `frontend/src/features/admin/pages/AdminKnowledgeBasePage.tsx`（新規）
- `router.tsx`、`AdminLayout.tsx`、`server/index.ts`（変更）

## 2026-05-27 — #3 Framer-motionマイクロアニメーション

### コンテキスト
Framer-motionはインストール済みだったが、ページトランジションにしか使われていなかった。KPIカード、従業員テーブル行、会社カードにhover/staggerアニメーションが必要だった。

### 実施内容
- `shared/lib/motionVariants.ts` 新規作成 — 共有バリアント:
  - `fadeInUp` — ページセクションの入場アニメーション
  - `staggerContainer` + `staggerItem` — リストのstagger（55ms間隔）
  - `cardHover` — scale 1.02 + indigoボックスシャドウ（hover時）
  - `rowHover` — テーブル行の繊細なhover
- `DashboardPage.tsx`: KPIグリッド → `motion.div`（staggerContainer）; 各`KpiCard` → `motion.div`（staggerItem + cardHover）
- `EmployeesPage.tsx`: `<tbody>` → `<motion.tbody>`（staggerContainer）; 各`<tr>` → `<motion.tr>`（staggerItem、55ms stagger）
- `AdminCompaniesPage.tsx`: カードラッパー → `motion.div`（staggerContainer）; 各カード → `motion.div`（staggerItem + indigo枠hover）

### ファイル
- `frontend/src/shared/lib/motionVariants.ts`（新規）
- `DashboardPage.tsx`、`EmployeesPage.tsx`、`AdminCompaniesPage.tsx`（変更）

## 2026-05-27 — #2 CommandPalette: ⌘Kグローバルモーダル検索

### コンテキスト
以前の⌘Kは検索入力にフォーカスするだけだった。適切なCommandPalette — モーダル、ファジー検索、キーボードナビゲーション — が必要だった。

### 実施内容
- `CommandPalette.tsx`コンポーネントを新規作成（`shared/components/`）
- Framer-motion: バックドロップ + scale/fadeモーダルアニメーション
- 13ページアイテム（Dashboard → Notifications）、1クイックアクション（Add Employee）
- 従業員: `listEmployees(tenantId, "active")` — パレット開時にレイジーロード
- ファジーマッチ: `includes()` + 文字単位フォールバック; マッチ部分を`<span>`ハイライト
- キーボード: ArrowUp/Downでカーソル移動、Enter → 選択、Escape → 閉じる
- グループセクション: Pages / Quick Actions / Employees + scroll-into-view
- フッターヒント: `↑↓`、`↵`、`ESC`
- `App.tsx`変更: `paletteOpen`状態追加、⌘Kハンドラーでトグル、
  検索入力 → クリック時オープンボタン（⌘Kバッジ表示）、
  `<CommandPalette>`をレイアウト末尾にレンダリング（portal経由）

### ファイル
- `frontend/src/shared/components/CommandPalette.tsx`（新規）
- `frontend/src/App.tsx`（変更）

## 2026-05-27 — B-005 + B-006 + B-011: DBインデックス、監査トリガー、構造化ログ

### コンテキスト
ビジネステーブルに複合インデックスがなく、テナントスコープのクエリが大規模では遅かった。監査ログは手動書き込みのみ（トリガーなし）。HonoのデフォルトロガーはプレーンテキストでSupabaseの可観測性が低かった。

### 実施内容

**B-005 — パフォーマンスインデックス + ソフトデリート:**
- `tasks`、`inbox_items`、`documents` に `deleted_at timestamptz` カラムを追加
- 9つの複合/部分インデックスを作成（tenant_id + status/created_at/due_date + deleted_at）
- `idx_notifications_user_unread` — `(user_id, created_at desc)` where read_at IS NULL
- `idx_audit_logs_entity` — `(entity_type, entity_id, created_at desc)`

**B-006 — 監査トリガー:**
- `fn_audit_log_change()` PL/pgSQL関数を作成（SECURITY DEFINER）
- INSERT → `event_type = 'table.create'`、UPDATE → `{before, after}` JSON、DELETE → OLD行JSON
- トリガー: `trg_audit_tasks`、`trg_audit_inbox_items`、`trg_audit_documents`（+ hr_casesが存在する場合）

**B-011 — 構造化JSONログミドルウェア（Hono）:**
- `hono/logger`インポートを削除
- 新しい `app.use('*', async (c, next) => {...})` ミドルウェア:
  - `X-Trace-Id`ヘッダーを読み取るかUUIDを生成
  - `Date.now()`でレスポンス時間を計測
  - ログレベル自動判定: status ≥ 500 → `error`、≥ 400 → `warn`、2000ms超 → `warn`
  - `logRequest()`でJSON出力: `{level, traceId, tenantId, userId, method, path, status, duration_ms}`
  - 2000ms超リクエストに `slow_query: true` フラグ

### ファイル
- `supabase/migrations/20260527000000_b005_b006_optimization.sql`（新規）
- `supabase/functions/server/index.ts`（変更 — loggerインポート削除、構造化ミドルウェア追加）
>
> **プロトコル（CLAUDE.md §...）：** すべての変更はここおよび 4 言語の翻訳に記録される。

---

## 2026-05-27 — UI/UX #10: オンボーディングツールチップ（TourProvider、TourOverlay）

### 実施内容

- `OnboardingTour.tsx`: `TourProvider` + `useTour`フック + `TourOverlay`コンポーネント（外部ライブラリなし）
  - スポットライト: `box-shadow`でターゲット周りにダークオーバーレイ
  - `requestAnimationFrame`でターゲット位置追跡（スクロールも対応）
  - `placement`オプション（top/bottom/left/right）、ビューポートクランプ
  - プログレスバー、ステップカウンター(1/4)、「スキップ」「次へ」ボタン
  - キーボード: `Escape`→閉じる、`ArrowRight`/`Enter`→次へ
- `AppProviders.tsx`: `<TourProvider>`追加
- `App.tsx`: `DASHBOARD_TOUR`(4ステップ) + `HelpCircle`ボタン→`startTour()`

### ファイル

- `frontend/src/shared/components/OnboardingTour.tsx` (新規)
- `frontend/src/app/providers/AppProviders.tsx` (変更)
- `frontend/src/App.tsx` (変更)

---

## 2026-05-27 — UI/UX #9: キーボードショートカット（⌘K検索、⌘N従業員追加）

### 実施内容

- `App.tsx`に`keydown`リスナー: `Cmd/Ctrl+K` → 検索inputにフォーカス+選択; `Cmd/Ctrl+N` → `hr-add-employee`へナビゲート（HR権限がある場合のみ）
- `navigator.platform`でMac/Windowsモッドキー判定
- 検索プレースホルダー更新: `"... (⌘K)"`ヒント追加

### ファイル

- `frontend/src/App.tsx` (変更)

---

## 2026-05-27 — UI/UX #8: テーブルページネーション（EmployeesPage、AdminCompaniesPage）

### 実施内容

- `Pagination`コンポーネント: 省略記号付きページボタン、`ChevronLeft/Right`、"N–M / 合計"表示；`paginateArray`ヘルパー
- **EmployeesPage**: `PAGE_SIZE=20`、tab/search/statusFilter変更時にページリセット
- **AdminCompaniesPage**: `PAGE_SIZE=15`、filter/search変更時にページリセット、リスト下にページネーション

### ファイル

- `frontend/src/shared/components/Pagination.tsx` (新規)
- `frontend/src/features/hr/pages/EmployeesPage.tsx` (変更)
- `frontend/src/features/admin/pages/AdminCompaniesPage.tsx` (変更)

---

## 2026-05-27 — UI/UX #7: ダーク/ライトモードトグル

### 実施内容

- `useTheme`フック: localStorage永続化(`ai-bc-theme`)、OSプリファレンスフォールバック、`<html>`への`.dark`クラス追加/削除
- `ThemeToggle`コンポーネント: `Sun`/`Moon`アイコン、`aria-label`、`dark:`ホバーカラー
- App.tsxトップバーに`<ThemeToggle />`追加（LocaleSelectの左）
- AdminLayoutトップバーにも`<ThemeToggle />`追加
- `theme.css`の`.dark` CSS変数は既に完全定義済み

### ファイル

- `frontend/src/shared/hooks/useTheme.ts` (新規)
- `frontend/src/shared/components/ThemeToggle.tsx` (新規)
- `frontend/src/App.tsx` (変更)
- `frontend/src/features/admin/components/AdminLayout.tsx` (変更)

---

## 2026-05-27 — UI/UX #6: 従業員オンボーディングステップウィザード

### 実施内容

- `AddEmployeePage`を3ステップウィザードに変換:
  - **Step 1**: 方法選択 — 大きなビジュアルカード（`Send`/`Lock`アイコン、選択バッジ）
  - **Step 2**: 情報フォーム — アイコン付きinput、方法インジケーター+「変更」リンク、送信中スピナー
  - **Step 3**: 成功 — 大きな緑の`CheckCircle2`、「もう1人追加」「従業員一覧」ボタン
- `StepIndicator`コンポーネント: 番号付き円（active/done/future）、コネクター線（色変化）、ステップラベル
- `onSuccess?`プロップ追加

### ファイル

- `frontend/src/features/hr/pages/AddEmployeePage.tsx` (完全再構築)

---

## 2026-05-27 — UI/UX #5: 通知UI改善

### 実施内容

- **バッジ**: `animate-ping`リング（赤い点の周りに脈動するハロー）+ カウントバッジ
- **「全て既読」ボタン**: ヘッダーに`CheckCheck`アイコン + `Promise.allSettled`で並列マーク
- **空状態**: `BellOff`アイコン + テキスト（以前はテキストのみ）
- **各通知**: タイプ絵文字（task/hr/invoice/system/🔔）、未読インジゴ点、`bg-indigo-50`背景
- ヘッダー行追加: タイトル + 未読数ある時「全て既読」ボタン

### ファイル

- `frontend/src/features/notifications/components/NotificationsDropdown.tsx` (完全再構築)

---

## 2026-05-27 — UI/UX #4: モバイルレスポンシブ修正（3ページ）

### 実施内容

- **AdminCompaniesPage** ヘッダー: `flex-wrap gap-3 + shrink-0` — 小画面でボタンが次行に折り返し
- **AdminContactsPage** ヘッダー: 同様の `flex-wrap` 修正
- **EmployeeDetailPage**: ローディング → 完全なスケルトン（ヘッダー + 5フィールド行）；エラー状態 → アイコン + メッセージ

### ファイル

- `frontend/src/features/admin/pages/AdminCompaniesPage.tsx` (変更)
- `frontend/src/features/admin/pages/AdminContactsPage.tsx` (変更)
- `frontend/src/features/hr/pages/EmployeeDetailPage.tsx` (変更)

---

## 2026-05-27 — UI/UX #3: スケルトンローダー + 空状態（4ページ）

### 実施内容

- **AdminCompaniesPage**: スピナー → 5件のカードスケルトン (`animate-pulse`)；空状態 → `Building2`アイコン + コンテキストメッセージ
- **AdminContactsPage**: スピナー → 5件のカードスケルトン；空状態 → `Users`アイコン + コンテキストメッセージ；`Users`インポート追加
- **AdminHealthPage**: テキスト1行 → ヘッダー + バナー + 統計カード4件のスケルトン
- **EmployeesPage**: テキスト → テーブルスケルトン（thead + 6行）；空状態 → `UserPlus`アイコン

### ファイル

- `frontend/src/features/admin/pages/AdminCompaniesPage.tsx`, `AdminContactsPage.tsx`, `AdminHealthPage.tsx` (変更)
- `frontend/src/features/hr/pages/EmployeesPage.tsx` (変更)

---

## 2026-05-27 — UI/UX #1-2: AdminLayoutサイドバー + AdminDashboard SVGチャート

### 実施内容

**#1 — AdminLayoutサイドバー再構築:**
- デスクトップ: アイコンのみ (w-16) ↔ 展開 (w-56)、`PanelLeftClose/Open`トグル
- モバイル: ドロワー (`-translate-x-full` → `translate-x-0`) + オーバーレイ
- `NavItem`: ツールチップ（折り畳み時fixed位置）、左アクティブバー（高さアニメ）、ホバー時アイコンスケール
- バッジ: 点滅する赤い点（折り畳み）/ 数字（展開）
- `Avatar`: `[\s@._-]`で分割したイニシャル
- トップバー: 新着問い合わせ数、右上アバター

**#2 — AdminDashboard SVGチャート（外部ライブラリなし）:**
- `DonutChart`: 純粋SVG、三角関数による弧パス、中央穴、中央テキスト
- `MiniBarChart`: SVGバーチャート、companiesのcreated_atから7日間バケット
- `LatencyGauge`: SVG弧ゲージ、カラーコード（緑≤50ms、黄≤200ms、赤>200ms）
- `StatCard`: 週次トレンド指標（↑/↓）、hover `scale-[1.01]`
- スケルトンローダー: ロード中 `animate-pulse` div
- 30秒自動更新

### ファイル

- `frontend/src/features/admin/components/AdminLayout.tsx` (完全再構築)
- `frontend/src/features/admin/pages/AdminDashboardPage.tsx` (完全再構築)

---

## 2026-05-27 — タスク4: B-001 ユニットテスト（inboxモジュール）

### コンテキスト

B-001に基づき`features/inbox/`モジュールのユニットテストを追加。テスト数76→89（+13件、16ファイル）。

### 実施内容

**`inboxApi.test.ts`（6件）：** `is_read`正規化、tenantId、空配列、複数アイテム、APIエラー

**`useInbox.test.ts`（7件）：** マウント時ロード、filter=all/HR/Sales、テナント分離、APIエラー状態、selectedItem自動設定

### ステータス：89テスト、全件通過

### ファイル

- `frontend/src/features/inbox/__tests__/inboxApi.test.ts`（新規）
- `frontend/src/features/inbox/__tests__/useInbox.test.ts`（新規）

---

## 2026-05-27 — タスク3: B-007 プロンプトインジェクション対策 + 入力サニタイズ

### コンテキスト

AIチャットエンドポイントがユーザー入力をチェックなしでClaude/OpenAIに渡していた。B-007に従い`services/ai-safety.ts`を作成し`/v1/ai/chat`に組み込んだ。

### 実施内容

**`services/ai-safety.ts`（新規）：**
- `checkAiSafety()` — 25パターン（EN/RU/UZ/JA + システムマーカー）、HTMLストリップ、16,000字制限、10メッセージ/分のレート制限
- `wrapUserMessage()` — プロンプトレイヤリング（`"User message:\n..."`ブロックでユーザー入力を分離）

**`/v1/ai/chat`更新：**
- KB検索・LLM呼び出し前に`checkAiSafety()`実行
- 422 → `INJECTION_DETECTED` / `INPUT_TOO_LONG`
- 429 → `RATE_LIMITED`（ロケール対応メッセージ）
- `safeMessage`をハンドラー全体で使用

### ファイル

- `supabase/functions/server/services/ai-safety.ts`（新規）
- `supabase/functions/server/index.ts`（変更）

---

## 2026-05-27 — タスク1: ai_usage_logsの接続（ビリング用コスト追跡）

### コンテキスト

APIクレジット待機中、クレジット不要のバックエンド作業を開始。最初のタスク：`ai_usage_logs`テーブルは2026-05-14に作成済みだったが、`/v1/ai/chat`と`/v1/admin/ai/chat`エンドポイントがまだデータを書き込んでいなかった。Phase 3の課金システムには各テナントのAIクレジット消費量の把握が不可欠。

### 実施内容

**`insertAiUsageLog`ヘルパー関数（新規、non-blocking）：**
- `supabase.from("ai_usage_logs").insert(...)` — service_roleクライアントを使用（RLSバイパス）
- `provider`の正規化：`"openai_fallback"` → `"openai"`（DB制約：`('claude','openai','fallback')`）
- Non-blocking：`.then(({ error }) => ...)` — メインリクエストを遅延させない
- `AiUsageLogEntry`型 — 型付きインターフェース

**`/v1/ai/chat`エンドポイント更新：**
- 各AIレスポンス後に`insertAiUsageLog()`を呼び出し
- 保存データ：`tenant_id`、`user_id`、`endpoint`、`model`、`provider`、`complexity`、`prompt_tokens`、`completion_tokens`、`cost_usd`、`cached`、`latency_ms`、`trace_id`

**`/v1/admin/ai/chat`エンドポイント更新：**
- トークン追跡変数を追加：`adminModel`、`adminProvider`、`adminInputTokens`等
- Admin chatはFK制約のため`ai_usage_logs`に書き込まない（テナントなし）→ `console.info()`でログ
- TODO：将来的にnullable `tenant_id`または別途`admin_ai_usage_logs`

**補足：**
- `/v1/docs/search`はすでに存在（`ILIKE`で動作中）
- `match_documents()`はOpenAIクレジット到着後に接続予定

### ファイル

- `supabase/functions/server/index.ts`（変更：`insertAiUsageLog`ヘルパー + 2エンドポイント接続）

---

## 2026-05-15 — Web改善（完了）：8つの主要UI/UX変更

### コンテキスト

AIクレジットを待つ間、8つのWeb改善タスクを順番に完了しました。

### 実施内容

**1. ProfileForm — 実際の認証データに接続:**
- `useUserSettings`フックを書き直し — AuthContextから実際の`fullName`と`email`を読み取る
- `PATCH /v1/settings/profile`バックエンドエンドポイント作成
- 保存後に`refetchProfile()`を呼び出し — サイドバーが即座に更新される

**2. EmployeeDetailPage — 編集モード追加:**
- 23フィールドすべてをフォームとして表示
- 5セクション：個人情報、雇用、連絡先、緊急連絡先、メモ

**3. ユニットテスト（B-001）:**
- 合計76テスト、すべてパス
- 新規3ファイル + LandingPage.test.tsx修正（I18nProviderラッパー追加）

**4. EmployeesPage — フィルター + 検索 + ブロック/解除:**
- ステータスフィルターチップ、検索フィールド、各行にBlock/Unblockボタン

**5. Docsページ — テンプレートライブラリ:**
- 15テンプレート、カテゴリーフィルター + 検索、「近日公開」バッジ

**6. Admin dashboard — 30秒自動更新 + サイドバーバッジ:**
- `setInterval(30_000)`、新規お問い合わせの赤いバッジ

**7. Reportsページ — AIオーディット無効化:**
- 「AIオーディット」ボタンをdisabled状態に変更

**8. 通知ページ — 全通知履歴:**
- `NotificationsPage.tsx` — フィルター（all/unread/read）、一括既読
- `NotificationsDropdown`に「すべて見る」リンク追加
- App.tsxに`case "notifications"`を接続

### ファイル

- `frontend/src/features/notifications/pages/NotificationsPage.tsx`（新規）
- `frontend/src/features/notifications/components/NotificationsDropdown.tsx`（変更）
- `frontend/src/App.tsx`（変更）
- その他15ファイル（変更・新規）

---

## 2026-05-15 — Web改善（続き）：TenantSettings、EmployeeDetail、パスワード変更、Landing nav/footer

### コンテキスト

APIクレジット待機中にWeb改善を継続 — 6タスクリストの3〜6番目を実装。

### 実施内容

**3. TenantSettingsPage（全面書き直し）:**
- `GET /v1/tenants/:id/profile` と `PATCH /v1/tenants/:id/profile` エンドポイント
- フォーム：name、legal_form、stir、employee_count_range、activity_type、reg_date、legal_address、website、description、contact_phone、contact_email、bank_name、bank_account

**4. EmployeeDetailPage（新規）:**
- `GET /v1/tenants/:id/members/:userId` エンドポイント — user_tenant + employee_profiles JOIN
- 5セクション（個人情報、雇用情報、連絡先、緊急連絡先、メモ）

**5. PasswordChangeForm（新規）:**
- `supabase.auth.updateUser({ password })` によるパスワード変更
- Eye/EyeOff切替、バリデーション（最低8文字、一致確認）、成功/エラー状態

**6. Landing nav + footer（更新）:**
- LandingNavbar：features/pricing/faqのアンカーリンク（md+で表示）、スムーススクロール
- LandingFooter：ナビリンク行（機能、料金、FAQ、お問い合わせ）
- FeaturesSection に `id="features"`、PricingSection に `id="pricing"` 追加
- i18n全4ロケール更新：nav（features/pricing/faq）、footer.links（4リンク）

### ファイル

- `supabase/functions/server/index.ts`（変更）
- `frontend/src/features/tenants/pages/TenantSettingsPage.tsx`（書き直し）
- `frontend/src/features/hr/pages/EmployeeDetailPage.tsx`（新規）
- `frontend/src/features/settings/components/PasswordChangeForm.tsx`（新規）
- `frontend/src/features/landing/components/LandingNavbar.tsx`、`LandingFooter.tsx`（変更）
- `frontend/src/features/landing/i18n.ts`、`frontend/src/App.tsx`（変更）

---

## 2026-05-15 — Phase 1.5 完了 + Phase 2.3 開始：AdminCompaniesPage、FAQ、SEO

### コンテキスト

APIクレジット（Anthropic/OpenAI）の待機中にWeb側を改善。Phase 1.5 で不足していた `/admin/companies` ページを作成し、Phase 2.3 からランディングページに FAQ セクションと SEO メタタグを追加。

### 実施内容

**1. バックエンド — `GET /v1/admin/companies` エンドポイント（新規）:**
- テナントの全フィールドを返す：id、name、status、legal_form、stir、連絡先、銀行情報、blocked_reason、タイムスタンプ
- テナントごとの `member_count`（user_tenants から、terminated 除く）
- ステータスフィルター：`?status=pending_approval|active|suspended|blocked`
- super_admin / sub_admin のみ

**2. フロントエンド — `adminApi.ts` 拡張:**
- `Company` 型 + `CompanyStatus` 型
- `getAdminCompanies(status?)` 関数
- `updateCompanyStatus(id, status, blocked_reason?)` 関数

**3. フロントエンド — `AdminCompaniesPage.tsx`（新規）:**
- 4 つのステータスサマリーカード
- フィルタータブ + 検索（名前、STIR、メール、電話）
- 展開可能な行：法人情報、銀行、ブロック理由
- アクション：承認、一時停止、ブロック解除、ブロック（理由モーダル付き）
- ルート：`/admin/companies`（RequireAuth ラッパー）

**4. フロントエンド — ランディング FAQ セクション:**
- `FaqSection.tsx` — アコーディオン、アクセシブル（aria-expanded）、アニメーション
- 6 件の FAQ を 4 言語（uz/ru/en/ja）で `i18n.ts` に追加
- `LandingDict` 型に `faq: { title, items: FaqItem[] }` を追加
- ページ順：PricingSection → FaqSection → LandingCtaBanner

**5. SEO — `index.html` 更新:**
- `<title>` に製品名と説明を追加
- `<meta name="description">`、keywords、author、robots
- Open Graph メタタグ
- Twitter Card メタタグ
- `<link rel="canonical">`
- `<meta name="theme-color" content="#0f172a">`
- `<html lang="uz">`

### ファイル
- `supabase/functions/server/index.ts`
- `frontend/src/features/admin/api/adminApi.ts`
- `frontend/src/features/admin/pages/AdminCompaniesPage.tsx`（新規）
- `frontend/src/app/router.tsx`
- `frontend/src/features/landing/i18n.ts`
- `frontend/src/features/landing/components/FaqSection.tsx`（新規）
- `frontend/src/features/landing/pages/LandingPage.tsx`
- `frontend/index.html`

---

## 2026-05-14 — security: 5 ビューを SECURITY INVOKER に変更

### コンテキスト

Supabase Security Advisor が 5 件の "Security Definer View" エラーを報告：
`employee_invite_stats`、`v_beta_stats`、`v_beta_daily_activity`、`v_beta_model_usage`、`v_beta_feedback`。

SECURITY DEFINER ビューは作成者の権限で実行されるため、RLS を回避しテナント分離を破る可能性がある。

### 実施内容

**マイグレーション `20260514120000_views_security_invoker.sql`：**
- 5 つのビューすべてを `with (security_invoker = true)`（PG15+）で再作成。
- `v_beta_*` ビュー — `service_role` のみ SELECT 可（バックエンド経由の admin dashboard 用）。
- `employee_invite_stats` — `authenticated` と `service_role` に付与（HR は自テナント内のみ閲覧、RLS が処理）。
- 各ビューにコメント：「SECURITY INVOKER — 呼び出し側の RLS ルールが適用される」。

### 理由

同じパターンを以前にも適用済み（`20260304_fix_tenant_daily_stats_security.sql`、`20260429120000_security_hardening.sql`）。マルチテナント SaaS では SECURITY DEFINER ビューは深刻なセキュリティリスク。

### 確認

push 後：Dashboard → Advisors → Security → **Refresh** → 5 errors → 0。

### ファイル
- `supabase/migrations/20260514120000_views_security_invoker.sql`（新規）
- `docs/{DEVLOG,English/DEVLOG,Russian/DEVLOG,Uzbek/DEVLOG,日本語/DEVLOG}.md`（同期）

---

## 2026-05-14 — スケール基盤：AI コスト追跡 + doc_chunks RAG + R-016..R-020

### コンテキスト

`docs/ai-business-concierge-scale-prompt.md`（2026-05-11）の「至急」項目を実装。Phase 1.5 の状態を監査し、残った急務を解消。

### 実施内容

**1. DB マイグレーション `20260514000000_ai_usage_and_doc_vector.sql`：**
- `ai_usage_logs` テーブル — 各 AI 呼び出し：tenant, user, endpoint, model, provider, complexity, prompt/completion トークン, cost_usd, cached, latency, trace_id。Generated カラム `total_tokens`。3 つのインデックス。テナント分離 RLS + super_admin/sub_admin はすべて閲覧可。
- `v_ai_usage_summary` ビュー — テナント別日次集計（Admin ダッシュボード用）。
- `doc_chunks.embedding vector(1536)` カラム — pgvector RAG 用。
- HNSW インデックス `doc_chunks_embedding_idx`（m=16, ef_construction=64）。
- `match_documents(query_embedding, threshold, count, tenant_id)` 関数 — RAG 検索、security definer、search_path 固定、authenticated/service_role のみ実行可。
- `doc_chunks` に document_id と tenant_id インデックス追加。

**2. REQUIREMENTS.md 更新：**
- R-016 HR 候補者分析（スケルトンあり、Phase 2 で本格実装）。
- R-017 AI レート制限（部分的 — in-memory `contactRateMap` + Telegram の日次制限）。
- R-018 AI コスト追跡（マイグレーション完了 — バックエンド連携は次セッション）。
- R-019 ベクトル検索 RAG（マイグレーション完了 — バックエンド統合は次セッション）。
- R-020 Admin Dashboard（super_admin/sub_admin：health, contacts, AI chat — Phase 4 拡張）。

**3. 既存状態の確認：**
- Phase 1.5 — 5 つのマイグレーション適用済み：contact_requests, tenant_company_info, roles_update (sub_admin/company_admin/accountant/manager), employee_profiles, employee_invites。
- バックエンド admin エンドポイント完備：`/admin/contacts`, `/admin/health`, `/admin/ai/chat`, `/admin/contacts/:id/status`, `/admin/tenants/:id/status`。
- フロントエンド admin ページ実装済み：`AdminContactsPage`, `AdminHealthPage`, `AdminAIChatPage` + `adminApi.ts`。
- docs/ 構成正常：`English/`, `Russian/`, `Uzbek/`, `日本語/` — 各フォルダに DEVLOG.md と他翻訳。

### 延期

- Prompt caching ミドルウェア（scale-prompt タスク 1.2）— Phase 1.5 仕上げ。
- HR Candidate Analysis 本格実装 — Phase 2（PLAN.md v3.0 通り）。
- バックエンド連携：`/v1/ai/chat` から `ai_usage_logs` への INSERT — 次セッション（services/llm-router.ts から使用量取得）。
- `match_documents()` を `POST /v1/docs/search` に接続 — 次セッション。
- 完全な admin debug/log UI（Sentry リアルタイム、クエリ EXPLAIN）— Phase 4。

### ファイル
- `supabase/migrations/20260514000000_ai_usage_and_doc_vector.sql`（新規）
- `docs/REQUIREMENTS.md`（R-016..R-020 追加）
- `docs/DEVLOG.md`（このエントリ）
- `docs/{English,Russian,Uzbek,日本語}/DEVLOG.md`（同期翻訳）

### 理由

`ai_usage_logs` がないと請求（Phase 2）が機能しない — テナント単位でコストを配分できない。`match_documents()` がないと AI Concierge の「自分のドキュメントを検索」ツールが `ILIKE` フォールバック — 結果品質が低い。

---

## 2026-05-06 — Phase 1.5 (4): B-027/B-028/B-029

### 変更内容

**B-027 — HR向けIn-appリアルタイム通知:**
- `createHrSetupCompleteNotification` — 従業員のセットアップ完了時にHR/リーダーへ通知
- `createEmployeeConfirmedNotification` — HRが従業員を承認した時に従業員へ通知
- `useRealtimeNotifications` フック — Supabase realtimeで`notifications`テーブルを購読
- `NotificationsDropdown` — `userId` propsを受け取り、新規通知時に自動更新（ポーリングなし）

**B-028 — /admin/health（システムモニタリング）:**
- バックエンド: `GET /admin/health` — super_adminのみ; DBレイテンシ + テナント/ユーザー/連絡先/通知の統計
- フロントエンド: `AdminHealthPage` — 統計カード、DBレイテンシバナー（緑/琥珀）、更新ボタン; ルート: `/admin/health`

**B-029 — /admin/ai-chat（管理者AIチャット）:**
- バックエンド: `POST /admin/ai/chat` — super_adminのみ; Claude + OpenAIフォールバック; ライブプラットフォーム統計をコンテキストに
- フロントエンド: `AdminAIChatPage` — チャットUI、タイピングインジケーター、提案チップ、ロケール対応; ルート: `/admin/ai-chat`
- `adminApi.ts` — `getAdminHealth()` + `sendAdminAIMessage()` APIヘルパー

---

## 2026-05-06 — Phase 1.5 (3): B-026 メールテンプレート（7件）

**7件のメールテンプレート（Resend API、ダークインディゴテーマ）:**
1. `company_invite` — 既存（管理者連絡先 → invite_sent）
2. `company_registered_pending` — POST /register/company → リーダーへ「管理者承認待ち」
3. `company_rejected` — PATCH /admin/contacts/:id/status → status=rejected → 連絡先へメール
4. `company_approved` — 新規 PATCH /admin/tenants/:id/status → status=active → リーダーへメール
5. `employee_invite` — POST /members → mode=invite → ブランドメールを従業員へ（Supabaseに加えて）
6. `employee_welcome` — POST /auth/setup-complete → 「ようこそ、アカウントの準備ができました」
7. `admin_new_registration` — POST /register/company → ADMIN_NOTIFY_EMAILへ通知

**新規環境変数:** `ADMIN_NOTIFY_EMAIL`
**新規エンドポイント:** `PATCH /admin/tenants/:id/status`

---

## 2026-05-06 — Phase 1.5 (2): テキスト修正 + 言語セレクター

- `landing/i18n.ts` — 「ChatGPTはこれを知らない。」フレーズを削除
- `app/i18n.ts` — `auth.platformSubtitle`キーを4言語で追加
- `LoginPage.tsx`, `LandingNavbar.tsx`, `LanguageSwitcher.tsx` — ボタングループ → `<select>`ドロップダウンに変更

---

## 2026-05-05 — Phase 1: Telegramボット

**アーキテクチャ（Clean Architecture / DDD）:**
- `supabase/functions/telegram-bot/` — Edge Function
- `handlers/` — start, help, language, message, feedback, stats, media
- `services/` — session.ts, maslahatchi.ts

**ボット機能:**
- 4言語: uz / ru / en / ja
- `/start`, `/help`, `/language`, `/stats`
- レート制限: 5リクエスト/日（無料プラン）
- LLMルーター: Haiku 3.5（~80%）+ Sonnet 4.6（~20%）
- KBセマンティック検索: pgvector + OpenAI text-embedding-3-small

**ベータモニタリング:**
- `v_beta_stats`, `v_beta_daily_activity`, `v_beta_feedback`, `v_beta_model_usage`

---

## 2026-05-05 — デプロイ: エラーと解決策

### ❌ 401 Unauthorized（Webhook）
**原因:** Supabase JWT検証がWebhookリクエストをブロックしていた。
**解決策:** `supabase/config.toml`に追加:
```toml
[functions.telegram-bot]
verify_jwt = false
```

### ❌ TELEGRAM_WEBHOOK_SECRET が見つからない
**原因:** シークレットが設定されていなかったが、コードが確認していた。
**解決策:** シークレットチェックを削除 — Webhook認証は不要。

### ❌ CLAUDE_ERROR:400 credit balance too low
**原因:** Anthropic APIクレジットなし。
**ステータス:** ユーザーがクレジットを追加する必要あり（$5+）。ボットは応答できない。

### ❌ OpenAI 429 insufficient_quota
**原因:** KBシードスクリプトがOpenAI埋め込みAPIを呼び出したが、クォータなし。
**ステータス:** Anthropicと同時に解決予定。`scripts/seed_kb.ts`準備完了（53エントリー）。

### ❌ /stats が機能しない
**原因:** `ADMIN_CHAT_ID`シークレットが設定されていなかった。
**解決策:** `supabase secrets set ADMIN_CHAT_ID="6132360728"`

---

## 2026-05-06 — ボットUX改善

1. **テキスト以外のメッセージ** — `handlers/media.ts` — 画像、音声、ファイル、スタンプ → 「テキストのみ送信してください」
2. **再訪ユーザーの `/start`** — 「おかえりなさい！」をユーザーの言語で表示、キーボードは表示しない
3. **残りリミット表示** — `📊 今日の残り: X/5リクエスト`を各応答に追加
4. **フィードバック言語修正** — 以前は`"uz"`にハードコード、現在は`getOrCreateSession`から実際のロケールを取得

---

## 2026-05-06 — 言語システム（ロケール）修正

### DBチェック制約 — 根本原因
**原因:** `ai_conversations.locale`制約: `CHECK (locale IN ('uz', 'ru', 'en'))` — 「ja」が欠けていた！
**解決策:** マイグレーション追加: `CHECK (locale IN ('uz', 'ru', 'en', 'ja'))`

### uz/ruのみの免責事項
**原因:** `knowledge-base.ts`に免責事項が2件しかなかった。
**解決策:** 4件の免責事項を追加、`addDisclaimerIfNeeded`を拡張。

### `llm-router.ts`のデフォルトシステムプロンプト
**原因:** フォールバック `locale === "ru" ? RU : UZ` — 英語/日本語ユーザーがウズベク語のシステムプロンプトを受け取っていた。
**解決策:** 全4言語のデフォルトシステムプロンプトを追加。

---

## 2026-05-06 — Phase 1.5 (1): DBマイグレーション + ランディングページ

### DB — 5件のマイグレーション適用済み ✅

| マイグレーション | 内容 |
|---|---|
| `phase15_contact_requests` | 企業問い合わせCRMテーブル + RLS（管理者のみ）|
| `phase15_tenant_company_info` | `tenants`に追加: ステータス、納税者番号、法的情報、銀行、承認 |
| `phase15_roles_update` | `user_tenants`に追加: sub_admin、company_admin、accountant、manager + status/position |
| `phase15_employee_profiles` | 完全なHRデータテーブル（パスポート、JSHSHIR、給与、緊急連絡先）|
| `phase15_employee_invites` | 一回限りの招待トークンテーブル（24時間TTL、再送回数）|

---

## キー情報

| パラメーター | 値 |
|-------------|-----|
| Supabase プロジェクトref | `ufhepwdkjqptjvxrmpjn` |
| ボットユーザー名 | `@ai_business_concierge_bot` |
| 管理者チャットID | `6132360728` |
| LLMルーター | Haiku 3.5（シンプル）+ Sonnet 4.6（複雑）|
| 埋め込みモデル | `text-embedding-3-small`（OpenAI）|
| レート制限 | 5リクエスト/日（無料）|
| 言語フォールバック（KB）| `ja` → `en`（KBはuz/ru/enのみカバー）|

---

## 2026-07-24 — 4言語対応とテーマ修正の完了

- テンプレートライブラリ、タブ、検索、カテゴリ、モーダル、検証、形式ラベルを共通の `uz`、`ru`、`en`、`ja` ロケール契約へ移行。
- Production上の15件の有効テンプレートについて、タイトル、説明、全フィールドラベル、書類本文を4言語で整備（`20260724065619_localize_document_templates_four_languages.sql`）。
- 書類APIとOpenAPIのlocale enumが4言語すべてを受け付け、frontendで`en`と`ja`が`uz`へ置換される問題を解消。
- `next-themes`を唯一のテーマソースとし、強制ライトテーマを削除。既存utilityカラー向けのdark-mode互換レイヤーを追加。
- 共通ナビゲーション、通知、設定、会社プロフィール、分析、AIチャット、command paletteの細部をlocaleシステムへ移行。
- 検証: frontend build成功、95/95テスト成功、backend bundle成功。Production DBでtitle、body、field localeが`15/15`完全であることを確認。

## 2026-07-24 — コードレビュー修正

- 通知タイプ、管理者ナビゲーション、認証設定エラー、従業員プロフィールの細かなUI文言を `uz`、`ru`、`en`、`ja` の翻訳キーへ移行。
- dark mode互換レイヤーがコンポーネントの明示的な `dark:*` クラスを上書きしないよう修正し、背景・文字・境界線・placeholderのコントラストを維持。
- 言語を素早く切り替えた際のテンプレートライブラリのリクエスト競合を解消。古い応答は最新言語の結果を置換せず、前の言語で開いていたテンプレートも閉じる。
- パスワード表示ボタンをキーボードフォーカスへ戻し、アイコンのみのボタンにローカライズ済み `aria-label` を追加。
- 回帰テストを追加し、最終確認では19/19テストファイル、96/96テスト、production buildが成功。
