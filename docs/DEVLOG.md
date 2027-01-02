## 2027-01-01 JST — FA-10 — moliyaviy hisobotlar va KPI rejasi lokalda

## 2027-01-02 JST — FA-10 — moliyaviy hisobotlar va KPI productionda

Owner push/deploy/smoke ruxsati bajarildi. PR29 source f64effb16c85fc26624d3318e496e222ba42ce03 → first main0be9c467e89f9216d484b9e5c8e1768e0ed8776c; PR30 source b7f3ec7fe62d06e777e3f39248a8a12f5413717d → final application mainf20ea1301821f999040ec441b292fca6fbcd125e. Production54 migrations; bright-api89 ACTIVE, verify_jwt=false with verified app Auth, source SHA256 ef5141cd7e754ea2565f288e4c192d4007714cf6b34e02a4ef0ae75c07e5b29b. Netlify6b38ad2518de1ffa85c37b90 production ready/published2027-01-02T07:54:46.108Z,31s; commitf20ea1301821f999040ec441b292fca6fbcd125e.

Birinchi production brauzer smoke yangi report client /v1 ni ikki marta qo‘shib404 olayotganini aniqladi. API/public tekshiruvlar o‘tgan bo‘lsa ham brauzer natijasi pass deb berilmadi. PR30 faqat frontend report base’ni /finance/reports ga mosladi; generate/page/download URL regression testi qo‘shildi. Targeted19/typecheck0, PR30 va final main CI SUCCESS; frontend338/backend targeted372/PGlite75+51+45+68+45+56+50/deploy-env14/seedguards2/build/security12/audit0high-critical. Oldingi local full backend384/3ignored, fresh54/16pgTAP519/ACL-preserving restore519/Auth36 dalillari saqlanadi, production countsga qo‘shilmaydi. Hotfixda DB/backend qayta o‘zgarmadi.

Yakuniy production real Auth/MFA/Edge/Chromium smoke36/36 PASS: native4 own tenant reads, AAL1 eksport deny, accounting fresh MFA export/download, foreign tenant/actor/employee deny, posted source change stale409, exact1500000.03 UI/CSV, barcha7 hisobot, invalid cross-report scope deny, current membership revoke old run/download deny. UZ/EN/RU/JA desktop/mobile8 ko‘rinish names/no UUID/runtime/overflow va haqiqiy UI CSV yuklash tekshirildi; HTTP/Auth/API interception yo‘q. Public/artifact24/24: health200/anonymous401, production-only endpoint/CSP/HSTS, no secret/JWT, report/MFA/source contract/CSS shipped. Har synthetic run5 Auth/membership tozalangan,2 tenant blocked, immutable tarix saqlangan; oldingi failed runs final countsga qo‘shilmagan. Postflight users0/membership0/active smoke tenants0. Mavjud6 demo account code/status/version unchanged, DEMO_2active/v10 saqlandi. Owner/haqiqiy kompaniya nomidan moliyaviy amal/bank execution yoki automatic demo seed yo‘q.

Faqat20270101120000 migration:2 private forced-RLS table, service-only report RPCtrue/browserfalse/direct service readfalse. Protected schema/data va backend88 source nusxasi0600/root0700 saqlandi. Oldingi collation/circularFK backup warninglari va3 advisor WARN unchanged; deny-all INFO55→57 kutilgan. Preview existing staging loyiha bilan quriladi; production-only preview CSP assertion qo‘llanmas edi, production24 tekshiruvda to‘g‘ri loyiha tasdiqlandi. Netlify Pages changed NEUTRAL informational; required CI/security gates passed. Provider/env/Auth-policy/dependency/Telegram o‘zgarmadi.16 owner artifacts hash-unchanged, release’dan tashqarida; hech qanday fayl/branch o‘chirilmagan.

R-026 partial: FA-10 deployed; real Xalq CSV/source/privacy-retention/professional/cutover acceptance, physical report retention/purge governance, accrual P&L/tax/FX/ERP B va FA-11/12 ochiq. Run5min expiry physical deletion emas; real-bank close blocker saqlanadi. Keyingi: owner production Moliya → Hisobotlar va KPI/dashboard review; FA-11 scoped UX yoki real-source acceptance alohida scope. [PR29](https://github.com/sherzot/ai-business-concierge/pull/29), [PR30](https://github.com/sherzot/ai-business-concierge/pull/30), [final main CI](https://github.com/sherzot/ai-business-concierge/actions/runs/53268820681), [production deploy](https://app.netlify.com/projects/ai-business-concierge1/deploys/6b38ad2518de1ffa85c37b90). Evidence /tmp/ai-concierge-fa10-release/: production/local-proof.json,8 screenshots/browser-export.csv, artifact-proof.json, CI logs, protected backups, CHECKPOINT.md.

## 2027-01-02 JST — FA-10 — owner push/deploy authorization; release in progress

Owner moliyaviy hisobotlar va KPI uchun GitHub push, production deploy va smoke-testlarga ruxsat berdi. Local-only cheklov shu release uchun almashtirildi. Preflight main ad40c73=origin/main; production53 migrations/bright-api88/Netlify6b37592b7c85bc50ab515de2. Migration54 → backend → main Git CD frontend. CI/backup/deploy/synthetic smoke pending. Real Xalq/professional/retention gates saqlanadi; haqiqiy kompaniya nomidan moliyaviy amal yo‘q.

## 2027-01-02 JST — FA-10 — RP-D01…08 tasdiqlandi, hisobotlar va KPI lokalda

Owner RP-D01…08 tavsiyalarini tasdiqladi va lokal implementation/test/docsga ruxsat berdi. Oldingi holat faqat reja edi. Endi Finance → Hisobotlar va KPI: UZS oylik registr qoldiqlari, signed cash movement/transfer lineage, AR/AP aging va eligible unallocated payments, reviewed operatsion to‘lov budjeti–fakt, bank coverage/farqlar, approved close nusxalari va current approval queue. Faqat native4 own tenant; current Auth/session/role/tenant har read/export/download’da tekshiriladi. Platform/JIT/HR/department/AI grants kengaymagan. Accrual siyosati saqlanadi; cash≠revenue/profit, CBU estimator≠financial fact. Generic g1-07-v1 va uning unavailable KPIlari saqlangan.

Additive migration20270101120000 (54 lokal) private forced-RLS report runs/events va service-only finance_reports_command qo‘shdi; source calculations trusted finance lock ichida, exact SQL decimal text. Actor/scope/source-bound immutable run, full-filter totals/50-row pages, stale source409, 5min expiry; source/period/day watermark va atomic fail-closed audit. Same-scope unchanged run muddatida qayta ishlatiladi. CSV≤10000rows/5MiB, fresh Auth/DB TOTP≤300s, actor-bound authenticated download, no raw source dump/formula text injection. Accountant eksporti approval vakolatini bermaydi. Technical run expiry avtomatik physical deletion emas; retention/purge alohida boshqaruv gate’i, financial/audit history o‘chirilmagan.

Live current-knowledge va approved snapshot ajratildi. Eski snapshot numeric JSON SQL’da exact textga olinadi; yo‘q field snapshot_metric_not_captured/null, live fill/rewrite yo‘q. Reopen/expiry status yakunlanmagan deb ko‘rsatiladi. Budjet trendi faqat comparable complete closed adjacent months/same policy/basis/mode/unfiltered scope; denominator0 uchun percent=null va absolute delta saqlanadi. Boshqa isbotlanmagan trend unavailable.4 til responsive Finance UI, names/no rendered UUID, source/readiness, filters/drilldown/MFA va authorized dashboard balance card.

Yakuniy verifikatsiya: PGlite50; backend384 passed/3 existing ignored; frontend55files/337 passed; backend/frontend typecheck0. Fresh54 migrations/16pgTAPfiles/519 PASS; ACL/ownership saqlangan full fresh dump alohida scratch DBga restore va519 PASS. Dastlab postgres role bilan restore ownership gate’da to‘xtadi; alohida yangi scratch DBda existing supabase_admin orqali ownership/ACLni o‘zgartirmasdan yakunlandi. Production restore da’vosi yo‘q. Real local Auth/MFA/Edge/Chromium36 PASS, actual Finance UI/CSV, native4/AAL1/foreign actor/tenant/revoke/stale checks va UZ/EN/RU/JA desktop/mobile8 screenshots/no runtime errors/no viewport overflow. Synthetic5 Auth/membership tozalangan,2 tenant blocked, immutable synthetic report/finance history saqlangan; oldingi bounded failed harness runs final countsga qo‘shilmaydi. Build/security12/audit0high-critical/fmt/lint PASS; existing chunk/Browserslist warnings saqlanadi. Initial fixture/config/type/SQL alias kamchiliklari final checksdan oldin tuzatildi.

Chegara: real Xalq CSV/source/privacy-retention/professional/cutover acceptance, accrual P&L/tax/FX/ERP B va FA-11/12 ochiq. Synthetic arithmetic real-bank verification emas; existing real-bank close blocker saqlanadi. R-026 partial: FA-10 lokal, productionning oxirgi recorded holati PR28/53/bright-api88, remote qayta tekshirilmadi. Main ad40c73; no commit/push/deploy, provider/Auth policy/dependency/Telegram o‘zgarishi yo‘q. Owner16 artifacts hash-o‘zgarmagan. Dalillar /tmp/ai-concierge-fa10-impl/ logs, final-browser, protected backup va CHECKPOINT.md. Keyingi: owner lokal Moliya → Hisobotlar va KPI review; publication faqat alohida ruxsat bilan.

Changed: supabase/migrations/20270101120000_finance_reports.sql; server index/routes/finance-reports{,.test}.ts/services/finance/reports{,.test}.ts; frontend FinancePage/ReportsWorkspace/reportsApi/tests/financeReportTranslations/i18n/RoleBasedDashboard/workplace.css; scripts/test-finance-reports.mjs; pgTAP/integration finance_reports; CI; canonical FA-10/README/AUDIT_KPI_CONTRACT and four-language DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE.

Owner FA-10 uchun ishlar, kamchiliklar, manbalar, formulalar, ruxsat va bajarish tartibini so‘radi; faqat documentation. [Canonical FA-10](FINANCE_A_REPORTS_KPI.md):10 ish paketi va8 ochiq RP-D01…08. UZS oylik register/cash-flow, AR/AP aging, payment-budget actual, bank source state, closed snapshots va current finance approvals tavsiya qilindi; all proposed, implementation/export/role sign-off emas.

Source gap tekshirildi: generic g1-07-v1 Dashboard/Reports native finance registriga ulanmagan; existing client CSV audited financial export emas. Current latest-opening/register va bank views arbitrary historical knowledge API emas; effective-date ARAP ham as-known snapshot emas. FA-09 close revision v1/v2 schema version emas; stored cumulative effects/opening yetarli bo‘lmagan metric live rows bilan to‘ldirilmaydi. Old numeric snapshot fields uchun exact SQL decimal adapter kerak. Cash movement transfer/reversal/original lineage bilan, no double count; accrual accounting saqlanadi, cash≠revenue/profit, FX estimator≠financial fact. Missing/partial/stale/synthetic/readiness ajratiladi, fake0/trend yo‘q.

Native4 finance scope, current Auth/tenant/field ACL, no automatic department/HR/platform/JIT/AI grant. Proposed ordinary read no new checker/MFA; bounded server CSV native4+fresh read-export MFA/audit,10k rows/5MiB/5min handle — RP-D06 hali ochiq. Existing privileged helper accountantga approval bermasdan read-export step-up bilan ajratilishi kerak. Consistent report run/full-filter totals/drilldown/export source equality va current ACL on old snapshots; audit fail-closed, no raw bank CSV/HR/secret leakage. Real Xalq CSV/privacy/source/professional/cutover/checker gates ochiq; real-mode close blocker olib tashlanmaydi. R-026 partial/FA-09 deployed, FA-10 planned. Keyingi: RP-D01…08 review, keyin alohida local coding ruxsati.

Baseline mainad40c73. PR28/53 migrations/bright-api88 oldingi recorded runtime; remote qayta tekshirilmadi. App/SQL/config/DB/commit/push/deploy o‘zgarmadi; test/build/migration/smoke bajarilmadi. Docs verification: local source links,8 decision/10 work IDs,4-language DEVLOG/STATUS/PLAN/REQUIREMENTS, git diff whitespace va owner16 unchanged. Changed: FINANCE_A_REPORTS_KPI.md, README, AUDIT_KPI_CONTRACT context note va4 til closeout. SPEC/policy/ROADMAP/ARCHITECTURE o‘zgarmadi: yangi proposal, amaldagi policy/grant/runtime o‘zgarishi emas.

## 2027-01-01 JST — FA-09 — budjet va hisob davrlari productionda

Owner push/deploy/smoke ruxsati bajarildi. [PR28](https://github.com/sherzot/ai-business-concierge/pull/28): source624daec5ea71278032da37b0a6e94deb75e37374 → application main4d792e90534e5a597301839d73779a0041858011. Production53 migrations; bright-api88 ACTIVE, existing verify_jwt=false/verified Auth boundary saqlangan; source SHA256 a4f578c629d00bb883f7affd6f52b137d36fda57ce9739a017e96531f6a3a50c. Netlify6b37592b7c85bc50ab515de2 production ready, published2027-01-01T07:44:07.140Z,25s, application main bilan mos. Assets /assets/index-BRScc7dP.js / /assets/index-AeYLuUCH.css.

Production smoke43/43 PASS: isolated synthetic tenantlarda real Auth/MFA/browser budget approval/replay/receipt, self/role/foreign/revoked membership deny, pending-close freeze, parallel close200/409, scoped24h reopen va opening mutation deny, immutable v1/reclose v2 va historical snapshot o‘z budjetini o‘qishi. Real-mode bank close verified adapter bo‘lmasa bloklanadi.4 til desktop/mobile8 ko‘rinish: ismlar/no UUID/runtime/overflow. Actual maker UI create-submit va mustaqil checker UI approve saqlandi. Public/artifact21/21: health200, anonymous401, production-only endpoints/CSP/HSTS, no secret/JWT va yangi budget/basis/scoped-expiry/asOf kontrakti shipped.3 synthetic Auth/membership tozalandi,2 tenant blocked, immutable history saqlandi. Postflight users0/memberships0; mavjud6 demo hisobning code/status/versioni o‘zgarmagan, DEMO_2active/v10 saqlandi. Real kompaniya yoki owner nomidan moliyaviy amal, bank execution va avtomatik budget demo seed yo‘q.

[PR CI53108075968](https://github.com/sherzot/ai-business-concierge/actions/runs/53108075968) va [main CI53108539280](https://github.com/sherzot/ai-business-concierge/actions/runs/53108539280) SUCCESS: backend360/frontend319/types0, PGlite75+51+45+68+45+56, deploy-env14/seedguards2/build/security12/audit0high-critical. Oldingi lokal fresh53/15pgTAP488/ACL-preserving restore488/Auth40 dalillari saqlangan, production43 bilan qo‘shilmaydi. Faqat20270101080000 migratsiya:5 BP forced-RLS, service RPCtrue/browserfalse/direct snapshot writefalse, old4 private cores servicefalse. Protected public/private schema/data va oldingi backend87 source nusxasi olindi. Parallel backup ephemeral CLI login to‘qnashuvi sequential retry’da tuzatildi; oldingi collation mismatch/circularFK warninglari saqlandi, extension/role/Auth policy o‘zgartirilmadi. Advisor old3 WARN unchanged; private deny-all INFO kutilgan. Production-data restore mashqi da’vosi yo‘q.

4 til DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE, canonical FA-09/policy/README yangilandi. Source42 yo‘l, owner16 fayl hash-o‘zgarmagan va release’dan tashqarida; hech qanday fayl/branch o‘chirilmagan. Exact committed archive backendga, main Git CD frontendga chiqarildi; testdan keyin app source o‘zgarmadi. Provider/env/dependency/Telegram o‘zgarmagan. Dalillar /tmp/ai-concierge-fa09-release/ logs/proofs/8screenshots/protected backups/CHECKPOINT.md.

Chegara: BP-D01…08 tasdiqlangan, alohida UZS payment budget; accrual accounting saqlanadi. Real Xalq CSV/source/privacy-retention/professional/cutover/checker acceptance ochiq, synthetic proof real-bank tayyorgarligi emas. R-026 partial: FA-09 deployed, FA-10 verified reports/FA-11 scoped UX/FA-12 full acceptance va ERP B/statutory close keyingi scope. Keyingi: owner production Moliya → Budjet va hisob davrlari review; FA-10 rejasini alohida so‘rov bilan boshlash.

## 2027-01-01 JST — FA-09 — owner push/deploy ruxsati, release tayyorlanmoqda

Owner budjet/davr close-reopen o‘zgarishlarini GitHubga push, production deploy va smoke bilan chiqarishga ruxsat berdi. Oldingi local-only cheklov shu release uchun almashtirildi. Preflight: main0a840c8 origin bilan teng; production52 migrations, BP tables yo‘q, bright-api87, Netlify6b3745e27306bbda33e9fc8b, existing6 demo accounts. Bitta20270101080000 migration → backend → main Git CD frontend. CI/backup/deploy/production smoke hali pending; oldingi local360/319/56/488/Auth40 dalillari saqlangan. Real Xalq CSV/source/privacy/professional gates saqlanadi; owner yoki haqiqiy kompaniya nomidan moliyaviy amal yo‘q.

## 2027-01-01 JST — FA-09 — budjet va hisob davrlari rejasi lokalda

## 2027-01-01 JST — FA-09 — BP-D01…08 tasdiqlandi, budjet va hisob davrlari lokalda

Owner BP-D01…08ni tasdiqladi va lokal implement/test/docsga ruxsat berdi. Oldingi holat faqat reja edi. Endi UZS oylik operatsion to‘lov budjeti, stable department/category, versionlangan reviewed mapping, original/current budget revision, signed posted-expense-minus-reversal actual, advisory overspend, source-dependent close va scoped24h reopen lokalda. Accrual accounting saqlanadi; to‘lov budjeti accrual P&L emas. Native4 finance role/own draft, independent leader/company_admin + real Auth/DB MFA≤300s, CAS/idempotency/receipt, atomic audit/lock/immutable snapshot. HR/department/platform/JIT/AI huquqlari kengaymagan.

Davr: open → close_requested (write-frozen) → closed; preview blockers, source fingerprints, old/original/effect/carry-forward/coverage oylarining FA-05…08 wrapper guardlari. Reopen explicit action scopes (budget/mapping/transactions/arap/reconciliation/opening), independent MFA va24h; expiry locked-incomplete, retry deadline’ni cho‘zmaydi, no auto cascade/backdate. Reclose v2 v1ni saqlaydi; approved close detail o‘sha snapshotni ko‘rsatadi. Approved unpaid/overdue AP close’ni bloklamaydi va snapshotga kiradi. Unclassified actual partial; missing/zero/negative va -0.01 alohida.4 til Finance UI: original/current/actual/remaining, per-line farqlar, ismlar, source verification, MFA, preflight, deadline va tarix; synthetic banner real-bank proof deb ko‘rsatilmaydi.

Verifikatsiya: PGlite56/56, backend360/360 (yangi14), full frontend53files/319 (yangi13), frontend/backend full typecheck0. Fresh53 migrations/15pgTAPfiles/488 PASS; ACL saqlangan dump alohida scratch DBga restore va488 test natijasi yakuniy evidence’da. Real local Auth/MFA/Edge/Chromium40/40: mustaqil browser approval/replay/receipt, parallel close200/409, freeze/reopen/reclose, actual maker UI create-submit va checker UI approval,8 UZ/EN/RU/JA desktop/mobile ko‘rinish, no UUID/runtime/overflow. Har run synthetic3 Auth/membership tozalangan,2 blocked tenantda immutable tarix saqlangan; runlar counts qo‘shilmaydi. Build/security12/audit0high-critical, fmt/lint PASS; oldingi chunk/Browserslist warninglari qolgan. Oldingi selector/fixture assertion va SQL alias kamchiliklari final dalillardan oldin tuzatildi.

Chegara: real Xalq CSV adapter/source/privacy-retention/professional/cutover/checker acceptance ochiq. Participating bank accountli real-mode close blok; synthetic mode explicit, real-bank proof emas. Budget/mapping revisions to‘liq yangi versiya; submitted edit yo‘q — withdraw/new. Department Head scoped read, accrual actual, forecasts/reservations/FX/ERP B/statutory close alohida scope. R-026 partial: FA-09 lokal; oxirgi recorded production PR27/52/bright-api87, yangi remote tekshiruv/deploy yo‘q. Asosiy lokal DB reset qilinmadi;53-migratsiya va final routines sync, fresh reset faqat alohida sessiya scratch DBda. Haqiqiy tenant/demo ma’lumotlari o‘zgarmadi.

Changed: migration20270101080000; server routes/finance-budget{,.test}.ts, services/finance/budget{,.test}.ts, index; frontend budget API/workspace/tests/translations/i18n/FinancePage/presentation/styles; scripts/test-finance-budget.mjs, pgTAP va local-only integration; CI; canonical FA-09/policy/README va4 til DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE. Baseline main0a840c8, barcha o‘zgarishlar uncommitted; original15 owner artifacts + existing deno.lock16 hash-o‘zgarmagan. Dalillar /tmp/ai-concierge-fa09-impl/{logs,accepted-browser,backup,CHECKPOINT.md}. No commit/push/deploy/provider/Auth-policy/Telegram/dependency change. Keyingi: owner lokal Moliya → Budjet va hisob davrlari review; real-source gates, keyin alohida publication ruxsati.

Owner budjet/actual/close/reopen uchun aniq ishlar, ruxsat va qoidalarni so‘radi; faqat docs. [Canonical reja](FINANCE_A_BUDGET_PERIODS.md):10 ish paketi,8 ochiq BP-D01…08, native-role/ownership/MFA matritsasi, immutable budget baseline/revisions, deterministic actual/completeness, preflight/close-request freeze/atomic snapshot va lock, latest-period scoped reopen/deadline/reclose. Oldingi accrual+separate cash-flow, UZS, oylik/kalendar yil/Asia-Tashkent qarorlari saqlandi.

Muhim yangi tavsiya BP-D02: birinchi alohida operatsion to‘lov budjeti uchun reviewed posted expense minus linked reversals; bu accrual cost/P&L actual yoki owner tanlagan accounting basis o‘zgarishi emas. Accrual actual recognition mapping/professional fixturesgacha unavailable. Transfer/opening/loan-capital/unclassified/ARAP/bank match double counting yo‘q, zero/missing/partial/negative net alohida. Bu yangi basis/name tanlovi hali owner tomonidan tasdiqlanmagan. Native4 finance roles, independent leader/company_admin approve budget/close/reopen + fresh MFA≤300s tavsiya; department/AI/platform/JIT grant avtomatik kengaymaydi.

Source gap tekshirildi: category/department/cost_center erkin text; stable reviewed dimension/mapping, budget va owner close/reopen/snapshot API/UI yo‘q. Private finance_locked_periods guard mavjud, ammo FA-05 opening/carry-forward va FA-06/07/08 original/effect/coverage davrlarini yagona lifecycle bilan tekshirish kerak. Close submitted/draft conflicts, classification/source/bank readiness va chronologyga bog‘liq; approved ochiq qarzning o‘zi blocker emas.24h scoped reopen/expiry locked-incomplete/no auto cascade/backdate tavsiya, old snapshots immutable. FA-08 haqiqiy Xalq CSV/privacy/source gate ochiq, synthetic reconciled real-bank readiness emas. R-026 partial, FA-09 planned; keyingi BP-D01…08 review, keyin alohida lokal coding ruxsati.

Baseline main0a840c8. Oldingi PR27/production52/bright-api87 qaydi yangi remote tekshiruvi emas. App kod/SQL/config/DB/push/deploy o‘zgarmadi; test/build/migration/smoke bajarilmadi. Docs check:9 local links,8 decision IDs,10 work IDs,4-language closeout, git diff whitespace, original15 owner fayli + generated deno.lock unchanged. Changed: canonical FA-09/README va4 til DEVLOG/STATUS/PLAN/REQUIREMENTS. SPEC/ROADMAP/ARCHITECTURE/policy o‘zgarmadi; bu design taklifi, runtime yoki yangi policy tasdig‘i emas.

## 2027-01-01 JST — FA-08 — CSV import va bank ko‘chirmalarini solishtirish productionda

Owner push/deploy/smoke ruxsati bajarildi. [PR27](https://github.com/sherzot/ai-business-concierge/pull/27): source0482a713660700e8c38e5b71d2f672f7404b639f → mainb6db8feea6a2a08bc2401b78722b299e4d9bc057. Production52 migrations; bright-api87 ACTIVE, verify_jwt=false, source SHA256 f8fa6da3f726f64d167dd0010ac6c71173c6333920bb23c7fad2899114f3d65f. Netlify6b3745e27306bbda33e9fc8b ready, published2027-01-01T06:21:47.192Z, 23s. Assets /assets/index-sz27yFXK.js / /assets/index-D95i0wpT.css.

Production smoke49/49 PASS: alohida synthetic tenantlarda haqiqiy browser CSV upload/independent fresh-MFA accept/match/replay/receipt, original private download va BOM bytes, actual UI file input-submit hamda boshqa rahbarning UI approvali. Exact coverage/opening/closing, no double cash, unmatch, matched cash reversal guard, match/match va match/reversal200/409, tenant/employee/revoked-session-membership deny tekshirildi.4 til desktop/mobile detail/names/noUUID/runtime/overflow PASS. Public/artifact18/18: health200, anonymous401, production-only endpoints/CSP/HSTS, no secret/JWT, bank contract va real-bank-format cheklovi shipped.3 synthetic Auth/membership tozalandi,2 tenant blocked; immutable finance/audit tarixi saqlandi. Mavjud6 demo hisob va real tenant ma’lumotlari saqlandi; bank demo automatic seed qilinmadi. Bankka haqiqiy pul jo‘natish yoki owner nomidan moliyaviy amal yo‘q. Faqat synthetic checkerning haqiqiy MFA sessiyasi UI approvaldan oldin yangilandi.

[PR CI53099632162](https://github.com/sherzot/ai-business-concierge/actions/runs/53099632162) + [main CI53099925332](https://github.com/sherzot/ai-business-concierge/actions/runs/53099925332): SUCCESS — backend346/frontend306/types0; PGlite75+51+45+68+45, deploy-env14/seed guards2, build/security12/audit0high-critical. Oldingi local fresh52/14pgTAP454, ACL-preserving scratch restore454, real Auth/browser48 va Finance84 dalillari saqlangan. Faqat20270101052714 migratsiya qo‘llandi:7 private forced-RLS table, service RPCtrue/browserfalse/direct original readfalse/old cash-account core servicefalse. Protected public/private schema/data va oldingi backend86 source nusxasi saqlandi; production data restore rehearsal da’vosi yo‘q. Pre-existing collation mismatch/data-only circular FK warninglari qolgan. Advisor oldingi public.vector/index_advisor outdated/leaked-password protection disabled WARN; private deny-all INFO43→50 kutilgan, yangi WARN yo‘q. Provider/env/Auth policy/extension/Telegram o‘zgarmadi.

Chegara saqlanadi: **synthetic-csv-v1 — haqiqiy Xalq banki eksportiga hali mosligi tekshirilmagan.** Xalq banki va RC-D01…08 tasdiqlangan; sanitized bank CSV mapping/coverage/privacy-retention/professional/source/cutover/checker review ochiq. Bank API, external accounting connector, FX, auto cash adjustment, historical-status snapshot API, ledger bu release’da yo‘q. R-026 partial; deployed CSV/reconciliation to‘liq real-bank yoki Finance A acceptance emas.

4 til DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE, canonical FA-08/policy/README yangilandi. Source44 yo‘l; original15 owner fayli hash-o‘zgarmagan, generated untracked deno.lock chiqarilmadi va o‘chirilmagan. Exact committed archive deploy qilindi; testdan keyin app source o‘zgarmadi. Dalillar /tmp/ai-concierge-fa08-release/ logs/proofs/8screenshots/protected backups. Keyingi: owner production Moliya → Bank bilan solishtirish UXni review qiladi; Xalq bankining sanitized haqiqiy CSV namunasi bilan native adapter mapping va real-data gates, so‘ng FA-09 scope.

## 2027-01-01 JST — FA-08 — owner push/deploy ruxsati, release tayyorlanmoqda

Owner CSV import/reconciliation o‘zgarishlarini GitHubga push, production deploy va smoke bilan chiqarishga ruxsat berdi. Lokal-only cheklov shu release uchun almashtirildi. Preflight production51 migratsiya, bank tables yo‘q, bright-api86, Netlify6b3724eb0211cbf468ab7d34; mavjud6 demo hisob saqlanadi. Bitta20270101052714 migration → backend → main Git CD frontend. CI/protected backup/deploy/synthetic smoke hali pending. synthetic-csv-v1 va real Xalq banki format/privacy/source/pilot cheklovlari saqlanadi; bank API yoki owner/haqiqiy kompaniya nomidan moliyaviy amal yo‘q.

## 2027-01-01 JST — FA-08 — RC-D01…08 tasdiqlandi, Xalq banki CSV/reconciliation lokalda

Verification `deno check` lokal `supabase/functions/bright-api/deno.lock` yaratdi; fayl o‘chirilmagan, untracked artifact sifatida saqlandi va release manifestdan chiqarildi. Dependency declaration o‘zgarmagan.

Owner RC-D01…08ni tasdiqladi, birinchi bank sifatida Xalq bankini tanladi va lokal implementation/test/docsga ruxsat berdi. [Joriy kontrakt](FINANCE_A_RECONCILIATION.md): UTF-8 CSV≤5MiB/10000rows, immutable private source/normalized rows, draft→submit→independent fresh-MFA acceptance, exact1:1 reviewed match, full unmatch, duplicate/overlap/coverage/farqlar. Import/match/unmatch cash yoki AR/AP qoldig‘ini o‘zgartirmaydi. FA-06 cash reversal va opening correction guardlari, FA-07 allocation guard, tenant/native4 role/session/owner/platform-deny va atomic audit/receipt saqlangan. Asl CSV private PostgreSQL evidence; importer yoki leader/company_admin authenticated/audited download, public Storage bucket yo‘q. Tasdiqlovchiga aynan proposed line/effect, source/date/amount/name ko‘rinadi.4 til Finance UI va eski guardlar uchun tushunarli xabarlar.

Lokal dalillar: PGlite45/45; backend346/346 (yangi targeted11); full frontend51files/306, final affected Finance11files/84; frontend/backend types0. Fresh52 migratsiya/14pgTAPfiles/454, ACL-preserving scratch restore454 PASS. Yakuniy real local Auth/MFA/Edge/Chromium48/48: browser upload/accept/match/replay, UI file input-submit-independent approval, BOM byte preservation/private download, tenant/employee/revoke deny, match/match va match/reversal races200/409, no double cash, unmatch va4 til desktop/mobile/noUUID/runtime/overflow. Oldingi41/45/45 runlar saqlangan, counts qo‘shilmaydi. Build/security12/audit0 high-critical PASS; local advisor faqat eski public.vector WARN. Chunk/Browserslist warninglari qolgan. Initial test env placeholder bilan sozlandi; SQL alias va test harness setup kamchiliklari final dalillardan oldin tuzatildi.

Chegaralar: `synthetic-csv-v1` — haqiqiy Xalq banki eksportiga hali moslashtirilmagan. Bank tanlangan, ammo sanitized real format, source/coverage/privacy-retention/professional/cutover/checker review ochiq; bank API/external accounting/FX/ledger avtomatik yoqilmaydi. Draft source overwrite yo‘q: tuzatish yangi upload/old pending withdraw; stable-ID duplicates blok, no-ID duplicate candidate har row uchun distinct acknowledgement/sabab va independent approval. Approved overlapping coverage full status bermaydi. Reconciled faqat kiritilgan davr/shablon shartlari bo‘yicha; asOf joriy server read vaqti, arbitrary historical status snapshot API yo‘q. R-026 partial: FA-08 lokal, production oxirgi qaydi FA-07/PR26/51/bright-api86, remote qayta tekshirilmadi. Push/deploy/commit yo‘q.

Changed: migration20270101052714; server finance-reconciliation route/service/tests/index va accounts/transactions error mappings; frontend reconciliation API/workspace/tests/translations, FinancePage/i18n va eski guard messages; PGlite/pgTAP/local-only integration; CI; canonical FA-08/policy/README va4 til DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE. Baseline main435cca3; oldingi planning docs va original15 owner fayli hash-o‘zgarmagan. Local acceptance DB reset qilinmadi; missing migration source files tiklanib faqat52 qo‘llandi, history repair yo‘q. Har run synthetic Auth/membership tozalandi, blocked tenantlarda immutable tarix saqlandi. Dalillar /tmp/ai-concierge-fa08/ logs/proofs/screenshots/protected backup; production data restore da’vosi yo‘q. Keyingi: Xalq banki sanitized CSV mapping/privacy/source/pilot review; release faqat alohida owner ruxsati bilan.

## 2027-01-01 JST — FA-08 — bank ko‘chirmalari bilan solishtirish rejasi lokalda

Owner FA-08ning aniq ishlar, ruxsatlar, matching va approval qoidalarini tayyorlashni so‘radi; faqat docs. [Canonical reja](FINANCE_A_RECONCILIATION.md):10 ish paketi,8 ochiq RC-D01…08, tenant/rol/egalik/private evidence matritsasi, safe import/dedup/overlap, exact1:1 manual match, independent checker+fresh MFA, full unmatch va FA-06/07 reversal/opening/period guard dependency’lari. Bank match qarz–to‘lov allocation’dan alohida; cash/ARAP summalarini o‘zgartirmaydi.

Birinchi bo‘lak tavsiyasi: bitta owner tanlagan bank, UZS bank account, bitta UTF-8 CSV adapter;5MiB/10000row limitlari taklif. Bank/format/retention hali tanlanmagan yoki tasdiqlanmagan; XLSX/PDF/API, tolerance/split, auto cash adjustment, FX/ledger va external accounting connector keyingi scope. FA01-D-06 oldingi Deferred qarorini reja so‘rovi avtomatik yopmaydi. Native finance4 rol, mustaqil leader/company_admin, batch accept/match/unmatchda fresh MFA≤300s tavsiya, no self approval. Closed-period mutation uchun aniq siyosat kerak; today-only FA-06 backdate bilan kengaymaydi.

Koddagi gaplar targeted qidiruv bilan tekshirildi: native Finance statement/import/reconciliation API/UI/model yo‘q; opening bank_statement reference va eski SaaS billing reconciliation buning o‘rnini bosmaydi.10 ish dependency va parsing/ACL/Storage/dedup/race/audit/as_of/UI/restore acceptance matritsasi yozildi. R-026 partial: FA-07 deployed, FA-08 planned; professional/source/cutover/checker/privacy gate ochiq. Keyingi: RC-D01…08ni review, birinchi bank va sanitized format, keyin alohida lokal implementation ruxsati.

Baseline main435cca3; oldingi production51/bright-api86/PR26 qaydi yangi remote tekshiruvi emas. Application kod/SQL/config/DB/push/deploy o‘zgarmadi; test/build/migration/smoke bajarilmadi. Docs verification: local links,8 decision ID,10 work ID,4 til closeout, diff whitespace va original15 owner fayli hash-o‘zgarmagan. Changed: FINANCE_A_RECONCILIATION.md, README,4 til DEVLOG/STATUS/PLAN/REQUIREMENTS. SPEC/ROADMAP/ARCHITECTURE/policy o‘zgarmadi: bu yangi design taklifi, runtime yoki provider tanlovi emas.

## 2027-01-01 JST — FA-07 — olinadigan/to‘lanadigan qarzlar va bog‘lash productionda

Owner push/deploy/smoke ruxsati bajarildi. [PR26](https://github.com/sherzot/ai-business-concierge/pull/26): source f995e848dd59a9d76ba95cf2067b45ee1dc7cfae → main c7997633b845a0348edbf06a3938f5a736f2e9c1. Production51 migrations; bright-api86 ACTIVE, verify_jwt=false, source SHA256 2d230058c5f9a2862ff5bc640eb9b4dc0ec666e69af7a8384b49c94810d39920. Netlify 6b3724eb0211cbf468ab7d34 ready, published 2027-01-01T04:01:12.064Z, 27s. Assets /assets/index-Df_a_G9m.js / /assets/index-cim_7erK.css.

Production smoke79/79 PASS: alohida synthetic tenantlarda haqiqiy browser orqali kirim/chiqim/transfer va independent fresh-MFA allocation approval/replay; AR/AP partial open va payment available, invoice approval/allocation pulni qayta yozmasligi, full unlink qarz/availabilityni tiklashi, faol allocation cash reversalni bloklashi, allocation race200/409, maker/MFA/evidence/employee/cross-tenant deny.4 til desktop/mobile AR/AP overview/detail, ism-familiya/raw UUID yo‘qligi, linked payment tarixi, runtime/overflow tekshirildi. Public/artifact16/16 PASS: health200, anonymous401, production endpoint isolation, no secret/JWT, AR/AP UI/API contract shipped.3 synthetic Auth va membershiplari tozalandi,2 smoke tenant blocked; immutable finance/audit tarix saqlandi. Haqiqiy kompaniya/owner nomidan moliyaviy amal va bank execution yo‘q. Mavjud demo hisoblari o‘zgarmadi; AR/AP demo avtomatik seed qilinmadi.

[PR CI53085374621](https://github.com/sherzot/ai-business-concierge/actions/runs/53085374621), [main CI53085620932](https://github.com/sherzot/ai-business-concierge/actions/runs/53085620932): SUCCESS — backend335/frontend298/types0; PGlite75+51+45+68, deploy-env14/seed guards2, build/security12, dependency audit0 high/critical. Oldingi lokal fresh51/pgTAP420, ACL-preserving scratch restore420 va real Auth138/focused race88 dalillari saqlangan. Production migratsiya faqat20261231154821: service RPCtrue/browserfalse/private core servicefalse/direct allocation writefalse,11 forced-RLS table. Protected public/private schema/data va oldingi backend85 nusxasi olindi; production data restore mashqi da’vosi yo‘q. Pre-existing collation mismatch/data-only circular FK warninglari saqlandi. Advisor: oldingi public.vector, index_advisor outdated va leaked-password protection disabled WARN; deny-all private tablelar sabab INFO32→43 kutilgan. Grant/provider/Auth policy/extension o‘zgarishi bilan bu eski warninglar yashirilmadi.

4 til DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE, README va canonical FA-07 yangilandi. Source release42 yo‘l,15 owner fayli hash-o‘zgarmagan. Dalillar /tmp/ai-concierge-fa07-release/ logs/proofs/8 screenshots/protected backups. Application manbasi testdan keyin o‘zgarmadi. R-026 partial: UZS AR/AP deployed, professional pilot/source/cutover/checker, FX/import/tax/ledger keyingi scope. Keyingi: owner production Moliya → Qarzlar va to‘lovlar UXni review qiladi.

Dastlab smoke UI summani separatorsiz qidirdi va formatlangan1,500.00ni topmadi; faqat test assertioni formatdan mustaqil qilindi. Birinchi yugurishdagi3 synthetic Auth/membership tozalandi,2 tenant blocked; final yugurishning natijasi yuqorida. Ikkala yugurish natijalari qo‘shilmaydi, immutable tarix saqlandi.

## 2027-01-01 JST — FA-07 — owner push/deploy ruxsati, release tayyorlanmoqda

Owner AR/AP va qarz–to‘lov bog‘lashni GitHubga push, production deploy va smoke-test bilan chiqarishga ruxsat berdi. Lokal-only cheklov ushbu release uchun almashtirildi. Preflight production50 migratsiya, AR/AP RPC yo‘q, bright-api85, Netlify6b3673cd551d856c7a30b1bd; main163cf3f bilan origin teng. Bitta migration20261231154821 → backend → Git CD frontend. Lokal test dalillari saqlanadi; CI, protected backup, deploy va synthetic smoke yakunlari hali pending. Haqiqiy kompaniya/owner nomidan moliyaviy amal bajarilmaydi.

## 2027-01-01 JST — FA-07 — AP-D01…08 tasdiqlandi, AR/AP lokalda amalga oshirildi

Owner AP-D01…08 tavsiyalarini tasdiqladi. Oldingi holat faqat reja edi; endi UZS olinadigan/to‘lanadigan qarzlar, kontragentlar, reviewed payment binding, qisman/to‘liq many-to-many bog‘lash va full unlink lokalda ishlaydi. Invoice/allocation pulni qayta yozmaydi. Mustaqil leader/company_admin checker, fresh MFA≤300s, tenant/rol/egalik, immutable audit/idempotency va allocation-aware FA-06 reversal guard saqlangan. Moliya → Qarzlar va to‘lovlar: AR/AP, payment availability, kontragentlar, takliflar, aging/as-of va bog‘lanish tafsilotlari;4 til. AP-D01…08 endi ochiq qaror emas. [Joriy kontrakt](FINANCE_A_AR_AP.md).

Tasdiqlangan lokal dalillar: PGlite68/68; backend335/335 (329+6), yangi targeted12; frontend full49 fayl/298 test, so‘nggi affected9 fayl/76 test; frontend/backend typecheck0. Fresh51 migratsiya,13 pgTAP fayl/420 PASS; ACL saqlangan dump alohida scratch DBga tiklanib420 test qayta o‘tdi. Real local Auth/MFA/Edge/Chromium yakuniy138/138, alohida allocation/cash reversal race88/88; oldingi147/147 dalili saqlangan, overlapping yugurishlar qo‘shilmaydi. Build/security12 PASS, audit0 high/critical; oldingi chunk/Browserslist va public.vector advisor WARN saqlanadi. Production restore yoki production readiness da’vosi yo‘q.

Chegaralar: faqat UZS/manual reference evidence; kontragentning approved nomini o‘zgartirish/archive bor, type/reference immutable. Yangi va eski posted cash bir xil alohida reviewed bindingdan o‘tadi. Trade purpose inson tekshiruviga bog‘liq; known loan/capital/advance/internal kategoriyalar bloklangan. Invoice links latest100 va linksMore, to‘liq tarix paged proposalsda; summary barcha filtered yozuvlar bo‘yicha. FX/import/bank execution/tax/ledger va professional pilot/source/cutover/checker gate qolgan. R-026 partial: FA-07 faqat lokal; productionning so‘nggi qaydi FA-06 bo‘lib, bu sessiyada remote qayta tekshirilmagan. Push/deploy/commit yo‘q.

Changed: migration20261231154821; server finance-arap route/service/tests va index, FA-06 reversal route/wrapper; frontend arap API/workspace/tests/translations/FinancePage; PGlite/pgTAP/real integration; CI; canonical FA-07, README va4 til DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE. Baseline main163cf3f; avvalgi reja va15 owner fayli saqlangan. Dalillar /tmp/ai-concierge-fa07/ logs/proofs/screenshots/protected backup. Keyingi: lokal AR/AP UX va pilot manba/tasdiqlovchilarni review qilish; publication faqat alohida owner ruxsati bilan.

## 2027-01-01 JST — FA-07 — AR/AP va qarz–to‘lov bog‘lash rejasi lokalda

Owner FA-07ning aniq ishlar, ruxsat, approval va payment linking rejasini so‘radi; faqat docs. [Canonical reja](FINANCE_A_AR_AP.md):10 ish paketi,8 ochiq AP-D01…08 qaror, tenant/rol/egalik matritsasi, independent checker+fresh MFA, immutable obligation/allocation, partial/full many-to-many limits, full unlink va FA-06 reversal guard, stable counterparty/old cash binding, overpayment unallocated, date/aging/as-of, test matritsasi. Invoice yoki allocation approval yangi cash effect yaratmaydi. Takliflar owner/buxgalter/security tomonidan hali tasdiqlanmagan; TX-D01…08 FA-07ga avtomatik approval emas.

Koddagi gap tekshirildi: FA-06da counterparty free text va allocation-aware cash reversal guard yo‘q. Detailed design va real linkingdan oldin stable identity/binding hamda umumiy locking/guard shart. FA-07 planned, R-026 partial/deployed FA-06 saqlanadi. Keyingi:8 qarorni paket review, keyin alohida implementation ruxsati; real pilot/professional/source/cutover/reviewer gate ochiq.

Baseline main163cf3f; oldingi production50/bright-api85/PR25 dalili qayta runtime tekshiruvi emas. Application test/build/DB/migration/smoke/push/deploy bajarilmadi. Closeout tekshiruvi: yangi canonical hujjatdagi6 local link,8 decision ID,10 work ID,4 til status/devlog/plan/requirements va git diff whitespace; original15 owner untracked fayli o‘zgarmagan. Changed: docs/FINANCE_A_AR_AP.md; README index (FA-06 stale planning label joriy recorded releasega moslandi);4 tildagi DEVLOG/STATUS/PLAN/REQUIREMENTS. SPEC/ROADMAP/ARCHITECTURE/policy o‘zgarmadi: yangi arxitektura implementationi yoki policy tasdig‘i yo‘q.

## 2027-01-01 JST — FA-06 — kirim/chiqim/transfer productionda

[PR25](https://github.com/sherzot/ai-business-concierge/pull/25), source3bdd931186b0953440a9152765386b8020da2829 → main85c60bf0a9f101a23f3d168d24f6d76eb9049e2c. Owner push/deploy/smoke ruxsati bajarildi. Faqat20261231133601 migratsiya: production50, browser RPCfalse/service RPCtrue/direct service effect writefalse. bright-api85 ACTIVE, verify_jwt=false verified Auth boundary saqlangan; source SHA256f0d05e6136b78c5a994e13dee03ab3e90b9737e1e3e97c8468aaa1b320d81cf8. Netlify6b3673cd551d856c7a30b1bd ready, published2026-12-31T15:25:32.442Z,29s. Assets /assets/index-BCLrIWCF.js / /assets/index-cim_7erK.css.

Production smoke41/41 PASS: alohida synthetic tenantlarda3 tur haqiqiy browser posting/replay, source/MFA/maker/employee/cross-tenant deny, transfer total, full reversal race200/409, overdraft rollback, opening guard va actor nomlari;4 til desktop/mobile detail/runtime/overflow tekshiruvi. Public/artifact15/15 PASS: health200, anonymous401, production endpoint isolation, secret/JWT yo‘q, yangi transaction UI/API contract shipped. Owner yoki haqiqiy kompaniya nomidan pul amali bajarilmadi; bankka pul yuborish yo‘q.3 synthetic Auth va ularning membershiplari tozalandi,2 smoke tenant blocked; immutable finance/audit/effect tarixi ataylab saqlandi. Mavjud demo va haqiqiy ma’lumotlar saqlangan; yangi operatsiyalar demo tenantga avtomatik seed qilinmadi.

[PR CI52989773240](https://github.com/sherzot/ai-business-concierge/actions/runs/52989773240) va [main CI52990208696](https://github.com/sherzot/ai-business-concierge/actions/runs/52990208696) SUCCESS: backend323/frontend287/types0/PGlite45+51+75/deploy-env14/seed guards2/build/security/audit0 high-critical. Oldingi lokal real Auth/MFA/browser101, fresh50/pgTAP361 va ACL-preserving scratch restore361 dalillari saqlangan. Protected public/private schema/data backup va oldingi v84 backend source olindi; production restore rehearsal da’vosi yo‘q. Data-only circular FK va avvalgi production collation mismatch warninglari logda saqlandi, remote collation/constraint/role o‘zgartirilmadi. Dastlab Python archive mos kelmagani sabab bo‘sh source bilan deploy rad etildi; amaldagi backend o‘zgarmadi, keyin exact Git archive’dan muvaffaqiyatli chiqarildi; untracked owner nusxalari deployga kirmadi.

4 til DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE va canonical FA-06 kontrakt yangilandi. Source release43 yo‘l; owner15 fayli hash-o‘zgarmagan. Dalillar /tmp/ai-concierge-finance-tx-release/{db-deploy,backend-deploy,pr-ci-full,main-ci-full,production-smoke,artifact-smoke}.log, production/artifact proof va8 screenshots; private backup/. Provider/env/secret/Telegram/dependency o‘zgarishi yo‘q. R-026 partial: UZS transactions deployed, full Finance A/FX/import/AR/AP/ledger qolgan. Keyingi: owner production Moliya → Operatsiyalarni review qiladi; professional pilot/source/cutover/checker gate va yangi modul scope’i alohida.

## 2026-12-31 JST — FA-06 — owner push/deploy ruxsati, release tayyorlanmoqda

Owner kirim/chiqim/transfer o‘zgarishlarini GitHubga push, production deploy va smoke-test bilan chiqarishga aniq ruxsat berdi. Oldingi lokal-only cheklov ushbu release uchun almashtirildi. Preflight production49 migratsiya, transactions jadvali yo‘q, bright-api84; DEMO_2 active/version10 va mavjud6 demo account saqlangan. Faqat20261231133601 migratsiya → bright-api → Netlify Git CD; synthetic alohida tenant smoke, haqiqiy kompaniya qoldiqlari/owner MFA o‘zgartirilmaydi. CI/release natijasi pending; oldingi lokal test dalillari saqlangan. Keyingi: CI, protected backup, deployment, smoke va4-language closeout.

## 2026-12-31 JST — FA-06 — TX-D01…08 tasdiqlandi, operatsiyalar lokalda

Owner TX-D01…08 tavsiyalarini to‘liq tasdiqladi va lokal implementation/test/docsga ruxsat berdi. Push/deploy yo‘q. UZS kirim/chiqim/transfer, mustaqil checker+fresh MFA, atomic posting/audit, full reversal, no overdraft, bugungi Toshkent sanasi va period guard amalga oshirildi. Posted source reference tenant ichida case-sensitive yagona (split/import keyin). Hisob openingi o‘zgarmaydi; posted transaction borida opening correction/reversal bloklanadi. UIda boshlang‘ich va registr qoldig‘i alohida, actor ism-familiyasi va explicit receipt/retry mavjud.

Dalillar: PGlite45/45; backend CI to‘plami317/317 (yangi targeted12); full types0; yakuniy frontend47 fayl/287 test (MFA va Toshkent sana chegarasi regressiyasi bilan). Fresh50 migratsiya/pgTAP12 fayl/361 test; real local Auth/MFA/Edge/Chromium101/101:3 tur browser posting, parallel overspend deny, bir reversal uchun200/409,4 til desktop/mobile, oldingi opening regressiyalari. Final SQL PGlite/fresh replay bilan tekshirildi. Build/security12/production audit0 high-critical PASS. Dastlab frontend env yetishmagan, aniq non-production CI placeholder bilan qayta o‘tdi; eski browser selector joriy kartaga moslandi. Yangi production tekshiruvi/deploy da’vosi yo‘q.

ACL saqlangan fresh lokal dump alohida scratch DBga built-in supabase_admin bilan tiklandi; restore12 fayl/361 pgTAP PASS. Dastlab empty-schema/clean va cheklangan postgres Realtime-function restore urinishlari ishlamadi; to‘g‘ri bootstrap/admin va grantlarni saqlagan yakuniy mashq o‘tdi. Bu production data restore emas. Local security advisors faqat oldindan ma’lum public.vector WARN. Synthetic Auth/membershiplar tozalandi, immutable tarix blocked test tenantlarda saqlandi. Asl lokal DB va scratch volumelar saqlandi.

O‘zgargan yo‘llar: CI; supabase/migrations/20261231133601_finance_transactions.sql; tests/database/finance_transactions.test.sql; scripts/test-finance-transactions.mjs; server/{routes/finance-transactions{,.test}.ts,services/finance/transactions{,.test}.ts,index.ts,routes/finance-accounts.ts}; integration/finance_accounts.test.mjs; frontend transaction API/UI/tests/translations, FinancePage/accounts register projection va MfaPanel optional helpText; FA-06 va4 til closeout docs. Dalillar /tmp/ai-concierge-finance-tx/ log/proof/screenshots. Baseline main4be7287; oldingi planning docs va owner15 fayli saqlangan. Kod lokal/uncommitted; remote DB/Auth/provider/env/secret/Telegramga tegilmadi. R-026 partial: transactions lokalda, production oldingi accounts/estimator. Keyingi: owner lokal UXni review; real pilot professional/source/cutover/reviewer gate; publish faqat alohida ko‘rsatma bilan.

## 2026-12-31 JST — FA-06 — kirim/chiqim/transfer rejasi lokalda

Owner faqat keyingi bosqichning ishlar, ruxsatlar, approval va bajarish tartibini so‘radi. [FA-06 reja](FINANCE_A_TRANSACTIONS.md) tayyor:10 ish paketi,8 ochiq TX-D01…08 qaror, tenant/owner/rol matritsasi, fresh MFA va independent checker, atomic transfer/approve-post/reversal, balance/overdraft/date/period/opening integratsiya invariantlari va test acceptance. Yangi defaultlar tavsiya, owner/buxgalter/security tasdig‘i emas. R-026 partial, transactions planned; bank execution/import/FX/AR/AP/ledger keyin. Next:8 qarorni review/sign-off, keyin alohida coding ruxsati. Baseline main4be7287; oldingi49 migrations/bright-api84/PR24 runtime qaydi yangi live verification emas. Faqat docs; application test/build/DB/smoke/push/deploy bajarilmadi. Docs link/IDs/diff tekshiruvi closeoutda. Yangi canonical hujjat hamda4 tildagi README/DEVLOG/STATUS/PLAN/REQUIREMENTS yangilandi; owner15 untracked fayliga tegilmadi. Architecture/SPEC/ROADMAP/policy o‘zgarmadi: target yo‘nalish saqlandi.

## 2026-12-31 JST — Tasdiqlovchi ism-familiyasi productionda

[PR24](https://github.com/sherzot/ai-business-concierge/pull/24): source3be76f43e100c6651e85cc6f922b24dc94045671 → main64fc7c12c50d6dfd0843537b3c5707a821e33d88. Bitta20261231124455 migratsiya qo‘llandi: production49; service wrappertrue/browserfalse/private core servicefalse. bright-api84 o‘zgarmadi. Netlify6b3652a66354052ecc6704a7 ready, published2026-12-31T13:04:08.342Z,32s. Nomlar joriy tenant a’zoligidan, faqat account detail ishtirokchilariga; immutable UUID audit saqlangan.

Production synthetic accounting orqali read-only API+4 til desktop/mobile30/30 PASS:5 DEMO_1…5 saqlangan, owner qo‘shgan oltinchi hisob ham saqlangan; DEMO_2 active/version10, asl200000.00/Sevara DEMO va amaldagi245000.00/Jasurbek Abdullayev; tayyorlovchi Adham DEMO. Actor UUID ko‘rinmaydi, runtime/overflow0. Browser test faqat boshqariladigan @example.test fixturega Auth-issued magic-link sessiya oldi, xat yubormadi; owner login/MFA yoki moliyaviy mutation yo‘q. Ismlar hozirgi a’zolik nomi, tarixiy snapshot emas; a’zolik/ism yo‘q bo‘lsa lokalizatsiyalangan fallback.

[PR CI52969234857](https://github.com/sherzot/ai-business-concierge/actions/runs/52969234857) va [main CI52969572672](https://github.com/sherzot/ai-business-concierge/actions/runs/52969572672) SUCCESS: backend311/frontend280/types0/PGlite51+75/deploy-env14/seed guards2/build/security/audit0 high-critical. Local fresh49 migrations/pgTAP327 va real Auth/MFA/Edge/Chromium47/47 PASS. Public/artifact14/14 PASS; assets /assets/index-DRtIqDSg.js / /assets/index-cim_7erK.css. Secret/JWT yo‘q, production endpoint isolation saqlangan. Scope faqat nomlar/UI/RPC projection, sum/approval/MFA/role/provider/env/Telegram o‘zgarmagan. Protected schema/data backup mavjud; restore rehearsal da’vo qilinmaydi.

To‘rt til DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE/FINANCE_A_ACCOUNTS_OPENING yangilandi. Dalillar /tmp/ai-concierge-finance-names/{production-names,artifact-smoke,pr-ci-full,main-ci-full,db-deploy,live,pgtap,pglite,frontend}.log va proof JSON/screenshots. Source release33 yo‘l; owner15 fayl hash bo‘yicha o‘zgarmagan. Keyingi ish: owner sahifani yangilab nomlarni review qiladi; R-026 partial, real pilot/professional review va FX/transactions/ledger alohida scope.

## 2026-12-31 JST — Finance tasdiqlovchi ism-familiyasi — lokal tekshiruv

Owner DEMO_2 tuzatishini o‘zi tasdiqladi: hisob active/version10, asl qoldiq200000.00/Sevara DEMO, amaldagi qoldiq245000.00/Jasurbek Abdullayev. UUID ko‘rinishi UI kamchiligi edi. Moliyaviy qiymatlar, tasdiqlash tarixi va maker/checker/MFA qoidalari o‘zgartirilmaydi.

Detail RPC faqat shu hisobda qatnashgan va joriy tenant user_tenants a’zoligida mavjud shaxslarning full_name maydonini actorNames sifatida qaytaradi. Ism joriy a’zolik nomi, tarixiy ism snapshoti emas. Boshqa tenant, Auth yoki HR katalogiga fallback yo‘q; bo‘sh/o‘chirilgan nom uchun “Ism mavjud emas”. UUID immutable auditda qoladi, UIda asl tasdiqlovchi/oxirgi tuzatish tasdiqlovchisi/tayyorlovchi/effect/tarix nom bilan chiqadi. Private v1 commandga service_role to‘g‘ridan-to‘g‘ri kira olmaydi; yangi service-only wrapper eski transaction/locks/session/expiry tekshiruvlarini saqlaydi.

Tekshiruv: frontend45 fayl/280 test; PGlite51/51; fresh49 migratsiya + pgTAP11 fayl/327 test; real local Auth/MFA/Edge/Chromium47/47; frontend typecheck0; build/security12/audit0 high-critical PASS. Backup schema/data himoyalangan lokal papkada; restore rehearsal da’vo qilinmaydi. Linked dry-run faqat20261231124455_finance_actor_display_names.sql, seeds/roles[] ko‘rsatdi. Production hali48 migratsiya/bright-api84; DB/UI release pending, Edge redeploy kerak emas.

O‘zgargan yo‘llar: frontend/src/app/accountsTranslations.ts; frontend/src/features/finance/{api/accountsApi.ts,pages/AccountsWorkspace.tsx,__tests__/accountsApi.test.ts,__tests__/AccountsWorkspace.test.tsx}; scripts/test-finance-accounts.mjs; supabase/{migrations/20261231124455_finance_actor_display_names.sql,tests/database/finance_actor_names.test.sql,tests/integration/finance_accounts.test.mjs}; to‘rt tildagi DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE/FINANCE_A_ACCOUNTS_OPENING. Dalillar /tmp/ai-concierge-finance-names/. Owner15 fayli saqlangan. Keyingi ish CI → bitta DB migratsiyasi → frontend CD → synthetic demo read-only smoke. R-026 partial; real pilot/professional review va FX/transactions/ledger alohida scope.

## 2026-12-31 JST — Finance browser tasdiqlash CORS hotfix productionda

Owner xatosi tuzatildi: [PR23](https://github.com/sherzot/ai-business-concierge/pull/23), source9c897860aad6d7b9331f00f20c393ed8a64d56ef → maincc6a76e8eeaca92516c33bc5c43a9f1bb198f7da. Backend keyin frontend chiqarildi. Production CORS endi Idempotency-Keyni qabul qiladi;3 origin va barcha Auth/MFA/native tenant/independent checker/idempotency/audit chegaralari saqlangan. MFA qayta enrolment yoki ruxsatni kengaytirish bajarilmadi.

Production4/4 transport smoke PASS: allowlisted OPTIONS204 idempotency header bilan, begona origin ACAO yo‘q; real Chromiumdagi no-token va invalid-token POSTlar TypeError o‘rniga JSON401 oladi. Bu owner nomidan moliyaviy tasdiqlash emas. Positive real browser/MFA correction approval local46/46da tekshirildi:200/409 va bitta effect. Public/artifact14/14 PASS, health200, anonymousFinance401, production endpoint isolation va secret/JWT yo‘q.

Postflight12:37UTC: ownerDEMO_2 frozen/version9, submitted245000.00, effect1/ownerapprovalreceipt0, migrations48. Oldingi urinish moliyaviy o‘zgarish kiritmagan; agent owner taklifini tasdiqlamadi. Standart request/audit telemetry yaratilishi normal, real financial/demodata/roles/factors o‘zgartirilmadi. User browserni yangilaydi, mavjud MFA faktoriga yangi6 xonali kodni tasdiqlaydi, hisobni qayta ochib checkbox va Tasdiqlashni bir marta bosadi. MFA enrolmentni takrorlamaydi; avtomatik mutation retry yo‘q.

Runtime: bright-api84 ACTIVE, verify_jwt=false preserved with verified Auth boundary; source SHA25605d29a0c97fce4e1b12c50c9696539320cbd354a53a89a6b70161c666c6ea38c. Netlify6b364c2419873021a5bf5aaf ready, commitcc6a76e8, published2026-12-31T12:36:19.854Z,29s. Assets /assets/index-BRH5GtX-.js / /assets/index-cim_7erK.css. [PR CI52965345391](https://github.com/sherzot/ai-business-concierge/actions/runs/52965345391) and [main CI52965706109](https://github.com/sherzot/ai-business-concierge/actions/runs/52965706109) SUCCESS: backend311/frontend277/full types0/PGlite47+75/seed guards2/deploy-env14/build/security/production audit0 high-critical. No DB migration/grant/role/provider/env/secret/Telegram change. Previous v83 source downloaded privately before deployment. Local volumes and owner15 paths preserved; newly created blank browser-origin server stopped after tests, no data reset. Source unchanged after production smoke.

Evidence: /tmp/ai-concierge-finance-cors-hotfix/{pr-ci,main-ci,backend-deploy,production-transport,artifact-smoke,backend-full,frontend,live-browser-mutation-final}.log, transport/artifact proof JSON, protected previous-backend/, owner-files.json. Code/doc release32 paths in PR23; four-language closeout24 docs. R-026 partial; ROADMAP/SPEC/accounting policy unchanged.

Owner fresh MFA bilan DEMO_2ni tasdiqlab natijani ko‘radi. Keyingi scope: real pilot/professional review, FX/transactions/ledger alohida.

## 2026-12-31 JST — Finance tasdiqlash — CORS hotfix lokalda tekshirildi

Owner MFA ulangan bo‘lsa ham “Tasdiqlash”dan so‘ng generic permission/unknown-outcome xatosini ko‘rsatdi. Production OPTIONS javobi aynan tasdiqlandi: origin to‘g‘ri, lekin Access-Control-Allow-Headers ichida Idempotency-Key yo‘q. Browser POSTni API/DBga yubormasdan bloklagan. DEMO_2 frozen/version9, correction submitted245000.00, owner approval receipt0, effect1; user tasdiqlashi bajarilmagan. Bu MFA yoki owner permissionini kengaytirish talabi emas, transport konfiguratsiyasi xatosi.

Server CORS shared businessCors moduliga ajratildi va faqat Idempotency-Key allowlistga qo‘shildi. Mavjud3 origin/method/credentials/expiry va Auth/MFA/native tenant/maker-checker/audit/idempotency talablari o‘zgarmadi; wildcard yoki security bypass yo‘q. Frontend tasdiqlangan server javobi olinmagan holatni ruxsat xatosi deb atamaydi; unknown-outcome uchun aynan bir key bilan explicit retry/receipt saqlanadi, avtomatik mutation retry yo‘q. Oldingi browser sinovlari ko‘proq read flow edi; yangi actual browser-origin correction-approve regressiyasi bu test bo‘shlig‘ini yopadi.

Local real Auth/MFA/Edge/PostgreSQL+Chromium46/46 PASS. Parallel ikki haqiqiy browser POST correction-approve: biri200, biri409, bitta effect. No-MFA/self/cross-tenant/replay/reversal/audit redaction tekshiruvlari saqlangan.3 yangi CORS testi whitelistdagi Auth/tenant/idempotency preflightini, begona origin deny va401 response ko‘rinishini tekshiradi. Backend311/311, frontend277/277, full typechecks0, lint/fmt/build/security12/audit0 high-critical PASS. Production hali v83, deploy PENDING. Ownerning DEMO_2 taklifi va MFA omiliga tegilmadi.

Scope: no schema/grant/role/provider/secret/Telegram changes. Docker was initially stopped and prior /tmp workspace missing; reconstructed the same local project without reset/deleting volumes, preserved replaced bind directories privately and served only bright-api (server/telegram-bot disabled locally). Private diagnostics were minimized; local default-key CLI output removed from logs. Production data not mutated in this batch. Evidence: /tmp/ai-concierge-finance-cors-hotfix/{target,backend-full,backend-types,frontend,frontend-types,live-browser-mutation-final,fmt-check,lint,build,security,audit}.log. Existing owner untracked hashes in owner-files.json, secrets excluded. Files: .github/workflows/ci.yml; supabase/functions/server/{index.ts,services/cors{,.test}.ts}; supabase/tests/integration/finance_accounts.test.mjs; frontend/src/{app/accountsTranslations.ts,features/finance/{pages/AccountsWorkspace.tsx,__tests__/AccountsWorkspace.test.tsx}}; four-language docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,FINANCE_A_ACCOUNTS_OPENING,ARCHITECTURE}.md. ROADMAP/SPEC/policy unchanged.

CI → backend hotfix → frontend → production browser preflight/401 smoke va pending holatini tekshirish. Keyin owner yangi6 xonali MFA kodini tasdiqlab, DEMO_2ni bir marta tasdiqlaydi.

## 2026-12-31 JST — Demo va yangi Moliya productionga chiqarildi

[PR22](https://github.com/sherzot/ai-business-concierge/pull/22) source e9c40ef7a040daf34747abe4e1189132e0908d38 → main3fa4f0aed6d4784a2eceead71b2d8f4bfacfe900. Ownerning demo ko‘rinishi/interfeys/push/deploy talabi bajarildi. Quyidagi dalillar oldingi UI rollout PENDING qaydini almashtiradi. Mavjud rahbar hisobi bilan sahifani yangilab, kompaniya menyusidan “DEMO — Biznes namunalari” yoki Moliya → “Demo kompaniyani ochish” tanlanadi; demo uchun yangi login shart emas.

Jonli frontendda4 til desktop/mobile browser20/20 va artifact/public14/14 PASS: default hisoblar bo‘limi,5 account qatori, DEMO banner, pending tuzatish,4 tasdiqlash bosqichi, overflow/runtime errors0. API9/9:5 tadan hisob/vazifa/Inbox/hujjat, foreign-tenant401/403 deny, boshqa demo leader owner notificationlarini ko‘rmaydi. Owner demo membership1 va5 owner notification,5 HR profile DB orqali tasdiqlandi; ownerning haqiqiy paroli bilan login yoki barcha browser mutation sinovi da’vo qilinmaydi. Besh HR profilga qo‘shimcha owner membership bor; membership soni6, demo employee_profile soni5. Demo va5 synthetic Auth foydalanuvchi ataylab active saqlandi, generic smoke cleanup bajarilmadi. Oldingi blocked audit fixturelari va haqiqiy kompaniya ma’lumotlari saqlandi.

5 hisob/5 initial/5 effect,6 correction taklifi,1 pending mustaqil tasdiq uchun qoladi. Dataset faqat belgilangan demo tenantda; local22-table dataset hali lokalda. Global shablon/Telegram/provider/billing/salary/fake KPI yo‘q. Qolgan haqiqiy Finance A/pilot acceptance, FX/transactions/ledger alohida scope.

Runtime: Netlify6b35ce074dd9d3c0807ffc4e ready, commit3fa4f0a, published2026-12-31T03:38:14.194Z,29s. Assets /assets/index-DYw41afG.js / /assets/index-cim_7erK.css. [PR CI52894992392](https://github.com/sherzot/ai-business-concierge/actions/runs/52894992392) and [main CI52895233800](https://github.com/sherzot/ai-business-concierge/actions/runs/52895233800) SUCCESS: frontend45 files/277, backend308 unchanged, full typechecks0, PGlite47+75, seed guards2, deploy-env14, build/security, production audit0 high/critical. Supabase bright-api83/migrations48 unchanged; no backend redeploy/schema/grant-policy/env/provider/dependency change. Existing build warnings retained. Source unchanged after final production smoke.

Evidence: /tmp/ai-concierge-finance-visible/{pr-ci,main-ci,production-browser,artifact-smoke,api-smoke-final,tests-final,tests-release,types-release,build-final,security-final,audit-final}.log; release/browser/API/artifact proofs; prod-UZ/EN/RU/JA screenshots. Operational provisioning adapter/SQL/credentials private outside Git, demo intentionally retained. Four-language closeout28 docs; implementation36 paths in PR22. Original15 owner paths/branches preserved. ROADMAP unchanged, R-026 partial.

Owner real saytda demo bilan ishlaydi va keyingi aniq UX feedback beradi; keyin professional real-pilot acceptance. Demo ma’lumotlarini haqiqiy tenantga ko‘chirmaslik.

## 2026-12-31 JST — Ko‘rinadigan demo kompaniya va sodda Moliya ekrani

Owner rasmlar bilan demo ko‘rinmasligini va Finance tushunarsizligini ko‘rsatib,5 tadan namunani o‘z hisobida ko‘rish, interfeysni soddalashtirish, test/push/deployni tasdiqladi. Oldingi dataset faqat local-business-demo-v1 lokalida qolgan edi. Endi productionda alohida demo-business-visible-v1 / “DEMO — Biznes namunalari” ochildi. Rasmdagi Acme kompaniyasining yagona faol rahbar assignmenti tekshirilib, faqat shu mavjud hisobga demo leader membership qo‘shildi. Asl tenant/rol/ma’lumotlar o‘zgartirilmadi; yangi umumiy bypass yoki public-access policy yo‘q. Bu alohida owner-authorized synthetic production batch, oldingi local-only seed cheklovini barcha ma’lumotlar uchun bekor qilmaydi.

Ko‘rinadigan modullarda5 tadan hisob, employee_profile, task, Inbox, document va owner notification bor; qo‘shimcha5 web AI conversation/message. Besh synthetic Auth foydalanuvchi faqat demo tenantda, shu jumladan mustaqil maker/checker. Finance5 initial/5 effect,6 correction taklifi, ulardan1 pending: real Auth/API va yangi TOTP/MFA bilan yaratildi, immutable/audit chetlab o‘tilmadi. Ismlar va mavzular DEMO ekanini ko‘rsatadi. Global shablonlar, Telegram, billing/provider, salary/KPI yoki hali implement qilinmagan modullarga prod namuna qo‘shilmadi. Documents — matnli demo; soxta PDF/Storage fayli yoki ingest muvaffaqiyati deyilmaydi. Ownerga tegishli notificationni boshqa demo leader o‘qiy olmaydi. Provisioning database/unattributed audit bilan belgilandi, tekshirilmagan human actor sifatida ko‘rsatilmagan.

Finance hisoblar bilan ochiladi; estimator ikkinchi bo‘lim. Kichik sarlavha, ko‘rinadigan hisoblar soni, pending/faol/bekor holatlari, exact decimal format, hisob/summa/holat/keyingi-qadam qatorlari. Bitta hisob ochilganda “yaratildi → summa/manba → yuborildi → boshqa rahbar tasdiqladi”4 bosqichi va keyingi amal ko‘rinadi. Reversal nolga aylanmaydi, unknown/error/loading hisoblagichlari “—”. Demo banner barcha modullarda; Finance’da faqat mavjud demo assignmenti bor foydalanuvchiga bir bosishli o‘tish. Native tenant switch va token/tenant/role remount/clearing, mavjud API/MFA/idempotency/CAS saqlandi.

Verification: frontend45 files/277/277 (4 new), focused Finance55/55, typecheck0, build/security12 files PASS, production dependency audit0 high/critical. Real Auth/API9/9: tasks/Inbox/docs/Finance each5, foreign tenant401/403 denied, other leader owner-notifications0. Browser UZ desktop +EN/RU/JA mobile20/20, five account rows, demo banner, four approval steps, pending correction, overflow/runtime errors0. Initial browser attempts on127.0.0.1:5174/5173 were correctly rejected by existing CORS; verified allowlisted localhost:5173 without loosening CORS. Earlier compile/format and expected-status harness failures resolved; evidence retained. Production frontend rollout PENDING. Backend bright-api83 and migrations48 unchanged; no backend/schema/env/provider/security-policy deployment required.

Evidence: /tmp/ai-concierge-finance-visible/{tests-final,tests-release,types-release,build,security,audit-final,browser-verified,api-smoke-final,finance-seed}.log, browser/API proofs and four locale screenshots. Protected provisioning adapter/SQL/credentials0600 remain outside Git; real owner IDs/tokens/passwords/MFA secrets absent from repository/docs. Original15 owner paths preserved. Changed source: frontend/src/{App.tsx,app/accountsTranslations.ts,features/finance/{pages/{FinancePage,AccountsWorkspace}.tsx,presentation.ts,__tests__/{FinancePage.test,presentation.test}.ts*},styles/workplace.css}; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,FINANCE_A_ACCOUNTS_OPENING,FINANCE_A_POLICY,ARCHITECTURE}.md + English/Russian/日本語. ROADMAP unchanged, Finance A remains partial.

Owner sahifani yangilaydi, kompaniya menyusidan “DEMO — Biznes namunalari”ni yoki Moliya’dagi demo tugmasini ochadi. Keyingi scope: real pilot acceptance; FX/transactions/ledger alohida.

## 2026-12-30 — Hisoblar va UZS boshlang‘ich qoldiqlari productionga chiqarildi

## 2026-12-31 JST — Tuzatish/reversal productionda; lokal dataset yakunlandi

Owner ruxsati bajarildi: [PR21](https://github.com/sherzot/ai-business-concierge/pull/21), source155b950893540610ed6ffa33b48dd205ae391c2c → main d0539c04eb527b63e2f0448f29dc4ff107b28f81. Oldin bu oqim faqat lokalda edi, endi productionda. Quyidagi dalillar oldingi PENDING/local-only rollout qaydlarini almashtiradi; synthetic5-per-table dataset esa faqat lokalda qoldi.

Production57/57 Auth/API/MFA/4 tilli mobil browser va14/14 artifact/public smoke PASS: native4 rol allowed/6 denied, foreign tenant/platform/browser RPC deny, fresh real TOTP, maker self-approval deny, parallel checkerlardan bitta effect, correction asl2500.50ni saqlab1800.25ni effective qiladi, reversal null/frozen, double reversal deny, yangi mustaqil correction0.00ni haqiqiy tasdiqlaydi. Retry bitta effect; original/effective UI alohida, overflow/runtime errors0, barcha browser Supabase hostlari aniq production ref. Archive tarixi va role revoke deny saqlangan. To‘liq provider/legacy module yoki barcha browser mutation regressiyasi da’vo qilinmaydi.

Cleanup:10 yangi synthetic Auth foydalanuvchi va membershiplar olib tashlandi; notification/Realtime hint0. Ikkinchi synthetic tenant olib tashlandi; immutable tarix sabab1 blocked primary tenant ichida5 account/1 initial/4 proposal/3 effect/44 metadata audit saqlandi. Oldingi release fixturelari o‘chirilmagan. Postflight: original/effect-link/maker-checker/audit-redaction xatolari0, local-demo tenant/template0. Tasks3/documents2/Inbox4, tenants12→13 faqat yangi blocked fixture sabab. Notifications baseline18, keyingi snapshot19; shu vaqtda fixturega tegishli bo‘lmagan real tenantdagi task_assigned bildirishnomalari yaratilgani metadata orqali aniqlandi va saqlandi. Bunday jonli o‘zgarishlar cleanup uchun o‘chirilmaydi. Haqiqiy pilot qoldig‘i kiritilmagan.

Runtime: Supabase48 migrations (only20261230224758 applied, no seeds/roles), bright-api83 ACTIVE, verify_jwt=false retained with verified Auth boundary; source SHA256294f24c409aed9087b50949ee512bfc477e35d3afccb252c9b1e6920e4eb53c8. New private2 tables RLS+FORCE, browser/service direct DML=false, service RPC=true/browser RPC=false. Backend health200/anonymous correction401. Netlify6b358f1fb27f4bbfb790a901 ready, commitd0539c04, published2026-12-30T23:09:59.655Z,38s, assets index-CZkF4xkl.js/index-CN--z_ox.css. [PR CI52858954030](https://github.com/sherzot/ai-business-concierge/actions/runs/52858954030) and [main CI52859294846](https://github.com/sherzot/ai-business-concierge/actions/runs/52859294846) SUCCESS: backend308/frontend273/types0/PGlite47+75/seed guards2/deploy-env14/build/security/production audit0 high-critical. ws8.23.4 lock-only patch verified; [buffer advisory](https://github.com/advisories/GHSA-rx28-c24h-x234), [frame advisory](https://github.com/advisories/GHSA-w7p6-25gg-jppr). Fresh48 replay/pgTAP310, protected scoped business backup/restore PASS; not full Auth/Storage DR. Existing chunk/dynamic-import/Browserslist warnings retained.

Security advisors: ERROR0/WARN3/INFO1 grouped default-deny private RLS notice. Existing [public vector](https://supabase.com/docs/guides/database/database-linter?lint=0014_extension_in_public), [extension versions](https://supabase.com/docs/guides/database/database-linter?lint=0022_extension_versions_outdated), [leaked-password protection](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection) remain separately scoped. No provider/env/secret/Telegram change. R-026 Partial — deployed accounts/UZS opening correction/reversal, not full Finance A.

Evidence: /tmp/ai-concierge-corrections-release/{pr-ci,main-ci,production-migration,production-backend,production-smoke,artifact-smoke,seed-final,seed-idempotent,seed-guards-final,pgtap-final,restore-summary}.log; {release,live,artifact,restore}-proof.json; screenshots; protected backup and previous-backend. Newly created DB-only scratch stopped with volume retained; original local stack/Vite kept. Source release45 paths; closeout docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,FINANCE_A_ACCOUNTS_OPENING,FINANCE_A_POLICY,ARCHITECTURE}.md + English/Russian/日本語 (28 paths). ROADMAP unchanged; original15 owner paths and branches preserved. No secrets or real private payloads in Git/docs/logs.

Owner production Hisoblar → freeze → correction/reversal → mustaqil MFA review oqimini ko‘rib chiqadi. Keyin haqiqiy pilot sana, dalil, checker shaxsi va professional acceptance. FX opening/transactions/import/ledger/payroll/full Auth+Storage DR alohida scope.

## 2026-12-31 JST — Tuzatish/reversal va barcha lokal biznes modullari uchun synthetic dataset

Owner lokal implement/test/docs va GitHub push/production deploy/smoke’ni tasdiqladi. Baseline main79c01ae; oldin openingni freeze/archive qilish bor, linked correction/reversal yo‘q edi. Endi muzlatilgan UZS hisobga manba reference’i va sabab bilan yangi correction yoki reversal taklifi yuboriladi. Alohida draft bosqichi yo‘q: yuborish submitted yaratadi. Maker qaytarib oladi; boshqa leader/company_admin rad etadi yoki yangi300s TOTP/AAL2 bilan sourceVerified=true tasdiqlaydi. Taklif muallifi ham, asl hisob yaratuvchisi ham o‘z yozuvini tasdiqlamaydi, hatto roli yoki sessioni o‘zgarsa ham.

Yangi private.finance_corrections va immutable finance_balance_effects, RLS+FORCE va to‘g‘ridan-to‘g‘ri browser/service DML taqiqi. Bitta pending taklif/hisob; version CAS, oldingi effect linki, tenant serialization, IAM/session guard, joriy ruxsat va MFA recheck, idempotency hamda metadata audit bir transactionda. Audit xatosi effect/proposal/account/receiptni rollback qiladi. Pending taklifda archive taqiqlangan. Asl opening/initial_balance/cutover o‘zgarmaydi. Correction oldingi amaldagi summani bekor qilganini va yangi summani saqlaydi, hisob active bo‘ladi. Reversal amount=null va status=reversed; hisob frozen qoladi, UI hech qachon buni tasdiqlangan0 deb ko‘rsatmaydi. Reversalni takrorlash taqiqlangan; yangi mustaqil correction orqali haqiqiy0 ham tasdiqlanishi mumkin. UI asl/effective qoldiq va oxirgi100 effectni ajratadi, 4 til va mavjud private-state clearing saqlangan. Bu opening tuzatishi, ledger/transaction reversal yoki joriy bank balansi emas.

Lokal-only scripts/seed-local-business.mjs: alohida local-business-demo-v1,5 synthetic Auth foydalanuvchi/rol va5 kompaniya;22 biznes jadvalining har birida5 yozuv. HR, task, Inbox, document/template/generated, notification, web AI conversation/message/feedback, knowledge, catalog/inert cancelled order, contact CRM, expired subscription/cancelled payment va Finance account/opening/initial/correction/effect. Billing bir tenantga bitta subscription chekloviga muvofiq5 kompaniyaga taqsimlangan; boshqa namunalar asosiy demo tenantda. Finance faqat haqiqiy lokal Auth/API/TOTP bilan, maker-checker/auditni chetlab o‘tmasdan yaratildi:3 correction va2 reversal. Qayta run bir xil id/key bilan dublikat yaratmaydi. API loopback va aniq Docker project labeli majburiy; remote/wrong-project guard2/2 PASS. Credential/MFA sir fayli faqat /tmp/0600, Git/docs/logda sir yo‘q. Seed avtomatik migration/deploy tarkibida bajarilmaydi. Telegram bot/webhook, haqiqiy provider, xavfsizlik/audit/usage telemetry va hali implement qilinmagan modullarga soxta natija yaratilmagan. Generated document namunalarida file yo‘q, download isboti deyilmaydi. Productionga ushbu dataset ko‘chirilmaydi.

Verification: backend308/308 (3 new), frontend44 files/273/273 (4 new), full backend/frontend typechecks0; PGlite47/47 (29 new), fresh48 migrations +10 files/310/310 pgTAP (35 new), real local Auth/API/TOTP+mobile UZ/EN/RU/JA58/58, overflow/runtime errors0. Seed22 tables×5,5 Auth/companies, repeated-run no duplicates; isolation guards2/2. Build/security12 files/deploy-env14/14 PASS. ws8.23.0→8.23.4 lock-only compatible patch after audit found2 high advisories; final production audit0 high/critical. Existing chunk/dynamic-import/Browserslist warnings retained. Protected current public/private schema/data backup199244/5191126 bytes and v82 backend source retained. Scoped business restore in isolated scratch48 PASS,8 Auth UUID placeholders + legacy KV DDL; not Auth credential/Storage binary/full DR certification. Production preflight47 migrations/v82, tasks3/docs2/Inbox4/notifications18/tenants12; dry-run only20261230224758, seeds/roles empty. Production deployment/smoke PENDING, no claimed new runtime yet.

Release CI va production smoke natijalarini qayd etish; keyin owner UI review va haqiqiy pilot sana/manba/checker/professional acceptance. FX opening, transactions/import/ledger/payroll va full Auth/Storage DR alohida.

Changed paths: supabase/migrations/20261230224758_opening_corrections_reversals.sql; supabase/functions/server/{routes/finance-accounts{,.test}.ts,services/finance/accounts{,.test}.ts}; supabase/tests/{database/finance_corrections.test.sql,integration/finance_accounts.test.mjs}; scripts/{test-finance-accounts,seed-local-business,seed-local-business.test}.mjs; frontend/{package-lock.json,src/features/finance/{api/accountsApi.ts,pages/AccountsWorkspace.tsx,__tests__/{AccountsWorkspace.test.tsx,accountsApi.test.ts}},src/app/accountsTranslations.ts}; .github/workflows/ci.yml; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,FINANCE_A_ACCOUNTS_OPENING,FINANCE_A_POLICY,ARCHITECTURE}.md + English/Russian/日本語. ROADMAP unchanged. Evidence: /tmp/ai-concierge-corrections-release/{backend-full,frontend-final,backend-types,frontend-types-final,pglite,pgtap-final,live-browser,seed-final,seed-idempotent,seed-guards-final,build-final,security-final,audit-final,restore-summary,migration-dry-run}.log, protected backup/previous-backend and screenshots. Original15 owner paths preserved.

Owner push/deploy/smoke ruxsati bajarildi. Oldin hisoblar/UZS opening faqat lokalda, productionda estimator/v81/46 migrations edi. Endi private registr, ruxsatlar, mustaqil fresh-MFA approval, atomik audit/idempotency va4 tilli hisoblar UI productionda. Oldingi local-only yoki pending rollout qaydlari tarixiy; quyidagi yangi dalillar joriy holat.

Release: [PR20](https://github.com/sherzot/ai-business-concierge/pull/20), source a72a1100947739ca538ab6d98df2915478322af5 → main1bb93c817a7497d9edae095cc8a003687bd16271. [PR CI52852124956](https://github.com/sherzot/ai-business-concierge/actions/runs/52852124956) and [main CI52852549130](https://github.com/sherzot/ai-business-concierge/actions/runs/52852549130) SUCCESS: backend305/305, frontend44 files/269/269, full typechecks0, PGlite18+75, deploy-env14/14, production audit0 high/critical, build/security12 files PASS. Existing chunk/dynamic-import/Browserslist warnings retained.

Production migration history **46→47**, only20261230135852_finance_accounts_openings applied (no seeds/roles/provider/env changes). Private7 tables RLS+FORCE; browser RPC execute=false, service RPC execute=true, direct service table DML=false; postgres MFA tables SELECT=true. bright-api **v82 ACTIVE**, verify_jwt=false preserved for own verified Auth boundary; source SHA25696ce6de85ac78ebb851964cb8af8debb183d2dcdad5c396397565fef1b130f51. Migration → backend → main/frontend order. Netlify **6b3584a60e69354beae56671 ready**, commit1bb93c8, published2026-12-30T22:25:10.293Z,29s, secrets matches0; production assets **index-Bwo4pcxG.js / index-CN--z_ox.css**. Previous ready6b350d24b021e7a42bb3fc50/ae77c35; branch retained, no file/branch deletion.

Production **44/44 Auth/API/MFA/browser checks PASS**:10 roles including manager alias, allowed4/denied6, foreign tenant/anonymous/direct browser RPC deny, five-currency drafts with UZS-only opening, exact2500.50 snapshot, idempotent create/submit and changed-payload409, missing opening not zero, excess fraction/negative reject, no-MFA deny and real TOTP/AAL2, parallel two-checker approval one success/one409, self-approval denied with MFA, posted edit denied, freeze/archive/history, current role revoke deny. Real login-form mobile browser UZ/EN/RU/JA4 variants verified approved snapshot; overflow0/runtime errors0, all Supabase browser hosts exact production ref. No complete browser mutation/legacy-module/provider regression claim. Artifact/public/headers/endpoint-isolation/health/anonymous smoke **14/14 PASS**. Connected DB postflight:2 initial balances, duplicate accounts0/wrong amount0, forbidden amount/note/body audit payload0.

Cleanup: both production attempts'20 synthetic Auth users removed; memberships/notifications/Realtime hints0. Two secondary test tenants deleted; immutable Finance records require **2 blocked synthetic primary tenants retained**,10 accounts/2 initial balances/46 metadata audit rows. Public business tasks3/documents2/Inbox4/notifications18 unchanged; tenant total10→12 solely retained blocked fixtures. No real pilot balance inserted, no immutable/historical audit purge. First production browser harness incorrectly imported a local Vite module path; after Auth cleanup, changed harness to the actual login form and final44/44 passed. App source unchanged after tested release; first failure log/proof retained, no gate bypass.

Fresh prerequisite47/47 canonical migrations and275/275 pgTAP PASS in new isolated scratch. Protected public/private schema/data backup (164406/4594790 bytes), v81 source30 files and hashes retained. Business restore rehearsal PASS with8 Auth UUID placeholders and one legacy kv_store table DDL from schema backup; restored business counts match preflight. This certifies scoped business restore, not Auth credential/Storage binary/secret/full DR restoration. Legacy KV is not activated. Production security advisor ERROR0/WARN3/INFO24;7 new private finance no-policy INFO entries are intentional default-deny/service-RPC architecture. Existing warnings: [public vector](https://supabase.com/docs/guides/database/database-linter?lint=0014_extension_in_public), [extension versions](https://supabase.com/docs/guides/database/database-linter?lint=0022_extension_versions_outdated), [leaked-password protection](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection). No automatic extension/paid-plan/grant changes.

Evidence: /tmp/ai-concierge-accounts-release-20261231/{pr-ci,main-ci,fresh-start,fresh-pgtap,production-migration,production-backend,production-smoke-final,artifact-smoke}.log; {restore,backend,deploy,artifact,cleanup,live}-proof.json; four locale screenshots; previous-backend/manifest and protected backup/0600 inside0700 directory. Secrets/payloads excluded from Git. Original15 owner paths hash-preserved. Changed files: approved47-file PR20; closeout docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,FINANCE_A_POLICY,FINANCE_A_ACCOUNTS_OPENING,ARCHITECTURE}.md + English/Russian/日本語 (28 docs). ROADMAP unchanged: Finance A remains partial.

R-026 **Partial — deployed accounts/UZS openings**. Keyingi aniq qadam: owner production Moliya → Hisoblar ekranini va ikki shaxsli approval oqimini review qiladi. Haqiqiy pilot cutover/source/checker shaxsi va professional review, linked correction/reversal alohida qoladi; real pilot qoldig‘i avtomatik kiritilmadi. Foreign opening/history FX/rounding, transactions/import/simulator/ledger/payroll bu releasega kirmaydi. Yangi implementation yoki real-data batch alohida scope bilan.

## 2026-12-30 — Hisoblar/UZS release — owner ruxsati va preflight

Owner GitHubga push, production deploy va keyingi smoke-testlarni tasdiqladi. Quyidagi yangi dalillar avvalgi lokal cheklovni faqat ushbu release uchun almashtiradi.

Owner-authorized accounts/UZS opening release: prior local-only restriction lifted for this approved batch; no unrelated provider/env/secret/Telegram changes. Baseline main@ae77c35, production preflight46 migrations/bright-api81, Netlify6b350d24b021e7a42bb3fc50 ready (ae77c35). Business tasks3/docs2/Inbox4/notifications18/tenants10; finance tables absent. GitHub PR/CI → backup/preflight → migration → bright-api → main/Netlify → authenticated synthetic production smoke and cleanup. Existing owner15 paths retained. No actual pilot balances inserted.

Pre-release gates now verified: fresh isolated DB **47/47 migrations**, **9 files/275/275 pgTAP PASS**. Protected public/private business schema/data backup plus previous v81 backend source retained privately; restore rehearsal in that new scratch PASS, restored tasks3/docs2/Inbox4/notifications18/tenants10. Production has legacy public.kv_store_6c2837d6 outside canonical migrations; only its table DDL from schema backup was added to scratch before data restore. Restore uses8 Auth UUID placeholders for FK only, not restored Auth credentials, Storage binaries, secrets or full disaster-recovery certification. Initial scratch seed/partial-restore guards and legacy-table mismatch were resolved only in this disposable scratch; no original DB reset. Backup files0600, directory0700. Schema/data hashes and scope in restore-proof.json. Earlier “no full47 replay/business restore” statements are historical; linked correction/professional pilot acceptance remains separate real-data scope.

Local implementation evidence305 backend/269 frontend/types0/PGlite18+75/live45/build/security retained; PR CI and production deployment/smoke results PENDING. Evidence: /tmp/ai-concierge-accounts-release-20261231/{fresh-start,fresh-pgtap,backup-schema,backup-data,backup-backend}.log; restore-proof.json; protected backup/, previous-backend/. No backup payload or credentials in Git. Changed paths: approved accounts/UZS source/migration/tests/UI/CI and four-language documentation; see previous local implementation entry.

## 2026-12-30 — Finance A — AB-D05…08 tasdiqlandi; hisoblar va UZS opening lokalda implement qilindi

Owner qolgan AB-D05…08 tavsiyalarini tasdiqlab, hisoblar va UZS boshlang‘ich qoldiqlarini lokal implement/test/docs bilan bajarishni so‘radi. Baseline main@ae77c35; oldin8 qarordan4 tasi tasdiqlangan va productionda faqat estimator bor edi. Endi AB-D01…08 siyosatlari owner-approved (8/8), lokal coding ruxsati bor; push/deploy yo‘q. Bu FA-01dagi barcha20 qaror, haqiqiy cutover/source/reviewer yoki real-data go-live tasdiqlandi degani emas.

Local verification: backend **305/305** (20 new), frontend **44 files/269/269** (18 new), full backend/frontend typecheck0, new backend/script lint6 files PASS; DB pgTAP **9 files/275/275** (81 new); focused PGlite finance18/18 + resource75/75 PASS. Real local Auth/Edge/PostgREST/PostgreSQL/TOTP plus read-only mobile browser UZ/EN/RU/JA: **45/45 PASS**, runtime errors0/overflow0. Browser checks read approved snapshots; they do not certify every UI mutation flow. UI mutations also have React/API tests, real mutation integrity uses Auth/HTTP/DB tests. Build Vite6.4.3 PASS: index-CNHy4r-8.js/index-r7zeDr14.css (synthetic environment, not production). Security12 files/deploy-env14/14/production dependency audit0 high-critical PASS. Existing chunk/dynamic-import/Browserslist warnings remain.

Local migration20261230135852_finance_accounts_openings.sql: private7 tables + service-only finance_accounts_command RPC; browser/direct service table DML denied; RLS+FORCE, immutable initial balances/business versions/audit, exact decimal strings and numeric(14,2), UZS-only opening. Statement-level IAM exclusive / finance shared advisory guard, per-tenant finance serialization and session locks serialize platform/membership/tenant changes and approval. No Auth schema triggers, no raw Realtime publication. New HTTP routes use verified Auth/session/expiry and request bounds8KiB/3s; approve/archive require verified recent300s TOTP+AAL2 in both Edge and DB. Metadata audit and write share one transaction; audit failure rolls back, reads fail closed. Idempotency scoped tenant/actor/key with action/payload match, version conflict409 and reauthorization before replay. Read list50/page, detail history latest100; no invented totals. Cache private/no-store.

Account states draft/active/frozen/archived/cancelled; opening draft/submitted/posted/rejected/withdrawn/cancelled. Rejected/withdrawn proposals retained; resubmission uses new proposal/version. Independent leader/company_admin checker, creator cannot self-approve through another role/session. Explicit sourceVerified confirmation required. First approved UZS opening establishes the tenant cutover date supplied by the user, never an invented pilot date; subsequent dates must match. Future cutover cannot activate early. Source type/reference and balance-as-of date are stored; this is not external evidence certification. No separate document issue-date field or file upload. Posted record overwrite/delete/reopen absent; freeze records private reason, archive preserves history. Linked correction/reversal remains a separate implementation before real-data go-live. Amount is an approved initial balance at cutover, not current bank balance/revenue/cash-flow/profit; reporting KPIs unchanged.

UI: Accounts tab beside existing CBU estimator, five-currency account drafts, own draft edit/cancel, UZS opening/source/note/date form, submit/withdraw, independent source-confirmed review/reject/approve, history/freeze/archive and existing MFA panel. Four locales, light/dark/mobile/keyboard. Tenant/token/user/role remount, hidden/offline/deny clearing, abort/generation isolation, reconnect/visible15s refetch (12s HTTP bound, not instant push revocation). No automatic mutation retries; unknown outcome offers explicit authorized receipt lookup or identical-key resend. Currency/cutover/approved amount cannot be overwritten. No finance JIT/export/connector/bank credentials; HR/manager/department/employee/platform and mixed platform/native identities denied. ACCOUNTANT gains no unrelated access.

Cleanup/read-back:40 synthetic Auth users from4 harness runs removed, memberships/notifications/Realtime hints0. Immutable synthetic history deliberately retained in8 blocked local tenants:20 accounts/4 initial balances/86 finance audit rows; no historical audit purge. Original15 owner paths hash-preserved. Existing isolated local DB upgraded/prototyped; final RPC replaced during iteration, local CLI history repaired after verification, schema_migrations47. PGlite verifies fresh finance schema in a minimal fixture; **no fresh full47-migration Supabase replay or backup/restore rehearsal claimed**. Earlier successful46-migration evidence is not relabelled. Advisor ERROR0/WARN1 (existing public vector); no new security finding.

Retained diagnostics: initial HTTP Context overload typing fixed using explicit Hono Context; SQL fixture required Auth factor timestamps/AMR id/membership full_name, and list SQL alias ambiguity was fixed before final275/275. First browser attempts stopped at closed mobile navigation and then duplicate synthetic account names; real hamburger/backdrop plus account-ID selector gave final45/45, no force-click/security bypass. Failure logs/screenshot retained. A source-copy attempt entered ignored node_modules, was stopped; only local copy/runtime touched, no repo dependencies changed. These synthetic failed attempts explain retained fixture counts. No production request/DB/env/secret/provider/push/deploy/commit in this batch.

Evidence/checkpoint: /tmp/ai-concierge-finance-accounts-local-20261230/ — {backend-full,backend-targeted,backend-types,frontend-final,frontend-types,db-verified,pgtap-full,pglite,resource-pglite,live-verified,build-final,security-final,deploy-env,audit,advisors,lint-final}.log; {live,cleanup}-proof.json; accounts-{en,uz,ru,ja}.png; initial failure logs/browser-failure files; CHECKPOINT.md. Source paths: supabase/functions/server/{index.ts,routes/finance-accounts{,.test}.ts,services/finance/accounts{,.test}.ts}; migration20261230135852; tests/database/finance_accounts.test.sql; tests/integration/finance_accounts.test.mjs; scripts/test-finance-accounts.mjs; .github/workflows/ci.yml; frontend/src/{features/finance/{api/accountsApi.ts,pages/{AccountsWorkspace,FinancePage}.tsx,__tests__/{AccountsWorkspace.test.tsx,accountsApi.test.ts}},app/{accountsTranslations,i18n}.ts,styles/workplace.css}; docs/{FINANCE_A_ACCOUNTS_OPENING,FINANCE_A_POLICY,DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE}.md + English/Russian/日本語; docs/README.md. No ROADMAP change: phase/product direction unchanged.

R-026 **Partial — local accounts/UZS openings; deployed read-only estimator**. Keyingi birinchi action: owner lokal Hisoblar ekranini va ikki shaxsli approval oqimini ko‘rib chiqadi. Real pilot sanasi/manbalar/checker shaxsi va professional review, linked correction/reversal hamda backup/restore/fresh full replay go-live gate’lari qoladi. Foreign opening/historical CBU/FX rounding, bank import/simulator/transactions/ledger/payroll alohida. Production46 migrations/bright-api81 oldingi qayd bo‘yicha; bu batch remote holatni o‘zgartirmadi va qayta tekshirmadi. Alohida push/deploy ko‘rsatmasisiz lokalda qoladi.

## 2026-12-30 — FA-05 hujjatlari GitHubga chiqarildi; Netlify no-content sabab deployni bekor qildi

AB-D04 va oldingi AB-D01…03 tasdiqlari hamda FA-05 reja25 hujjat bilan main commit2ccba47bca5639261e84d992ce853544b93088cb orqali GitHubga push qilindi. AB-D01…04 owner-approved, AB-D05…08 ochiq. Bu docs-only publication: hisoblar/opening funksiyasi hali yozilmagan va productionga chiqarilmadi. Native checker mustaqilligi siyosati qayd etildi, real yozuv/SQL/MFA/role/env/secret o‘zgarishi yo‘q.

GitHub CI52763450798 SUCCESS: backend285/285, frontend42 files/251/251, full backend/frontend typecheck, focused PGlite75/75, deploy-env14/14, build/security gates va production dependency audit PASS. Netlify production attempt6b350bfd4d5cc9d94a19c9fd aynan2ccba47 uchun state=error: “Canceled build due to no content change”, published_at=null. Yangi artifact nashr qilinmadi; muvaffaqiyatli app deploy deb da’vo qilinmaydi. Oldingi production6b3503b2c9e9b9a8faf17266 (775c0c7)/bright-api81 saqlandi. Keraksiz majburiy rebuild yoki backend redeploy bajarilmadi.

Production public/artifact smoke14/14 PASS:5 SPA route200, CSP/HSTS, Finance bundle/styles, production-only Supabase endpoint, no secret/JWT, Edge health200, anonymous Finance401. Live index-C1TQwpyr.js/index-BKTV8r7i.css o‘zgarmagan. Yangi authenticated/mutation/browser role sinovi yoki fixture yaratilmagan; oldingi46/16 dalillari qayta bajarilgan deb ko‘rsatilmaydi. Owner15 unrelated path hash bilan saqlandi. Next: AB-D05 MFA siyosatini ko‘rib chiqish, keyin AB-D06…08; coding uchun alohida ruxsat va tegishli blockerlar yechimi kerak. R-026 deployed read-only estimator holatida qoladi.

Evidence: /tmp/ai-concierge-finance-ab-d04-release-20261230/{release-ci.log,release-ci-watch.log,deploy-attempt.json,artifact-smoke.log,artifact-proof.json,baseline.json,CHECKPOINT.md}. Files: initial25 docs; closeout updates docs/{DEVLOG,STATUS,FINANCE_A_ACCOUNTS_OPENING}.md + English/Russian/日本語 (12 files). Architecture/roadmap unchanged. [CI](https://github.com/sherzot/ai-business-concierge/actions/runs/52763450798) · [Production](https://ai-business-concierge1.netlify.app).

## 2026-12-30 — FA-05-01 / AB-D04 — mustaqil tasdiqlash tartibi tasdiqlandi; docs release boshlandi

Owner AB-D04ni tasdiqladi: accounting/accountant hisob/openingni tayyorlab yuboradi, boshqa faol leader/company_admin tekshiradi va tasdiqlaydi. Maker o‘z yozuvini, ikki rol yoki boshqa session bilan ham, tasdiqlamaydi. Rahbar draft tayyorlasa boshqa vakolatli shaxs checker bo‘ladi. Xato sabab bilan qaytariladi, maker tuzatib qayta yuboradi; yangi versiya qayta tasdiqlanadi. Qoida summadan qat’i nazar amal qiladi. Mustaqil checker yo‘q bo‘lsa submitted qoladi, account faollashmaydi. AB-D01…04 owner-approved, AB-D05…08 ochiq:4 approved policies+4 open. Aniq cutover/source/professional review va qolgan gate’lar saqlanadi.

Owner deploymentni boshlashni so‘radi. Hozir mavjud25 faylli docs-only FA-05 reja/qarorlar release’i GitHub → CI → Netlify production tartibida chiqariladi. Account/opening implementationi hali yo‘q; bu ruxsat yozilmagan modulni deploy qilingan deb ko‘rsatmaydi va yangi coding/SQL/real opening activation ruxsati deb olinmaydi. Backend/schema/env/secrets o‘zgarmaydi. Release natijasi PENDING; yangi dalil keyingi entryda.

Docs verification:4 locales,4 approved policies+4 open;8 AB-D/12 FA-05/16 AB-T IDs per locale; local links and git diff --check PASS. Existing source/owner files/history preserved. Application/config/schema changes0. Application tests/build/deploy results recorded after CI/release. Files: approved25 docs paths (FINANCE_A_ACCOUNTS_OPENING,FINANCE_A_POLICY,PLAN,REQUIREMENTS,STATUS,DEVLOG in4 locales + docs/README); baseline main@4ce28f6. Evidence: /tmp/ai-concierge-finance-ab-d04-release-20261230/.

## 2026-12-30 — FA-05-01 / AB-D03 — summa aniqligi va texnik chegara tasdiqlandi

Owner AB-D03 tavsiyasini tasdiqladi: UZS/USD/EUR/RUB pul summalari ko‘pi bilan2 kasr raqami, JPY kasrsiz; butun qism ko‘pi bilan12 raqam. Maksimum UZS/USD/EUR/RUB uchun999999999999.99, JPY uchun999999999999. Ortiqcha kasr rad etiladi, avtomatik yaxlitlash yo‘q. Opening0 yoki musbat; negative opening/overdraft hozircha yo‘q. Bu saqlanadigan hisob/opening pul summasi siyosati, CBU kursi aniqligiga tatbiq qilinmaydi; texnik maksimum xarajatni tasdiqlash limiti emas. AB-D01…03 owner-approved, AB-D04…08 ochiq:3 approved policies+5 open. Aniq cutover sana/source/buxgalter review, FX rounding/revaluation va qolgan FA01-D-09 bandlari ochiq; yangi schema yoki implementation tasdiqlanmadi.

Keyingi qaror AB-D04 — qoldiqni tayyorlovchi va mustaqil tasdiqlovchi, self-approval cheklovi va kichik-jamoa holati. Hozircha taklif: accounting/accountant tayyorlaydi, boshqa faol leader/company_admin tasdiqlaydi; checker yo‘q bo‘lsa submitted qoladi. Yangi tasdiq olinmagan.

Docs-only:4 til,3 approved policies+5 open, AB-D03 scale/max/nonnegative/rounding/CBU chegarasi mos; har tilda8 AB-D/12 FA-05/16 AB-T ID va lokal linklar, git diff --check PASS. Oldingi DEVLOG va boshqa mavjud fayllar saqlandi. Application/config/schema changes0; app test/build/migration/remote smoke0. Commit/push/deploy yo‘q; R-026 Partial — deployed read-only estimator/runtime o‘zgarmadi.

Files: docs/{FINANCE_A_ACCOUNTS_OPENING,FINANCE_A_POLICY,PLAN,STATUS,DEVLOG}.md + English/Russian/日本語 (20 docs). Baseline main@4ce28f6; prior local/owner changes retained. REQUIREMENTS/ARCHITECTURE/ROADMAP unchanged. Evidence/checkpoint: /tmp/ai-concierge-finance-ab-d03-20261230/{verification.json,CHECKPOINT.md}.

## 2026-12-30 — FA-05-01 / AB-D02 — boshlang‘ich qoldiq sana siyosati tasdiqlandi

Owner boshlang‘ich qoldiq uchun sana siyosatini tasdiqladi: kompaniya/tenant uchun bitta cutover sana; Asia/Tashkent bo‘yicha shu kun boshlanishidan oldingi mavjud pul opening, shu kun boshidan keyingi operatsiyalar alohida hisoblanadi. Oy boshidan boshlash afzal variant; aniq boshlash sanasi keyin pilot kompaniya va buxgalter bilan belgilanadi. Misoldagi1-yanvar haqiqiy tanlangan sana emas. Source dalili va buxgalter review’i kutilmoqda; FA01-D-07 to‘liq yopilmadi. AB-D01 va AB-D02 siyosati owner-approved, AB-D03…08 ochiq:2 tasdiqlangan siyosat +6 ochiq. Kodlash/real activation/push/deploy ruxsati emas.

Keyingi qaror AB-D03 — valyuta bo‘yicha summaning kasr aniqligi, maksimal qiymati, ortiqcha kasr/rounding va negative opening qoidalari. Bu band hali taklif; tasdiqlangan sonli default yoki schema yo‘q.

Docs-only tekshiruv:4 tilda AB-D02 approval/aniq sana pending,2 approved policy+6 open mos; har tilda8 AB-D/12 FA-05/16 AB-T ID va lokal linklar/git diff --check PASS. Oldingi DEVLOG va boshqa mavjud fayllar saqlandi. App/config/schema o‘zgarishi0; application tests/build/migration/remote smoke0, commit/push/deploy yo‘q. R-026 Partial — deployed read-only estimator va runtime o‘zgarmadi.

Files: docs/{FINANCE_A_ACCOUNTS_OPENING,FINANCE_A_POLICY,PLAN,STATUS,DEVLOG}.md + English/Russian/日本語 (20 docs). Baseline main@4ce28f6; prior local/owner changes preserved. REQUIREMENTS/ARCHITECTURE/ROADMAP unchanged. Evidence/checkpoint: /tmp/ai-concierge-finance-ab-d02-20261230/{verification.json,CHECKPOINT.md}.

## 2026-12-30 — FA-05-01 / AB-D01 — 5 valyuta va UZS activation tartibi tasdiqlandi

Owner hisoblarni UZS, USD, EUR, JPY va RUBda yaratish, har hisobni bitta valyutada yuritish va avval UZS hisoblarini faollashtirish variantini aniq tasdiqladi. Foreign hisoblar draft holatda tayyorlanadi; boshlang‘ich qoldig‘ini faollashtirish historical CBU/rounding va boshqa tegishli gate’lar yopilguncha ochilmaydi. AB-D01 owner-approved, AB-D02…08 ochiq:1 tasdiqlangan +7 ochiq. Bu tanlov FA-01dagi20 qarorni yopmaydi, yangi kodlash/real-data/push/deploy ruxsati bermaydi. R-026 Partial — deployed read-only estimator saqlanadi.

Keyingi qaror AB-D02 — boshlang‘ich qoldiq uchun cutover sana/chegara siyosati. Taklif: tenant uchun bitta aniq sana, Asia/Tashkent bo‘yicha shu kun boshlanishigacha bo‘lgan qoldiq; keyingi operatsiyalar shu kun boshidan. Hali tanlov yoki aniq sana tasdiqlanmagan; source dalili va buxgalter review’i ochiq.

Docs-only:4 tilda AB-D01 row/approval reference va1 approved+7 open mos;8 AB-D/12 FA-05/16 AB-T ID saqlandi, lokal linklar/git diff --check PASS. Oldingi DEVLOG tarixiga tegilmadi; mavjud owner fayllari saqlandi. App/config/schema o‘zgarishi0; application test/build/migration/remote smoke0, commit/push/deploy yo‘q. Runtime qayta tekshirilmagan.

Files: docs/{FINANCE_A_ACCOUNTS_OPENING,FINANCE_A_POLICY,PLAN,STATUS,DEVLOG}.md + English/Russian/日本語 (20 docs). REQUIREMENTS/ARCHITECTURE/ROADMAP unchanged: no new capability/boundary/phase. Baseline main@4ce28f6; prior uncommitted plan/owner changes retained. Evidence/checkpoint: /tmp/ai-concierge-finance-ab-d01-20261230/{verification.json,CHECKPOINT.md}.

## 2026-12-30 — Finance A — hisoblar va boshlang‘ich qoldiqlar uchun keyingi lokal reja

Owner aniq ishlar, ruxsatlar va bajarish tartibini so‘radi; faqat lokal docs ruxsati, kod/push/deploy yo‘q. Baseline main@4ce28f6. Oldin productionda faqat read-only CBU estimator bor edi. Source/migration review account/opening persistence yoki write API yo‘qligini, appendAudit alohida insert ekanini va estimator granti write vakolati emasligini tasdiqladi.

FINANCE_A_ACCOUNTS_OPENING.md v0.1: FA-02/03/04 old shartlari bilan FA-05 uchun12 ish bandi, action/role matritsasi,8 ochiq AB-D taklif va16 rejalashtirilgan AB-T ssenariy. Tavsiya:5 currency account draft, ilk UZS activation; cutover/precision/source/checker/MFA gate, mustaqil approval+initial effect+activation+verified actor/audit/idempotency bitta tranzaksiyada. Private DB/least-privilege RPC, no self-approval, platform/JIT finance deny, posted immutability, recovery va UI scope clearing yozildi. Foreign historical CBU/rounding alohida; bank import/simulator/transaction/payroll/ERP bu bo‘lakdan tashqarida. Yangi policy tasdiqlari0; FA-01 qaror holatlari va R-026 Partial — deployed read-only estimator o‘zgarmadi.

VERIFIED docs-only:4 yangi til rejasi, har birida8 AB-D +12 FA-05 +16 AB-T jadval bandi; ID parity/lokal linklar/git diff --check va existing owner-file hash preservation PASS. Tracked app/config/schema diff0, application test/build/migration/browser/remote smoke0; ular docs-only scope uchun qayta ishga tushirilmadi. Oldingi PR19/bright-api81 va smoke46+14+16 dalillari tarixiy qayd sifatida saqlandi, yangi runtime verifikatsiyasi emas. Kod, commit, push, deploy, real import yoki remote o‘zgarish yo‘q.

Keyingi aniq action — FA-05-01: AB-D01…08ni review qilib UZS activation uchun tegishli scope/cutover/scale-max/source/checker/MFA/recovery qarorlarini tasdiqlash; so‘ng FA-05-02/03 batafsil kontraktlar va alohida lokal coding ruxsati. G1 legacy mapping/recovery/retention backlog saqlanadi. Production nashri alohida ruxsat bilan. Reja tayyorligi policy tasdig‘i yoki kodlash ruxsati emas.

Files: docs/FINANCE_A_ACCOUNTS_OPENING.md + English/Russian/日本語; docs/README.md; docs/{FINANCE_A_POLICY,PLAN,REQUIREMENTS,STATUS,DEVLOG}.md + English/Russian/日本語 (25 files). ROADMAP/ARCHITECTURE unchanged: phase/product direction/implemented boundaries unchanged. Evidence/checkpoint: /tmp/ai-concierge-finance-accounts-plan-20261230/{baseline,verification}.json; CHECKPOINT.md.

## 2026-12-30 — CBU/Finance — production chiqarilishi yakunlandi

Oldingi holat: estimator va Finance UI lokalda tekshirilgan, production v80 edi. Owner push/deploy/smoke ruxsati bilan release GitHubga yuborildi, PR19 birlashtirildi, backend va frontend productionga chiqarildi. Quyidagi dalillar yangi production holatini belgilaydi.

Release: [PR #19](https://github.com/sherzot/ai-business-concierge/pull/19), release commit `2ed55b0c9eda91bbeb9e22740f8f88cc4885f96f`, main merge `775c0c737ff350ff5aaf7b7f22a93078d4e8b9dd`. [Production](https://ai-business-concierge1.netlify.app): Netlify `6b3503b2c9e9b9a8faf17266`, ready/published 2026-12-30T13:14:55.914Z; `index-C1TQwpyr.js` / `index-BKTV8r7i.css`. Supabase bright-api **v81 ACTIVE**, verify_jwt=false (existing application Auth preserved); source SHA256 `7735899564831ec90b199bac403f3378566c1a7138372c2a47eb7394ea709d12`. No migration/env/secret change; migrations46.

CI: [PR run52757082587](https://github.com/sherzot/ai-business-concierge/actions/runs/52757082587) + [main run52757523825](https://github.com/sherzot/ai-business-concierge/actions/runs/52757523825) SUCCESS. Backend285/285, frontend42 files/251/251, focused PGlite75/75, full backend/frontend typecheck0, fmt/lint/build/security12 files PASS, deploy-env14/14, production dependency audit0 high/critical. Existing chunk/dynamic-import/Browserslist warnings remain.

Production smoke: **46/46** Auth/tenant/role/CBU/browser checks, **14/14** artifact/header/health/anonymous checks, **16/16** visual checks across5 mobile variants (UZ light/dark, EN/RU/JA dark). Nine roles; leader/company_admin/accounting/accountant allowed, HR/employee/department_head/super_admin/sub_admin denied. Leader all5 currencies, foreign tenant403, synthetic role revocation403 plus UI output clearing, production-only Supabase browser requests; runtime errors0/overflow0. Visual harness retained its old “Local” log label; actual URL/project and proof are production. No application regression failure in this production run.

Cleanup:10 synthetic Auth users/4 tenants removed; independent SQL confirmed synthetic users/tenants/memberships/tasks/documents/notifications/Realtime hints all0. Business counts remain tenants10/tasks3/documents2/Inbox4/notifications18. Immutable finance audit24 rows retained, verified actor/source true, forbidden amount/rate/body payload rows0. No historical audit deletion.

Evidence/checkpoint: `/tmp/ai-concierge-finance-release-20261230/` — `{pr-ci,main-ci,backend-deploy,production-smoke,production-visual,artifact-smoke}.log`, `{backend,deploy,browser,artifact,cleanup}-proof.json`, `visual/browser-visual-proof.json`, screenshots, previous backend source/manifest and preserved-file hashes; credentials excluded from Git. Changed paths: approved41-file Finance release (see previous entry/PR19); closeout updates `docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,FINANCE_A_POLICY}.md` + `English/`, `Russian/`, `日本語/` equivalents. Application source unchanged by closeout.

R-026 **Partial — deployed read-only estimator**. To‘liq Finance A hali tugamagan. Bank importi, simulator, ledger/posting, real financial record saqlash, historical recognition, rounding va closing keyingi alohida scope. 15s visible-result reauthorization instant push revoke kafolati emas. Keyingi aniq qadam: owner production Finance ekranini review qiladi; undan keyin accounts/write/approval uchun acceptance va policy/audit/permission kontrakti tasdiqlanadi. Ushbu release uchun qo‘shimcha owner ruxsati kerak emas; keyingi write scope uchun kerak.

## 2026-12-30 — CBU/Finance release — owner push/deploy ruxsati

Owner CBU estimatori va Finance UI o‘zgarishlarini GitHubga push, production deploy va keyingi smoke bilan chiqarishni tasdiqladi. Oldingi local-only cheklovi ushbu41 faylli release uchun bekor. Baseline main@0ed7441; PR CI → bright-api backend → main/Netlify frontend → haqiqiy production Auth/CBU/browser smoke → synthetic cleanup. Production preflight46 migrations/bright-api80; Netlify6b34bffa35b4504167b9aa63 ready; tasks3/docs2/Inbox4/notifications18/tenants10. SQL/env/provider secret o‘zgarishi yo‘q. Lokal285 backend/251 frontend/45 role checks/5 visual variants dalillari saqlandi; yangi release natijasi PENDING.

Files: approved41-file Finance release; four-language documentation. Evidence: /tmp/ai-concierge-finance-release-20261230/. Previous backend source kept privately; no credentials in Git.

## 2026-12-30 — Finance A — lokal live CBU estimator va Finance interfeysi

Owner estimatorni haqiqiy CBU, lokal Finance UI, tenant/rol ruxsatlari, test va docs bilan ulashni tasdiqladi; push/deploy yo‘q. Baseline main@0ed7441 va oldingi FA-01/domain o‘zgarishlari saqlandi. Oldin faqat pure domain foundation bor edi; yangi endpoint/UI yo‘q edi.

POST /finance/estimate joriy native Auth subject/session, native_session_active va DB membership/active tenant/platform exclusionni tekshiradi. Faqat leader/company_admin/accounting/accountant; HR/employee/department_head/manager/platform/unknown deny. Tenant header faol membership bilan tekshiriladi, user/role/rate/date bodydan olinmaydi. Strict amount/currency JSON body1024 byte/3s; no-store, server trace bilan metadata-only audit fail-closed; auditda amount/body yo‘q. CBU kutishidan keyin Auth/session/tenant/rol yana tekshiriladi. ACCOUNTANT aliasiga faqat finance permission qo‘shildi; boshqa yangi grant yoki RLS/migration yo‘q.

CBU adapter fixed HTTPS host/date/currency path, redirect:error,8s full fetch/body timeout,32KiB response bound, JSON/currency/rate/nominal/effective-date tekshiruvi. Sana server Asia/Tashkent. Date-specific response bilan prior effective rate qabul qilinadi, future rate rad; bu historical accounting/revaluation sertifikatsiyasi emas. Faqat public rate evidence currency/date bo‘yicha60s cache, ko‘pi bilan8 entry; private amount/tenant/result cache yo‘q, failure yoki Google fallback yo‘q. Latest means latest observed within this60s bound; fetched_at/effective date alohida.

Finance ekranida summa/5 valyuta, exact UZS estimate, source/rate/nominal/effective date/as-of/fetched time; UZS identity CBU talab qilmaydi. UZ/EN/RU/JA, mobile/light/dark va visible estimate disclosure. Token/user/tenant/rol almashganda keyed subtree reset; input change/visibility hidden/offline old outputni tozalaydi, abort/sequence kech javobni rad etadi. Visible natija15sdan keyin tozalanib reauthorize+recalculate qilinadi,12s client timeout; error/deny/provider outage natijani0ga aylantirmaydi. Bu instant push revocation kafolati emas.

VERIFIED lokal: backend285/285 (oldingi263 +6 CBU +16 HTTP), frontend42 files/251/251 (29 yangi), full server/bright-api va frontend typecheck0; new backend lint/fmt6 files PASS. Build Vite6.4.3 PASS, index-DQpWZKqc.js/index-gPo5NzZX.css; security12 files PASS, deploy-env14/14, production dependency audit0 high/critical. Haqiqiy isolated local Auth/Edge/PostgreSQL/Chromium+public CBU:7 native identity bo‘yicha39 check, platform2 rol6/6; jami9 rolning tegishli45 checklari PASS. Leader5 currency real UI, foreign tenant4role deny, actual role revoke403 va15s refreshda output clear, audit/session boundaries unitda. Alohida5 locale/theme/mobile variant16/16 PASS, runtime errors0/overflow0; dark input text fix screenshot bilan ko‘rildi. Bular production smoke emas.

Retained diagnostics: ilk backend test fetch mock signal overload TypeScript xatosi explicit RequestInit bilan yopildi, lint inner declaration arrowga almashtirildi. Browser dastlab duplicate h1/h2 selector, select accessibility label va admin desktop/mobile aside strict selector sabab to‘xtadi; haqiqiy select nomi va dark input color tuzatildi. Bitta takroriy company_admin cross-currency UI wait timeoutining asl sababi mustaqil tasdiqlanmadi; all-currency leader acceptance va har rolning USD permission/UI tekshiruvi bilan scope qayta ajratildi. Native39-check harness admin selectorida to‘xtagan, keyingi alohida platform run6/6 PASS; acceptance-summary.json bu splitni aniq qayd etadi. Visual harness mobile sidebar yopiq holatda click qila olmadi; real hamburger/backdrop navigatsiyasi bilan final16/16 PASS. Failed log/prooflar saqlandi; gate bypass/force-click yo‘q. Oldingi chunk/dynamic-import/Browserslist warninglari qolgan.

Cleanup mustaqil lokal SQL: finance-ui synthetic Auth users/tenants/memberships/documents/tasks/notifications/Realtime hints har biri0; immutable metadata audit saqlandi. Original owner15 path hash bilan saqlandi. Remote DB/Auth/env/secret o‘zgarmadi. Bank importi, simulator, ledger/posting, historical accounting-date mapping/rounding/closing va real financial record saqlash hali scope tashqarisida. R-026 Partial — local integrated estimator. Keyingi action: owner lokal Finance ekranini review; write/accounts/approval kabi keyingi batchning acceptance kontraktini belgilash. Publish uchun alohida ruxsat kerak.

Files: .github/workflows/ci.yml; supabase/functions/server/{index.ts,routes/finance{,.test}.ts,services/finance/cbu{,.test}.ts}; frontend/src/{App.tsx,app/{i18n,financeTranslations}.ts,features/finance/{api/financeApi.ts,pages/FinancePage.tsx,__tests__/{FinancePage.test.tsx,financeApi.test.ts}},styles/workplace.css}; docs/{FINANCE_A_POLICY,DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE}.md + English/Russian/日本語. Existing finance foundation source/tests and all prior work preserved.

Evidence: /tmp/ai-concierge-finance-live-20261230/{backend-verified,backend-types-verified,lint-verified,frontend-verified,frontend-types-verified,build-delivery,security-delivery,deploy-env,audit,browser-native,browser-admin,browser-visual-final}.log; {acceptance-summary,cleanup-proof,browser-native-proof,browser-admin-proof,browser-visual-proof}.json; actual local screenshots. Failed harness attempts retained. Credentials remain outside Git.

## 2026-12-30 — Finance A — lokal development boshlandi, bank integratsiyasi kechiktirildi

Owner D-06dagi bank/import murakkabligini hozircha keyinga qoldirib, D-01…D-05 tanlovlari asosida developmentga o‘tishni so‘radi. Bu lokal poydevor bo‘lagi uchun coding ruxsati; oldingi no-code qaydlari ushbu scope uchun tarixiy. Barcha20 policy band yopilishi bu cheklangan modul uchun shart qilinmaydi; actual posting/real-data/go-live uchun tegishli ochiq qarorlar gate bo‘lib qoladi. D-06 Deferred, D-01…D-05 Partial;14 Open+5 Partial+1 Deferred/0 closed. Bank reconciliation targeti bekor qilinmadi.

VERIFIED implementation: services/finance/foundation.ts — frozen pilot sozlamalari (UZS/USD/EUR/JPY/RUB, UZS base/report, accrual+separate cash-flow, calendar-year/monthly/Asia-Tashkent, CBU, platform register), qat’iy currency va decimal-string validatorlar. estimateUzs BigInt orqali amount×rate/nominalni aniq hisoblaydi; source/effective date/fetched_at/nominal dalilini saqlaydi va estimated qaytaradi.128-belgili input bound currency rounding siyosati emas. Non-terminating decimal ROUNDING_POLICY_REQUIRED; float/scientific notation, unsupported currency, missing/wrong source, future effective rate, invalid date/rate/nominal rad etiladi. Oldingi rate uchun caller explicit applicability dalili talab qilinadi; bu flag authorization yoki live CBU verifikatsiyasi emas.

Chegara: yangi modul HTTP/DB/Auth/Storage/Realtime/frontendga ulanmagan, CBU feed chaqirilmagan; estimator faqat kiritilgan synthetic/validated rate evidence bilan pure funksiya. Static pilot config barcha tenantga avtomatik policy/grant emas. Posting/snapshot/revenue yo‘q; live estimator, UI, tenant-scoped API va CBU adapter keyingi implementation. R-026 Partial — local domain foundation, moliyaviy mahsulot acceptance emas. Recognition, monetary rounding, rate applicability/freshness va privileged-write audit uchun keyingi kontraktlar kerak.

VERIFIED local Deno2.1.14: targeted finance12/12; full CI backend list263/263; lint/fmt2 files PASS; full server/index.ts + bright-api/index.ts + finance typecheck0. CI workflow now includes finance tests/quality paths. No new remote CI/build/deploy/browser/DB/CBU acceptance; frontend unchanged. Synthetic rates only, not market quotations. Evidence: /tmp/ai-concierge-finance-foundation-20261230/{tests-final,backend-tests,lint-final,fmt-final,types-final}.log. Initial fetch-time review added impossible-date and millisecond regression coverage before final263/263.

Keyingi action: read-only estimator uchun tenant/API permission va CBU adapter applicability/freshness/error kontraktini belgilab, keyin Finance UIga ulash; bank importi, simulyator, posting va real financial data uchun alohida scope. Push/deploy ruxsati yo‘q.

Files: supabase/functions/server/services/finance/{foundation,foundation.test}.ts; .github/workflows/ci.yml; docs/{FINANCE_A_POLICY,DEVLOG,STATUS,PLAN,REQUIREMENTS}.md + English/Russian/日本語. Baseline main@0ed7441, prior FA-01 work preserved, no commit/push/deploy. Checkpoint: /tmp/ai-concierge-finance-foundation-20261230/.

## 2026-12-30 — D-05 — platforma asosiy moliyaviy registr sifatida tanlandi

Owner platformamiz asosiy moliyaviy registr bo‘lishini, bank ko‘chirmalari bilan solishtirishni tasdiqladi. Tasdiqlangan platforma yozuvi moliyaviy registr authority’si; ko‘chirma real bank harakati va reconciliation dalili. Ko‘chirma registrni jim almashtirmaydi va bitta hodisa qayta post qilinmaydi.

D-05 qisman: obyekt/field bo‘yicha mapping, import/sync yo‘nalishi, opening balances, settlement linking va conflict reviewer vakolatlari hali tasdiqlanishi kerak. Farqlarni review navbatiga chiqarish, silent overwrite yo‘qligi — detailed-design taklifi; approver shaxsi avtomatik tanlanmaydi.15 Open +5 Partial/0 closed; R-026 Planned. Navbat D-06: birinchi bank/provider, real statement formati va minimal read-only import scope. Tavsiya — bank qo‘llasa CSV/XLSX file upload bilan pilot reconciliation; bank API va accounting connector alohida keyingi scope. Bu format/provider tanlovi yoki R-026 integratsiya acceptance tugallanganini anglatmaydi.

Docs-only verification:4 locales/20 decision IDs each,15 Open+5 Partial/0 closed; historical DEVLOG preserved; local links/git diff --check PASS. App code/config/schema changes0, app tests/build0. No commit/push/deploy; baseline main@0ed7441. Files: docs/{FINANCE_A_POLICY,DEVLOG,STATUS,PLAN,REQUIREMENTS}.md + English/Russian/日本語. Checkpoint: /tmp/ai-concierge-fa01-d05-20261230/. Next: D-06 bank/provider and statement format review.

## 2026-12-30 — D-04 — kalendar yil, oylik davrlar va Toshkent vaqti tanlandi

Owner hisob yilini1-yanvar–31-dekabr, asosiy hisob davrlarini kalendar oylar va vaqt mintaqasini Asia/Tashkent sifatida tanladi. Tasdiq hisob davri/timezone scope’iga tegishli; rasmiy framework yoki recognition/late-import qoidalari tasdiqlandi deb olinmaydi.

D-04 qisman tasdiqlangan: effective/recognition/cutoff date mappingi, late import va closing/reopen vakolatlari buxgalter review’i/D-12da qoladi. End-exclusive keyingi oy00:00 va UTC system timestamp/local accounting date ajratilishi detailed-design taklifi, alohida tasdiq kutiladi.16 Open +4 Partial/0 closed; R-026 Planned. Navbat D-05 — account/transaction/invoice/settlement/balance bo‘yicha authority, sync yo‘nalishi va conflict mas’ulini tanlash. Platforma registri, bank dalili va tashqi accounting bir hodisani qayta post qilmasligi kerak.

Docs-only verification:4 locales/20 decision IDs each,16 Open+4 Partial/0 closed, historical DEVLOG preserved, local links/git diff --check PASS. Application changes/tests/build0. Baseline main@0ed7441; no commit/push/deploy. Files: docs/{FINANCE_A_POLICY,DEVLOG,STATUS,PLAN,REQUIREMENTS}.md + English/Russian/日本語. Checkpoint: /tmp/ai-concierge-fa01-d04-20261230/. Next: owner D-05 source-authority review; earlier professional reviews remain pending.

## 2026-12-30 — D-03 — hisoblash usuli va alohida pul oqimi tanlandi

Owner hisoblash usuli (accrual) va alohida cash-flow ko‘rinishini aniq tasdiqladi. Bu yagona recognition basis va alohida pul harakati hisoboti; cash/accrual orasida foydani o‘zgartiruvchi almashtirish emas. Daromad ishlab topilgan, xarajat yuzaga kelgan davrga tegishli bo‘ladi; tushum/to‘lov va qarzdorlik alohida kuzatiladi.

D-03 Qisman tasdiqlangan: advance/fee/refund/loan/capital tasnifi, xizmat bo‘yicha recognition evidence/date va gross/operating/net ta’riflari buxgalter review’ida qoladi. D-01/D-02 ochiq follow-up saqlanadi;17 Open +3 Partial/0 closed. R-026 Planned. D-04 taklif (hali tasdiq emas): kalendar yil1-yanvar…31-dekabr; oylik period, chorak/yillik agregatlar; Asia/Tashkent; davr start inclusive/end exclusive, keyingi oy00:00 chegarasi. UTC system timestamp va local accounting date alohida. Kech import yopiq davrni jim o‘zgartirmaydi; close/reopen qoidasi D-12da.

Docs verification:4 locales,20 decision IDs each; D-03 partial/D-04 Open; local links and git diff --check PASS. Historical DEVLOG preserved. Application code/config/schema changes0, app tests/build0. No commit/push/deploy. Baseline main@0ed7441. Files: docs/{FINANCE_A_POLICY,DEVLOG,STATUS,PLAN,REQUIREMENTS}.md + English/Russian/日本語. Checkpoint: /tmp/ai-concierge-fa01-d03-20261230/. Next: owner D-04 period/timezone selection.

## 2026-12-30 — D-02 — kurs sanasi siyosati owner tomonidan tasdiqlandi

Owner tasdiqladi: hisobdagi UZS ekvivalenti — tegishli hisobga olish sanasida amal qiluvchi CBU kursi; estimator — eng so‘nggi e’lon qilingan, hozir amal qiluvchi CBU kursi; dam olish kuni faqat amal qilishi tasdiqlangan oldingi kurs; historical kursni tekshirib bo‘lmasa posting to‘xtaydi, estimator stale/unavailable. Eski posted qiymat joriy kurs bilan jim o‘zgarmaydi. CBU Date, requested date, fetched_at va nominal alohida.

Aniq recognition sana mappingi operatsiya turiga qarab buxgalter bilan tekshiriladi; timezone/calendar D-04, revaluation va precision/rounding D-09 hamda tegishli policy review hali ochiq. D-02 partial saqlanadi:18 Open +2 Partial/0 closed. D-01 framework/reviewer kutilmoqda, R-026 Planned. Keyingi: D-03 cash vs accrual tanlovi. Taklif — accrual daromad/xarajat hisobi va alohida cash-flow ko‘rinishi; bu ikki raqobatdagi hisob siyosati yoki owner tasdig‘i emas.

Docs-only:4 locales/20 decision IDs each, historical DEVLOG preserved; local links/git diff --check PASS. App code/config/schema changes0; app tests/build0. No commit/push/deploy. Baseline main@0ed7441. Files: docs/{FINANCE_A_POLICY,DEVLOG,STATUS,PLAN,REQUIREMENTS}.md + English/Russian/日本語. Checkpoint: /tmp/ai-concierge-fa01-date-20261230/.

## 2026-12-30 — D-02 — CBU kurs manbasi tasdiqlandi

Owner CBUni hisob va estimator uchun kurs manbasi sifatida aniq tanladi. UZS base/accounting/report va UZS/USD/EUR/JPY/RUB, estimator avval/simulyator keyin saqlanadi. Provider tanlovi tasdiqlandi; kurs sanasi/effective-date/timezone, missing-day/outage, rate turi, revaluation va D-09 rounding hali ochiq. D-02 qisman,18 Open +2 Partial/0 closed; R-026 Planned. Google source tanlanmagan, avtomatik fallback yo‘q.

Navbat — sana siyosati review: hisob uchun tasdiqlangan operatsiya/recognition sanasida amal qiluvchi CBU kursi (buxgalter review); estimator uchun eng so‘nggi e’lon qilingan, hozir amal qiluvchi kurs. Future effective rate erta ishlatilmaydi. Requested date, CBU Date, fetched_at va Nominal ajratiladi. Dam olish kunida faqat haqiqatan amal qiluvchi oldingi kurs; taxminiy kun qoidasi yo‘q. Provider uzilishi normal non-publication bilan tenglashtirilmaydi; historical rate tasdiqlanmasa posting bloklash va estimator stale/unavailable taklifi. Bu sana/failure qoidalari hali tasdiqlanmagan.

Docs-only: policy/DEVLOG/STATUS/PLAN synchronized in4 locales;20 IDs per policy; local links/git diff --check PASS; app changes/tests/build0. No commit/push/deploy. Baseline main@0ed7441. Files: docs/{FINANCE_A_POLICY,DEVLOG,STATUS,PLAN}.md + English/Russian/日本語. Checkpoint: /tmp/ai-concierge-fa01-cbu-20261230/. D-01 framework/reviewer remains pending.

## 2026-12-30 — D-02 — avval estimator, simulyator keyingi bosqich

Owner avval estimatorni rejalashtirishni, simulyatorni keyingi bosqichga qoldirishni tasdiqladi. Bu delivery tartibining tasdig‘i; implementation yoki Google/CBU provider tanlovi emas. UZS base/accounting/report, original-currency saqlash va UZS/USD/EUR/JPY/RUB ro‘yxati tasdiqlangan holda qoladi. D-02 FX source/date va tegishli review sabab qisman;18 Open +2 Partial/0 closed.

Keyingi review taklifi: Markaziy bank (CBU) rasmiy API manbasi; hisobdagi UZS ekvivalenti uchun buxgalter bilan tasdiqlanadigan operatsiya/recognition sanasida amal qiluvchi kurs, estimator uchun eng so‘nggi amal qiluvchi e’lon qilingan kurs. Kurs sanasi, nominali, source va fetched_at alohida saqlanadi; manba yo‘q bo‘lsa unavailable/stale, soxta real-time yoki jim Google fallback yo‘q. Bankning haqiqiy konvertatsiya kursi/komissiyasi alohida dalil. Bu variantlar hali owner/buxgalter tomonidan tasdiqlanmagan.

Docs-only: four policy summaries, STATUS/DEVLOG/PLAN synchronized;20 decision IDs per locale, local links and git diff --check PASS. Code/schema/config changes0; app tests/build0; no commit/push/deploy. D-01 framework/reviewer pending, R-026 Planned. Files: docs/{FINANCE_A_POLICY,STATUS,DEVLOG,PLAN}.md + English/Russian/日本語. Checkpoint: /tmp/ai-concierge-fa01-estimator-20261230/. Next: owner selects FX provider/date proposal; accountant recognition/rounding review remains.

## 2026-12-30 — D-02 — UZS asosiy hisob va hisobot valyutasi tasdiqlandi

Owner operatsiyalarni asl valyutada saqlashni, asosiy hisob va umumiy hisobotni UZSda yuritishni tasdiqladi. UZS/USD/EUR/JPY/RUB ro‘yxati saqlanadi. FX source/rate/date/revaluation/rounding hali ochiq; D-02 qisman tasdiqlangan,18 Open +2 Partial/0 closed. Google kursli estimator va what-if simulyator owner taklifi sifatida qayd etildi, implementatsiya yoki provider tanlovi tasdiqlanmadi. Taklif: estimator manba/as_of/stale bilan taxminiy; simulator ssenariysi posted yozuv, approved report yoki audit tarixini o‘zgartirmaydi. Google Finance aniqlik kafolatlamaydi va foydalanish cheklovlari bor; tijoriy integration huquqi/API/valyuta qamrovi tekshirilishi kerak.

Docs-only: policy/STATUS/DEVLOG/PLAN synchronized UZ/EN/RU/JA; local links and git diff --check PASS. App tests/build0; no code/config/schema/import/commit/push/deploy. Next: FX source/date and estimator/simulator scope review; D-01 framework/reviewer pending. Files: docs/{FINANCE_A_POLICY,STATUS,DEVLOG,PLAN}.md + translations.

## 2026-12-30 — FA-01 D-02 — UZS/USD/EUR/JPY/RUB tanlandi

Owner qo‘llab-quvvatlanadigan valyutalar sifatida UZS, USD, EUR, Yaponiya yeni (JPY) va Rossiya rubli (RUB)ni tanladi. Policy v0.3, D-02 owner-01 qaydi:18 ochiq +2 qisman (D-01/D-02), to‘liq yopilgan0. Base/report currency, account mapping, FX source/rate/date/conversion/revaluation va rounding tasdiqlanmagan; UZS base/report faqat tavsiya. Ro‘yxat actual account/transaction mavjudligini anglatmaydi. D-01 framework/reviewer pending, R-026 Planned.

Navbat — asosiy hisob va umumiy hisobot uchun UZSni owner bilan tasdiqlash yoki boshqa variantni qayd etish; so‘ng FX/buxgalter review. Kod/import/push/deploy ruxsati yo‘q.

Docs checks:4 locales ×20 IDs;18 Open/2 Partial/0 closed,26 policy link targets, prior DEVLOG preserved,15 owner paths preserved, git diff --check PASS. Application code/config/schema changes0; app tests/build0 (docs-only). Baseline main@0ed7441; no commit/push/deploy. Files: docs/FINANCE_A_POLICY.md + English/Russian/日本語; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS}.md + translations. Evidence: /tmp/ai-concierge-fa01-d02-20261230/.

## 2026-12-30 — FA-01 D-01 — O‘zbekiston xizmat ko‘rsatish MChJ piloti tanlandi

Owner birinchi pilotni O‘zbekistondagi xizmat ko‘rsatish MChJ bilan boshlashni aniq tasdiqladi. FINANCE_A_POLICY v0.1dagi20 ochiq qaror o‘rniga v0.2da19 ochiq +1 qisman tasdiqlangan, to‘liq yopilgan0. D-01 owner-01 chat tasdiq qaydi va rationale kiritildi; real kompaniya rekvizitlari, accounting framework, professional reviewer/tasdig‘i, soliq rejimi, currency/basis/cutover tanlanmagan. D-02ga UZS-only/UZS+zarur foreign account/multi-currency variantlari tavsiya sifatida berildi, tanlov yoki FX manbasi tasdiqlanmadi. R-026 Planned.

Keyingi action — D-02: pilotda foreign-currency operatsiyalar borligini aniqlab, base/account/report valyutalarini owner bilan tanlash; zarur bo‘lsa FX source/time/precision review. D-01 framework/reviewer ochiq qoladi. Kod/schema/config/remote test/push/deploy yo‘q; avvalgi barcha user fayllari saqlanadi.

Docs verification:4 locales/20 decision IDs each,26 policy local link targets,19 Open +1 Partial in each policy, historical DEVLOG suffix preserved,15 user paths preserved; git diff --check PASS. Application tests/build0: docs-only. Baseline main@0ed7441 remains unchanged; no commit.

Files: docs/FINANCE_A_POLICY.md + English/Russian/日本語; docs/README.md; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS}.md + English/Russian/日本語. Evidence/checkpoint: /tmp/ai-concierge-fa01-d01-20261230/.

## 2026-12-30 — FA-01 — hisob siyosati va scope loyihasi lokalda hujjatlashtirildi

Owner FA-01 hisob siyosati, Finance A scope va tasdiqlanishi kerak bo‘lgan qarorlarni hujjatlashtirishni tasdiqladi; kod/push/deploy ruxsati yo‘q. Baseline main@0ed7441fb4686616d199e4e9fef4e43a4741aa03. Oldin Finance A target dizayni va chatdagi ish tartibi bor edi, alohida policy/decision register yo‘q edi.

FINANCE_A_POLICY.md v0.1 Draft yaratildi: yakuniy Finance A scope va early partial slice chegarasi, ERP B/payroll/tax/funds non-goals,12 target policy tamoyili,20/20 ochiq qaror va mas’ullar, sign-off shakli,10 rejalashtirilgan synthetic acceptance misoli, FA-02…FA-12 qaramligi. Yangi hisob siyosati tanlovi tasdiqlari0; mamlakat/currency/basis/provider/rounding/retention/approverlar tanlanmadi. Hujjat drafting tayyor; policy approval gate ochiq. R-026 Planned saqlandi.

VERIFIED docs-only:4 policy/review hujjati, har tilda bir xil20 decision ID (jami80 row), canonical10 scenario,26 lokal link target PASS;15 avvalgi user-owned path saqlandi. App code/config/schema diff0; application test/build/DB/remote smoke0 (bu batch uchun talab qilinmadi). Oldingi production snapshot tarixiy dalil, yangi live tekshiruv emas. README index, PLAN, REQUIREMENTS pointer va UZ/EN/RU/JA DEVLOG/STATUS sinxron. ROADMAP/ARCHITECTURE o‘zgarmadi: mahsulot yo‘nalishi yoki texnik chegara o‘zgarmadi. No commit/push/deploy.

Keyingi action: owner va buxgalter FA01-D-01…D-07 kontekst/source/cutover savollariga, so‘ng D-08…D-20 control/acceptance bandlariga javob va tasdiq beradi. N/A ham sabab/tasdiq bilan. Keyingi FA-02/G4 implementation yoki real import uchun alohida scope/ruxsat kerak.

Files: docs/FINANCE_A_POLICY.md + English/Russian/日本語 review summaries; docs/README.md; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS}.md + English/Russian/日本語. Evidence: /tmp/ai-concierge-fa01-20261230/{verification,preserved-files}.json.

## 2026-12-30 — LP va rol dashboardlari productionga chiqarildi

Owner push/deploy/smoke ruxsati bajarildi. Oldin LP va native/platform dashboardlar faqat lokalda edi.45-faylli release6311e192d56630d95c3e03b44be17e32bafaf016 [PR18](https://github.com/sherzot/ai-business-concierge/pull/18) orqali main’ga dd84ec62085358b1fc9e56bfa6469c76d8c05ea5 bilan merge qilindi. Release branch saqlandi; unrelated owner diagrammalari, * 2.* nusxalar va supabase/.branches o‘zgarmadi. Avvalgi local-only/pending qaydlar tarixiy.

Production: UZ/EN/RU/JA LP, aniq synthetic public role demo, native contact/login, haqiqiy task/Inbox/HR manbali5 native ish stoli va alohida Super/Sub Admin metadata dashboardlari. Server ACL vakolat manbai; Finance/Payroll/Messenger/editorlar hali Rejada. Public Telegram CTA olib tashlandi, backend sunset bajarilmadi. Font OFL shartlari saqlanib, bitta trailing whitespace tozalandi. Backend/schema/env/secret/provider yoki Telegram activation o‘zgarishi yo‘q: Supabase46 migrations, bright-api80 ACTIVE/verify_jwt=false qayta tasdiqlandi.

GitHub [PR CI52709863134](https://github.com/sherzot/ai-business-concierge/actions/runs/52709863134) va [main CI52710342261](https://github.com/sherzot/ai-business-concierge/actions/runs/52710342261) SUCCESS: frontend40 files/222/222, Deno251/251, focused PGlite75/75, full frontend/backend typecheck0, fmt/check/lint, deploy-env14/14, production audit0 high/critical, build/security12 files PASS. O‘zgarmagan lokal51-role-check va oldingi pgTAP dalillari qayta ishlatildi; yangi full DB replay da’vo qilinmaydi.

[Netlify production6b34be2a17f35e9e3212f10e](https://app.netlify.com/projects/ai-business-concierge1/deploys/6b34be2a17f35e9e3212f10e) ready/published2026-12-30T08:18:15.657Z, commitdd84ec6, Git CD/manual_deploy=false,27s; secrets scan87612 files/matches0. Old deploy6b34791b237126f3a5ea6f6a. Live index-BUgLf660.js / index-Duik9eNc.css. Keyingi docs-only commit application artifactni o‘zgartirmaydi.

Production smoke:16/16 route/asset/CSP/HSTS/endpoint-isolation/no-secret/health checks PASS. Public LP4 locale/theme/viewport variants PASS, private API calls0, Inter yuklandi, runtime errors0/overflow0. Haqiqiy Chromium/Supabase Auth/Edge/PostgreSQL bilan7 rol59/59 PASS: role sarlavhalari, scoped APIga teng3 metric, authorized task, employee private-task isolation, HR directory, foreign-tenant/native-platform deny, admin metadata-only endpointlar va Sub menu chegarasi; desktop1440×1000/mobile390×844, employee dark EN/RU/JA va native task navigation. Production mobile screenshot ko‘rildi. Bu barcha eski modul/JIT/provider/mutationlarning full E2E regressiyasi emas; yangi company-status UI guard unit test bilan tekshirilgan.

Retained diagnostics: preview addInitScript Netlify sandbox iframe’da localStorage SecurityError berdi; helper asosiy oynaga cheklangach4 variant PASS. Birinchi artifact smoke umumiy alphabet substringini synthetic project-ref deb topdi; mavjud endpoint extractor bilan final16/16 PASS. Birinchi role run /dashboard denial uchun403 kutdi; amaldagi requireTenant kontrakti401 bo‘lgani sabab kutilma moslashtirildi, final59/59 PASS. Bular harness tuzatishlari, application kodida release’dan keyingi patch yo‘q; muvaffaqiyatsiz log/prooflar saqlandi. Existing chunk/dynamic-import/Browserslist warninglar qolgan.

Cleanup mustaqil SQL bilan tasdiqlandi: ikki urinishdagi jami14 synthetic Auth user,4 tenant va ularga tegishli memberships/employee_profiles/tasks/docs/chunks/Inbox/notifications/Realtime hints qoldig‘i0. Immutable audit saqlandi. Yakuniy haqiqiy business counts preflightga teng: tasks3/docs2/Inbox4/notifications18/tenants10. Credentials/private payload hujjatga yozilmadi.

R-023/R-030 Partial — deployed; to‘liq native onboarding/workflow, Messenger/editor/Finance/Payroll qolgan. R-031 Planned, faqat public CTA retirement chiqarilgan. Next action: owner production LP va rol ekranlarini review qiladi, feedbackni keyingi acceptancega aylantiradi; G1 recovery/legacy mapping/retention va G2/G3/G4 backlog [PLAN](PLAN.md)da. Yangi scope alohida ruxsat bilan.

Files: approved45-file frontend/docs release in PR18; closeout docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE}.md + English/Russian/日本語.

Evidence: /tmp/ai-concierge-ux3-release-20261230/{pr-ci,main-ci,preview-public-final,production-public,production-workdesks-final,artifact-verified}.log; {deploy-proof,artifact-proof,public-proof,workdesk-final-proof,cleanup-proof,committed-manifest,preserved-files}.json; production screenshots. Failed harness logs/proofs retained; no credentials in Git.

## 2026-12-30 — LP/workdesk release — owner push/deploy ruxsati

Owner yangi LP va rolga mos dashboardlarni GitHubga push, production deploy va undan keyingi smoke-test bilan chiqarishni tasdiqladi. Oldingi local-only cheklovi aynan shu45 faylli frontend/docs release uchun bekor. Baseline main@3af9e2f; release branch/PR CI → main/Netlify Git CD → haqiqiy production public va7 rol browser/Auth/API smoke → synthetic cleanup. Backend/schema/env/secret/provider va Telegram activation o‘zgarishi yo‘q. Preflight production46 migrations, bright-api80 oldingi release, Netlify6b34791b237126f3a5ea6f6a; tasks3/docs2/Inbox4/notifications18/tenants10. Lokal dalillar222 tests/51 role checks/4 public variants PASS qayta ishlatiladi; yangi CI/deploy/smoke natijasi PENDING. Unrelated nusxalar/diagrammalar saqlanadi.

Files: approved45-file release; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE}.md + English/Russian/日本語. Evidence: /tmp/ai-concierge-ux3-release-20261230/.

## 2026-12-30 — LP va rol ish stollari — haqiqiy lokal frontend

Owner maket o‘rniga haqiqiy frontendni lokalda amalga oshirish va keyin keraksiz maketlarni o‘chirishni tasdiqladi. Baseline main@3af9e2fb4158512374e4dbae8d3801bce2fa4946; oldin LP/native panellar yangi targetga mos emas edi. Ushbu batch lokal: commit, push, deploy yoki remote DB o‘zgarishi bajarilmadi. Oldingi production46 migrations/bright-api80 va Netlify6b34791b237126f3a5ea6f6a ushbu batchning natijasi emas.

Haqiqiy LP: UZ/EN/RU/JA, synthetic ekanligi aniq ko‘rsatilgan klaviaturali besh rol demo, mavjud/qisman/rejadagi capabilitylar, native contact/login CTA, Digital Office preview va security. Public demo private API chaqirmaydi. LP/contact Telegram CTA olib tashlandi; bu backend sunset emas. Local Inter WOFF2 va OFL litsenziyasi qo‘shildi.

Native ish stollari: rahbar, HR, buxgalter, bo‘lim boshlig‘i, xodim va legacy rol aliaslari. Dashboard, Inbox, task va HR manbalari mavjud API orqali; actionlar canAccess bilan filtrlanadi, server ACL vakolat manbai. Metriclar activeTasks, tasksOverdue va metadata.status=review hujjatlari; hujjat jami deb ko‘rsatilmaydi. Previewlar ruxsat etilgan ro‘yxatning bir qismi. Token/user/tenant/rol almashganda scoped state ajratiladi; loading/error/empty/reload mavjud. Soxta revenue, AI task soni, health va list-length company member jami olib tashlandi. Finance/Payroll/Messenger/editorlar Rejada yoki mavjud emas; bu batch ularning backendini yaratmadi.

Super/Sub Admin platform metadata panellari native tenant kontentidan ajratildi. Sub Admin faqat tegishli navigatsiya/metadata va o‘z MFA yo‘lini ko‘radi; kompaniya statusini o‘zgartirish UI va handleri Super Admin bilan cheklangan. Mavjud backend authorization saqlanadi. Super Admin JIT/audit/security yo‘liga ega, doimiy tenant content access yo‘q. Mobil topbar siqilishi tuzatildi, reduced motion/dark/til rejimlari tekshirildi.

Ownerning cleanup ruxsati bilan aynan shu batchda yaratilgan21 design-only fayl (17 SVG, review HTML, manifest, TTF va nusxa OFL) o‘chirildi. Runtime WOFF2/OFL saqlandi. Oldingi user diagrammalari, * 2.* nusxalar, supabase/.branches va tarixiy audit o‘zgarmadi; /tmp runtime screenshotlari tekshiruv dalili bo‘lib qoladi.

VERIFIED lokal: frontend40 files/222 tests PASS, frontend typecheck0; Vite6.4.3 build PASS, build security12 files PASS, deploy-env14/14, production dependency audit0 high/critical. Haqiqiy lokal Supabase Auth/Edge/PostgreSQL va Chromium bilan7 rol51/51 PASS: scoped API bilan metric tengligi, role/native/platform chegaralari, HR manbasi, employee task action, desktop/mobile, dark va EN/RU/JA. Public LP4 til/ekran varianti PASS, private API calls0, Inter yuklandi, overflow0. Bu barcha eski modullarning full E2E testi emas. Dastlabki yakuniy unit commandda synthetic Vite env berilmagani uchun13 suite importda to‘xtadi; env bilan qayta run40/222 PASS. Browser harnessdagi oldingi locale-init muammosi tuzatildi; xato loglari saqlandi. Builddagi mavjud chunk-size/dynamic-import va Browserslist warninglari qolgan.

Cleanup mustaqil SQL read-back: ushbu UX3 synthetic Auth users/tenants/memberships/tasks/docs/Inbox/Realtime hints har biri0; immutable audit saqlandi. Credentials va private payload hujjatga kiritilmadi.

Qolgan/next: owner lokal LP va7 rol ko‘rinishini ko‘rib chiqadi; keyingi birinchi action — feedbackni aniq acceptance bilan ajratish. R-023/R-030 Partial — local; R-031 Planned, faqat public CTA olib tashlandi. To‘liq native onboarding, editor/Messenger/Finance/Payroll va legacy Telegram decommission alohida scope. Push/deploy uchun yangi owner ruxsati kerak.

Files: frontend/src/{App.tsx,app/{i18n,workplaceTranslations}.ts,features/{landing,workplace,reports,admin,auth},styles/{fonts,globals,workplace}.css}; frontend/public/fonts/{inter-variable.woff2,Inter-OFL.txt}; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE}.md + English/Russian/日本語.

Evidence: /tmp/ai-concierge-ux3-20261230/{tests-final,types-delivery,build-delivery,security-delivery,deploy-env,audit,workdesk-delivery,public-review}.log; {workdesk-final-proof,public-proof,cleanup-readback,deleted-mockups}.json; runtime screenshots. Private local evidence, not committed. Build: Node22.18.0 / Vite6.4.3; index-B_MAJHUJ.js, index-B4Blfi2Q.css. Checkpoint: main@3af9e2f, local working tree only; no commit/push/deploy authorization for this batch.

## 2026-12-30 — JIT/MFA interfeysi va ownership productionga chiqarildi

Owner push/deploy/smoke ruxsati bajarildi. Oldin45 migrations/bright-api79, UI va ownership lokalda edi. Release5a9f2ea32b983bd064c0ca96cd3a9ab6b1fc649a PR17 orqali main’ga3b61e3bce2467f862819bb04e8902b0fdb7112f2 bilan merge qilindi. Release branch saqlandi. Avvalgi local-only/pending qaydlar tarixiy; ushbu entry joriy holat.

[PR17](https://github.com/sherzot/ai-business-concierge/pull/17); [PR CI52669973985](https://github.com/sherzot/ai-business-concierge/actions/runs/52669973985); [main CI52670485590](https://github.com/sherzot/ai-business-concierge/actions/runs/52670485590); [Netlify production6b34791b237126f3a5ea6f6a](https://app.netlify.com/projects/ai-business-concierge1/deploys/6b34791b237126f3a5ea6f6a).

Production46 migrations, bright-api80 ACTIVE, verify_jwt=false saqlandi. Faqat20261230025626_ownership_review.sql qo‘llandi, seed/role/provider/env/secret yoki boshqa function deploy yo‘q. Service-only ownership RPC, browser/anon EXECUTE=false, private audit SELECT/DELETE/TRUNCATE service uchun=false, RLS+FORCE va append-only trigger read-back bilan tasdiqlandi. Backup→migration→backend→main/Netlify tartibi. Netlify production ready/published2026-12-30T03:23:37.484Z, commit3b61e3b; oldingi ready deploy6b347252df9f21e07fd7ac05/commit5e5637d edi. /,/app,/admin/security HTTP200; live index-C_pWeKEK.js’da security UI, ownership path, aniq production ref, CSP/HSTS va secret-shaped key yo‘qligi tasdiqlandi. Keyingi docs-only commitlar application artifactni o‘zgartirmaydi.

GitHub PR va main CI SUCCESS: PGlite75/75, Deno251/251, frontend37 files/183/183, full backend va frontend typecheck0, fmt/check/lint, deploy-env14/14, production dependency audit0 high/critical, build/security10 files PASS. Local pgTAP194/194 va browser23/23 oldingi dalillar qayta ishlatildi; bu batchda ularni o‘zgarmagan holda takrorlash shart bo‘lmadi. Production haqiqiy Chromium/Auth/Edge smoke36/36 PASS: fresh MFA denial va UI xabari, ikki rolning real TOTP/AAL2, explicit document/task/Inbox ownership, existing owner409, foreign tenant/recipient deny, platform AAL2 bo‘lsa ham tenant ownership403, JIT pending/no read, self-approval deny, native rahbar mustaqil approve, faqat approved content projection, browser read va15s auto-hide, mobile390×844 overflow0, revoke/403 va UI reload, employee own-MFA-only, assigned native owner read200, barcha browser Supabase requestlari production refda. Mobile screenshot ko‘rildi. Barcha eski featurelar bo‘yicha full E2E, live AI provider yoki production audit-outage injection da’vo qilinmaydi.

Cleanup SQL bilan mustaqil tasdiqlandi: synthetic Auth user/membership/document/task/Inbox/notification/hint qoldig‘i0. Yakuniy run4 user va2 tenant ishlatdi; oldingi ikkita harness urinishidagi4 tadan user ham tozalandi (jami12 user). JIT FK/audit uchun bitta blocked synthetic tenant ataylab saqlandi, grant revoked. Private ownership listed2/assigned3 (aniq verified actor va tanlangan recipient), JIT read2, public metadata-only audit36 row saqlandi; private body yoki historical audit purge yo‘q. Business counts preflight bilan teng: tasks3/docs2/Inbox4/notifications18. Tenant count9→10 — faqat saqlangan blocked test tenant. Haqiqiy legacy ownerlar o‘zgartirilmadi.

Backup schema203191 byte/data4817531 byte va v79 source private /tmp/ai-concierge-jit-release-20261230 ichida; schema/data0600, directory0700, SHA256 manifest bor. Birinchi parallel data dump vaqtinchalik CLI login authentication xatosi berdi; keyingi data dump exit0 va to‘liq fayl bilan tasdiqlandi. Schema collation153.120/153.121 hamda data-only circular FK warninglari mavjud; restore rehearsal bajarilmadi. Footer check CLI no-comments dump formatiga moslashtirildi. Ilk path scan Git Japanese quotePath sabab to‘xtadi, NUL-delimited scan48/48 PASS bilan tuzatildi. Dastlabki ikki production browser urinish MFA’dan keyingi factor-list loading va nested label exact selector kutishida to‘xtadi; komponentga scoped combobox kutishi bilan final36/36 PASS. Bu harness tuzatishlari; application source release’dan keyin o‘zgarmadi. Xato loglari/prooflari saqlandi.

Production advisor ERROR0/WARN3/INFO1; uchta warning oldingi public vector/extension version/leaked-password protection bo‘yicha. Paid-plan/extension yoki grantlarni avtomatik o‘zgartirish yo‘q. Qolgan: owner bilan haqiqiy legacy mapping/review, factor recovery/removal, kengroq browser regression, historical retention va barcha CRUD uchun atomic human actor/outcome modeli. Finance/model/snapshot scope alohida. G1/R-029 Partial. Birinchi keyingi action — shu qolgan bandlarning aniq acceptance/scope’ini review qilish; yangi implementation alohida tasdiq bilan. [public extension](https://supabase.com/docs/guides/database/database-linter?lint=0014_extension_in_public), [extension versions](https://supabase.com/docs/guides/database/database-linter?lint=0022_extension_versions_outdated), [leaked-password protection](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection).

Files: approved48-file release in PR17; supabase/migrations/20261230025626_ownership_review.sql; server ownership routes and frontend security feature; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,JIT_SUPPORT_ACCESS}.md + English/Russian/日本語 closeout.

Evidence: /tmp/ai-concierge-jit-release-20261230/{backup-manifest,frontend-smoke,smoke-proof,cleanup-proof,advisor-summary}.json; {pr-ci,main-ci,production-migration,production-backend,production-smoke-final}.log; production-jit-mobile.png; both failed harness logs/proofs retained. Private schema/data and previous backend source are outside Git. No credentials or private business payload in documentation.

## 2026-12-30 — JIT/MFA + ownership release — owner authorization

Owner JIT/MFA interfeysi va ownership tuzatishlarini GitHubga push, production deploy va deploydan keyingi smoke-test bilan chiqarishni tasdiqladi. Oldingi local-only cheklovi aynan shu release uchun bekor. Baseline main@5e5637d; lokal dalillar frontend183/backend251/pgTAP194/PGlite75/browser23 PASS, full backend typecheck0. Production preflight45 migrations/bright-api79; tasks3/documents2/Inbox4/notifications18/tenants9. GitHub CI/preview → private backup →46-migration → bright-api → main/Netlify → synthetic MFA/JIT/ownership smoke va cleanup. Hozir natijalar PENDING; yakunda yangi entry qo‘shiladi. Real legacy owner mapping va audit purge bu release scope’iga kirmaydi.

Files: approved JIT/MFA/ownership source, migration, tests and four-language documentation. Existing duplicate files/diagrams and supabase/.branches preserved.

## 2026-12-30 — G1 follow-up — lokal JIT/MFA interfeysi va ownership review

Owner JIT/MFA interfeysi, ownership, test va hujjatlarni lokalda bajarishni tasdiqladi; push/deploy tasdiqlanmadi. Baseline main@5e5637df7a5af3a89e1c25cc24b8293084ccf0d0. Oldin JIT API productionda bor edi, interfeys va legacy owner review mexanizmi yo‘q edi. Avvalgi user-owned nusxalar va diagrammalar saqlandi.

Yangi Xavfsizlik va kirish ekrani: native /app navigatsiyasi va /admin/security. Barcha rollar o‘z TOTP faktorini ulaydi yoki mavjud tasdiqlangan faktor bilan step-up qiladi; SDK enroll/challengeAndVerify, kod/QR/manual key faqat transient state. Serverning 5 daqiqalik MFA qoidasi vakolat manbai bo‘lib qoladi. Super Admin bitta resurs/explicit fields/reason/TTL bilan JIT so‘raydi; faol tenant leader/company_admin mustaqil approve/reject/revoke qiladi. Sub Admin va oddiy xodimga faqat own MFA. Write avtomatik retry qilinmaydi; MFA xatosidan keyin explicit reload kerak. UZ/EN/RU/JA matnlari bor.

20261230025626_ownership_review.sql va GET/POST /ownership/review: faqat faol native leader/company_admin + fresh MFA. Service-only RPC session liveness, tenant, actor va qabul qiluvchining faol native membershipini tekshiradi. Faqat owner_id NULL, deleted_at NULL document/task/Inbox; bitta resurs, explicit owner va confirmed=true. UUID keyset bo‘yicha 50 yozuv + next sentinel, label/ID/bo‘lim/sana metadata; body yo‘q. Bir vaqtning o‘zida qayta belgilash row lock va 409 bilan yopiq. Existing owner/ACL/bo‘lim o‘zgartirilmaydi; task/document row_version oshadi. Ownership va private metadata-only append-only audit bitta tranzaksiyada; audit outage owner/versionni rollback qiladi. Metadata label, exporter yoki assignee asosida backfill yo‘q.

Token/user/tenant/role almashganda security subtree qayta yaratiladi, so‘rovlar abort qilinadi va private state tozalanadi. JIT projection ko‘pi bilan 15 soniya yoki grant expiry’gacha ko‘rinadi; blur/offline/visibility/hide ham tozalaydi, kech kelgan read/enroll javobi secretni qayta ochmaydi. Har qayta ochish yangi authorize+audit read. Bu remote revoke uchun push/immediate erase kafolati emas; ko‘rsatilgan projection 15 soniyagacha qolishi mumkin. LocalStorage/query persistence yo‘q, HTTP no-store va 5s fetch abort bor.

VERIFIED local: frontend typecheck PASS; 37 files/183/183 test (19 yangi); full server/index.ts + bright-api typecheck 0; full CI Deno list 251/251 (9 yangi ownership HTTP test), targeted ownership/platform 36/36; CI fmt/check/lint PASS. Focused PGlite 75/75 (11 yangi); local upgrade 45→46 migration, pgTAP 8 files/194/194 (35 yangi). Real Chromium/Auth/Edge/PostgreSQL browser acceptance 23/23: ikki rolning real TOTP/AAL2, explicit ownership va atomic audit, 409 replay, foreign tenant deny, JIT pending/no read → mustaqil approve → audited scoped read → hide → revoke/403, employee/platform UI chegaralari. Desktop 1440×1000 va mobile 390×844; mobile horizontal overflow 0; synthetic screenshots ko‘rildi. Bu boshqa barcha featurelarning full browser regression testi emas.

Node22.18.0/Deno2.1.14/Vite6.4.3 lokal synthetic-ref build: index-CyLbdUHm.js, index-DePv20cJ.css; security10 files PASS, deploy-env14/14, production dependency audit0 high/critical. Builddagi mavjud chunk-size va eski Browserslist warninglari saqlandi. Local advisor ERROR0/WARN104 (103 performance,1 public vector) — oldingi son bilan bir xil; yangi warning turi yo‘q. Bu yangi remote CI/deploy yoki production smoke emas.

Saqlangan diagnostika: dastlab yangi Hono route’da typed Context yo‘qligi sabab bitta c.set typecheck xatosi tuzatildi; yakuniy full check PASS. Birinchi browser launch Playwright kutgan binary yo‘qligi sabab fixturelardan oldin to‘xtadi; mavjud lokal Chromium executable bilan keyingi run23/23 PASS. Yangi SQL funksiyaning list label projectioni lokal review davomida yangilandi va SQL/browser/CI fixture bilan tekshirildi; linked DBga tegilmadi.

Yakuniy local read-back:46 migrations, synthetic UI Auth users0/business documents0. 4 synthetic user,2 tenantdan account/membership/business fixturelar tozalandi; bitta blocked tenant JIT FK/audit tarixi uchun, ownership listed2/assigned1 va JIT audit ataylab saqlandi. Oldingi local fixturelar o‘zgartirilmadi. Audit purge, real user data mapping, remote Auth/secret/env, commit/push/deploy bajarilmadi.

Qolgan: haqiqiy legacy yozuvlarning egalari owner tomonidan alohida aniqlanishi kerak; bu batch ularni taxminan belgilamaydi. Factor recovery/removal, kengroq browser regression, historical retention va barcha CRUD uchun atomic human actor/outcome modeli alohida. Birinchi keyingi action — lokal diff va acceptance dalillarini review qilish; rollout faqat yangi owner push/deploy ruxsati bilan: backup →46-migration → backend → frontend → smoke. G1/R-029 Partial; production holati bu batch bilan o‘zgarmadi.

Qo‘shimcha script lint eski process globali bo‘yicha2 diagnostic berdi; explicit node:process importi bilan tuzatildi, yakuniy lint va PGlite75/75 PASS.

Files: frontend/src/features/security/{api/securityApi.ts,components/{MfaPanel.tsx,SupportAccessPanel.tsx,OwnershipPanel.tsx,useSecurityPanel.ts},pages/SecurityPage.tsx,__tests__/{security.test.tsx,apiErrorCode.test.ts}}; frontend/src/{App.tsx,app/{router.tsx,i18n.ts,securityTranslations.ts},features/admin/components/AdminLayout.tsx,shared/lib/apiClient.ts,styles/globals.css}; supabase/functions/server/{index.ts,routes/{ownership{,.test}.ts,support-access.ts}}; supabase/migrations/20261230025626_ownership_review.sql; supabase/tests/{database/ownership_review.test.sql,integration/jit_ownership_ui.test.mjs}; scripts/test-resource-authorization.mjs; .github/workflows/ci.yml; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE,JIT_SUPPORT_ACCESS}.md + English/Russian/日本語.

Evidence: /tmp/ai-concierge-jit-ui-20261230/{frontend-verified,backend-full,backend-check-final,pgtap-verified,pglite,browser-final,build-verified,security-build-verified,deploy-env,audit}.log; jit-{desktop,mobile}.png; advisors.json. No secrets recorded.

# Development Log — AI Business Concierge

## 2026-12-30 — G1-07 va backend typecheck productionga chiqarildi

Owner push/deploy/smoke ruxsati bajarildi. Oldin production44 migrations/bright-api78 edi; G1-07 va typecheck lokalda tayyor edi. PR #16 main’ga 3e7dfd996c0f84e080a226deaa01ccc0ea8d97ec bilan merge qilindi. Frontend provenance guard avval, keyin 20261229165113 audit migration va backend chiqarildi. Production hozir45 migrations, bright-api79 ACTIVE; eski local-only/pending qaydlar tarixiy.

GitHub: [PR16](https://github.com/sherzot/ai-business-concierge/pull/16), source c79e5d5 + Hono pin c03b7bd, main release3e7dfd9. PR CI [52662876839](https://github.com/sherzot/ai-business-concierge/actions/runs/52662876839) and main CI [52663235099](https://github.com/sherzot/ai-business-concierge/actions/runs/52663235099) SUCCESS: full backend typecheck0, Deno242/242, frontend164/164, quality/deploy-env/audit/build/security gates. No gate bypass. Initial CI52576593044 failed119 JSON type diagnostics because unversioned npm:hono selected Hono5.0.6 rather than locally tested4.13.3; all tracked imports now pin4.13.3, green fresh CI verifies the exact source.

Netlify production [6b346c948caa54d63e8475da](https://app.netlify.com/projects/ai-business-concierge1/deploys/6b346c948caa54d63e8475da) ready/published2026-12-30T02:30:11Z, commit3e7dfd9, build29s, secrets scan87593 files/no matches. Live /, /dashboard, /dashboard/reports, /dashboard/analytics and /assets/index-3pxxUwtH.js HTTP200; production ref, g1-07-v1 guard, CSP/HSTS and no secret key in bundle verified. Later documentation-only commits do not change the application artifact.

Backup: private schema/data snapshots and previous v78 source in /tmp/ai-concierge-g1-07-release-20261229; pre-deploy files refreshed before mutation, manifest hashes retained. Dump emitted existing collation-version and data-only circular-FK restore warnings; schema and data were both retained, no restore rehearsal claimed. Function download first lacked a workdir; directory created and download completed before release. Schema history exact44 ->45, no seed/role/provider/Telegram changes. Supabase verify_jwt=false preserved for bright-api’s own auth boundary.

Production security advisor: ERROR0, WARN3, INFO16. Follow-up references: [public extension](https://supabase.com/docs/guides/database/database-linter?lint=0014_extension_in_public), [outdated extension versions](https://supabase.com/docs/guides/database/database-linter?lint=0022_extension_versions_outdated), [leaked password protection](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection). No automatic extension/paid-plan or policy changes. INFO no-policy entries include deliberately server-only private/audit tables; browser audit SELECT/INSERT and service audit UPDATE/DELETE/TRUNCATE read-back are false.

Production authenticated smoke45/45 PASS: native/foreign/platform scope, resource ACL, task/Inbox/document counts, unavailable finance/health/approval/trends, membership scope, spoof headerdan mustaqil actor/server trace, stored payload redaction, request path/IP/UA minimization, service audit UPDATE deny, audit metadata viewer, yopiq risk-scan, minimal5-field real WebSocket, real TOTP/AAL2 va KB create HTTP201/delete. Health200; authsiz tasks/realtime/admin401. Bu full browser visual/E2E yoki live AI provider acceptance emas.

Tozalash PASS:3 synthetic Auth user,2 tenant, tasks/documents/Inbox/notifications/chunks/memberships va hint qoldig‘i0.36 metadata-only audit row ataylab append-only sifatida saqlandi; historical auditga tegilmadi. Yakuniy haqiqiy business counts preflight bilan teng: tasks3/documents2/Inbox4/notifications15, tenants9 (oldingi JIT audit uchun saqlangan blocked test tenant o‘zgarmadi).

Qolgan: JIT/MFA UI va full browser acceptance, legacy ownership review, historical log retention va atomic human actor/outcome modeli; moliyaviy ledger/model/source hamda immutable snapshots hali yo‘q. G1 gate to‘liq yopildi deyilmaydi. Birinchi keyingi action — shu UI/ownership/audit follow-up acceptance matritsasini review qilish; yangi implementation scope alohida tasdiq bilan.

Files: approved69-file release in PR16 +11 Hono import pins and four-language closeout; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,AUDIT_KPI_CONTRACT}.md and English/Russian/日本語. Evidence: /tmp/ai-concierge-g1-07-release-20261229/{production-migration,production-backend,production-smoke}.log; frontend-smoke.json, smoke-proof.json, backup manifests; metadata/cleanup SQL read-back verified separately. Original duplicate files, diagrams and supabase/.branches preserved.


## 2026-12-29 — Release CI — Hono major drift tuzatildi

CI52576593044 full typecheck’da119 JSON body diagnostic bilan to‘xtadi: versiyasiz npm:hono yangi Hono5.0.6 ni olgan, lokal tekshirilgan graph esa4.13.3 edi. Barcha tracked Hono importlari npm:hono@4.13.3 ga mahkamlandi. Lokal full entrypoint check0, Deno242/242 va quality47 PASS. Bu Hono5 migratsiyasi emas, tekshirilgan runtime’ni takrorlanadigan qilish. Production hali44/v78; backup schema/data va v78 source olindi. CI qayta tekshirilmaguncha deploy yo‘q.

Files: Hono imports in server/index.ts, middleware/{auth,tenant,resource-authorization}.ts, routes/{hr-candidate,risk-scan,support-access}.ts, services/{api-response{,.test},audit.test,resource-access.test}.ts; four-language DEVLOG/STATUS. Previous user duplicates are preserved.

## 2026-12-29 — G1-07 release — push/deploy ruxsati

Owner G1-07 audit/redaction/KPI va backend typecheck tuzatishlarini GitHubga push, production deploy va smoke-test bilan chiqarishni tasdiqladi. Oldingi local-only cheklovi aynan shu release uchun bekor. Release branch CI/preview -> private schema/data backup -> main/Netlify frontend guards -> bitta audit migration -> bright-api -> authenticated smoke va fixture cleanup. Full backend typecheck0, Deno242, frontend164, pgTAP159, local Auth42/WS28/JIT40/Storage6 oldingi tekshirilgan dalillar. Production preflight ACTIVE_HEALTHY,44 migrations,bright-api78; business counts3 tasks/2 documents/4 Inbox/15 notifications. Natijalar hali PENDING; yakunda yangi entry bilan qayd etiladi.

Scope: approved G1-07/typecheck files only; existing duplicate files/diagrams and supabase/.branches preserved. No Telegram activation, provider setup, JIT UI or historical log purge.

## 2026-12-29 — Full backend typecheck — 8 ta eski xato yopildi

Owner full backend typecheck xatolarini lokalda tuzatish, test va docsni yangilashni tasdiqladi. Baseline main@612c94e + avvalgi G1-07 uncommitted ishlar; hammasi saqlandi. Qayta tekshiruv aynan8 diagnosticni tasdiqladi.

KB create endpointidagi 201 metadata o‘rniga berilayotgan edi. apiSuccess helperida HTTP status metadata’dan ajratildi: boshqa javoblar200 va eski envelope/trace/meta bilan qoladi, KB create endi mo‘ljallangan201 qaytaradi. Risk-scan’dagi to‘rtta PostgREST PromiseLike query riskQueryData orqali await qilinadi; reject, builder exception yoki resolved error no-data fallbackga tushadi. Sync/async boolean checklar riskProbeResult orqali bajariladi. Generic createClient ReturnType o‘rniga SDK SupabaseClient ishlatildi, pg_extension unknown javobi runtime object/field guard bilan o‘qiladi. Platform deny-list o‘zgarmadi; risk-scan yo‘llari qayta ochilmadi va Telegram check ishga tushirilmadi.

VERIFIED local (Deno2.1.14 / Node22.18.0): `npm exec --yes --package=deno@2.1.14 -- deno check supabase/functions/server/index.ts supabase/functions/bright-api/index.ts` exit0, diagnostics0. New regression tests14/14; targeted set including existing platform-scope tests41/41 PASS; full CI backend list242/242 PASS (previous228 +14). CI fmt/check/lint47 files PASS; git diff --check PASS. New explicit CI step `Full backend type check` covers both entrypoints, alongside the new tests/quality paths. These are local commands; no new remote CI, build/deploy version or production smoke.

Birinchi tuzatishdan keyin extnamespace uchun bitta never inference diagnostici qolgan edi; unknown natijani runtime guard bilan tekshirishdan so‘ng yopildi. Bu typecheck va adapter regression scope: authenticated KB/MFA flow, yangi DB/Storage/Realtime/provider yoki browser acceptance bu batchda qayta bajarilmadi. Schema/dependency/frontend o‘zgarishi va yangi frontend build yo‘q.

Full typecheck bloki yopildi. Keyingi ishlar: JIT/MFA UI, browser acceptance, legacy ownership va historical audit retention/atomic actor-outcome qarorlari; [PLAN](PLAN.md). Push/deploy uchun hozir ruxsat yo‘q. G1 to‘liq yakunlandi deyilmaydi.

Files: .github/workflows/ci.yml; supabase/functions/server/index.ts; supabase/functions/server/routes/risk-scan.ts; supabase/functions/server/services/{api-response,risk-probe}{,.test}.ts; docs/{DEVLOG,STATUS,PLAN,AUDIT_KPI_CONTRACT}.md + English/Russian/日本語. Evidence: /tmp/ai-concierge-backend-types-20261229/{before,after,targeted,ci-tests,ci-quality,full-check-verified}.log. Baseline patch retained privately. Existing user duplicates/diagrams, local fixtures and uncommitted G1-07 work preserved; no commit/push/deploy or remote DB/Auth/env/secret changes.


## 2026-12-29 — G1-07 — lokal audit/redaction va KPI manbalari

Owner G1-07 tekshirish, lokal tuzatish, test va docsni tasdiqladi. Baseline main@612c94e; avvalgi G1-01/02/03/04/05/06 production release dalili saqlandi. Ushbu batch commit/push/deploy, remote migration yoki secret o‘zgarishini o‘z ichiga olmaydi.

DB audit triggerlaridagi to‘liq before/after snapshotlar yangi yozuvlar uchun metadata bilan almashtirildi; audit append-only, service UPDATE/DELETE/TRUNCATE yopiq. Application audit actor faqat tekshirilgan Auth contextdan; DB service change actorini owner maydonidan taxmin qilmaydi: unattributed/database. Request trace server UUID, path route-template; X-User-Id/X-Trace-Id actor yoki trace manbasi emas, raw IP/user-agent saqlanmaydi. Denied request ham tasdiqlangan Auth subjectni saqlaydi, ruxsat olinmagan tenant headeri canonical scope bo‘lmaydi. AI input/output/context/tool content va raw provider error body yangi loglarda yo‘q; structured metadata allowlist ishlaydi. Supabase resolved error ham audit muvaffaqiyatsizligi sifatida tan olinadi.

HR/document/task o‘qishlari, document search/polish/export va resource mutation intent auditlari fail-closed. Member mutation attempt, tasdiqlangan role/password intent va MFA’dan o‘tgan platform write auditlanadi; audit outage rol/parol side effectidan oldin 503 beradi. Oddiy request/outcome loglari best-effort: oldin commit bo‘lgan amalni rollback bo‘ldi deb ko‘rsatmaydi. JIT read+auditning mavjud atomic private kontrakti o‘zgarmadi.

Dashboard/Reportsdagi uydirma revenue, health/dept scores, foizli trend, cash/burnout/contract xulosalari va hardcoded role tips olib tashlandi. Missing manba null/unavailable, haqiqiy bo‘sh natija 0, query xatosi 503; countlar ACL va deleted_at bilan sahifalanadi (har manba 10,000 dan oshsa explicit 503, kesilgan total yo‘q). API provenance/source/scope/period/unit/as_of/version beradi. Done task AI bajargan ish emas; created_at completion sanasi emas: completion trend unavailable. Membership counts employee/people yoki hire-date deb berilmaydi; self/department/tenant scope ishlaydi. Platform health exact metadata count/error tekshiruvi; tenant notification countlari chiqarilmaydi; yopiq AI-stats UI’da 0 bilan almashtirilmaydi. Provider-free AI fallback tekshirilmagan raqam yasamaydi va success deb loglanmaydi. Frontend tenant/token almashishi va API xatosida eski KPI cache/export yopiladi; UZ/RU/EN/JA empty-state matnlari qo‘shildi.

VERIFIED local: 44 -> 45 migrations (upgrade; no fresh 45-migration reset/replay claim), pgTAP 7 files/159/159 PASS (23 new), PGlite64/64 PASS. Real Auth/Edge/PostgreSQL audit+KPI42/42 PASS; JIT40/40, Realtime WS28/28 and Storage6/6 scenarios PASS. Deno CI list228/228 PASS (31 added); targeted fmt/check/lint PASS. Frontend Node22.18.0 typecheck PASS, 35 files/164/164 PASS (21 added), deploy-env14/14, production audit0 high/critical, Vite6.4.3 build/security10 files PASS: index-B0LH8t1i.js, index-D89KpE6v.css. This is a local build, not a deployment. Full server/index.ts check still FAILS with8 pre-existing diagnostics (previous15 minus7 logging diagnostics resolved); targeted CI does not check the full entrypoint. Browser visual/full UI E2E and live provider calls NOT RUN.

Retained failures: initial audit HTTP test stubs lacked row_version/native manager scope; reporting fixture nullability and admin effect placement type errors were corrected before final checks. New wire-validation tests first rejected legacy admin mocks; their fixtures now include the required versioned provenance, and the partial AI-stats regression expects rejection instead of fabricated zeros. First WS run timed out waiting for a hint; unchanged retry28/28 passed. Harness now additionally waits for PostgreSQL system readiness rather than only channel SUBSCRIBED; final28/28 PASS with a bounded15s window. Timeout root cause was not independently established. Local-only synthetic fixtures remain for review; audit INSERT grant temporarily revoked during outage checks was restored in finally. No real user/email/provider/remote changes.

Chegaralar: historical audit/AI/request loglar qayta yozilmadi yoki o‘chirilmadi; retention/redaction owner siyosati alohida kerak. Public DB mutation auditida inson/session attribution yo‘q bo‘lsa unattributed; application intent/outcome bilan bog‘lanadi, barcha CRUD uchun bitta atomic human-actor transaction/outbox da’vo qilinmaydi. HTTP read audit — authorized intent, muvaffaqiyatli delivery yoki download tugashi dalili emas. KPI bir nechta paginated live read’dan, immutable/transactional report snapshot emas; parallel yozuvlar collection davomida o‘zgarishi mumkin. Finance ledger/currency/basis, approved health modeli, approval state, completion history va AI execution provenance hali mavjud emas. JIT/MFA UI, full browser E2E/visual acceptance va legacy ownership review qolgan. G1 to‘liq yakunlandi deyilmaydi.

Birinchi keyingi ish: JIT/MFA UI va legacy Inbox/document ownership uchun acceptance rejasini ko‘rib chiqish; historical log retention hamda transactional actor/outcome audit modelini tasdiqlash. G1-07 rollout uchun keyingi alohida owner ruxsati zarur; hozir push/deploy yo‘q.

Files: .github/workflows/ci.yml; supabase/migrations/20261229165113_audit_redaction_contract.sql; supabase/functions/_shared/logging.ts; supabase/functions/server/{index.ts,middleware/resource-authorization.ts,routes/support-access.ts,services/audit{,.test}.ts,services/reporting{,.test}.ts,services/member-management{,.test}.ts,services/platform-access.ts,services/resource-access.test.ts}; supabase/tests/{database/audit_redaction_contract.test.sql,integration/audit_reporting.test.mjs,integration/realtime_authorization.test.mjs}; frontend/src/app/i18n.ts; frontend/src/features/{reports,admin} changed APIs/hooks/pages/tests; docs/{README,DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE,AUDIT_KPI_CONTRACT}.md and translated closeout. Evidence: /tmp/ai-concierge-g1-07/{ci-tests-verified,ci-quality-verified,pgtap-verified,live-verified,jit,realtime-verified,storage,frontend-final,frontend-types-final-green,build,security,index-final}.log. Existing user duplicate files, diagrams and supabase/.branches preserved.

> Client rollout kontrakti: dashboard/analytics/platform-health javoblarida g1-07-v1 provenance bo‘lmasa frontend ularni rad etadi; v1’da manbasi yo‘q finance/health/history ko‘rsatkichlari unavailable qoladi. Qisman AI-stat raqamlari nolga aylantirilmaydi, rad etiladi. Yangi wire testlar10/10 PASS.


## 2026-12-29 — G1 production release yakunlandi

Owner tasdiqlagan G1-01/02/03/04/05/06 va minimal service_role grantlari productionga chiqarildi. Oldingi local-only/pending rollout qaydlari tarixiy; ushbu entry joriy holat. PR #15 main’ga 607178fd671a06520e7f02206e5eb719898e1679 bilan merge qilindi.

VERIFIED: production migrations 36 -> 44 (8 applied; 4 backend prerequisites + 4 G1), bright-api v78 ACTIVE. Private schema/data backup and previous v77 source retained outside Git at /tmp/ai-concierge-release-20261229 (credentials/data never committed). Release CI [52564968212](https://github.com/sherzot/ai-business-concierge/actions/runs/52564968212) PASS; main CI [52566661840](https://github.com/sherzot/ai-business-concierge/actions/runs/52566661840) PASS. Deno197/197, frontend143/143 (31 files), typecheck/build/security PASS, production dependency audit0. Fresh local replay44/44, pgTAP136/136, local WS28/28, JIT40/40, Edge8/8, Storage6/6 scenarios retained evidence.

Production Netlify deploy [6b33e3254456aa272319b79f](https://app.netlify.com/projects/ai-business-concierge1/deploys/6b33e3254456aa272319b79f) ready/published, commit607178f, build29s. Live / and /dashboard/tasks HTTP200, /assets/index-cFstDyis.js HTTP200, production project ref/CSP/HSTS PASS; backend health200. Real production Auth/WS/MFA/JIT functional checks18/18 PASS: tenant/platform/HR denial, native scope, minimal hints, independent approval, projection, revoke. No full visual/browser UI E2E claim.

Retained failures: fresh CI Hono JSON typing (6 errors) fixed with typed JSON boundary; locked SDK empty DELETE union fixed with runtime hint guard and regression tests. Final CI passed without gate bypass. Full server/index.ts retains15 pre-existing logging/risk type errors outside targeted CI; advisor104 WARN retained from local evidence. Production admin writes require MFA; JIT/MFA UI remains pending. Staging remains inactive; no Telegram activation/provider secret changes.

Tozalash: birinchi WS run 8s timeout berdi, ikkinchi 15s oynada funksional 18/18 PASS; asl sabab tasdiqlanmagan. Ikkinchi run tenant cleanup 409 bilan tugadi: immutable JIT audit FK saqlandi. Alohida cleanup va SQL read-back: test Auth user 0, membership 0, task/document/Inbox/notification 0; bitta blocked synthetic tenant va revoked JIT audit ataylab saqlandi. Birinchi run’dan qolgan 2 task/1 document aniq fixture scope bilan olib tashlandi. Haqiqiy business count: tasks3/documents2/Inbox4/notifications15.

Keyingi ish: G1-07 actor/audit redaction va haqiqiy KPI manbalari uchun acceptance matritsasi. JIT/MFA UI, full browser acceptance va legacy Inbox/document ownership review qolgan; yangi coding alohida tasdiq bilan. R-029 Partial; butun G1 yakunlandi deyilmaydi.

Files: .github/workflows/ci.yml; supabase/functions/server/middleware/resource-authorization.ts; frontend/src/shared/hooks/useRealtimeResource{,.test}.ts/tsx; approved G1 files in PR #15; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,JIT_SUPPORT_ACCESS,REALTIME_ACCESS}.md and English/Russian/日本語 equivalents. Local main tracks origin/main; user-owned duplicate files and visual artifacts preserved. Evidence: /tmp/ai-concierge-release-20261229/{production-migrations,production-backend,production-smoke-diagnostic,production-cleanup}.log and frontend-production-smoke.json; cleanup SQL read-back verified independently. Next exact action: prepare G1-07 acceptance matrix; no additional implementation authorized.


Loyiha rivojlanishi, qilingan ishlar, duch kelgan xatolar va ularning yechimlari.

> **Tarjimalar (sinxron yangilanadi):** [English](English/DEVLOG.md) · [Russian](Russian/DEVLOG.md) · [日本語](日本語/DEVLOG.md)







## 2026-12-29 — G1 release: push/deploy owner ruxsati

Owner ushbu sessiyadagi G1-01/02/03/04/05/06, faol service_role grants, test va hujjatlarni GitHubga push hamda production deploy qilishni tasdiqladi. Oldingi local-only/no-push cheklovi aynan shu release uchun bekor. Backup/preflight -> 8 pending migration (4 oldingi backend prerequisite + 4 G1) -> bright-api -> main/Netlify -> smoke tartibi. Avval release branch CI, keyin release; raw browser grant yoki eski bypassga rollback yo‘q. Duplicate `* 2.*`, eski vizual artefaktlar va supabase/.branches lokalda saqlanadi. G1-07/new finance/Telegram activation bu release’ga kirmaydi.

VERIFIED preflight: main 36eb487; production ACTIVE_HEALTHY, 36 migrations; Netlify old deploy 6b3167261f56acca0061e7bc ready. Lokal dalillar oldingi entryda: fresh44/pgTAP136/WS28/Deno197/frontend143/build/security. Full-index 15 pre-existing errors ma’lum. Production rollout va yangi CI natijalari hali PENDING; bajarilgach yangi entry bilan qayd qilinadi.

Files: existing approved G1 source/tests/migrations/docs; branch release/g1-security-20261229.

## 2026-12-29 — G1-06 lokal Realtime scope, reconnect va revoke

VERIFIED: owner Inbox/task/notification Realtime, reconnect/revoke tuzatishlari, test va docsni lokalda tasdiqladi; push/deploy yo‘q. Oldin biznes jadvallari to‘liq Postgres Changes payloadini yuborar, logout tokenni tozalamas, reconnect snapshot olmas, API xatosi/eski async javob private cache’ni saqlashi mumkin edi. DELETE uchun row-filter/RLS kafolati yo‘qligi sabab raw tasks/inbox_items/notifications publication va browser grantlari yopildi. 20261229115358_realtime_invalidation_authorization.sql bitta coalesced realtime_invalidations markerini tenant/recipient/resource bo‘yicha saqlaydi: faqat id, tenant_id, user_id, resource, created_at; biznes matni, source resource ID yoki old-row payload yo‘q. INSERT/UPDATE markerlari RLS bilan har deliveryda active native membership/tenant, platform exclusion, haqiqiy auth.sessions/JWT expiry/not_after va recipient bo‘yicha tekshiriladi. Trigger browser/service API yozolmaydigan markerlarni old/new vakolatli o‘quvchilar uchun yaratadi; old readerga revoke/delete refetch signali beriladi. Bu tarixiy event log emas, o‘sish resource/recipient bo‘yicha chegaralangan.

Inbox owner/assignee/shared/department visibility bilan API va source RLSda scope oladi; legacy owner NULL, taxminiy backfill yo‘q, owner review kerak. Ingest owner/departmentni DB caller’dan oladi, empty Inbox endi mock qaytarmaydi; dashboard/analytics Inbox hisoblari ham shu scope’da. Notifications faqat own/current task/document ACL bilan service-only scoped_notifications RPCdan olinadi/mark-read qilinadi. Yangi document_id saqlanadi, manbasi yo‘q eski doc/task notification yopiq; HR setup xabari rol yo‘qolganda yashiriladi. Native API Auth subject/session/expiry va DB session liveness’ni tekshiradi, MFA’siz oddiy foydalanuvchi oqimi saqlangan. JIT alohida MFA chegarasida qoladi. [Realtime kontrakti](REALTIME_ACCESS.md).

Frontend umumiy hook faqat scope tekshiruvidan keyin kanal ochadi; signal biznes ma’lumoti sifatida merge qilinmaydi, API snapshot qayta olinadi. SUBSCRIBED/reconnect, online va visibility change refetch; logout/tenant/user/token o‘zgarishi, channel error yoki access failure private cache’ni tozalaydi. Scope poll 15 soniya, access HTTP timeout 5 soniya; faol tabda silent revoke taxminan 20 soniyagacha aniqlanadi, bu client cache uchun immediate push-revoke kafolati emas. Superseded request/mutationlar keyingi tenant/session/scope cache’ini to‘ldirolmaydi. Marker faqat o‘sha user/tenant/resource mosligida ishlanadi. Normal notification mark-read/update signallari ham qayta yuklanadi.

VERIFIED: alohida DB-only scratch’da yakuniy 44/44 fresh migration replay va 6 fayl/136/136 pgTAP PASS (31 yangi G1-06 check). Real local WebSocket/Auth/Edge/PostgreSQL 28/28 PASS: private payload yo‘q, foreign recipient/private Inbox rad etilishi, ACL revoke, DELETE hint, reconnect snapshot, refresh, department scope, live membership/tenant/platform revoke va logout. Oldingi Edge acceptance 8/8, JIT 40/40 va Storage 6/6 named scenario regressiyasi PASS. Deno backend 197/197 va targeted CI fmt/check/lint PASS. Frontend typecheck PASS, 31 test fayli/143/143 PASS (16 yangi hook/cache/AuthSync), synthetic 20-belgili project-ref bilan Vite 6.4.3 build va bundle security PASS: index-BlWByami.js, CSS index-D89KpE6v.css. Bu deploy emas. Full server/index.ts check avvalgi 15 logging/risk xatosi bilan FAILED; diagnostic headers eski snapshot bilan teng, yangi guruh yo‘q. Advisor 104 WARN (103 performance, 1 public vector security), ERROR yo‘q; triage alohida. Frontend browser visual/full UI E2E NOT RUN; React hook testlari + haqiqiy transport alohida qatlamlarda tekshirildi.

Retained failures: dastlabki SQL fixturesga auth.users/category/priority/content qo‘shildi; live WS harness SDK Auth sessionni setSession qilmaganda hint olmadi, real session bilan tuzatildi. Birinchi builddagi noto‘g‘ri uzunlikdagi synthetic project ref security guard tomonidan rad etildi, valid 20-belgili placeholder bilan final build/security green. Reset faqat yangi shu sessiyada yaratilgan bo‘sh scratch DBda; oldingi full-stack synthetic environment va original user/linked DB saqlandi (faqat test markerlari coalescing uchun birlashtirildi). Secrets/provider/email/production amallari yo‘q. No commit/push/deploy. Birinchi keyingi action G1-07 actor/audit redaction va haqiqiy KPI manbalari; JIT/MFA UI, browser acceptance, legacy Inbox/document ownership review va rollout approval hali qolgan. R-029 Partial — local only; G1/production-ready yakunlandi deyilmaydi.

Scratch DB testi tugagach resursni tejash uchun to‘xtatildi, volume saqlandi; asosiy lokal full-stack ishlashda qoldi.

Files: supabase/migrations/20261229115358_realtime_invalidation_authorization.sql; supabase/functions/server/{index.ts,middleware/resource-authorization.ts,services/platform-access{,.test}.ts}; supabase/tests/database/{realtime_invalidation_contract,realtime_tenant_isolation}.test.sql; supabase/tests/integration/{realtime_authorization,jit_support_access}.test.mjs; frontend/src/shared/hooks/{useRealtimeResource,useScopedData}{,.test}.tsx/ts; frontend auth context/RealtimeAuthSync{,.test}, Inbox/Tasks hooks, notifications hooks/page/dropdown; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE,REALTIME_ACCESS}.md + English/Russian/日本語.
Main@36eb487; previous dirty changes preserved. Evidence: /tmp/ai-concierge-real-auth-20261229/realtime-*; /tmp/ai-concierge-realtime-replay-20261229/{replay-verified,pgtap-verified}.log.


## 2026-12-29 — Faol backend service_role grantlari va Storage acceptance

VERIFIED: owner doc_templates va tegishli faol jadvallar uchun minimal lokal migration, Storage qayta sinovi va docsni tasdiqladi; push/deploy tasdiqlanmadi. Oldin fresh DBda doc_templates fixture insert 42501 bilan bloklangan edi. CLI yaratgan 20261229114419_restore_active_backend_service_grants.sql faqat 7 faol bright-api jadvaliga 12 zarur operation grantini qo‘shadi: doc_templates/subscriptions/usage_tracking SELECT; ai_usage_logs/ai_feedback INSERT; contact_requests SELECT/INSERT/UPDATE; knowledge_base SELECT/INSERT/UPDATE/DELETE. Amaldagi code pathlar services/usage-tracking.ts, services/hr-candidate/quota.ts, services/knowledge-base.ts va server/index.tsda tekshirildi. Usage/rate-limit yozuvlari mavjud SECDEF RPC orqali qoladi. Telegram/legacy/unused ai_conversations, ai_messages, catalogs, employee_invites, job_logs, orders, payments, rate_limit_logs va sales_bots uchun grant qo‘shilmadi. ALL TABLES/default privileges, browser, sequence, Storage/RLS va private JIT chegaralari o‘zgarmadi; mavjud service_role huquqlari revoke qilinmadi. [Grant matritsasi](ARCHITECTURE.md).

DECISION/VERIFIED: doc_templates uchun migration faqat SELECT qo‘shadi; yangi fresh lokal DBning Data API CRUD doirasida INSERT/UPDATE/DELETE yo‘q. Oldindan mavjud boshqa service_role grantlari saqlanadi. Testdagi shablon yaratish/o‘chirish ilova huquqiga aylantirilmadi. Storage harness ixtiyoriy SUPABASE_TEST_DB_CONTAINER bilan faqat loopback API va g1-auth-acceptance-20261229 Docker labeli tekshirilgan muhitda synthetic shablonni postgres orqali provision/cleanup qiladi. Real application reads, generation, metadata, signed token, download, lease va delete hamon haqiqiy Edge/PostgREST/Storage orqali. CLI ichki http://kong:8000 signed URL origin’i faqat shu lokal harnessda published localhost originiga moslanadi, tenant bucket path va token saqlanadi; raw browser URL acceptance da’vo qilinmaydi. Eski export error assertlari amaldagi meta.errors[0].code va oldingi error.code kontraktiga moslashtirildi. Ilova TypeScript yoki frontend xulqi o‘zgarmadi.

VERIFIED: migration faqat isolated local DBga --local bilan qo‘llandi; schema_migrations 43 ta (oldingi fresh 42 + yangi 1, yangi full reset qilinmadi). Yangi grant pgTAP 38/38 PASS: 12 server operation, 24 browser deny, 2 private JIT bypass deny. Butun lokal pgTAP 5 fayl, 105/105 PASS. Real Auth/MFA/JIT regressiyasi 40/40 PASS. Storage acceptance yakuniy exit 0, 6/6 named scenario PASS: DOCX creation/download 3,894,449 byte; browser direct Storage 400; cross-tenant export 404; edited PDF regeneration/download 3,961,630 byte; active download lease parallel re-exportga 409; document row/generated metadata/private object deletion. Yangi SQL grants browser/JIT himoyasini ochmadi. Node syntax, Deno fmt/lint va git diff --check PASS. Full Deno 196/196 va frontend build bu SQL/test-only batchda qayta bajarilmadi; oldingi full-index 15 logging/risk xatosi alohida qolgan.

Retained failure evidence: grants qo‘llangach dastlab host download ENOTFOUND kong bilan to‘xtadi; lokal origin bridge’dan keyin eski body.error.code asserti amaldagi error envelopeda TypeError berdi. Test transport/assert adapterlari tuzatilib yakuniy to‘liq run green bo‘ldi; dastlabki loglar storage-grants.log va storage-grants-final.log, yakuniy storage-grants-verified.logda saqlandi. Qo‘shimcha service grant bilan testni yashirish yo‘q. Test muhiti/oldingi user changes saqlandi; original linked loyiha va remote DB/env/secrets o‘zgarmadi. No commit/push/deploy, yangi production build/live smoke yo‘q.

Qolgan/next action: Storage/grant bloki yopildi. JIT/MFA UI va haqiqiy browser local download URL acceptance, legacy ownership review, G1-06 qolgan realtime hamda G1-07 umumiy audit/redaction/haqiqiy KPI. Keyingi scope — G1-06 acceptance matritsasi; alohida rollout owner approval bilan. R-029 Partial — local only; G1 yoki production-ready to‘liq yakunlandi deyilmaydi. Oldingi advisor 104 WARN bu batchda triage qilinmadi.

Files: supabase/migrations/20261229114419_restore_active_backend_service_grants.sql; supabase/tests/database/active_backend_service_grants.test.sql; supabase/tests/integration/document_binary_storage.test.mjs; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE,JIT_SUPPORT_ACCESS}.md + English/Russian/日本語.
Branch main@36eb487; existing dirty work preserved. Evidence: /tmp/ai-concierge-real-auth-20261229/{grants-migration,pgtap-grants,jit-grants,storage-grants-verified}.log; no credentials included.


## 2026-12-29 — Docker blokidan keyingi haqiqiy Supabase/Auth acceptance

VERIFIED: owner Docker ochilgach haqiqiy lokal Supabase/Auth tekshiruvini bajarishni so‘radi. Docker 29.10.2 ishlaydi. Mavjud repo DB/volume’lariga tegmasdan /tmp/ai-concierge-real-auth-20261229 ichida g1-auth-acceptance-20261229 nomli alohida loyiha yaratildi; kod/config/tests nusxasi, production secretsiz synthetic fixtures. Supabase CLI 2.112.0 fresh start barcha 42/42 migratsiyani muvaffaqiyatli qo‘lladi (schema_migrations count bilan tasdiqlandi). PostgreSQL 17.6, GoTrue v2.195.0, PostgREST v14.16, Edge Runtime v1.74.3. Enabled lokal konteynerlar ishlaydi; test muhiti va synthetic fixtures review uchun saqlandi. Asl linked loyiha/config o‘zgarmadi.

VERIFIED: supabase test db --local --workdir /tmp/ai-concierge-real-auth-20261229: 4 fayl, 67/67 pgTAP PASS; jumladan Realtime suite 21 ta. Mavjud real Auth Edge tenant acceptance 8/8 PASS, uning 2 tenant/5 synthetic user cleanupi PASS. Yangi node supabase/tests/integration/jit_support_access.test.mjs /tmp/ai-concierge-real-auth-20261229: 40/40 PASS. Real Auth create/login/TOTP enrollment/challenge/verify va AAL2; mustaqil MFA approval, pending/self/foreign owner rad etilishi; bitta resurs/fields; session binding, expiry, approver revocation, revoke; parallel read/audit lock revokeni kutdirishi; audit outage 503/no data; real logoutdan keyin eski tokenning 401/403 bilan rad etilishi. Browser RPC spoof/direct table hamda mixed platform/native Realtime SELECT yopiq. Real PostgREST embedded search egasi bo‘lmagan shu-tenant hujjatini chiqarmaydi; doc detail va begona HR profil 404. SECDEF support_access owner postgres, BYPASSRLS va auth.sessions SELECT huquqi real DBda tasdiqlandi. Yangi test loopback URL + Docker loyiha labelini tekshiradi, remote credential qabul qilmaydi, token/TOTP/password chiqarmaydi. Node syntax, Deno fmt/lint va git diff --check PASS. Ilova kodi o‘zgarmadi; oldingi 196/196 backend regression qayta bajarilmadi.

Sinov harnessidagi dastlabki xatolar tuzatildi: bulk tenant fixture kalitlari farqi PGRST102/400 berdi; logoutdan keyin 403 o‘rniga haqiqiy Auth 401 qaytardi; begona HR profil uchun policy 404 ishlatadi. Kutilmalar shu fail-closed kontraktga moslashtirildi. Dastlabki Deno lintning 8 Node global/require-await topilmasi explicit node:process/node:buffer importlari va keraksiz async olib tashlanishi bilan yopildi; final fmt/lint/syntax PASS. Bu tuzatishlar faqat yangi test harnessida, ilova kodida emas.

BLOCKER/FAILED: qo‘shimcha document_binary_storage acceptance doc_templates fixture insertida 42501 permission denied bilan to‘xtadi; PDF/DOCX/Storage oqimi bu run’da tekshirilmadi. Fresh DBda service_role uchun 16 public jadvalda SELECT yo‘q: ai_conversations, ai_feedback, ai_messages, ai_usage_logs, catalogs, contact_requests, doc_templates, employee_invites, job_logs, knowledge_base, orders, payments, rate_limit_logs, sales_bots, subscriptions, usage_tracking. Bu yangi lokal grant-contract kamchiligi; ilova ko‘lamini kengaytiradigan grant patchi qilinmadi, PUBLIC/browser ruxsatlari qayta ochilmadi. Legacy sales_bots targetdan chiqarilgan, uning aktivlashtirilishi taklif qilinmaydi. Birinchi keyingi action: faol backend jadval/operatsiyalariga kerakli service_role grantlarini aniq inventarlab minimal migration scope’ni tasdiqlash va Storage acceptance’ni qayta bajarish. CLI db advisors lokal natijasi: 104 WARN (103 PERFORMANCE, 1 SECURITY vector extension public schema’da), ERROR yo‘q; alohida triage, bu security gate to‘liq yopildi degani emas.

VERIFIED read-only remote snapshot: GitHub main 36eb487654f0bac2ba2d96f904e113c7188d9fb1, CI 52159930432 success; Netlify production deploy 6b3167261f56acca0061e7bc ready, aynan shu commit, HTTP 200/CSP mavjud. Supabase production ACTIVE_HEALTHY, bright-api v77 ACTIVE, 36 remote migrations; staging INACTIVE, qayta yoqilmadi. Production public Edge health 200, token yo‘q /tasks 401. Lokal 42 va remote 36 migrations teng emas: lokal G1 va oldingi to‘rt backend migration hali remote emas. Remote Auth/MFA yoki business-data sinovlari bajarilmadi. No commit/push/deploy/remote migration/env/secret changes.

Qolgan: service_role grant/Storage blocker, JIT/MFA UI va browser acceptance, G1-06 qolgan realtime va G1-07 umumiy audit/redaction/haqiqiy KPI, legacy ownership review. R-029 Partial — local only, production G1 tayyorligi da’vo qilinmaydi. Docker/full replay/real Auth/JIT/PostgREST/concurrency bloki ushbu test scope’da yopildi. Owner rollout approval hali kerak.

Files: supabase/tests/integration/jit_support_access.test.mjs; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,JIT_SUPPORT_ACCESS}.md + English/Russian/日本語. Baseline main@36eb487; previous local changes preserved. Evidence: /tmp/ai-concierge-real-auth-20261229/{start,pgtap,edge,jit-final,storage,advisors}.log (credentials omitted).


## 2026-12-29 — G1-04 — Platforma/tenant ajratilishi va lokal JIT API

VERIFIED: owner G1-04 lokal implementation/test/docsni tasdiqladi. Oldingi holatda getTenantContext Super Adminga a’zo bo‘lmagan tenantlarni ochardi, /auth/me sun’iy tenant mapping yaratardi, admin companies/users/audit/KB tenant maxfiy ma’lumotlarini chiqarardi. nativeTenantRole endi istalgan faol platform assignmenti bor identityni business API’dan rad etadi, hatto boshqa tenantda employee bo‘lsa ham. /auth/me faqat haqiqiy platform assignment va admin permission beradi. Companies metadata allowlist; usersda HR PII yo‘q; audit payload qaytmaydi; admin KB faqat tenant_id IS NULL. Tenant kontentini ishlatadigan eski admin AI/risk/statistics yo‘llari yopiq. Sub Admin faqat companies/health GET; Super Admin platform yozuvlari MFA step-up talab qiladi. Platform onboarding contact yozuvlari platform control scope’da qolgan.

DECISION/VERIFIED: alohida read-only JIT API. Super Admin sabab, bitta faol tenant, bitta document/task/employee_profile UUID va explicit fields bilan so‘raydi. Shu tenantning faol leader/company_admin’i mustaqil approve/reject qiladi; self va boshqa platform operator approver bo‘lolmaydi. TTL 60–1800 soniya (default 900), pending 1 soat; requester uchun 5 so‘rov/daqiqa. Har JIT action Auth tekshiruvidan keyingi aal2 va so‘nggi 300 soniyalik TOTP, verified sub/session/exp talab qiladi. Grant original sessiyaga bog‘liq; DB auth.sessions mavjudligi, tenant va requester/approverning joriy vakolati tekshiriladi. Read/revoke grant row lock bilan seriallashgan; projection va read audit bir tranzaksiyada, audit xatosida ma’lumot chiqmaydi. Native rolga ko‘tarish, write, role/password, moliya, AI yoki binary export/download granti yo‘q. Auditda request/approve/reject/revoke/read/denied identifikatorlari, raw content/reason/token yo‘q. Private jadvalga browser ham, service client ham direct kira olmaydi; RPC faqat service_role. Browser public jadvallar/view grantlari scoped tasks/inbox/notifications’dan tashqari yopildi; Realtime restrictive policy aralash platform/native identityni ham rad etadi. [API kontrakt](JIT_SUPPORT_ACCESS.md).

VERIFIED: Deno 2.1.14 yangi policy/HTTP testlari 26/26 PASS; to‘liq CI backend ro‘yxati 196/196 PASS; CI fmt/check/lint PASS. Node 22.18.0 + PGlite 0.3.14/PostgreSQL 17 focused migrations/RLS/JIT 64/64 PASS (oldingi 18 + yangi 46). Testlar MFA/forged identity, mustaqil tasdiq, field projection, session/role/tenant/expiry/revoke, audit outage, browser/RPC bypass va rate limitni qamraydi. Full index check: 15 pre-existing logging/risk xatosi; diagnostic headers oldingi snapshot bilan bir xil, yangi guruh yo‘q. Docker info FAILED: daemon socket yo‘q. Full Supabase replay/pgTAP/PostgREST/real Auth MFA/logout/concurrency/browser acceptance NOT RUN. Frontend UI/MFA enrollment/JIT approval ekranlari qo‘shilmadi; mavjud admin ekranlarida yopilgan actionlar 403 yoki MFA xatosi beradi. Build/deploy versiyasi va live smoke yo‘q. No commit/push/deploy; remote DB/Auth/env/secretsga tegilmagan.

Qolgan/BLOCKER: Docker daemonni ishga tushirib fresh Supabase replay, amaldagi pgTAP/Edge acceptance va yangi real MFA/JIT lifecycle/concurrency testlarini bajarish; private SECDEF owner/auth.sessions privileges ham real muhitda tekshiriladi. Keyin owner tasdiqlagan scope’da JIT/MFA UI va legacy ownership review. G1-06 qolgan realtime, G1-07 umumiy audit/redaction/KPI alohida. R-029 Partial — local only; G1 gate/production readiness da’vo qilinmaydi. Rollout faqat keyingi owner ruxsati bilan: backup/replay -> ownership migration -> JIT migration -> backend -> smoke. Rollback maxfiy data grantlarini qayta ochmasligi kerak. Birinchi keyingi action: lokal Docker/Supabase imkonini tiklab real integration acceptance. Main@36eb487; avvalgi dirty o‘zgarishlar saqlandi.

Files: supabase/functions/server/{index.ts,services/platform-access{,.test}.ts,routes/support-access.ts}; supabase/migrations/20261229010000_platform_jit_support_access.sql; scripts/test-resource-authorization.mjs; supabase/tests/integration/edge_tenant_authorization.test.mjs; .github/workflows/ci.yml; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE,JIT_SUPPORT_ACCESS}.md + English/Russian/日本語.


## 2026-12-29 — G1-02/G1-03 — HR va resurslar uchun lokal scope

Owner HR profili, hujjatlar va tasklar uchun lokal permission tuzatish/test/docsni tasdiqladi; push/deploy tasdiqlanmadi. Oldin faol tenant a’zosi boshqa xodimning maxfiy profilini, barcha task/documentlarni o‘qishi yoki o‘zgartirishi mumkin edi. Yangi resource-access policy va resource-authorization middleware haqiqiy faol DB membership/rol/bo‘limni ishlatadi; global platform admin context grant emas. HR/leader/company_admin va self profilni o‘qiydi; manager/department_head faqat shu bo‘limning ish maydonlarini oladi, salary/passport/JSHSHIR/contact/notes/emergency maydonlari chiqarilmaydi. Boshqa employee/accounting faqat self. Profil yozish HR/owner uchun, self yoki protected leadership/platform targetiga emas; authorization departmentini faqat leader/company_admin o‘zgartiradi.

Task: owner yoki tenant owner boshqaradi, department manager o‘z bo‘limini boshqaradi; assignee faqat o‘qish/status/acknowledge, boshqa maydon yoki delete yo‘q. Assignee faol shu-tenant membershipdan tekshiriladi; nom/bo‘lim serverdan olinadi. Hujjat: owner/tenant owner boshqaradi; explicit department visibility bo‘lsa department manager boshqarishi mumkin; assigned/shared yoki shu bo‘lim a’zosi faqat read/export. Barcha list/detail/search/export/polish/update/delete, task/document dashboard/analytics queries DB ichida scope oladi. ACL o‘zgarishi owner/tenant ownerga cheklangan; metadata.owner faqat label, binary/owner/ACL metadata injection rad etiladi. Shared recipient grantlari ham delegation bilan tekshiriladi; HR/accountingga avtomatik tenant-wide task/doc permission berilmaydi.

20261229000000_resource_ownership_authorization.sql: tasks owner_id/department/row_version; documents owner_id/department/assignee_id/shared_with/visibility. Legacy ownerlar NULL qoladi: doc_generated.user_id exportda almashgani sabab creation provenance emas. Taxminiy owner backfill yo‘q; legacy documentlar owner reviewgacha oddiy userga yopiq. Task SELECT restrictive RLS owner/assignee/department manager scope bilan, browser HR/doc/chunk/generated direct privileges yopiq, service access saqlangan. Profile department va user_tenants.department trigger orqali bitta tranzaksiyada sinxron. Metadata label hech qachon ACL manbasi emas. Task date transporti due_date/dueDate bilan moslashtirildi; role/status CAS bilan oldingi member-management slice saqlandi.

Verification: Deno 2.1.14 new policy/HTTP tests 34/34 PASS; full CI backend list 170/170 PASS; targeted CI fmt/check/lint PASS. Node 22.18.0 + pinned temporary PGlite 0.3.14/PostgreSQL 17.5: focused schema/migration/RLS 18/18 PASS (pgcrypto extension declaration omitted only in fixture; built-in UUID used). Full index deno check FAILED: 15 pre-existing logging/risk errors remain; pre-change snapshot had 21, diagnostic comparison found no new error groups. Docker info failed (daemon socket unavailable); full Supabase replay/pgTAP/PostgREST/browser/live checks NOT RUN. No real user/Auth/email/provider operations; no commit/push/deploy.

Qolgan: real local Supabase fresh replay va 21-case pgTAP/real Auth acceptance (Docker daemon ishlamayapti), PostgREST embedded search va browser acceptance; legacy ownershipni owner bilan review qilish. G1-04 JIT, G1-06 qolgan Inbox/reconnect/revoke/payload, G1-07 audit/redaction va real KPI correction alohida. Rolloutdan oldin migration -> backend tartibi, backup va owner tasdig‘i zarur; hozir remote migration/secret/env o‘zgarmadi. Birinchi keyingi action: lokal Supabase imkonini tiklab integration acceptance qilish; bu bo‘lmasa G1-04 design bilan davom etish.

Files: supabase/functions/server/{index.ts,middleware/resource-authorization.ts,services/resource-access{,.test}.ts}; supabase/migrations/20261229000000_resource_ownership_authorization.sql; supabase/tests/database/realtime_tenant_isolation.test.sql; scripts/test-resource-authorization.mjs; .github/workflows/ci.yml; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE}.md and EN/RU/JA equivalents. Branch main@36eb487; existing local changes preserved. No frontend/product phase/production capability change claimed.

## 2026-12-29 — G1-01/G1-05 lokal permission hardening

Owner faqat G1-01/G1-05 lokal tuzatish, test va hujjatlarni tasdiqladi. Oldin reset target tenant a’zoligini tekshirmasdi, HR esa leader rolini bera olardi. `member-management.ts` endi callerning haqiqiy faol tenant assignmentini DBdan o‘qiydi; global super-admin context vakolat bermaydi. HR faqat employee; leader/company_admin faqat HR/accounting/accountant/department_head/manager/employee rollarini boshqaradi. Self, owner/platform/unknown role va blocked/terminated targetlar rad etiladi. Role update targetning tekshirilgan role/statusiga CAS qo‘llaydi va parallel o‘zgarishda 409 qaytaradi. Xodim yaratish/invite ham shu grant ceiling bilan Auth chaqiruvidan oldin cheklanadi.

Resetning link/set rejimlari targetning shu tenantga a’zoligini va boshqarish vakolatini talab qiladi. Boshqa tenant assignmenti bor akkaunt (hatto blocked assignment) global credential ta’siri sabab rad etiladi. Reset redirect faqat server APP_URLdan olinadi; request Origin ishlatilmaydi. Set rejimida 12+ belgili string talab qilinadi; raw DB/Auth xatolari clientga qaytmaydi. Parol, token yoki email qiymatlari hujjatga yozilmagan.

Verification (local, Deno 2.1.14): member-management 25/25 PASS; complete CI backend list 136/136 PASS; CI backend fmt/check/lint PASS; server/index.ts TypeScript syntax PASS; git diff --check PASS. Adapters were synthetic/in-memory: no real Auth/DB/email operation. Initial conflict test failed due to shared fixture references; corrected snapshot-copy fixture and final targeted/full runs passed. No frontend/dependency/schema migration changes; frontend build/browser/live smoke not run. No commit, push, remote CI or deployment.

G1-02/03 maxfiy HR/document/task action va field scope, G1-04 JIT/platform ajratilishi, G1-06 Realtime hamda G1-07 actor/redaction/privileged audit qoladi. Birinchi keyingi ish — G1-02/03 acceptance matritsasini tayyorlash. Real non-production Auth/DB integration, credential o‘zgarishiga parallel membership/grant/revocation uchun transactional policy va rollout alohida qoladi. R-029 faqat lokal hardening slice sifatida Partial; to‘liq permission/JIT capability yakunlanmagan.

Files: supabase/functions/server/index.ts; supabase/functions/server/services/member-management{,.test}.ts; .github/workflows/ci.yml; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE}.md and English/Russian/日本語 equivalents. Branch main, baseline 36eb487; pre-existing local changes retained.

## 2026-12-29 — Lokal/GitHub sinxronlash va navbatdagi ishlar

Lokal `main` `e166f8f`dan GitHub `36eb487`ga fast-forward qilindi: 3 commit, 49 fayl (PR #13 dependency security, #12 README, #14 Business OS). Commit farqi 0/0. Avvalgi 8 tracked hujjat o‘zgarishi tashqi backupda saqlandi va qayta birlashtirildi; 15 untracked path o‘z joyida qoldi. Sentyabrdagi diagramma eski kod baseline’i, yangi target arxitektura emas.

Node 22.18.0: typecheck PASS; frontend 28/28 files, 127/127 tests PASS with CI synthetic environment. Initial run without VITE variables: 12 suites blocked, 63 tests passed; CI placeholders resolved this. DocEditModal ref warning remains. npm ci --ignore-scripts: 704 packages; installer used Node 21.4.0 and warned about engines; verification explicitly used Node 22. Full install audit: 26 (1 low/11 moderate/10 high/4 critical); separate production-only audit: 0 total. Dev dependency triage remains separate scope. Exact remote HEAD CI 52159930432 success. No new build/deploy/live smoke or DB changes.

Birinchi keyingi ish G1: endpoint/rol/object/field/RLS/Storage/Realtime/AI permission hamda KPI manbalari inventari, threat model va negative-test rejasi. Keyin G2 Finance A/ERP B mutaxassis bilan design; G3 role workspace/native workflow/editor/landing; G4 API/DB/event/rollback va coding approval. Delivery ketma-ketligi: security/data truth → Finance A → native workplace → verified reports/decisions/landing → ERP B. Telegram activation bekor; retirement native replacement tasdiqlangach alohida ruxsat bilan.

Files: docs/DEVLOG.md, docs/STATUS.md, docs/PLAN.md and English/Russian/日本語 equivalents. Local baseline: main@36eb487; closeout remains uncommitted. Backup path retained in local .git/sync-backup-path.

## 2026-12-28 — Business OS documentation handoff

Owner target qarori — runtime o‘zgarmagan. Telegram rollout/secret setup va sales bot bekor; native replacement/decommission Planned (R-031). Yangi finance, payroll, workplace, JIT access va UX 3.0 Planned. Mavjud MVP imkoniyatlari va oxirgi runtime dalillari quyida tarixiy snapshot. PR #13 va #12 main'ga merge qilingan; CI run 47384709017 (D2 merge) success, PR #12 final CI 47385010795 success. Current base efa8c28d197b2628f0035a0efdda47f7d88ae136. Yangi build/deploy/live smoke yo‘q. Oldingi secret/provider va HR 501 holatlari qayta verifikatsiya qilinmagan. Eng yaqin ish: G1 permission/data-truth detailed design; faqat owner approvaldan keyin P0 coding.

50–200 xodimli SMB uchun AI-native Business OS va Digital Workplace. Barcha xodimlar kundalik ishini role-based workspace ichida bajaradi. Telegram bot/kanal/guruh/webhook/API/connector to‘liq targetdan chiqarilgan. Native Messenger, Inbox, bildirishnoma, AI Concierge, Tasks, Approvals, Docs va Reports uning biznes vazifalarini qoplaydi. Boshqa zarur business data connectorlar alohida review bilan qolishi mumkin.

Finance A: haqiqiy ichki moliya, kirim/chiqim, hisoblar, qarzdorlik, budget/reconciliation, accounting integratsiyasi. Finance B: ERP ledger, payroll va mamlakatga xos soliq. SaaS billing alohida. Moliyaviy KPI faqat ishonchli manbadan; data yo‘q bo‘lsa not_available. AI COO/CFO dalilli taklif beradi; sensitive harakatlar inson tasdig‘i bilan.

Super Admin platformani to‘liq boshqaradi, lekin maxfiy tenant ma’lumotlariga faqat tasdiqlangan, auditlangan, vaqt/scope-cheklangan JIT ruxsat va MFA orqali (default read-only). Sub Admin delegatsiya qilingan vakolat; teng emas. Company Owner o‘z kompaniyasi; HR ruxsatli employee/case; Accountant moliya/payroll; Department Head o‘z bo‘limi; Employee self/assigned/shared; optional Sales/Auditor va actor-delegated AI. API/DB/storage/realtime action/object/field policy default-deny.

Role-based workspaces: native docs/editor, safe spreadsheet, report builder, collaboration/calendar/workflow/approvals, CRM va AI. Landing UX 3.0: interaktiv business command center va role demo (synthetic), truthful available/planned, native onboarding, UZ/RU/EN/JA, responsive/accessibility; Telegram CTA yo‘q. Word/Excel clone emas. Maqsadli dizayn, implementatsiya emas.

[BUSINESS_OS_DESIGN.md](BUSINESS_OS_DESIGN.md) · [ADR-001](adr/ADR-001-native-workplace.md) · [ADR-002](adr/ADR-002-privileged-access.md) · [ADR-003](adr/ADR-003-finance-erp.md)

- Documentation-only: README, AGENTS, docs index, UZ/EN/RU/JA SPEC, REQUIREMENTS, PLAN, ROADMAP, ARCHITECTURE, STATUS, DEVLOG, CONNECTIONS, CLAUDE, FIRST_PUSH (historical retained); canonical BUSINESS_OS_DESIGN and 3 ADRs. No file deletion; old DEVLOG entries append-only. No application tests, deployment or new runtime checks executed. GitHub doc diff/link checks and PR evidence are checked separately. First next action: owner reviews PR, then G1 design only.

## 2026-12-05 — D2 dependency security remediation candidate (PR #13)

- Owner-approved security batch. D1 PR #12 CI `47382904774` production dependency audit FAIL: advisory paths `react-router` and `ws`, while Deno/frontend tests and typecheck passed. Historical `main` was `e166f8fc639f7ef4e57baeac4e95d0cc49b13766`.
- Only `react-router-dom/react-router` `7.18.2 → 7.18.5` and transitive `ws` `8.21.1 → 8.23.0` updated using published integrity SHA-512 from public npm lockfiles. `@supabase/realtime-js` accepted range remains `^8.18.2`. No other dependency upgrades, audit exceptions, workflow modifications, deletion or deployment.
- Verification so far: dependency graph and Git diff scope checked; local npm registry resolution blocked (EAI_AGAIN). **PR CI run `47383813101` SUCCESS on `e9e2dc1`: Deno 111/111, frontend 28 files/127 tests, deployment-env 14/14, npm ci/typecheck, production audit 0 high/critical, 3701-module build, bundle/hosting security PASS.** Final documentation-only HEAD CI remains to be checked; merge not authorized. No live smoke/deploy.
- Files: `frontend/package.json`, `frontend/package-lock.json`, 4-language `docs/DEVLOG/STATUS` and canonical `docs/PLAN.md`. Product/DB/deployment behavior unchanged. Next: inspect final PR CI, remediate if needed, record actual evidence, owner merge decision.

## 2026-12-05 — D1 README portfolio aniqligi (docs-only)

- README'dagi eskirgan status va local quick-start ichidagi remote deploy komandalar to'g'rilandi. Joriy dalil manbasi `docs/STATUS.md` (2026-08-22 snapshot) bilan capability matrix moslashtirildi.
- UZ/RU/EN/JA status eslatmalari, CI/architecture havolalari va historical-vs-live chegarasi qo'shildi. Repository public, license proprietary ekani tushuntirildi.
- O'zgargan fayllar: `README.md`, to'rt tildagi `docs/*/DEVLOG.md`. Kod, DB, CI, secrets va deployment o'zgarmadi. STATUS/PLAN/REQUIREMENTS/ROADMAP/ARCHITECTURE capability yoki roadmap o'zgarmagani sabab saqlandi.
- Verification: Markdown, linklar, Git diff. Build/live smoke bajarilmadi; PR CI va vizual preview alohida tekshiriladi. Keyingi qadam: review va owner merge qarori.

## 2026-09-07 — Kod dalillariga asoslangan interaktiv arxitektura diagrammasi yaratildi

- Oldingi holatda repo bo'yicha tekshirilgan standalone arxitektura artefakti yo'q edi. Joriy `e166f8fc639f7ef4e57baeac4e95d0cc49b13766` revisionidagi entrypoint, deployment config, auth/tenant middleware, migration, Storage, cache va tashqi provider adapterlari tekshirildi; tasdiqlanmagan bog'lanishlar kiritilmadi.
- Archify architecture specification va interaktiv standalone HTML yaratildi. Diagramma frontend/Netlify delivery, Supabase Edge Functions, Auth/Realtime, PostgreSQL, private Storage, process-local cache'lar, Anthropic/OpenAI/GitHub/Resend/Telegram integratsiyalari, CI va asosiy data flowlarni ko'rsatadi. Queue bo'yicha repo dalili alohida qayd etildi: Redis, pgmq, SQS, BullMQ yoki deployed worker queue konfiguratsiyasi topilmadi; PostgreSQL quota lease message queue sifatida ko'rsatilmadi.
- Showcase validation 9/9 PASS, composition 0 error/0 warning. Final specification SHA-256 `e1369b8b049172e6a5ec601b01a9a6e2a2a8f28f06cf38d7220ed6d50e6d72bc`, HTML SHA-256 `2f6e95181668979e01c0b428cf810e234f7c64210c32b842bf344c68ce1452c0`; repository evidence 34 reference. Chrome visual-check 1440×900, 1600×1000, 1920×1080 va 2048×1320 light hamda endpoint dark capture'larda overflow 0 va readability PASS. Light/dark screenshotlar perceptual ko'rikdan o'tdi; correction round 1.

Qolgan ish/blok: runtime yoki product capability o'zgarmadi; mavjud P1/P2 backlog saqlanadi. Keyingi sessiya birinchi actioni `docs/PLAN.md`dagi P1 `ANTHROPIC_API_KEY` staging smoke blokidan davom etish.

Fayllar: `docs/ai-business-concierge-architecture.{architecture.json,html}`, `docs/ai-business-concierge-architecture.visual-check.{json,html,1440x900.light.png,1440x900.dark.png,2048x1320.light.png,2048x1320.dark.png}`, 4-tilli `DEVLOG/STATUS`.

## 2026-08-22 — Telegram webhook rollout secret-safe va transactional qilindi

- Production `telegram-bot` v15 fail-closed `503` holatida edi: remote projectda `TELEGRAM_BOT_TOKEN` nomi bor, ammo lokal xavfsiz token access va `TELEGRAM_WEBHOOK_SECRET` yo'q. Yangi operatsion helper exact Supabase project/HTTPS endpointni tekshiradi, mavjud secretni tasodifan rotate qilishni rad etadi, 96-belgili random secret yaratadi va uni process argumenti yoki logga chiqarmasdan `0600` temp env-file orqali o'rnatadi.
- Helper Supabase secret set va Telegram `setWebhook`ni bitta oqimga yig'di: Telegram commitdan oldin xato bo'lsa yangi secret unset qilinib oldingi fail-closed state tiklanadi; successdan keyin `getWebhookInfo` exact URL, health `200` va secretsiz POST `401` bilan tekshiriladi. Token/secret barcha error matnlaridan redacted. Rasmiy Telegram `secret_token` charset/length contracti bilan solishtirildi.
- Yangi contract 6/6, Telegram guard bilan 10/10 va HR bilan targeted Deno 111/111 PASS; format/check/lint green. Final `67381df` main; GitHub CI `32555376998` 53sda Deno 111/111, frontend 28/28 fayl/127/127 test, deploy-env 14/14, audit 0 high/critical, 3,701-module build va 10-file security bilan green. Netlify skip; hech qanday secret o'qilmadi/o'rnatilmadi, runtime o'zgarmadi va production POST hali `503`.

Qolgan ish: `TELEGRAM_BOT_TOKEN`ni BotFather/password managerdan lokal sessiyaga xavfsiz berib helperni bir marta bajarish, keyin `/start`, locale, AI, rate-limit va feedback smoke. `ANTHROPIC_API_KEY` staging bloklari alohida qoladi.

Fayllar: `.github/workflows/ci.yml`, `scripts/telegram-webhook-rollout{,.test}.ts`, 4-tilli `DEVLOG/STATUS/PLAN/CONNECTIONS/REQUIREMENTS`.

## 2026-08-22 — HR provider failure typed `AI_UNAVAILABLE` bilan yopildi

- Provider contract/accounting/config failure endi raw detailni yashirgan localized `AI_UNAVAILABLE` envelope'iga normalize qilinadi; application uni HTTP `503`ga map qiladi va accepted quota lease cleanup'i saqlanadi. Backend type/schema hamda frontend UZ/RU/EN/JA fallback copy bir contractga keldi.
- Orchestrator 9/9, application 9/9, HR backend 101/101 va Telegram bilan Deno 105/105 PASS; frontend typecheck green. `f184434` main; GitHub CI `32554684769` 1m08sda Deno 105/105, frontend 28/28 fayl/127/127 test va barcha quality/build/security gate'lari bilan green. Netlify skip; runtime, live provider va `501` o'zgarmadi.

Qolgan ish: `ANTHROPIC_API_KEY` kelgach authenticated staging live smoke, keyin explicit route activation/full-flow va `501` removal.

Fayllar: frontend `i18n.ts`, HR `types/schema/index/application` va testlari, 4-tilli loyiha hujjatlari.

## 2026-08-22 — HR global 30 soniyalik analysis deadline qotirildi

- Application executionga maximum 30,000 ms global response deadline qo'shildi. Quota/analyzer oqimi deadline'dan oshsa public result typed `TIMEOUT` va HTTP `504` bo'ladi; configurable test timeout ham 1–30,000 ms oralig'ida fail-safe clamp qilinadi. Bu frontend 40s transport timeoutidan oldin deterministic backend envelope qaytaradi.
- Deadline boshlangan provider promise'ni tashlab yubormaydi: completed response background'da accountingdan o'tadi va quota lifecycle `finally-release`ni bajaradi. Shu bilan tez `504` berish untracked AI cost yoki early lease release yaratmaydi; individual stage timeoutlari va DB 45s expiry qolgan cleanup backstoplaridir.
- Application 8/8, HR backend 99/99 va Telegram bilan Deno 103/103 PASS; format/check/lint green. `11ab6af` `main`ga push qilindi; GitHub CI `32554430334` 1m15sda Deno 103/103, backend quality, frontend 28/28 fayl va 127/127 test, deploy-env 14/14, audit 0 high/critical, 3,701-module build va 10-file security bilan green. Netlify skip; staging/production runtime, live provider va `501` o'zgarmadi.

Qolgan ish: provider/config/accounting failure'ni umumiy `INTERNAL`dan typed `AI_UNAVAILABLE`/`503`ga ajratish va frontend locale copy bilan sinxronlash; key kelgach staging live smoke; keyin route activation.

Fayllar: `supabase/functions/server/services/hr-candidate/application{,.test}.ts` va 4-tilli loyiha hujjatlari.

## 2026-08-22 — HR application execution boundary keydan mustaqil yakunlandi

- Yangi `application.ts` canonical tenant/user/role context, pre-provider request validation, request-scoped provider composition, persistent quota reserve/execute/finally-release va analyzer'ni bitta application boundaryda yig'di. Bitta ULID public result, provider cache va atomic usage accountingda aynan bir xil ishlatiladi; role/input denial composition va quota'dan oldin, missing provider config esa quota counterini sarflamasdan fail-closed bo'ladi.
- Application natijasi HTTP status va typed `CandidateAnalysisResult`ni ajratadi: role `403`, invalid input `400`, minute/day/concurrency denial `429`, quota infrastructure `503`, GitHub `502`, timeout `504`; raw DB/provider detail public envelope'ga chiqmaydi. Accepted execution success yoki analyzer error qaytarsa ham mavjud quota lifecycle cleanup'i saqlanadi. Canonical HTTP route ataylab ulanmagan va `501` qolgan.
- Application 7/7, HR backend 98/98 va Telegram bilan Deno 102/102 PASS; format/check/lint green. `eac2a3d` `main`ga push qilindi; GitHub CI `32554187835` 1m14sda Deno 102/102, backend quality, frontend 28/28 fayl va 127/127 test, deploy-env 14/14, audit 0 high/critical, 3,701-module build va 10-file security bilan green. Netlify skip; staging/production DB/Edge va live provider o'zgarmadi.

Qolgan ish: documented 30 soniyalik global analysis deadline'ni sequential provider stage budgetlari ustidan enforce qilish; key kelgach staging live smoke; keyin explicit route activation/full-flow va `501` removal.

Fayllar: `.github/workflows/ci.yml`, `supabase/functions/server/services/hr-candidate/application{,.test}.ts` va 4-tilli loyiha hujjatlari.

## 2026-08-22 — HR server provider composition va accounting binding yakunlandi

- Yangi `provider-composition.ts` server-only key, service-role client va canonical tenant/user/request contextini injectable provider stagesga bog'laydi. Cache scope tenant+request+stage bo'yicha ajratiladi; completed response metadata'si strict output parse'dan oldin mavjud atomic `record_hr_candidate_ai_usage` RPC closure'iga beriladi. CV matni va API key accounting argumentlariga kirmaydi.
- Tenant/user UUID, request ULID va service client's `rpc` capability providerga murojaatdan oldin fail-closed tekshiriladi; missing key ham bir xil safe `PROVIDER_CONFIGURATION_UNAVAILABLE` xatosini beradi. `HrUsageContext` validatsiyasi accounting adapter bilan shared bo'ldi, shu sabab malformed tenant ID endi DBga ham yetmaydi. Accounting unavailable bo'lsa untracked provider output qaytarilmaydi.
- Composition 3/3, HR backend 91/91 va Telegram bilan Deno 95/95 PASS; format/check/lint green. `2e4db5c` `main`ga push qilindi; GitHub CI `32553827974` 1m06sda Deno 95/95, backend quality, frontend 28/28 fayl va 127/127 test, deploy-env 14/14, audit 0 high/critical, 3,701-module build va 10-file security bilan green. Netlify skip; staging/production DB/Edge, live provider va `501` o'zgarmadi.

Qolgan ish: quota lifecycle, provider composition va analyzer'ni bitta key-independent application execution boundaryda yig'ish; key kelgach staging live smoke; keyin canonical route/full-flow activation va `501` removal.

Fayllar: `.github/workflows/ci.yml`, `supabase/functions/server/services/hr-candidate/{provider-composition{,.test},provider-stages,usage-accounting{,.test}}.ts` va 4-tilli loyiha hujjatlari.

## 2026-08-22 — HR raw CV in-memory provider orchestration seam yakunlandi

- `cv-parser.ts` endi backward-compatible `parseCv()` bilan birga explicit `parseCvForAnalysis()` seam beradi. Public `CvSignals` va 16,000 belgigacha bounded, NFKC-normalized, injection-tokenlari redacted `semanticText` ajratilgan; matn signal/resultga qo'shilmaydi, log/persistence yo'q, failed yoki scanned CV'da private field umuman qaytmaydi.
- Orchestrator injectable provider stages berilganda semantic CV -> local evidence merge -> deterministic baseline scoring -> provider refinement/finalize -> deterministic baseline report -> provider narrative/finalize tartibini bajaradi. Semantic matn faqat `structureCv` argumenti sifatida yashaydi; final JSON envelope faqat merged bounded signalsni saqlaydi. Provider stages yo'q default oqim oldingi deterministic xulqni saqlaydi; semantic input invariant buzilsa provider chaqirilmasdan fail-closed bo'ladi.
- Parser 10/10, orchestrator 8/8, HR backend 88/88 va Telegram bilan Deno 92/92 PASS; o'zgargan 4 fayl format/check/lintdan o'tdi. `116c833` `main`ga push qilindi; GitHub CI `32553502762` 1m15sda Deno 92/92, backend quality, frontend 28/28 fayl va 127/127 test, deploy-env 14/14, audit 0 high/critical, 3,701-module build va 10-file security bilan green. Netlify skip; staging/production DB/Edge, live provider va `501` o'zgarmadi.

Qolgan ish: server composition rootda server-only key, tenant/request cache scope va atomic accounting closure'ni provider stagesga bog'laydigan factory; key kelgach real staging smoke; keyin quota lifecycle bilan active route/full-flow va `501` removal.

Fayllar: `supabase/functions/server/services/hr-candidate/{cv-parser,index}{,.test}.ts` va 4-tilli `DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE/HR_CANDIDATE_ANALYSIS`.

## 2026-08-22 — HR provider-stage pipeline mock bilan end-to-end tayyorlandi

- Yangi `provider-stages.ts` CV semantic, scoring refinement va report narrative uchun prompt -> LLM Router -> metadata-only accounting -> strict validation oqimini bitta injectable boundaryga yig'di. Module secret yoki DB clientni o'zi o'qimaydi; composition root server-only key, tenant cache scope va accounting closure'ni beradi. Default router faqat real invocation paytida dynamic yuklanadi.
- Model/budget policy qotirildi: CV `simple/Haiku`, scoring `fast=simple/Haiku` yoki `deep=analysis/Sonnet`, report `document/Sonnet`; tegishli max output 1,200/1,800/2,400 token va 10/12/14 soniya timeout. Cache scope tenant+stage bo'yicha ajratiladi; missing key/scope providerga yetmasdan safe config error beradi.
- Merge policy local evidence'ni saqlaydi: canonical local skill/language provider variantidan oldin turadi, semantic role/education parse'ni complete qiladi; refined categorylardan overall/grade deterministik qayta hisoblanadi, local conservative flags yo'qolmaydi; hiring recommendation providerga berilmaydi va deterministic qoladi.
- Provider-stage 8/8, HR backend 84/84 va Telegram bilan Deno 88/88 PASS. `deadcdc` `main`ga push qilindi; GitHub CI `32553032864` 1m18sda Deno 88/88, backend quality, frontend 28/28 fayl va 127/127 test, deploy-env 14/14, audit 0 high/critical, 3,701-module build va 10-file security bilan green. Netlify skip; live provider, staging/production DB/Edge va `501` o'zgarmadi.

Qolgan ish: raw sanitized CV semantic inputini orchestrator contextida in-memory uzatish, server composition rootda key/accounting closure bilan stage pipeline'ni ulash va real staging smoke. Key yo'qligida route `501` saqlanadi.

Fayllar: `.github/workflows/ci.yml`, `supabase/functions/server/services/hr-candidate/provider-stages{,.test}.ts` va 4-tilli `DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE/HR_CANDIDATE_ANALYSIS`.

## 2026-08-22 — HR provider prompt contractlari injection/biasga qarshi qotirildi

- `prompts.ts`dagi uchta skeleton/TODO production contractga almashtirildi. CV semantic, scoring va report system promptlari exact JSON/key/enum/string/array/date/category limitlarini runtime validatorlar bilan teng belgilaydi; missing evidence taxmin qilinmaydi, private work va protected traitlar scoring/reportga ta'sir qilmaydi.
- User-controlled CV/JD/signal qiymatlari system instructionga interpolatsiya qilinmaydi. Ular NFKC+boundsdan o'tib, `<`/`>`/`&` va Unicode separatorlari escaped JSON data blockka yoziladi; CV 16k, JD 5k va serialized provider data 96 KiB bilan fail-closed. Embedded delimiter/instruction data sifatida qoladi.
- Scoring/report evidence projectioni minimallashtirildi: username, profile URL, CV filename, company/institution nomi, repo URL/description va follower/following providerga uzatilmaydi; technical repo/role/date/skill/status signallari saqlanadi. Role-fit/JD presence explicit flag bilan yuboriladi.
- Yangi prompt contract 6/6, HR backend 76/76 va Telegram bilan Deno 80/80 PASS. `d07577f` `main`ga push qilindi; GitHub CI `32552683005` 1m11sda Deno 80/80, backend quality, frontend 28/28 fayl va 127/127 test, deploy-env 14/14, audit 0 high/critical, 3,701-module build va 10-file security bilan green. Netlify ataylab skip qilindi; live provider, staging/production DB/Edge va `501` o'zgarmadi.

Qolgan ish: key kelgach real Haiku/Sonnet calllarni tayyor prompt -> account-before-validation -> strict output pipeline'iga ulash va authenticated staging full-flowdan keyin canonical route'ni yoqish.

Fayllar: `.github/workflows/ci.yml`, `supabase/functions/server/services/hr-candidate/prompts{,.test}.ts` va 4-tilli `DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE/HR_CANDIDATE_ANALYSIS`.

## 2026-08-22 — HR quota lease lifecycle keydan mustaqil yakunlandi

- Persistent quota reserve/release adapterlari endi bitta `executeWithHrCandidateQuota` lifecycle boundary orqali bog'landi. Reservation denialda analysis va release umuman boshlanmaydi; lease olingach success, provider rejection yoki timeout-shaped xatoda release aynan bir marta `finally`da chaqiriladi.
- Cleanup `false` yoki throw bo'lsa asl analysis success/errori bosilmaydi; PostgreSQLdagi 45 soniyalik bounded expiry orphan lease'ni yakuniy himoya sifatida tozalaydi. Minute/day counter accepted request uchun saqlanadi, faqat concurrency lease release qilinadi. Route hali aktiv emas va production `501` saqlandi.
- Yangi lifecycle regressionlari 5/5, quota jami 12/12, HR backend 70/70 va Telegram bilan Deno 74/74 PASS. `8b11515` `main`ga push qilindi; GitHub CI `32552288887` 58 soniyada Deno 74/74, backend quality, frontend 28/28 fayl va 127/127 test, deploy-env 14/14, audit 0 high/critical, 3,701-module build va 10-file security bilan green. Netlify `[skip netlify]` bilan ataylab skip qilindi; staging/production DB va Edge o'zgarmadi.

Qolgan ish: `ANTHROPIC_API_KEY` kelgach real semantic/scoring/report LLM chaqiruvlarini tayyor strict-output/accounting contractiga ulash; authenticated staging full-flow green bo'lgach lifecycle boundaryni canonical HTTP routega ulab `501`ni olib tashlash.

Fayllar: `supabase/functions/server/services/hr-candidate/quota{,.test}.ts` va 4-tilli `DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE/HR_CANDIDATE_ANALYSIS`.

## 2026-08-22 — HR provider output kontrakti va report schema edge-case'i qotirildi

- `ANTHROPIC_API_KEY`ni kutmasdan real provider chaqiruvining atrofidagi xavfsizlik chegarasi tayyorlandi. Yangi `provider-contract.ts` CV semantic, scoring refinement va report narrative javoblarini faqat exact JSON yoki exact `json` fence sifatida qabul qiladi; root/nested exact-key, Unicode/string/array/numeric/date, role-fit va interview-category coverage limitlarini fail-closed tekshiradi. Raw output yoki private CV qiymati xato envelope/logga chiqarilmaydi.
- Yakunlangan provider receipt'i output parsing/validatsiyasidan **oldin** atomic usage adapteriga beriladi. Invalid provider output ham token/cost sifatida hisoblanadi; accounting unavailable/throw bo'lsa untracked AI output qaytarilmaydi. Providerning o'zi javob bermasa usage receipt yaratilmaydi. Bu contract real Haiku/Sonnet invocation ulanadigan tayyor boundary; key bo'lmagani uchun live provider call bajarilmadi va route `501`ligicha qoldi.
- Deterministik reportdagi schema nomuvofiqligi yopildi: barcha kategoriya/repo ballari 70dan past bo'lganda `strengths: []` endi chiqmaydi. Eng yuqori mavjud signal “strong evidence” deb talqin qilinmasdan factual fallback sifatida beriladi; interview question/expected-signal boundlari schema bilan 400 belgiga tenglashtirildi.
- Deno 2.1.14da yangi provider contract 8/8, report 6/6 va Telegram bilan to'liq targeted backend 69/69 PASS; o'zgargan fayllar format/check/lintdan o'tdi. Frontend Node 22 typecheck lokal filesystem I/O uyqusida qolib, failure bermasdan bekor qilindi. Asosiy `a904632` va raw-output accounting type chegarasini yopgan follow-up `550ca8b` `main`ga push qilindi; final authoritative GitHub CI `32552046675` 1m15sda Deno 69/69, backend quality, frontend 28/28 fayl va 127/127 test, deploy-env 14/14, audit 0 high/critical, 3,701-module build va 10-file security bilan green. Production/staging DB, Edge va Netlify o'zgarmadi; Netlify `[skip netlify]` bilan ataylab skip qilindi.

Qolgan ish: key kelgach LLM Routerdagi real CV/scoring/report chaqiruvlarini shu account-before-validation contractiga ulash. Undan keyin quota lease'ni `finally`da release qilish, active route/full-flow smoke'ni green qilish va `501`ni olib tashlash.

Fayllar: `.github/workflows/ci.yml`, `supabase/functions/server/services/hr-candidate/provider-contract{,.test}.ts`, `report-generator{,.test}.ts` va 4-tilli `DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE/HR_CANDIDATE_ANALYSIS`.

## 2026-08-22 — HR deterministik scoring va evidence-linked report qatlamlari yakunlandi

- `ANTHROPIC_API_KEY`ni kutmasdan candidate scoring/reportning provider-independent domain qismi implementatsiya qilindi. Oldingi scorer barcha kategoriyaga `0`, report generator esa bo'sh array va summary qaytarardi.
- Scorer hujjatlashtirilgan 6 kategoriya rubrikasini 0–100 oralig'ida hisoblaydi, JD bo'lmasa `role_fit=null`, texnologiya talabi aniqlanmasa neytral lexical baseline qo'llaydi. Weighted overall va grade invalid/unbounded qiymatlarni fail-closed clamp qiladi. `stack_mismatch`, `experience_gap`, `title_inflation` faqat complete va taqqoslanadigan GitHub dalilida, konservativ severity hamda UZ/JA/EN izoh bilan chiqadi; partial/failed GitHub flag yaratmaydi.
- Report generator UZ/JA/ENda 6 tagacha strength/evidence-gap, 1,500 belgilik summary, har non-null kategoriya va behavioral yo'nalish uchun 6–7 ta evidence-linked savol hamda deterministic hiring recommendation beradi. High-severity flag qarorni aynan bir bucket pasaytiradi; private ish taxmin qilinmaydi. Sonnet semantic refinement, provider accounting call-site va route activation hali key bilan birga qoladi; production `501`, DB va frontend o'zgarmadi.
- `5395da1` scoring commitining GitHub CI run `32547412956`si 1m03sda green. Yakuniy `b222cf9` report commitining CI run `32547588906`si 1m06sda Deno 60/60, backend quality, frontend 127/127, deploy-env 14/14, audit 0 high/critical, 3,701-module build va 10-file security bilan green. Runtime frontend o'zgarmagani uchun Netlify ataylab skip qilindi.

Qolgan ish: `ANTHROPIC_API_KEY` kelgach semantic CV structuring va Sonnet scoring/report refinementini validated structured output bilan ulash, har provider javobini atomic usage RPCda hisoblash, quota lease'ni `finally`da release qilish va full-flow green bo'lgach `501`ni olib tashlash.

Fayllar: `.github/workflows/ci.yml`, `supabase/functions/server/services/hr-candidate/{candidate-scorer,report-generator}{,.test}.ts`, `index.ts` va 4-tilli `DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE/HR_CANDIDATE_ANALYSIS`.

## 2026-08-22 — HR provider usage/cost accounting stagingda atomik qotirildi

- `ANTHROPIC_API_KEY`dan mustaqil navbatdagi HR slice bajarildi. Oldin HR orchestratorida usage/cost uchun faqat TODO bor edi; provider bosqichlari token hisobini takror yozishi yoki `usage_tracking` bilan ajralib ketishi mumkin edi.
- `record_hr_candidate_ai_usage` service-role-only PostgreSQL RPCsi `cv_semantic`, `candidate_scoring` va `report_generation` bosqichlari uchun model/complexity/token/cost/cache/latency metadata'sini yozadi. `(tenant, endpoint, request)` unique boundary retryni idempotent qiladi; yangi log va daily token counter bitta tranzaksiyada yangilanadi. Active tenant membership, canonical ULID va qat'iy numeric/cache limitlari fail-closed; prompt, CV va model output yozilmaydi. TypeScript adapter raw DB xatosini logga chiqarmaydi.
- Lokal Deno accounting 4/4 va Telegram bilan targeted backend 51/51, format/check/lint PASS. Staging migration `20260822022702` bilan 40 taga yetdi; transactional remote acceptance first/duplicate/second-stage, 2 log, 240/90 token, $0.002070, exactly-once 330 token, request counter 0 va service/anon/auth grantlarini tekshirdi. Barcha assertionlar green, rollbackdan keyin synthetic user/tenant qoldig'i 0/0. Security advisor yangi error qaytarmadi; oldingi `vector` warningi va server-only RLS INFOlar saqlandi. Production DB/Edge va `501` route o'zgarmadi.
- `36b9553` `main`ga push qilindi; GitHub CI `32546561166` 1m12sda Deno 51/51, backend quality, frontend 127/127, deploy-env 14/14, audit 0 high/critical, 3,701-module build va 10-file security bilan green. Frontend runtime o'zgarmagani uchun Netlify ataylab skip qilindi.

Qolgan ish: key kelgach har bir real LLM javobini output validatsiyasidan oldin shu accounting boundaryga ulash, quota lease'ni `finally`da release qilish va full-flow smoke'dan keyin `501`ni olib tashlash.

Fayllar: `.github/workflows/ci.yml`, `supabase/functions/server/services/hr-candidate/usage-accounting{,.test}.ts`, `supabase/migrations/20260822022702_hr_candidate_usage_accounting.sql`, HR README/index comment va 4-tilli `DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE`.

## 2026-08-22 — HR Candidate frontend upload/state/result boundary yakunlandi

- `ANTHROPIC_API_KEY` kutilayotganda secretsiz frontend slice yakunlandi. Oldingi UI skeletonida client input limitlari, stale request cancellationi, safe transport xatolari, runtime success-envelope tekshiruvi va accessible pending/error/empty holatlari yetishmasdi.
- `/hr/candidates` endi PDF/DOCX 5 MiB, filename 180 va job description 5,000 Unicode-belgi limitlarini submitdan oldin tekshiradi; GitHub/job qiymatlarini normalize qiladi; drag/drop, file summary/remove, locale/depth radio group va disabled state beradi. API tenant/sessionni networkdan oldin tekshiradi, browser multipart boundarysini saqlaydi, 40 soniya timeout/caller cancellation qo'llaydi, HTTP/network xatolarini raw backend matnisiz typed kodlarga map qiladi va to'liq bo'lmagan success payloadni UIga o'tkazmaydi. Hook oldingi requestni abort qiladi, stale response va unmount update'ini bloklaydi, tenant almashganda state'ni reset qiladi.
- Natija workspace'i desktop va mobilda cardless editorial layout, accessible live status/error, empty state hamda mavjud score/summary/questions/GitHub komponentlarini ko'rsatadi. To'rt locale copy shared runtime i18n manbasida sinxronlandi. Backend canonical route ataylab `501 NOT_IMPLEMENTED` bo'lib qoldi; provider, production DB va Edge o'zgarmadi.
- Verifikatsiya: targeted API/form/hook 12/12; full frontend 28/28 fayl va 127/127 test, TypeScript, deploy-env 14/14, production dependency audit high/critical 0, Node 22.18.0 bilan 3,701-module build va 10-file security gate PASS. In-app browserda authenticated desktop 1440×1000 va mobile 390×844 dark, light-theme toggle, required validation va responsive layout tekshirildi; horizontal overflow 0. Browser file chooser automationi ikki urinishda timeout bo'ldi, shu sabab real file selection unit drop/upload testlari bilan qoplandi. Synthetic staging fixture read-back yakunda Auth/identity/membership/tenant `0/0/0/0`; vaqtinchalik PDF va browser tablari tozalandi.
- `f77dd9a` `main`ga push qilindi. GitHub CI `32545770532` 57 soniyada green: frontend 28/28 va 127/127, deploy-env 14/14, audit 0 high/critical, Deno quality, 3,701-module build va 10-file security PASS. Netlify production deploy `6a89065505b5600008dd0385` / build `6a89065505b5600008dd0383` 29 soniyada `ready`, plugin success va 87,145 faylda secret match 0. `/` va `/dashboard/hr/candidates` `200`, CSP mavjud; `index-DipHAHEa.js` bundle production refini 1 marta, staging refini 0 marta va yangi Candidate copy'ni 1 marta saqlaydi.

Qolgan ish: provider kelishidan mustaqil HR usage/cost loggingni yakunlash. `ANTHROPIC_API_KEY` kelgach semantic CV, Sonnet scoring/report, quota release va authenticated full-flow smoke'ni green qilib, keyin `501`ni olib tashlash.

Fayllar: `frontend/src/app/i18n.ts`, `frontend/src/features/hr/{__tests__,candidates}`, `frontend/src/features/hr/candidates/README.md`, repository `README.md`, 4-tilli `DEVLOG/STATUS/PLAN/REQUIREMENTS`.

## 2026-08-22 — HR persistent quota va bounded multipart boundary stagingda yakunlandi

- `ANTHROPIC_API_KEY`ni kutayotgan paytda HR Candidate'ning secretsiz navbatdagi P2 slice'i bajarildi. Oldin tarif policy faqat xotirada edi, `starter/pro/company` DB planlari to'liq map qilinmasdi, concurrency lease yo'q edi va disabled `501` route body'ni `arrayBuffer()` bilan cheksiz bufferlardi.
- `private.hr_candidate_quota_state` va `private.hr_candidate_quota_leases` tenant-scoped jadvallari hamda service-role-only reserve/release RPC'lari qo'shildi. Bitta tenant state row locki parallel requestlarni serialize qiladi; minute/day counter accepted requestni sanaydi, concurrency 45 soniyalik expiring lease bilan boshqariladi, stale lease acquire paytida tozalanadi. `anon`/`authenticated` EXECUTE va `service_role` direct-table access yopiq; user FK covering index bilan advisor qarzi yopildi.
- Multipart adapter Content-Type/boundary, duplicate/unknown field, compressed body, MIME/file/text/locale/depth kontraktlarini tekshiradi. `Content-Length` faqat early reject uchun ishlatiladi; chunked stream ham 5 MiB CV + 64 KiB multipart overhead chegarasida o'qish vaqtida to'xtatiladi. Disabled canonical route bounded drain ishlatadi va valid authorized request uchun `501 NOT_IMPLEMENTED`ni saqlaydi; provider/production Edge deploy qilinmadi.
- Deno targeted backend 47/47 PASS; format 17 fayl, check 12 fayl va lint PASS. Monolit check avvalgi 21 ta logging/Hono/risk type xatosini qaytardi, yangi HR satrlarida xato yo'q. Node 22.23.2 muhitida frontend 26/26 fayl va 117/117 test, type-check, deploy-env 14/14, production audit 0 high/critical, 3,701-module build va 10-file security gate PASS.
- Stagingga migration `20260822010759` va FK index follow-up `20260822011030` qo'llandi; migration soni 39 ga yetdi. Remote pgTAP 22-case tranzaksion runner `ok 22`gacha yetib rollback bilan tugadi; read-back 2/2 private table RLS+FORCE, service reserve/release `true`, anon/auth reserve/release `false`, service direct state SELECT `false`. Advisor yangi unindexed-FK topilmasi fixdan keyin yo'q; faqat yangi, hali workload ko'rmagan ikki index uchun kutilgan `unused_index` INFO qoldi. Production DB/Edge o'zgarmadi. Lokal Docker socket javobsiz bo'lgani uchun fresh local 39-migration replay bu sessiyada BLOCKED; staging PostgreSQL 17.6 dry-run/pgTAP bilan verifikatsiya qilindi.
- `398e46e` `main`ga push qilindi; GitHub CI `32543760806` 1m15sda green: Deno 47/47, format/check/lint, frontend 26/26 fayl va 117/117 test, deploy-env 14/14, audit 0 high/critical, 3,701-module build va 10-file security gate PASS. Runtime frontend o'zgarmagani uchun Netlify ataylab skip qilindi.

Qolgan ish: HR provider usage/cost log va frontend upload/result oqimini secretsiz yakunlash; key kelgach semantic CV/scoring/reportni real provider bilan smoke-test qilish, quota lease'ni route `finally`da release qilish va shundan keyin `501`ni olib tashlash.

Fayllar: `.github/workflows/ci.yml`, `supabase/functions/server/index.ts`, `supabase/functions/server/routes/hr-candidate.ts`, `supabase/functions/server/services/hr-candidate/{request-boundary,request-boundary.test,quota,quota.test,http-adapter,http-adapter.test}.ts`, `supabase/migrations/20260822010759_hr_candidate_quota_reservations.sql`, `supabase/migrations/20260822011030_hr_candidate_quota_user_index.sql`, `supabase/tests/database/hr_candidate_quota.test.sql`, HR frontend README va 4-tilli `DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE/HR_CANDIDATE_ANALYSIS`.

## 2026-08-21 — HR request boundary va orchestrator fail-closed qotirildi

- Key talab qilmaydigan HR Candidate ishida request/orchestrator audit qilindi. Oldin runtime validation TODO edi, fulfilled `parse_status: failed` CV ham scoringga o'tishi mumkin edi, `Promise.race` timeout timerlari successdan keyin tozalanmasdi, request ID base36 shim JSON Schema ULID alifbosiga kafolat bermasdi va schema error response uchun ham `result`ni majburiy qilardi.
- Pure request boundary GitHub profilini normalize qiladi, CV byte/MIME/5 MiB, filename 180, job description 5,000, locale va depth limitlarini provider chaqiruvidan oldin tekshiradi va CV byte'larini defensive copy qiladi. Canonical HR/manager/company_admin/super_admin hamda legacy leader role policy va Free/Tadbirkor/Biznes concurrent/minute/day policylari qo'shildi; main `501` stub tenant authdan keyin role'ni fail-closed tekshiradi. Persistent quota reservation hali ulanmagan.
- Orchestrator dependency injection bilan testlanadigan bo'ldi: GitHub/CV parallel va bounded, GitHub failure `degraded`, failed CV hard error, invalid inputda provider call 0, timeout public envelope, timer cleanup va canonical 26-belgili Crockford ULID. JSON Schema error/success `result`/`error` exclusivitysi va `INVALID_REQUEST`/rate-unavailable/not-implemented kodlari bilan tuzatildi.
- Yangi boundary 5/5, orchestrator 6/6 va schema 1/1, jami HR 30/30; Telegram bilan targeted Deno 34/34 PASS. Format/check/lint, JSON Schema AJV compile va YAML PASS. Full monolit `server/index.ts` check avvaldan mavjud 21 logging/Hono/risk typing xatosini qaytardi; yangi HR satriga tegishli error yo'q. Route `501`, provider/deploy/remote smoke o'zgarmadi.
- `2656e6a` `main`ga push qilindi; GitHub CI `32491296828` 1m9sda green: Deno 34/34, frontend 26/26 fayl va 117/117 test, deploy-env 14/14, audit 0 high/critical, 3,701-modulli build va 10-faylli security gate PASS. Runtime endpointni yoqmaydigan slice bo'lgani uchun Netlify ataylab skip qilindi.

Fayllar: `.github/workflows/ci.yml`, `supabase/functions/server/index.ts`, `supabase/functions/server/services/hr-candidate/{index,index.test,request-boundary,request-boundary.test,schema.test,types}.ts`, `schemas/candidate-analysis.schema.json`, `frontend/src/features/hr/candidates/README.md`, `docs/HR_CANDIDATE_ANALYSIS.md`, 4-tilli `DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE`.

## 2026-08-21 — HR PDF/DOCX CV parserning secretsiz qismi implementatsiya qilindi

- `ANTHROPIC_API_KEY` kutilayotgan paytda HR Candidate'ning key talab qilmaydigan keyingi qismi bajarildi. Oldingi `cv-parser.ts` PDF/DOCX extractor, sana/section parsing va semantic structure uchun faqat TODO/`NOT_IMPLEMENTED` edi.
- Parser endi 5 MiB input, MIME va file magicni tekshiradi; PDFni `pdfjs-dist` bilan 50 sahifa/64,000 raw belgi chegarasida, DOCXni `mammoth` bilan lokal o'qiydi. DOCX preflight ZIP64/encryption/path traversal, 2,048 entry, 16 MiB single-entry, 32 MiB total expanded size va 250× compression ratio limitlarini fail-closed qiladi. Filename basename/control-char bilan sanitizatsiya qilinadi; CV raw matni saqlanmaydi yoki loglanmaydi.
- EN/UZ/RU/JA sana oralig'i va section headinglari, overlapni ikki marta sanamaydigan tajriba yillari, bounded tech-skill/language hintlari deterministik olinadi. Prompt-injection sanitation saqlandi. Haiku semantic role/education structuring ataylab chaqirilmaydi; natija `partial / SEMANTIC_STRUCTURING_PENDING`, scanned/image-only PDF esa fail bo'ladi.
- Deno `v2.1.14`da real `pdf-lib` PDF va `docx` DOCX fixturelari bilan yangi 8/8 test, format/check va umumiy targeted backend 22/22 PASS. Testlar invalid magic, oversize, 51-page PDF, scanned PDF, DOCX expansion bomb, lokal sana/sectionlarni qoplaydi. PDF yo'li native canvasga tayanmaydigan standards polyfill bilan ishlaydi. Route va production `501` o'zgarmadi; deploy/remote smoke bajarilmadi.
- `2526d72` `main`ga push qilindi; GitHub CI `32489478394` 59 soniyada green: Deno 22/22, frontend 26/26 fayl va 117/117 test, deploy-env 14/14, audit 0 high/critical, 3,701-modulli build va 10-faylli security gate PASS. Frontend/runtime route o'zgarmagani uchun Netlify ataylab skip qilindi.

Fayllar: `.github/workflows/ci.yml`, `supabase/functions/server/services/hr-candidate/cv-parser{,.test}.ts`, `frontend/src/features/hr/candidates/README.md`, 4-tilli `DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE`.

## 2026-08-21 — HR GitHub analyzer va cache real implementatsiya qilindi

- `ANTHROPIC_API_KEY` kutilayotgan paytda secret talab qilmaydigan HR Candidate P2 boshlandi. Oldingi `github-analyzer.ts` profilni olsa-da, repo pagination, aggregation, repo sifati va cache TODO edi; URL parser repository pathlarni ham profil deb qabul qilardi.
- Public REST adapter exact profil inputini tekshiradi, profil va birinchi repo sahifasini parallel oladi, paginationni 3×100 bilan cheklaydi, har requestga 3 soniya va butun analysisga 5.5 soniya timeout hamda 2 MiB response limiti qo'yadi. Top 6 repo tree'lari parallel tekshirilib README/test/CI, til/stars/activity proxy va quality aggregate qilinadi; qisman provider javobi `partial` bo'lib qoladi. Case-insensitive 10 daqiqalik, 250-entry process cache stampede'ni birlashtiradi va defensive copy qaytaradi; cache authorization yoki source of truth emas.
- Deno format/check va 10/10 deterministic test PASS, jumladan unsafe provider URL rad etilishi; real public `octocat` smoke `complete`, 8 public repo, 6 sampled repo va 2 til aggregate'ini qaytardi. Route, CV parser, scoring/report, auth/rate-limit va production `501` ataylab o'zgarmadi. CI targeted Deno gate endi Telegram 4 test bilan birga HR 10 testni ham ishlatadi.
- Supabase organization read-back `free`; joriy Supabase hujjatida Leaked Password Protection faqat Pro+ ekanligi tasdiqlandi. Production/staging Auth config o'zgarmadi; PLAN'dagi vazifa paid-upgrade blocker sifatida qayta belgilandi.
- `8496aae` `main`ga push qilindi; GitHub CI `32487503062` 58 soniyada green: Deno 14/14, frontend 26/26 fayl va 117/117 test, deploy-env 14/14, audit 0 high/critical, 3,701-modulli build va 10-faylli security gate PASS.

Fayllar: `.github/workflows/ci.yml`, `supabase/functions/server/services/hr-candidate/github-analyzer{,.test}.ts`, `frontend/src/features/hr/candidates/README.md`, 4-tilli `DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE`.

## 2026-08-21 — Production Telegram webhook bypass fail-closed qilindi

- Productionda `TELEGRAM_BOT_TOKEN` bor, `TELEGRAM_WEBHOOK_SECRET` yo'q va `telegram-bot` v14 ACTIVE edi; stagingda Telegram secret/function yo'q. GET health `200`, invalid secretli `{}` POST esa kutilgan `503` o'rniga `200` qaytardi.
- Deployed v14 source `if (SECRET && secretHeader !== SECRET)` bilan secret bo'lmaganda tekshiruvni chetlab o'tardi. Fail-closed qaror pure helperga ajratildi: missing/empty config `503`, missing/wrong header `401`, exact secret allow. GitHub CI'ga pinned Deno `v2.1.14` bilan shu 4 ta regression testi, 3-faylli format gate va entrypoint check qo'shildi; lokal YAML parse, test 4/4, format 3/3, entrypoint check va diff-check PASS. Secret/token qiymati o'qilmadi yoki loglanmadi.
- Faqat `telegram-bot` productionga deploy qilindi: v15 ACTIVE, health `200`, invalid POST `503 Service Unavailable`, PUT `405`. Bot ataylab fail-closed; yangi secretni set qilish, ayni qiymat bilan Telegram `setWebhook`, so'ng bot smoke qolgan.
- `67ac675` `main`ga push qilindi. GitHub CI run `32485618740` 1m5sda green: Telegram 4/4, frontend 26/26 fayl va 117/117 test, deploy-env 14/14, audit 0 high/critical, 3,701-modulli build va 10-faylli security gate PASS. Commit Netlify skip marker bilan yuborildi, chunki frontend o'zgarmadi.

Fayllar/state: `.github/workflows/ci.yml`, `supabase/functions/telegram-bot/{index.ts,webhook-security.ts,webhook-security.test.ts}`, production `telegram-bot` v15, 4-tilli `DEVLOG/STATUS/PLAN/CONNECTIONS`.

## 2026-08-21 — Production authenticated PDF/DOCX acceptance green

- Staging `ANTHROPIC_API_KEY` kutilayotgan paytda mustaqil P1 qarz yopildi: production `ufhepwdkjqptjvxrmpjn` 36/36 migration va `bright-api` v76 ACTIVE holatida qayta tasdiqlandi. Auth Admin endpointiga bog'lanmaydigan, SQL orqali synthetic Auth fixture yaratib oddiy password sign-in qiladigan phased acceptance client qo'shildi; u faqat `doc-acceptance-*` tenantlari va `@example.test` userlarini qabul qiladi, token/key/passwordni loglamaydi va HTTP timeoutlarga ega.
- Production authenticated oqim real DOCX signed download (`3,894,448` bytes) va tahrirdan keyingi PDF signed downloadni (`3,961,631` bytes) o'tkazdi. Direct authenticated Storage `400`, cross-tenant export `404`, document delete API `200`; immutable tenant/user/document path kontrakti ham tasdiqlandi.
- Delete'dan keyin ayni signed URL Smart CDN cache sabab `200` qaytardi. Supabase joriy Smart CDN hujjati object deletion invalidatsiyasi 60 soniyagacha tarqalishini aytadi; shu sabab noto'g'ri immediate `400/404` assertion olib tashlandi. Authoritative cleanup SQL read-back document/generated/object uchun `0/0/0`, yakuniy Auth user/tenant/template/document/object fixture qoldig'i `0/0/0/0/0` ekanini tasdiqladi.
- `node --check`, `git diff --check` va production acceptance PASS. O'zgarishlar `a2b4419` bilan `main`ga push qilindi; GitHub CI run `32484224203` 49 soniyada type-check, 117 test, deploy-env, audit, build va security gate bilan to'liq green yakunlandi. Application schema, Edge Function va frontend deploy o'zgarmadi. Keyingi birinchi qadam o'zgarmadi: stagingga `ANTHROPIC_API_KEY`ni xavfsiz o'rnatish va real-provider polishing smoke'ni green qilish.

Fayllar: `supabase/tests/integration/document_binary_storage.client.mjs`, 4-tilli `DEVLOG/STATUS/PLAN/REQUIREMENTS`.

## 2026-08-21 — GitHub/Netlify green, AI polishing stagingga chiqarildi

- `4b51fec` bevosita `main`ga fast-forward push qilindi. GitHub Actions run `32461091448` type-check, 117 frontend test, deploy-env, dependency audit, production build va hosting security gate bilan to'liq green yakunlandi.
- Main push Netlify preview emas, production deployni ishga tushirdi: deploy `6a88056075359300089b9fa5`, build `6a88056075359300089b9fa3`, 34 soniya, plugin success va 87,170 faylda secret match `0`. `/` hamda `/dashboard/docs` `200`, CSP mavjud, bundle production Supabase refini 1 marta va staging refini 0 marta saqlaydi. Production Supabase backend ataylab v76/36 migration holatida qoldi.
- Staging `piqsyfwrjtormrlenjix`ga canonical `20260821000000_atomic_ai_usage_reservations` migrationi qo'llandi: history 37/37, ikkala RPC mavjud, `service_role` EXECUTE oladi, `anon`/`authenticated` rad etiladi. `bright-api` v11 ACTIVE; health `200`, authsiz `/docs` va `/docs/:id/polish` `401 TENANT_REQUIRED`. Security advisor yangi error bermadi; oldingi 11 RLS/no-policy info va `vector` warningi saqlanadi.
- Authenticated synthetic preview/save smoke Auth, tenant va document chegaralaridan o'tdi, ammo real provider chaqiruvi `503 AI_UNAVAILABLE`da to'xtadi: staging Edge secrets ro'yxatida `ANTHROPIC_API_KEY` yo'q, productionda esa nomi mavjud. Synthetic tenant/document/membership/Auth user qoldig'i `0/0/0/0`; secret qiymati o'qilmadi, ko'chirilmadi yoki loglanmadi.
- Keyingi birinchi qadam: `ANTHROPIC_API_KEY`ni stagingga xavfsiz o'rnatish va authenticated real-provider preview/save smoke'ni qayta green qilish. Faqat shundan keyin production migration + `bright-api` rollout qilinadi. Uchta user-owned untracked nusxaga tegilmadi.

Fayllar/state: GitHub `main`/CI, Netlify production deploy, staging Supabase migration/`bright-api` v11 va 4-tilli `DEVLOG/STATUS/PLAN/REQUIREMENTS`.

## 2026-08-21 — AI polishing reviewining qolgan besh topilmasi lokalda yopildi

- Oldingi reviewda beshta muammo tasdiqlangan edi: Telegram Maslahatchi yangi majburiy `cacheScope`ni bermagani sabab entrypoint type-checkdan o'tmasdi; Anthropic timeouti response headeridan keyin bekor qilinib kechikkan bodyni qamramasdi; plan quota check va increment orasida parallel so'rovlar limitdan oshishi mumkin edi; polishing paytida yozilgan foydalanuvchi tahriri kech kelgan AI natijasi bilan bosilardi; edit modal qisqa viewportda ekrandan chiqardi.
- Telegram caller tenant-scoped cache bilan tiklandi. LLM timeouti endi fetch, xato body va JSON body o'qilishini o'z ichiga olgan to'liq provider lifecycle'ni qamraydi. Polishing quota'sining authoritative qarori service-role-only PostgreSQL `reserve_ai_request` RPCsiga o'tdi; limit check va increment bitta atomik statementda, providerga yetib bormagan xatoda `release_ai_request` rezervatsiyani qaytaradi. Token hisobi alohida qoladi va request ikki marta sanalmaydi.
- React edit modal current draft revisionini request boshlangandagi revision bilan solishtiradi; foydalanuvchi AI kutilayotganda matnni o'zgartirsa stale natija qo'llanmaydi va to'rt tilda qayta urinish xabari ko'rsatiladi. Dialog `100dvh`ga bog'langan max-height va ichki vertical scroll oldi; foydalanuvchi tahriri bloklanmadi. Yangi qatlamlar qo'shilmadi: use-case vertikal slice bo'lib qoldi, quota invarianti PostgreSQLga, draft invarianti Reactga, provider timeouti adapterga tegishli.
- Verifikatsiya: avval timeout regressiyasi 6/7 fail va reservation testi missing-export bilan fail bo'ldi; fixdan keyin polish/router/usage Deno testlari 18/18 PASS, Telegram entrypoint `deno check` va `git diff --check` PASS. Secretsiz clean temp frontend installida targeted modal 3/3, full suite 26/26 fayl va 117/117 test, TypeScript va 3,701-modulli production build PASS. Docker Desktop ishga tushirilib, user-owned duplicate migration trap bilan vaqtincha chetga olinib qaytarildi; canonical fresh migration replay 37/37, yangi quota pgTAP 9/9 va to'liq local database suite 3/3 fayl — 45/45 test PASS. Final production reviewda commitni to'xtatadigan yangi verified finding chiqmadi va intended fayllarda secret signature topilmadi. Full `server/index.ts` check avvaldan ma'lum 22 monolit typing xatosida qoladi, yangi satrlarga tegishli error ko'rinmadi. Real Anthropic, staging/production deploy va authenticated remote smoke bajarilmadi.
- Qolgan ish va keyingi birinchi qadam: lokal closeout commitini GitHubga push qilish, CI/Netlify previewdan o'tkazish, staging migration + `bright-api` deploy va authenticated real-provider preview/save smoke-test. Mavjud uchta user-owned untracked nusxa o'zgartirilmadi va commitga kiritilmadi.

Fayllar: `supabase/functions/{server/index.ts,server/services/llm-router.ts,server/services/llm-router.test.ts,server/services/usage-tracking.ts,server/services/usage-tracking.test.ts,telegram-bot/services/maslahatchi.ts}`, `supabase/migrations/20260821000000_atomic_ai_usage_reservations.sql`, `supabase/tests/database/ai_usage_reservation.test.sql`, `frontend/src/features/docs/{components/DocEditModal.tsx,__tests__/DocEditModal.test.tsx}`, `frontend/src/app/i18n.ts`, 4-tilli `DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE`.

## 2026-08-21 — AI polishing review topilmalari lokalda yopildi

- Oldingi lokal polishing slice reviewida to'rtta muammo tasdiqlangan edi: umumiy `document` chat budjeti ham 8,000 tokenga kengaygan; yaroqsiz model outputida provider usage/cost yozilmay qolgan; foydalanuvchining raw instruction parchasi `ai_interactions`ga saqlangan; quota/rate-limit xatolari frontend envelope va to'rt locale kontraktiga mos bo'lmagan.
- LLM Router umumiy `document` so'rovlari uchun 2,000-token defaultga qaytdi, faqat polishing explicit 8,000 token so'raydi; effective token budjeti cache keyga ham qo'shildi. Provider usage/cost endi output validatsiyasidan oldin yoziladi va empty output regressiyasi bu tartibni tekshiradi. AI interactionda raw instruction o'rniga faqat `instruction_length` saqlanadi.
- Polish document-not-found, minute rate-limit, guard-unavailable va plan-quota xatolari UZ/RU/EN/JA matnlari bilan standart `failure()` envelope orqali qaytadi. Frontend API parseri standart envelope ustuvorligini saqlagan holda legacy `error.message`ni ham o'qiydi. DB schema, migration, RLS va tenant authorization o'zgarmadi.
- Verifikatsiya: Deno polish/router testlari 14/14 PASS; focused service `deno check` PASS. Full `index.ts` check ayni oldingi 23 monolit typing xatosini qaytardi va yangi polishing satriga tegishli error yo'q. Secretsiz clean `/tmp` frontend installida 26/26 fayl va 115/115 test, TypeScript, 3,701-modulli production build, 10-faylli security gate, deploy-env 14/14 va production dependency audit jami 0 vulnerability PASS. Real Anthropic, staging/production deploy va authenticated remote smoke bajarilmadi.
- Qolgan ish va keyingi birinchi qadam: final diffni tekshirib commit qilish, CI/Netlify previewdan o'tkazish, staging `bright-api`ga deploy qilish va authenticated real-provider preview/save smoke-testini bajarish. Mavjud uchta user-owned untracked nusxa o'zgartirilmadi.

Fayllar: `supabase/functions/server/{index.ts,services/llm-router.ts,services/llm-router.test.ts,services/document-polisher.ts,services/document-polisher.test.ts}`, `frontend/src/shared/lib/{apiClient.ts,apiError.ts,apiError.test.ts}`, 4-tilli `DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE`.

## 2026-08-21 — Landing hero TEAM/caption overlapi yopildi

- User bergan 2048×1080 production screenshotda `LandingSystemVisual` ichidagi `TEAM / 08` kartasi pastki `ONE TENANT · ONE OPERATIONAL VIEW` captioni ustiga chiqib, ikkala matnni o'qishni qiyinlashtirayotgani tasdiqlandi. Sabab SVG geometriyasida TEAM kartasi `y=274`, balandligi `58`, caption baseline esa `y=322` bo'lib, karta `332`gacha tushgani edi.
- TEAM kartasi `y=244`ga ko'tarildi. Yangi DOM-geometriya regression testi karta pastki chegarasi bilan caption baseline orasida kamida 16 SVG birlik clearance talab qiladi.
- Clean temp installda targeted landing testlari 2/2 fayl va 6/6 test, full frontend suite 25/25 fayl va 112/112 test, TypeScript check PASS. In-app browser 2048×1080 acceptance'da real karta/caption bo'shlig'i `12.73px`, overlap `false`, horizontal overflow `false`, console error `0`; hero content/copy/CTA/motion o'zgarmadi.
- Qolgan ish: ushbu landing fix AI polishing slice bilan birga review/commit, CI va Netlify previewdan o'tadi; productionga hali deploy qilinmadi. Faol P1 tartibi o'zgarmadi.

Fayllar: `frontend/src/features/landing/components/LandingSystemVisual.tsx`, `frontend/src/features/landing/__tests__/LandingSystemVisual.test.tsx`, 4-tilli `DEVLOG/STATUS`.

## 2026-08-21 — AI Hujjatchi polishing preview lokalda tayyorlandi

- Oldingi production holatda AI Hujjatchi real PDF/DOCX va private Storage bilan ishlardi, ammo foydalanuvchi mavjud hujjatga AI savol/ko'rsatma berib matnni yaxshilash oqimi yo'q edi. Lokal `main` va `origin/main` audit boshida `5e33f094`da teng edi; mavjud uchta untracked user fayli saqlandi.
- Tenant himoyalangan `POST /v1/docs/:id/polish` endpointi, Anthropic LLM Router integratsiyasi va to'rt tilli edit-modal UI qo'shildi. AI natijasi faqat ko'rib chiqiladigan preview sifatida textarea'ga tushadi; DB hujjati faqat foydalanuvchi mavjud **Saqlash** amalini bosganda yangilanadi. Endpoint current draft contentni qabul qiladi, document ownershipni tenant bo'yicha tekshiradi, safety/rate/usage guardlardan o'tadi va audit/usage metadata yozadi; hujjat matni logga yozilmaydi.
- LLM Router current Claude Haiku 4.5/Sonnet 4.6 modellari, tenant-scoped full-prompt SHA-256 cache key, 250-entry TTL cache, bounded timeout va document uchun 8,000 output-token budget bilan qotirildi. Prompt document/title qiymatlarini untrusted data deb ajratadi, embedded ko'rsatmalarga amal qilmaydi va fakt/citation/legal guarantee to'qishni taqiqlaydi. Input/output hajm limitlari va UZ/RU/EN/JA xatolari qo'shildi.
- Verifikatsiya: yangi backend testlari 9/9 PASS; clean `/tmp` installda frontend Vitest 24/24 fayl, 111/111 test PASS va TypeScript PASS; production build 3,700 modul/10 artifact PASS, security gate 10 fayl PASS, deploy-env 14/14 PASS, production dependency audit high/critical 0. Workspace `node_modules` iCloud read hangi sabab frontend gate'lar clean temp copyda ishlatildi. Full `index.ts` Deno check faqat avvaldan mavjud 23 monolit typing xatosida fail bo'ldi; yangi endpoint/servicega tegishli error topilmadi. Real Anthropic call, browser visual acceptance, staging/production deploy yoki remote smoke bajarilmadi.
- Qolgan ish va keyingi birinchi qadam: o'zgarishlarni review/commit qilib CI/Netlify previewdan o'tkazish, so'ng staging `bright-api` deploy va authenticated real-provider polish preview/save smoke-testini bajarish. Faqat shu dalillardan keyin production rollout ko'rib chiqiladi.

Fayllar: `supabase/functions/server/{index.ts,openapi.ts,services/llm-router.ts,services/llm-router.test.ts,services/document-polisher.ts,services/document-polisher.test.ts}`, `frontend/src/features/docs/{api/docsApi.ts,components/DocEditModal.tsx,__tests__/docsApi.test.ts,__tests__/DocEditModal.test.tsx}`, `frontend/src/app/i18n.ts`, 4-tilli `DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE`.

## 2026-08-12 — AI Hujjatchi production rollouti yakunlandi

- PR #10 `55d1468` bilan, PR #11 esa final head `6db478d` uchun CI run `31545572719`, backend-only Netlify PASS va Codex “major issue yo'q” re-reviewidan keyin `8f179da` bilan `main`ga squash-merge qilindi. Merge commit uchun GitHub Actions run `31545917894` muvaffaqiyatli yakunlandi.
- Production Supabase `ufhepwdkjqptjvxrmpjn`ga to'rtta document migration dry-run natijasiga aynan mos holda qo'llandi; local/staging/production history 36/36 bo'ldi. Ikki private document bucket, `documents.row_version`, `doc_generated.download_expires_at` va eski retained ustunining yo'qligi read-back bilan tasdiqlandi. `bright-api` v76 ACTIVE, staging v10 bilan SHA teng; health `200`, authsiz docs `401`, production pgTAPning oxirgi assertioni `ok 15`. Security advisor yangi document Storage topilmasi qaytarmadi.
- Netlify production deploy `6a7bad961b16200007cfd88e` / build `6a7bad961b16200007cfd88c` commit `8f179da` uchun 32 soniyada ready bo'ldi; plugin success, 87,166 faylda secret match `0`. `/` va `/dashboard/docs` `200`; CSP va `index-DRUqHIdd.js` bundle faqat production Supabase refini saqlaydi, staging ref hamda legacy env nomi `0`.
- Production authenticated synthetic acceptance Supabase Auth Admin oldidagi Cloudflare `403` sabab birinchi user fixture yaratilishidan oldin bloklandi va qayta urinish qilinmadi. Yakuniy SQL read-back Auth user/tenant/template/document/generated/object qoldig'ini 0/0/0/0/0/0 tasdiqladi. Shu sabab production rollout yakunlangan, ammo authenticated signed-download/cross-tenant/direct-Storage/delete-cleanup recheck alohida operatsion vazifa bo'lib qoladi.
- Keyingi mahsulot ishi: LLM Router orqali AI savol-javob/polishing oqimini ulash; undan keyin Telegram step-by-step document yaratish va yuborish. Uchta mavjud untracked user fayliga tegilmadi.

Fayllar/state: PR #10/#11, production Supabase migrations/`bright-api` v76, Netlify deploy `6a7bad961b16200007cfd88e`, `docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS}.md` va ularning `English`/`Russian`/`日本語` ekvivalentlari.

## 2026-08-12 — Generate publish tartibi va PDF wrapping qotirildi

- `661401a` CI run `31544880764` 40 soniyada PASS, Netlify `6a7ba9f3a8c5ab0009f8474f` canceled/PASS. Codex review `4911510535` binary xatosidan keyingi document cleanup muvaffaqiyatsiz bo'lsa file-less duplicate qolishi va uzun newline'siz PDF paragraf O(n²) o'lchanishini 2 ta P2 sifatida topdi.
- Generate endi UUID document IDni oldindan yaratadi, binaryni immutable private pathga tayyorlaydi va faqat shundan keyin `documents` qatorini publish qiladi. Binary/font/upload xatosida DB qatori hali yo'q; document insert xatosida esa faqat yetim object cleanup qilinadi.
- PDF wrapper har bir glyph kengligini bir marta o'lchab O(n) ishlaydi; 20,000 belgili regressiya testi exact 20,000 measurementni tasdiqlaydi. Delete storage snapshoti unique `doc_generated` rowga soddalashtirilib oldingi race threadi outdated qilindi. Staging `bright-api` v10 ACTIVE, health `200`; Deno 7/7, focused/syntax/diff green, full API faqat avvalgi 22 typing qarzida.
- Qolgan ish: commit/push, yangi CI/Netlify/Codex greenidan keyin PR #11 merge va production rollout. Uch untracked user fayli tegilmagan.

Fayllar: `supabase/functions/server/{index.ts,services/document-binary.ts,services/document-binary.test.ts}` va 4-tilli DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE.

## 2026-08-12 — PR #11 URL lease va delete/export race yopildi

- `0532a74` uchun CI run `31543616548` 50 soniyada PASS, Netlify `6a7ba58c7a91150008320965` canceled/PASS bo'ldi. Codex review `4911406530` URL TTL lease signingdan oldin boshlanishi va delete in-flight export bilan serializatsiya qilinmaganini 2 ta P2 sifatida topdi.
- Binary metadata commitida 5 daqiqalik provisional lease olinadi; signed URL muvaffaqiyatli yaratilgan vaqtdan keyin lease 65 soniyaga qayta pin qilinadi. Final lease write muvaffaqiyatsiz bo'lsa generate/export DB metadata va objectni compensation bilan qaytaradi, URL clientga berilmaydi.
- Delete `documents.row_version` CAS ishlatadi: export publish yutsa delete `409 DOCUMENT_CONFLICT`, delete yutsa stale export document yo'qligini aniqlab immutable yangi uploadni cleanup qiladi. Staging `bright-api` v9 ACTIVE, health `200`; Deno 6/6, focused check/integration syntax/diff green, full API faqat avvalgi 22 typing qarzida.
- Qolgan ish: follow-up commit/push, yangi CI/Netlify/Codex greenidan keyin PR #11 merge va production rollout. Mavjud uch untracked user fayliga tegilmadi.

Fayllar: `supabase/functions/server/{index.ts,services/document-binary.ts,services/document-binary.test.ts}` va 4-tilli DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE.

## 2026-08-12 — PR #11 uchinchi Codex concurrency topilmalari serializatsiya bilan yopildi

- `35fa078` uchun GitHub CI run `31542246103` 55 soniyada PASS bo'ldi; backend/docs-only Netlify preview `6a7ba1042a94de0008d79759` canceled/PASS. Codex review `4911297037` aynan shu commitda 2 ta P2 topdi: 120 soniyalik retained object cleanupi kelajak requestga bog'langan va parallel document edit exportning eski metadata/binarysini current qilib qo'yishi mumkin edi.
- Retained-path modeli productionga chiqishidan oldin almashtirildi. `doc_generated.download_expires_at` 60 soniyali signed URL ustiga 5 soniya safety lease beradi; faol lease vaqtida re-export `409 EXPORT_DOWNLOAD_ACTIVE`, lease tugagach immutable old object yangi metadata/document commitidan keyin darhol o'chadi. `documents.row_version` edit va export metadata publishini optimistic compare-and-swap bilan serializatsiya qiladi; stale export upload/metadata rollback qilinib `409 DOCUMENT_CONFLICT` qaytaradi.
- Follow-up migration `20260811223321_serialize_document_exports.sql` stagingga qo'llandi: staging 36/36 migration, `bright-api` v8 ACTIVE, health `200`, authsiz docs `401`; `download_expires_at`/`row_version` read-back green, eski retained ustun olib tashlangan, faol lease residue `0`, pgTAP oxirgi assertion `ok 15`. Deno binary/lifecycle `6/6`, focused check, integration syntax va diff check PASS; full API checkda faqat avvalgi 22 typing qarzi qolgan.
- Qolgan ish: ushbu follow-upni PR #11ga push qilish, yangi CI/Netlify/Codex re-reviewni green qilish, merge va production Supabase/Netlify rollout. Remote authenticated fixture Cloudflare Auth Admin IP `403` sabab BLOCKED; mavjud uch untracked user fayliga tegilmadi.

Fayllar/state: `supabase/functions/server/{index.ts,services/document-binary.ts}`, unit/database/integration testlar, `supabase/migrations/20260811223321_serialize_document_exports.sql`, sinxron 4-tilli DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE.

## 2026-08-12 — PR #11 Codex re-review concurrency va compensation topilmalari yopildi

- `7837778` follow-up pushidan keyin GitHub CI run `31540938092` 52 soniyada PASS bo'ldi. Frontend o'zgarmagani uchun Netlify incremental preview `6a7b9cd2d9412e000833a5c8`ni cancel qilib statusni PASS berdi; avvalgi ayni frontend artifact previewi `6a7b2e774d8b4a00084583b0` ready qolgan. Codex re-review `4911171318` aynan `7837778`da yana ikki P2 topdi: initial generate signed-URL failure compensationi Storage-first edi va parallel export oldingi 60 soniyalik signed URL objectini darhol o'chirishi mumkin edi.
- Generate signed-URL compensationi endi avval tenant-scoped `documents` qatorini o'chirish natijasini tekshiradi; faqat DB delete muvaffaqiyatidan keyin binary cleanup qiladi. Export replace esa `storage_path` compare-and-swap bilan bir document uchun metadata commitlarini serializatsiya qiladi; stale parallel request yangi uploadini tozalab `409 EXPORT_CONFLICT` qaytaradi.
- Superseded binarylar `retained_storage_paths`da `path/delete_after` bilan kuzatiladi va signed URL TTL `60s` ustiga `60s` safety window, jami `120s`, saqlanadi. Expired objectlar faqat yangi signed URL yaratilgach tozalanadi; cleanup metadata compare-and-swap bilan active versionni clobber qilmaydi. Document delete DB-first bo'lib active hamda barcha retained pathlarni keyin birga o'chiradi. Follow-up migration `20260811221503_retain_document_storage_versions.sql` JSONB array kontraktini qo'shdi.
- Staging `piqsyfwrjtormrlenjix`: 35/35 migration, `bright-api` v7 ACTIVE, health `200`; retained-column/constraint read-back green, pgTAP oxirgi assertion `ok 14`, retained/acceptance fixture residue `0`. Security advisor faqat oldindan mavjud 11 RLS/no-policy info va `vector` public-schema warningini qaytardi; yangi document Storage finding yo'q. Deno binary/lifecycle testlari `7/7`, focused service check, integration syntax va diff check PASS; full `bright-api` check ayni eski 22 typing qarzida qoladi. Remote authenticated fixture Cloudflare Auth Admin IP `403` sabab hali BLOCKED.
- Qolgan ish: ikkinchi follow-upni PR #11ga commit/push qilish, yangi CI/Netlify/Codex re-reviewni green qilish, so'ng merge va production migration/Edge/Netlify rollout. Uchta mavjud untracked user fayli hanuz tegilmagan.

Fayllar/state: `supabase/functions/server/{index.ts,services/document-binary.ts}`, `supabase/functions/server/services/document-binary.test.ts`, `supabase/migrations/20260811221503_retain_document_storage_versions.sql`, `supabase/tests/{database/document_storage_contract.test.sql,integration/document_binary_storage.test.mjs}`, 4-tilli STATUS/PLAN/REQUIREMENTS/ARCHITECTURE/DEVLOG.

## 2026-08-11 — PR #11 Codex transactional Storage topilmalari tuzatildi

- Oldingi holatda PR #10 draft va PR #11 uning branchiga stacked edi. PR #10ning `adab3fe` commitidagi GitHub CI hamda Netlify preview greenligi va ochiq review e'tirozi yo'qligi qayta tasdiqlanib, PR #10 `55d1468` bilan `main`ga squash-merge qilindi. PR #11 `main`ga retarget qilindi; squash tarixi sabab chiqqan konflikt faqat PR #11ning ikki commitini yangi `main` ustiga rebase qilish bilan yopildi. Yangi `50a46c2` head uchun CI run `31500547178` 53 soniyada PASS, Netlify preview `6a7b2e774d8b4a00084583b0` ready; `/` va `/dashboard/docs` HTTP `200`, staging-only CSP va `noindex` tasdiqlandi.
- Codex review `4907243544` aynan `50a46c2`ni ko'rib ikkita P2 topdi: same-format re-export canonical objectni DB metadata commitidan oldin overwrite qilar, delete esa DB qatoridan oldin binaryni o'chirar edi. Re-export endi har safar UUID `storage_version` bilan immutable `<tenant>/<user>/documents/<document-id>/document-<storage-version>.<pdf|docx>` object yaratadi, `upsert:false` ishlatadi, metadata commit muvaffaqiyatidan keyingina eski objectni tozalaydi. Delete endi avval tenant-scoped `documents` qatorini o'chiradi, so'ng binary cleanup qiladi; DB xatosi ko'rinadigan metadata'ni missing object bilan qoldirmaydi.
- Follow-up `20260811142919_version_document_storage_objects.sql` legacy unversioned yo'llarni o'qish uchun saqlagan holda `storage_version` va exact versioned-path constraintini qo'shdi. Stagingda 34/34 migration, `bright-api` v6 ACTIVE va health `200`; schema read-backda yangi UUID ustun/validated constraint/private bucketlar 2/2, acceptance user/tenant/template qoldig'i 0. Security/performance advisor faqat oldindan mavjud linter qarzlarini qaytardi, yangi document Storage finding yo'q.
- Verifikatsiya: Deno binary/service regression `5/5` PASS, same-format ikki upload yo'li turli va ikkalasi `upsert:false`; focused service `deno check`, integration `node --check`, `git diff --check` PASS. Full `bright-api` check ayni oldingi 22 logging/Hono/risk/usage typing xatosini qaytardi, yangi document lifecycle xatosi qo'shilmadi. Staging real Auth acceptance fixture yaratilishidan oldin Supabase oldidagi Cloudflare IP-level `403`da bloklandi; yakuniy fixture residue `0`, shu sabab yangi remote authenticated path hali BLOCKED. Qolgan ish: follow-up commitni PR #11ga push qilish, CI/Netlify/Codex re-reviewni green qilish, merge'dan keyin production migration/Edge/Netlify rollout va imkon qadar authenticated smoke.

Fayllar/state: PR #10 merge `55d1468`, PR #11, `supabase/functions/server/{index.ts,services/document-binary.ts}`, `supabase/functions/server/services/document-binary.test.ts`, `supabase/migrations/20260811142919_version_document_storage_objects.sql`, `supabase/tests/{database/document_storage_contract.test.sql,integration/document_binary_storage.test.mjs}`, sinxron 4-tilli STATUS/PLAN/REQUIREMENTS/ARCHITECTURE/DEVLOG.

## 2026-08-11 — AI Hujjatchi real PDF/DOCX va private Storage stagingda yakunlandi

- Oldingi holatda 15 shablon, 4 til, dinamik forma va editable qoralama mavjud, ammo “PDF” browser print dialogi, “download” esa `.txt` edi; private Storage, binary metadata, signed URL va tenant/user path kontrakti yo'q edi. Ish `agent/ai-document-binary-storage` branchida draft PR #10 ustiga stack qilindi; uchta mavjud untracked user fayli o'zgartirilmadi va stage qilinmadi.
- `pdf-lib@1.17.1`, `@pdf-lib/fontkit@1.1.1` va `docx@9.7.1` bilan haqiqiy PDF/DOCX generator yozildi. Pinned Noto Sans JP asseti exact SHA-256 bilan tekshiriladi, private asset bucketida cache qilinadi, PDFga to'liq va DOCXga `word/fonts/font1.odttf` sifatida embed qilinadi. PDF subsetting CFF glyph mapni buzishi vizual testda topilib `subset:false` bilan tuzatildi; to'rt til PDF va DOCXda o'qildi.
- `generated-documents` va `document-assets` private bucketlari, 10/5 MiB limitlar, MIME allow-list, `doc_generated` file metadata/checksum/FK/unique/canonical-path constraintlari va `anon`/`authenticated` uchun restrictive direct-access deny policy qo'shildi. Canonical yo'l `<tenant>/<user>/documents/<document-id>/document.<pdf|docx>`; server 60 soniyali signed URL beradi. Generate/export/edit-stale/delete oqimlari tenant-scoped bo'lib, failure compensation cleanup va audit loglarga ega.
- Frontenddagi print/`.txt` pseudo-export olib tashlandi; real PDF/DOCX download tugmalari backend exportdan signed URL oladi. List/detail file holati va barcha to'rt locale copylari yangilandi. OpenAPI real generate/export kontraktini va 4 locale enumini hujjatlashtiradi.
- Staging `piqsyfwrjtormrlenjix`ga migration `20260811131308` qo'llandi va `bright-api` v5 `ACTIVE`, health `ok`. Storage/RLS pgTAP 12/12 PASS. Oldingi v3 remote E2E real DOCX/PDF download, direct authenticated Storage deny `400`, cross-tenant export `404`, edit/regenerate va delete cleanupni o'tkazdi. Embedded-font v4/v5 acceptance qayta urinishini Supabase oldidagi Cloudflare Auth Admin endpointi IP-level `403` bilan fixture yaratilishidan oldin blokladi; final read-back acceptance user/tenant/document/template/generated/object qoldig'i `0`, verified font cache `1`. Production ataylab o'zgartirilmadi: yangi bucket `0`, yangi ustun `0`; preflight 2 legacy generated rowning hech birida `storage_path` yo'qligini tasdiqladi.
- Verifikatsiya: Deno binary test `4/4`; DOCX ZIP integrity green, embedded `.odttf` `4,533,028` bayt, final DOCX `3,894,424` bayt; PDF `3,961,665` bayt va Quick Look visual green. Frontend Vitest `23/23` fayl, `109/109` test; TypeScript PASS; production build `3700` modul PASS; raw npm audit jami `0`, production high/critical `0`; focused docs API `5/5`; new backend service `deno check`, integration script `node --check` va `git diff --check` PASS. Full `bright-api` Deno checkdagi 22 eski logging/Hono/risk/usage typing xatosi bu slice'dan oldingi qarz; local Supabase stack Docker stopped sabab ishlatilmadi.
- Application/docs `d8bec96` bilan `agent/ai-document-binary-storage`ga commit/push qilindi va draft PR #11 PR #10ning head branchiga stacked holda ochildi: OPEN, DRAFT, MERGEABLE. CI workflow faqat `pull_request` base `main` bo'lganda ishlaydi, shu sabab PR #11da checklar hali yaratilmagan; bu failure emas. Qolgan ish: draft PR #10ni review/merge qilish, PR #11ni `main`ga retarget qilib CI/Netlify preview/Codex reviewdan o'tkazish; faqat approved merge'dan keyin production migration/Edge rollout va authenticated smoke-test. Undan keyingi mahsulot ishi — LLM Router orqali AI savol-javob/polishing.

Fayllar: `supabase/migrations/20260811131308_ai_document_binary_storage.sql`, `supabase/functions/bright-api/deno.json`, `supabase/functions/server/{index.ts,openapi.ts}`, `supabase/functions/server/services/document-binary{,.test}.ts`, `supabase/tests/{database/document_storage_contract.test.sql,integration/document_binary_storage.test.mjs}`, `frontend/src/features/docs/**`, `frontend/src/app/i18n.ts`, 4-tilli STATUS/PLAN/REQUIREMENTS/ARCHITECTURE/DEVLOG.

## 2026-08-11 — Staging authenticated Edge acceptance va legacy-key cleanup yakunlandi

- Oldingi holatda staging `bright-api` health va migrationlari green edi, ammo Supabase CLI `v2.112.0` API-key metadata timestampini parse qila olmagani sabab real remote Auth/tenant acceptance o'tmagan edi. Integration skripti local stackka bog'langan va cleanup javoblarini tekshirmas edi.
- `edge_tenant_authorization.test.mjs` endi explicit remote `SUPABASE_URL` hamda modern publishable/secret keylarni process environment orqali qabul qiladi, signed-user Edge requestiga `apikey` qo'shadi, legacy JWT bo'lmagan secretni `Authorization` sifatida yubormaydi va cleanupda 2 tenant/5 Auth user o'chirilganini qat'iy tekshiradi. Local fallback saqlandi.
- CLI `v2.102.0`ning maskalanishi kutilmaganda staging legacy `service_role` qiymatini tool outputga to'liq chiqargani aniqlangach, qiymat Git yoki hujjatga yozilmadi va darhol yaroqsizlantirildi: staging Edge uchun `SB_ANON_KEY`/`SB_SERVICE_ROLE_KEY` modern publishable/secret override'lari o'rnatildi, legacy anon/service-role API keylari stagingda disable qilindi. Productionga tegilmadi; `bright-api` secret reload natijasida v2 bo'ldi.
- Remote synthetic acceptance modern keylar bilan 8/8 PASS: active own-tenant `200`, cross-tenant/blocked/terminated `401 TENANT_REQUIRED`, super-admin cross-tenant va admin route `200`, blocked admin `403 FORBIDDEN`, employee mutation `403 FORBIDDEN_ROLE`. Cleanup 2/2 tenant va 5/5 Auth user uchun PASS; yakuniy SQL read-back `acceptance_tenants=0`, `acceptance_users=0`, Auth loglarda 5 delete `200` va Edge loglarda kutilgan statuslar tasdiqlandi.
- `node --check` PASS. Local regression ishga tushmadi, chunki closeout paytida local Supabase stack ishlamayotgan edi; ayni skriptning remote yo'li to'liq o'tdi. Keyingi ish: AI Hujjatchi PDF/DOCX binary generation va private Storage kontraktini amalga oshirish.
- O'zgarishlar `cc31fe7` bilan `agent/staging-authenticated-edge-acceptance` branchiga push qilindi va draft PR #10 ochildi. GitHub CI run `31485875838` `success`: `frontend-security-gate` type-check, unit test, deploy-environment test, production audit/build va bundle/hosting security bosqichlarining barchasi green. Netlify deploy-preview `6a7b047d3150bc00088fc18d` statusi `success`; frontend behavior o'zgarmagani uchun yangi browser smoke talab qilinmadi.

Fayllar/state: `supabase/tests/integration/edge_tenant_authorization.test.mjs`, staging Supabase `piqsyfwrjtormrlenjix` Edge v2 va modern-key overrides/legacy-key disable, 4-tilli STATUS/PLAN/DEVLOG.

## 2026-08-11 — PR #9 endpoint-drift hardening main/production closeouti yakunlandi

- PR #9 follow-up `57d4dbc`ga push qilindi; GitHub CI run `31481174852` `success`. Netlify preview `6a7af589fd49aa00082aa968` `ready`, build `6a7af589fd49aa00082aa966`, 29s, plugin success, secret match 0/87,166; staging-only CSP/bundle va noindex/no-store green.
- PR #9 `c00362a` bilan squash-merge qilindi. Main CI run `31481586911` `success`. Netlify production deploy `6a7af6d8233dfa000954ac24` `ready`, build `6a7af6d8233dfa000954ac22`, 32s, plugin success, secret match 0/87,166. Production sahifa/Auth/health HTTP `200`, Realtime `OPEN`; CSP/bundle faqat production refni o'z ichiga oldi, staging ref yo'q.
- Codex re-review yangi commit uchun 5 daqiqadan ko'proq kutilgan, lekin GitHub faqat eski `c7a489a` reviewini saqlagan; threadga user alohida so'ramagani uchun reply/resolve berilmadi. Finding 14/14 regression, mismatch-FAIL/aligned-PASS integration acceptance, remote CI va preview bilan yopildi. Uchta mavjud untracked user fayli commit qilinmadi.
- Final 4-tilli closeout `a648f73` bilan main'ga push qilindi; `[skip netlify]` yangi deploy yaratmagan, latest production deploy `6a7af6d8233dfa000954ac24` bo'lib qoldi. STATUS Git handoffi self-referential HEAD hashga bog'lanmasligi uchun main/origin sync + latest application merge ko'rinishiga o'tkazildi.
- Qolgan faol ish: staging ephemeral synthetic Auth/tenant authenticated Edge acceptance va cleanup; undan keyin AI Hujjatchi PDF/DOCX/Storage.

Fayllar/state: PR #9, merge `c00362a`, CI `31481174852`/`31481586911`, Netlify preview `6a7af589fd49aa00082aa968`, production `6a7af6d8233dfa000954ac24`, 4-tilli STATUS/PLAN/DEVLOG.

## 2026-08-11 — PR #9 Codex bundled endpoint drift topilmasi yopildi

- PR #9ni merge'dan oldin kutish natijasida Codex yana bitta P2 drift holatini topdi: CSP ref bundle ichida biror joyda mavjud bo'lishi yetarli, optional `VITE_SUPABASE_URL`/`VITE_API_BASE_URL` esa boshqa Supabase project endpointiga qarashi mumkin edi.
- `security-artifacts.mjs` bundled HTTPS/WSS Supabase endpointlaridan barcha 20 belgili project-ref'larni, shu jumladan escaped URL stringlarni chiqaradi. Security gate generated CSP refning bundle ichida mavjudligini va topilgan har bir runtime endpoint ref aynan shu CSP refga tengligini tekshiradi. Ikki regression test qo'shilib deploy/security environment testlari 14/14ga yetdi.
- Node 22.18 acceptance: mismatched synthetic API project bilan non-default-mode build 3700 modul PASS, security gate kutilganidek FAIL; ayni fixture CSP projectga moslangach build 3700 modul va 10-faylli security gate PASS. TypeScript PASS, Vitest baseline 23/23 fayl va 108/108 test PASS. Temporary env fixture o'chirildi. Qolgan ish: PR #9 branchiga follow-up commit push, CI/preview qayta green, Codex re-review va merge/production smoke.

Fayllar: `frontend/scripts/security-artifacts.mjs`, `frontend/scripts/security-artifacts.node.mjs`, `frontend/scripts/security-check.mjs`, `frontend/package.json`, 4-tilli STATUS/DEVLOG.

## 2026-08-11 — PR #8 Codex mode va STATUS follow-uplari tuzatildi

- PR #8 `e2b3e78` bilan merge va productionga chiqqach Codex review ikki to'g'ri topilma berdi: non-default `vite build --mode ...` qiymati standalone `security:check`ga avtomatik o'tmas edi; canonical STATUS esa hotfixni hali uncommitted deb ko'rsatgan.
- Security gate env/mode'ni qayta taxmin qilmaydi: generated `_headers` ichidagi CSPdan yagona bir xil HTTPS/WSS 20 belgili Supabase refni oladi va ayni ref build bundle ichida mavjudligini tekshiradi. Bu har qanday Vite mode'da generated artifactlarni o'zaro solishtiradi. STATUS transient “uncommitted” iborasidan tozalandi va PR #8 merge holatiga yangilandi.
- Node 22.18 verifikatsiyasi: custom `.env.codex-mode-regression` va unset shell `VITE_*` bilan non-default mode build 3700 modul PASS; `MODE` unset standalone security gate 10 fayl PASS; environment tests 12/12, TypeScript PASS, Vitest 23/23 fayl va 108/108 test PASS. Dastlab bundle minification to'liq URLni contiguous saqlamagani aniqlandi; gate exact 20 belgili refni solishtirishga tuzatilib qayta green bo'ldi. Temporary env fayli o'chirildi. Qolgan ish: follow-up branch/PR CI, preview, merge va production smoke-test.

Fayllar: `frontend/scripts/security-check.mjs`, 4-tilli STATUS/PLAN/DEVLOG.

## 2026-08-11 — PR #7 Codex reviewidagi Vite `.env` CSP topilmasi tuzatildi

- PR #7 merge'dan keyingi Codex review bitta P2 topilmani ko'rsatdi: Vite application `.env` qiymatlarini `import.meta.env`ga yuklasa ham, build-time CSP plugin va standalone security gate faqat `process.env`ni o'qirdi. Shu sabab hujjatdagi `frontend/.env` lokal workflowida application config valid bo'lsa ham build noto'g'ri yiqilishi mumkin edi; Netlify production/preview shell env ishlatgani uchun deployed runtime ta'sirlanmagan.
- Shared `vite-environment.mjs` Vite `loadEnv` orqali mode-aware env fayllarini o'qiydi va runtime env precedence'ini saqlaydi. `vite.config.ts` hamda `security-check.mjs` bir xil resolved project-refdan foydalanadi. Lokal `.env` fallbacki va runtime precedence uchun 2 ta regression test qo'shilib environment testlari 12/12ga yetdi.
- Verifikatsiya: TypeScript PASS; Vitest 23/23 fayl, 108/108 test PASS; shell `VITE_*` qiymatlari unset holatda faqat vaqtinchalik `.env.codex-review-test` orqali build 3700 modul PASS va security gate 10 build/Netlify fayli PASS. Vaqtinchalik env fayli testdan keyin o'chirildi, credential loglanmadi. Qolgan ish: hotfixni branch/PR orqali CI va Netlify previewdan o'tkazish.

Fayllar: `frontend/vite.config.ts`, `frontend/scripts/security-check.mjs`, `frontend/scripts/vite-environment.mjs`, `frontend/scripts/vite-environment.node.mjs`, `frontend/package.json`, 4-tilli STATUS/PLAN/DEVLOG.

## 2026-08-11 — Netlify/Supabase isolation PR #7 orqali productionga chiqarildi

- Isolation o'zgarishlari `4a29773` bilan `agent/netlify-supabase-environment-isolation` branchiga commit/push qilindi va PR #7 ochildi. GitHub Actions PR run `31478289472` `success`; Netlify deploy-preview `6a7aec950715d300093248d8` `ready`, build `6a7aec950715d300093248d6`, plugin `success`, 87,162 scanned faylda normal/enhanced secret match `0`.
- Preview smoke-test: sahifa/Auth/health HTTP `200`, Realtime `OPEN`; CSP va JavaScript bundle staging refni o'z ichiga oldi, production refni olmadi; `noindex/no-store` headerlari to'g'ri. PR #7 squash-merge qilinib `3fb1592` bilan `main`ga tushdi.
- Main CI run `31478554989` `success`. Netlify production deploy `6a7aed68abe8a70008108596` `ready`, build `6a7aed68abe8a70008108594`, 43s, plugin `success`, 87,162 scanned faylda secret match `0`. Production sahifa/Auth/health HTTP `200`, Realtime `OPEN`; CSP/bundle faqat production refni o'z ichiga oldi, staging ref yo'q. Merge oralig'ida Vercel yangi deploymentlari `0`, ya'ni uzilgan Git integration qayta ishga tushmagan.
- Qolgan ish: Supabase CLI v2.112 `projects api-keys` metadata timestampini parse qila olmagani sabab stagingdagi ephemeral synthetic Auth/tenant authenticated Edge acceptance va cleanup alohida faol item bo'lib qoladi. Uchta mavjud untracked user fayli commit qilinmadi.

Fayllar/state: PR #7, commit `3fb1592`, GitHub CI `31478289472`/`31478554989`, Netlify preview `6a7aec950715d300093248d8`, production `6a7aed68abe8a70008108596`, 4-tilli STATUS/PLAN/DEVLOG.

## 2026-08-11 — Netlify/Supabase environment isolation qarori va fail-closed guard tayyorlandi

- Oldingi holat auditida faol repo ichida Vercel config/dependency yo'qligi, ammo tashqi Vercel project Git integrationi mavjudligi tasdiqlandi. Netlify `production`, `deploy-preview`, `branch-deploy` va `dev` contextlarining frontend Supabase qiymatlari bir xil production projectga qaragan; demak PR preview production Auth/API/Realtime/data chegarasiga ulanishi mumkin edi. Supabase organization Free rejada va Branching mavjud emas; production project healthy, alohida staging project yo'q edi. Hech qanday credential hujjat/logga yozilmadi.
- Delivery qarori qat'iylashtirildi: faol hosting faqat GitHub -> Netlify; Vercel faol runtime/preview/deploy arxitekturasidan chiqarildi. Netlify `production` faqat approved production Supabase project-refni, `deploy-preview`/`branch-deploy`/`dev` esa alohida non-production project-refni qabul qiladi. Supabase Free Branching o'rniga alohida staging project, versionlangan migrationlar va faqat synthetic test data ishlatiladi.
- `frontend/scripts/validate-deploy-environment.mjs` Netlify contexti, 20 belgili project-ref, modern publishable-key formati, optional Supabase URL va `bright-api` endpoint mosligini fail-closed tekshiradi; qiymatlarni loglamaydi. 10 ta Node regression testi qo'shildi. Netlify build guardni builddan oldin ishlatadi. CSP `vite.config.ts`da tanlangan project-refdan dinamik yaratiladi, preview `noindex/no-store` headerlari saqlanadi; security gate va GitHub CI yangi kontraktga ulandi.
- Verifikatsiya: deploy guard `10/10` PASS; Vitest `23/23` fayl, `108/108` test PASS; TypeScript PASS; synthetic 20 belgili non-production ref bilan production build `3700` modul PASS; security gate `10` build/Netlify fayli PASS. Dastlab Node test fayli Vitest globiga tushdi va CI fixture 20 belgili ref talabiga mos emas edi; test fayli izolyatsiya qilinib fixture tuzatilgach barcha gate green bo'ldi. Remote GitHub CI/Netlify deploy hali ishlatilmadi.
- Supabase `$0/oy` project costi userga ko'rsatildi va alohida ikki bosqichli tasdiqdan keyin `AI Business Concierge Staging` (`piqsyfwrjtormrlenjix`) `ap-southeast-1`da yaratildi: `ACTIVE_HEALTHY`, 32/32 tracked migration applied, `bright-api` v1 ACTIVE, real health `200`. Security advisor error `0`, ma'lum `vector` public-schema warningi `1`, server-only RLS/no-policy info `11`. Auth settings `200`, email autoconfirm false.
- Netlify connector delete/upsertni success desa ham inventory `[]` qaytardi; authenticated Netlify CLI bilan tekshiruv envlar yo'qligini ko'rsatdi. CLI'dagi `builds`-only granular scope Personal rejada qo'llanmagani aniqlanib, faqat browser-public project-ref/publishable key `All` scope'da, contextlar bo'yicha yozildi. Authoritative read-back 4/4: production -> production, deploy-preview/branch-deploy/dev -> staging; optional URL envlari yo'q. Raw keylar loglanmadi.
- Staging Auth redirectlari production Netlify URL, Netlify preview wildcard va Vite local URLlari bilan cheklandi. Birinchi `config push` local CLI defaultlari sabab email confirmation/TOTPni o'chirib va OTPni 6-digit/1-secondga yumshatgani darhol aniqlandi; `config.toml`da email confirmation ON, TOTP ON, 8-digit/1-minute OTP explicit pin qilinib ikkinchi push bilan to'liq qaytarildi. Productionga tegilmadi.
- Vercel CLI OAuthdan keyin mavjud project link qilindi va Git integration explicit tasdiq bilan uzildi; read-back `gitRepositoryConnected=false`. Project/deployment history o'chirilmadi. CLI avtomatik yaratgan OIDC `.env.local` va `.vercel` metadata fayllari qiymatini o'qimasdan darhol o'chirildi; `.netlify`/`.vercel` lokal metadata yo'llari `.gitignore`ga kiritildi.
- Qolgan ish: stagingda ephemeral synthetic Auth/tenant fixture bilan authenticated Edge acceptance va cleanup; branch/PR orqali GitHub CI va Netlify production/preview smoke-testlari. Vercel project/history deletion faqat alohida destructive tasdiq bilan amalga oshiriladi.

Fayllar: `.gitignore`, `.github/workflows/ci.yml`, `netlify.toml`, `supabase/config.toml`, `frontend/package.json`, `frontend/vite.config.ts`, `frontend/scripts/validate-deploy-environment.mjs`, `frontend/scripts/validate-deploy-environment.node.mjs`, `frontend/scripts/security-check.mjs`, 4-tilli `ARCHITECTURE/CONNECTIONS/DEPLOY_SETUP/STATUS/PLAN/DEVLOG`.

## 2026-08-11 — GHSA exception removal main push va remote CI closeout yakunlandi

- Tekshirilgan audit gate va sinxron 4-tilli hujjatlar `1fb6c0c` (`chore: remove obsolete GHSA audit exception [skip netlify]`) sifatida bevosita `main`ga commit/push qilindi. Lokal `main` va `origin/main` shu commitda teng; uchta mavjud untracked user fayli stage/commit qilinmadi.
- GitHub Actions CI run `31466592524` 57 soniyada `success`: install, type-check, unit tests, exception'siz production dependency audit, production build va bundle/hosting security bosqichlarining barchasi green. `[skip netlify]` audit/CI script va docs o'zgarishi uchun keraksiz production frontend deployni oldini oldi.
- Keyingi faol ish o'zgarmadi: production/preview environment, secret va data ajratish qarori; undan keyin AI Hujjatchi PDF/DOCX/Storage.

Fayllar/state: commit `1fb6c0c`, GitHub CI `31466592524`, sinxron 4-tilli STATUS/DEVLOG.

## 2026-08-11 — GHSA-qwww vaqtinchalik metadata exceptioni olib tashlandi

- Oldingi holatda npm/global advisory va React Router upstream advisory orasidagi `react-router@7.18.2` patched-range tafovuti sabab production audit gate'da faqat GHSA-qwww uchun exact-versiyali, 2026-08-21gacha amal qiladigan exception bor edi. User va agent alohida raw `npm audit --omit=dev --json` tekshiruvlarida jami vulnerability `0` natijasini oldi; scoped gate ham warning'siz green bo'ldi, ya'ni exception endi hech qanday advisory'ni filtrlab o'tkazmayotgan edi.
- `frontend/scripts/audit-production.mjs`dan GHSA-qwww allowlist, lockfile exact-version tekshiruvi, deadline/evidence metadata va exception warning yo'li olib tashlandi. Gate network/API/JSON nosozligida fail-closed qoladi va endi istisnosiz barcha high/critical advisory'larni bloklaydi. Dependency va lockfile o'zgarmadi.
- Tekshiruv: raw production audit — info/low/moderate/high/critical jami `0`, production dependency `233`; exception olib tashlangach `npm run audit:production` PASS — high/critical `0`; `npm run typecheck` PASS; synthetic non-secret publishable env bilan Vitest `23/23` fayl va `108/108` test PASS; production build `3700` module PASS; security gate `9` build/Netlify fayli PASS; `git diff --check` PASS. Env qiymatlarisiz dastlabki test run `13` fayl/`56` testdan keyin config fail-fast sabab `10` suite fail bo'ldi va yuqoridagi synthetic env bilan to'liq qayta ishlatildi.
- Qolgan faol tartib: production/preview environment, secret va data ajratish qarorini qabul qilish; undan keyin AI Hujjatchi PDF/DOCX/Storage.

Fayllar: `frontend/scripts/audit-production.mjs`, `docs/STATUS.md`, `docs/PLAN.md`, 4-tilli `DEVLOG/STATUS/PLAN`.

## 2026-08-11 — Company Dashboard authenticated dark-mode visual acceptance yakunlandi

- Oldingi holatda “Biznes holati” inverse markup unit test va landingdagi shared token browser acceptance bilan himoyalangan, ammo agentda production credential bo'lmagani uchun authenticated Company Dashboard vizual recheck ochiq qolgan edi. User ko'rinadigan agent browser oynasida Rahbar akkaunti bilan login qildi; credential qiymatlari agentga berilmadi va loglanmadi.
- Production `/app` authenticated Rahbar dashboardini ochdi; HTML class va computed `color-scheme` `dark`, theme toggle esa “Yorug' rejim”ni ko'rsatdi. “Biznes holati” section fon rangi `rgb(17,19,24)`, title/foiz matni `rgb(244,243,239)` va `16.73:1`, 6/6 muted matn `65%` inverse foreground va `7.5:1`, yashil success signal `rgb(74,222,128)` va `10.66:1` kontrast bilan render bo'ldi. SVG background track `20%` inverse rangda dekorativ; yashil arc va raqam/status matni holatni mustaqil beradi.
- 12/12 to'g'ridan-to'g'ri text node section chegarasida, out-of-bounds `0`, overlap `0`; section viewport ichida, sahifa horizontal overflow `0`, browser console error `0`. Targeted viewport screenshot vizual ko'rib chiqildi: barcha title, update, status, bo'lim label va foizlar o'qiladi.
- Tekshiruvdan keyin test browser sessionidan UI orqali logout qilindi va `/login` redirect tasdiqlandi. Private dashboard ma'lumoti tushgan screenshotlar commit qilinmadi va lokal tempdan o'chirildi. Kod o'zgarmadi; completed dashboard visual item faol PLAN'dan olib tashlandi.
- Keyingi faol ish: 2026-08-21gacha GHSA-qwww metadata exceptionini qayta ko'rish, production/preview environment ajratish qarori, so'ng AI Hujjatchi PDF/DOCX/Storage.

Fayllar/state: 4-tilli STATUS/PLAN/DEVLOG; production authenticated browser runtime. Application code o'zgarmadi.

## 2026-08-11 — Main closeout CI va docs-only production holati tasdiqlandi

- Codex P1 findingi va final rollout dalillari `f9152c6` docs-only commitida bevosita `main`ga push qilindi. Main GitHub CI run `31462960098` 58 soniyada `success`; type-check, 108/108 unit test, production dependency audit, build va bundle/hosting security steps green.
- Push avtomatik docs-only Netlify production deployni yaratdi: deploy `6a7ab804ea3f550008240f11`, build `6a7ab804ea3f550008240f0f`, `ready`, commit `f9152c6`, published `2026-08-11T05:50:30.225Z`, 32s, plugin `success`; 87,160 scanned faylda normal/enhanced secret match `0`.
- Eng so'nggi production bundle qayta tekshirildi: modern publishable key 1, JWT-like legacy key 0, legacy env nomi yo'q, format guard mavjud; Auth `200`, Realtime `OPEN`, console error/Vite overlay/overflow `0`. Keyingi hujjat commitida keraksiz yangi production rebuild siklini oldini olish uchun Netlify'ning `[skip netlify]` commit markeri ishlatiladi.

Fayllar/state: `f9152c6`, GitHub CI `31462960098`, Netlify `6a7ab804ea3f550008240f11`, 4-tilli STATUS/DEVLOG.

## 2026-08-11 — PR #6 merge, Codex P1 closeout va final no-fallback deploy yakunlandi

- No-fallback kod va 4-tilli hujjatlar `85cb241` commitida `agent/remove-legacy-supabase-anon-fallback`ga push qilindi. Draft PR #6 ready-for-reviewga o'tkazildi; GitHub `frontend-security-gate` run `31461980468` 48 soniyada `success`, Netlify preview `6a7ab3ed99861d0008a32837` ready, Vercel deployment `EPxGDaLxfNeKnHPKfwsUzxp7sZfd` ready bo'ldi. PR #6 `2b71a4990e6cdba5c822379821c27816b6854185` bilan `main`ga squash-merge qilindi.
- Merge'dan keyin kelgan Codex reviewda bitta unresolved P1 thread topildi: canonical PLAN/STATUS/DEVLOG commit yaratilganidan keyin ham commitni keyingi amal deb ko'rsatgan va IDni yozmagan. Finding to'g'ri; ushbu append-only entry va 4-tilli STATUS/PLAN closeout commit/PR/CI/deploy IDlarini yozib, tugallangan itemni faol rejadan olib tashlaydi. User reply/resolve so'ramagani uchun GitHub threadga yozilmadi va u resolve qilinmadi.
- Merge commitning clean tracked snapshotidan manual production deploy qilindi. Birinchi sandboxed urinish npm registry DNS `ENOTFOUND` bilan tugadi; ayni command network approval bilan qayta ishlatilib muvaffaqiyatli yakunlandi. Netlify deploy `6a7ab5474835d660f21249cd`, build `6a7ab5464835d660f21249cb`, `ready`, published `2026-08-11T05:39:38.297Z`, 82s, plugin `success`; 87,160 scanned faylda normal/enhanced secret match `0`.
- Production browser acceptance: 2 script, modern publishable key 1, JWT-like legacy key 0, `VITE_SUPABASE_ANON_KEY` nomi yo'q, `sb_publishable_...` format guard mavjud; Auth settings HTTP `200`, Realtime WebSocket `OPEN`. Login mazmunli render bo'ldi, console error/Vite overlay/horizontal overflow `0`.
- Keyingi faol ish: Company Dashboard “Biznes holati” panelining authenticated production dark-mode vizual rechecki; 2026-08-21gacha GHSA-qwww metadata exceptionini qayta ko'rish; undan keyin AI Hujjatchi PDF/DOCX/Storage.

Fayllar/state: PR #6, `frontend/src/app/config.ts`, `frontend/src/app/__tests__/config.test.ts`, `frontend/src/env.d.ts`, 4-tilli STATUS/PLAN/DEVLOG/FIRST_PUSH, Netlify production env/deploy.

## 2026-08-11 — Supabase publishable-key production handoffi bajarildi, source publish tayyorlandi

- Oldingi holatda frontend yangi publishable keyni birinchi tanlasa-da, Netlify'da modern env yo'q va production bundle legacy anon fallbackni ishlatar edi. Supabase production projectida faol modern `sb_publishable_...` key mavjudligi qiymatini loglamasdan tekshirildi; Netlify'da `VITE_SUPABASE_PUBLISHABLE_KEY` public build env sifatida barcha Personal-plan scope/contextlariga o'rnatildi.
- `main`ning clean tracked snapshoti Netlify productionga deploy qilindi: deploy `6a7a9c1ec552d009a42c6f97`, build `6a7a9c1ec552d009a42c6f95`, `ready`, published `2026-08-11T03:51:28.742Z`, 33s, plugin `success`, 87,160 scanned faylda secret match `0`. Bundle ichida modern key prefixi 1 marta, project legacy JWT esa 0 marta topildi; Auth settings HTTP `200`, Realtime WebSocket `OPEN`, login console/Vite overlay errorlari va horizontal overflow `0` bo'ldi.
- Rollout tasdiqlangach Netlify'dagi faqat `VITE_SUPABASE_ANON_KEY` frontend env o'chirildi; modern publishable env saqlandi. Supabase legacy API keyning o'zi revoke qilinmadi. `config.ts` endi faqat `VITE_SUPABASE_PUBLISHABLE_KEY`ni qabul qiladi va `sb_publishable_` formatini fail-fast tekshiradi; eski env tipi/fallback va fallback testi olib tashlandi, negative contract test qo'shildi. 4-tilli `FIRST_PUSH` ko'rsatmasi modern keyga o'tkazildi.
- Verifikatsiya: targeted config 3/3 test `PASS`; TypeScript `PASS`; modern test env bilan Vitest 23/23 fayl, 108/108 test `PASS`; production build 3700 modul `PASS`; security gate 9 fayl `PASS`; `git diff --check` `PASS`. Lokal `.env`da modern key yo'qligini ko'rsatgan dastlabki full run 13 suite/56 testni o'tkazib, 10 suite'ni aynan config fail-fastda to'xtatdi; maxfiy lokal fayl o'zgartirilmadi.
- Source va hujjatlar lokal `agent/remove-legacy-supabase-anon-fallback` branchida. Dastlab sandbox ichidagi `gh auth status` tokenni invalid ko'rsatdi; user loginidan keyin system keyring bilan qayta tekshiruv `sherzot` accounti va `repo/workflow` scope'larini tasdiqladi. Birinchi keyingi amal: explicit staging/commit/push/PR, CI va final bundle/Auth/Realtime recheck.

Fayllar/state: `frontend/src/app/config.ts`, `frontend/src/app/__tests__/config.test.ts`, `frontend/src/env.d.ts`, `docs/FIRST_PUSH.md`, 4-tilli STATUS/PLAN/DEVLOG/FIRST_PUSH, Netlify env va production deploy.

## 2026-08-10 — Inverse kontrast hotfixlari productionga chiqarildi

- PR #4 Codex reviewidagi DEVLOG closeout topilmasi PR #5ning 4-tilli hujjat commitida bajarildi. PR #5 Codex reviewidagi yagona P1 topilma green gate identifikatorlari yetishmasligi edi; GitHub run, Netlify preview va Vercel deployment ID'lari STATUS/DEVLOGga qo'shilib `67ab618` bilan `main`ga push qilindi. GitHub threadlariga reply/resolve berilmadi.
- Landing fixi PR #4 `700483d`, Company Dashboard fix/test/docs PR #5 `2466200` bilan `main`ga squash-merge qilingan. Netlify production deploy `6a79e664a453161423131204` `ready`, build `6a79e664a453161423131202`, published `2026-08-10T14:56:55.975Z`, deploy time 81s, plugin state `success`; 87,160 scanned faylda secret match `0`.
- Production browser dark mode'da Why Us 6/6 sababni topdi: title ranglari `rgb(244,243,239)`, izohlar 65% inverse foreground, fon `rgb(17,19,24)`; overflow `0`, console error/Vite overlay yo'q va sahifa mazmunli render bo'ldi.
- Company Dashboard kodi production bundle ichida va 23/23 fayl, 108/108 test baseline'i green. Credential bo'lmagani uchun authenticated “Biznes holati” paneli agent browserda ochilmadi; birinchi keyingi action userning shu panelni production dark mode'da vizual qayta tekshirishidir. Shundan keyin publishable-key handoff davom etadi.

Fayllar/state: PR #4/PR #5 frontend fixlari, frontend deploy source `67ab618`, Netlify production deploy va 4-tilli STATUS/PLAN/DEVLOG.

## 2026-08-10 — Landing va Company Dashboard inverse kontrasti tuzatildi

### Kontekst va bajarilgan ish

- User Rahbar Kompaniya profili va Super Admin dashboardining oldingi authenticated production smoke-testlari muvaffaqiyatli o'tganini tasdiqladi.
- Landingdagi “Nega global bozorda aynan biz?” blokining 01–06 sarlavha/izohlari fixed qora inverse panel ichida theme-dependent `background` tokenini ishlatgan. Dark mode'da token ham qorayib matn fon bilan qo'shilgan. Title'lar `--editorial-inverse-fg`, izohlar shared `editorial-inverse-muted` tokeniga o'tkazildi; fix `c59ed82`/PR #4 orqali `700483d` bilan `main`ga merge qilindi.
- Company Dashboard “Biznes holati” panelida ayni pattern heading, update, status, bo'lim label/foizlari va SVG trackda topildi. Barchasi inverse foreground/muted contractiga o'tkazildi; panel ichida `text-background` qaytishini bloklaydigan `DashboardPage` regressiya testi qo'shildi (`4184ddb`, PR #5).
- PR #4 Codex reviewidagi yagona unresolved P1 topilma majburiy DEVLOG closeout yo'qligi edi; ushbu 4-tilli entry va STATUS/PLAN sinxronizatsiyasi shu feedbackni kod o'zgartirmasdan yopadi.

### Verifikatsiya va qolgan ish

- Node `22.18.0`: TypeScript `PASS`; Vitest 23/23 fayl, 108/108 test `PASS`; production build `PASS` (3700 modul); security gate 9 build/Netlify fayli `PASS`; `git diff --check` `PASS`.
- Lokal browser dark/light mode'da Why Us 6/6 sababni topdi: title `rgb(244,243,239)`, izoh inverse foreground 65%, fon `rgb(17,19,24)`; overflow `0`, console error va Vite overlay yo'q. Screenshot: `/private/tmp/abc-why-us-dark.png`.
- Authenticated dashboard browser sessiyasi credential'siz takrorlanmadi; ayni inverse tokenning computed browser kontrasti landingda, dashboard markup contracti esa yangi unit testda tasdiqlandi. PR #5 code-only GitHub run `31399285836` va final docs run `31399751738` `success`; Netlify code preview `6a79e27ae3c42e00088ffd45` ready, latest docs-only deploy `6a79e3b03648850008d64852` canceled; Vercel final deployment `Cg6Bt5HG1JJrGvwzDYaJqokQQU2q` ready. PR #5 `2466200` bilan `main`ga merge qilindi; keyingi action Netlify production deploy va user dark-mode smoke-testidir.

### Fayllar

- `frontend/src/features/landing/components/WhyUsSection.tsx`
- `frontend/src/features/reports/pages/DashboardPage.tsx`
- `frontend/src/features/reports/__tests__/DashboardPage.test.tsx`
- `docs/{STATUS,PLAN,DEVLOG}.md`
- `docs/{English,Russian,日本語}/{STATUS,PLAN,DEVLOG}.md`

## 2026-08-10 — PR #3 review hotfixi va production rollout yakunlandi

### Kontekst va bajarilgan ish

- `agent/fix-landing-localization-copy`dagi o'zgarishlar `be047c4` bilan commit/push qilindi; PR #3 GitHub Actions run `31393176016` green bo'lgach `79be466` bilan `main`ga squash-merge qilindi.
- Codex reviewidagi ikki P2 topilma tekshirildi. Global form padding qoidasi ikonali `pl-8` inputlarning chap insetini bosib, Admin Audit va Knowledge Base qidiruv placeholderlarini ikonaga yaqinlashtirayotgani tasdiqlandi; `pl-8` uchun `32px` override qo'shilib `aee6692` bilan bevosita `main`ga push qilindi. Ikkinchi topilma bo'yicha STATUS/PLAN'dagi eski “lokal/deploy pending” holati ushbu closeout bilan yangilandi.
- Supabase `bright-api` productionga deploy qilindi: version 75, `ACTIVE`, `verify_jwt=false`. Netlify production hotfix deploy `6a79d69c9aa5a6bcf326e83c` `ready` holatda 2026-08-10T13:50:02.498Z da published bo'ldi.

### Verifikatsiya va qolgan ish

- Node `22.18.0`: TypeScript `PASS`; Vitest 22/22 fayl, 107/107 test `PASS`; production build `PASS` (3700 modul); security gate 9 build/Netlify fayli `PASS`; `git diff --check` `PASS`.
- Lokal browser computed checkda dinamik `input.pl-8` chap paddingi `32px`, o'ng `16px`, yuqori `12px`; login mazmunli render bo'ldi, overlay/page error/overflow topilmadi. Production landingda `Nimalar avtomatlashadi?` mavjud, xitoy/turk/koreys copy yo'q, overflow `0`, `pl-8` chap padding `32px`, console/page error yo'q. Authsiz `/admin` `/login`ga xavfsiz redirect bo'ldi.
- Production Edge health `200` va `{"status":"ok"}` qaytardi. User credentiallari berilmagani uchun Rahbar Kompaniya profili va Super Admin dashboardining authenticated oqimi bajarilmadi; birinchi keyingi action shu ikki rol bilan production smoke-testdir.

### Fayllar

- `frontend/src/styles/editorial.css`
- `docs/{STATUS,PLAN,DEVLOG}.md`
- `docs/{English,Russian,日本語}/{STATUS,PLAN,DEVLOG}.md`

## 2026-08-10 — Lokalizatsiya, form/hover kontrasti va dashboard regressiyalari tuzatildi

### Kontekst va bajarilgan ish

- PR #2 `65abe2f` bilan `main`ga merge qilingan holat qayta tekshirildi; ish `main`dan ochilgan `agent/fix-landing-localization-copy` branchida bajarildi. Mavjud uchta untracked user fayliga tegilmadi.
- Landingning o'zbek, rus, ingliz va yapon nusxalari imlo/uslub bo'yicha tekshirildi. Aralash yozuvdagi `Nimalар avtomatlashadi?` to'liq lotincha `Nimalar avtomatlashadi?`ga almashtirildi. “Kim uchun?” qismida tizimda yo'q xitoy/turk/koreys tillari olib tashlanib, faqat o'zbek, rus, ingliz va yapon tillari qoldirildi; til statistikasi va pricing copy ham shu kontraktga moslandi.
- Barcha matnli input/select/textarea uchun 16 px gorizontal va 12 px vertikal ichki padding markazlashtirildi; password/search icon offsetlari saqlandi, label-control oralig'i 8 px qilindi. Shared Input/Textarea/Select 44 px control kontraktiga o'tdi.
- Dark mode'dagi solid light `hover:bg-*` utilitylari neutral/brand/status dark tokenlariga bog'landi; white-on-white ko'rinmas hover holati yopildi.
- Rahbarning Kompaniya profili GET/PATCH so'rovlari tenant ID'ni URL'da bergan, lekin `apiRequest`ga `tenantId` uzatmagani sabab `X-Tenant-Id` yuborilmagan va backend `Tenant context topilmadi.` qaytargan. Tenant profile API helperi yaratilib ikkala so'rov tuzatildi; Employee Detail'dagi ayni pattern ham yopildi.
- Super Admin crashining sababi Edge AI stats javobidagi `cost` va frontend kutgan `cost_usd` nomlari mos emasligi edi. Server contracti `cost_usd`ga tuzatildi, frontend eski/qisman javoblarni finite raqamlarga normallashtiradi. `/admin` uchun maxfiy stackni ko'rsatmaydigan route error fallback qo'shildi.

### Verifikatsiya va qolgan ish

- Node `22.18.0`: TypeScript `PASS`; Vitest 22/22 fayl, 107/107 test `PASS`; production build `PASS` (3700 modul); security gate 9 build/Netlify fayli `PASS`; `git diff --check` `PASS`.
- Agent-browser: 4/4 landing locale desktopda tekshirildi; obsolete tillar yo'q va horizontal overflow `0`. 390×844 mobil Uzbek landingda title/copy va overflow `0`; browser page error yo'q. Dark login computed padding emailda `12/16/12/16`, passwordda `12/44/12/16`; hover fon `rgb(24, 28, 34)`, matn `rgb(243, 244, 246)`.
- Lokal `deno` mavjud emasligi sabab Edge Function alohida Deno typecheck qilinmadi. Kod hali commit/push/deploy qilinmagan; productiondagi tenant/admin tuzatishlari branch merge va frontend/`bright-api` deploydan keyin kuchga kiradi. Birinchi keyingi action: branchni review/commit/push qilish, CI'dan keyin frontend va Edge'ni deploy qilib Rahbar profile hamda Super Admin login smoke-testini bajarish.

### Fayllar

- `frontend/src/features/landing/{i18n.ts,__tests__/landingDomain.test.ts}` va `frontend/src/app/i18n.ts`
- `frontend/src/styles/{editorial.css,theme-indigo-slate.css}` va `frontend/src/shared/ui/{input,textarea,select}.tsx`
- `frontend/src/features/tenants/{api/tenantsApi.ts,pages/TenantSettingsPage.tsx,__tests__/tenantsApi.test.ts}`
- `frontend/src/features/hr/pages/EmployeeDetailPage.tsx`
- `frontend/src/features/admin/{api/adminApi.ts,__tests__/adminApi.test.ts}`
- `frontend/src/app/{router.tsx,RouteErrorPage.tsx}`
- `supabase/functions/server/index.ts`
- `docs/{STATUS,PLAN,DEVLOG}.md` va uchta tarjima to'plami

## 2026-08-08 — Hero typography va form spacing sinchiklab tuzatildi

- LP hero headline max-size yana pasaytirildi, tracking normalga yaqinlashtirildi va line-height oshirildi; browser screenshotda uzun Uzbek sarlavha endi yumshoqroq, 3 qatorli va o‘qilishi qulay.
- Global `label + input/select/textarea` oralig‘iga 6px breathing space qo‘shildi; contact form browser computed tekshiruvda label/control overlap topilmadi.
- Agent-browser visual smoke-check: landing va contact route’lari content bilan render bo‘ldi, Vite overlay yo‘q.

## 2026-08-08 — Visual consolidation va title scale refinement

- Portfolio-inspired visual qoidasi product/admin/HR surface’lariga yanada kuchaytirildi: dekorativ purple/pink ranglar semantic blue/neutral palette’ga bog‘landi, notification/template/HR signal emoji’lari lucide ikonkalarga almashtirildi.
- Landing hero sarlavhasi va umumiy editorial title scale kichraytirildi; uzun Uzbek hero copy endi birinchi viewportda yengilroq va o‘qilishi qulayroq.
- Harf tracking va line-height kengaytirildi; title va paragraph matnlari bir-biriga yopishib qolmaydi.
- TypeScript va landing/docs targeted tests: `PASS`.

## 2026-08-08 — PR #2 review commentlari yopildi

- Dark-system kontrast feedbacki tuzatildi: editorial inverse surface va header endi theme’dan mustaqil `#111318`/`#f4f3ef` tokenlaridan foydalanadi; contact/register/auth inverse content o‘qilishi saqlandi.
- Landing `Explore system` CTA’si `landingI18n`ga qo‘shilib Uzbek, Russian, English va Japanese bo‘yicha lokalizatsiya qilindi.
- Canonical `STATUS.md` snapshotidagi browser/commit pending contradictioni tuzatildi va 4 til nusxasi sinxronlashtirildi.
- Browser regression: dark contact computed inverse background/header, form content va no-overflow; Russian va Japanese locale switch CTA’lari tekshirildi.
- Full regression: 21/21 test fayli, 101/101 test, production build, 9-file security gate va `git diff --check` — `PASS`.

---

## 2026-08-08 — Redesign commit, push va preview CI yakunlandi

- Portfolio-inspired redesign `83bc7e0` (`feat: redesign frontend in portfolio style`) commit qilindi va `agent/portfolio-inspired-redesign` branchi `origin`ga push qilindi.
- PR #2 ochiq: https://github.com/sherzot/ai-business-concierge/pull/2
- GitHub `frontend-security-gate` run `31240118332` `success`; Vercel preview `success`; Netlify Deploy Preview `https://deploy-preview-2--ai-business-concierge1.netlify.app` ready.
- PR `main`ga merge qilinmagan va production deploy qilinmagan. Keyingi faol ish: Netlify publishable-key handoff, keyin AI Hujjatchi PDF/DOCX/Storage.

---

## 2026-08-08 — Portfolio-inspired to'liq frontend redesign lokal yakunlandi

### Bajarildi

- `sherzot/Portfolio`ning warm canvas, qora tipografiya, yagona Sher-blue accent, divider-based kompozitsiya va yengil motion tili AI Business Concierge'ga mahsulotga mos tarzda ko'chirildi; Portfolio kodi nusxalanmadi.
- Yangi global tokenlar, editorial primitivlar, brand mark/lockup va product operational-system SVG yaratildi. Light/dark theme, reduced-motion va focus-visible holatlari saqlandi.
- Landing, contact/company registration, login/forgot/reset/setup-account, product sidebar/topbar, dashboard, Inbox, Tasks, Docs, Settings va admin shell qayta dizayn qilindi. Qolgan eski modullar yagona compatibility layer orqali warm/ink/blue tizimiga moslandi.
- Auth sahifalaridagi takroriy layout yagona `AuthShell`ga yig'ildi; public form label/input bog'lanishlari va password-toggle aria labellari yaxshilandi.

### Verifikatsiya va chegara

- `git diff --check`, TypeScript, 21/21 test fayli va 101/101 test, production build va 9-file security gate — `PASS`; production dependency audit high/critical `0`.
- Build muvaffaqiyatli, oldindan ma'lum bloklamaydigan warninglar saqlanadi: ~1.76 MB main chunk, `supabase.ts` mixed import va eski Browserslist data.
- `agent-browser` Chrome runtime bilan o'rnatildi va browser acceptance bajarildi: desktop landing, mobile landing, login, forgot-password va contact route'lari mazmunli render bo'ldi; error overlay, browser error va horizontal overflow topilmadi. Annotated screenshots `/private/tmp/abc-landing.png`, `/private/tmp/abc-mobile.png`, `/private/tmp/abc-login.png`da saqlandi.
- Keyingi Vite route smoke-checkda `/`, `/login`, `/forgot-password`, `/contact`, `/app` va `/admin` barchasi `200` status va SPA shell bilan qaytdi; server tartibli to'xtatildi.
- Ishlar local `agent/portfolio-inspired-redesign` branchida, base `df42ecf`; hali commit/push/deploy qilinmagan.

### Keyingi qadam

1. Browser acceptance topilmalari bo'lmagani uchun redesignni commit/push qilish va GitHub CI/Netlify previewni tekshirish.
2. Shundan so'ng faol product rejasidagi Netlify publishable-key handoff va AI Hujjatchi ishlariga qaytish.

---

## 2026-08-08 — Supabase CLI v2.112.0 va fresh local-infra regressiyasi

### Yangilash va topilmalar

- Official Supabase Homebrew formulasi tor `brew trust --formula supabase/tap/supabase` ruxsati bilan tanlandi. Core formula oraliqda `v2.111.0`ni o'rnatganidan keyin official tap orqali CLI `v2.112.0`ga yangilandi; keng tap trust berilmadi.
- Official upgrade tavsiyasiga ko'ra oldingi local-only volume backup qilinmay o'chirildi. Production schema/data va linked migration historyga tegilmadi.
- `v2.112.0`da `functions serve` function nomini positional argument sifatida qabul qilmaydi; local acceptance barcha functionlarni `supabase functions serve --no-verify-jwt` bilan serve qiladi.
- Fresh Postgres image implicit CRUD grantlariga tayanib bo'lmasligini ko'rsatdi. Core baseline backend boshqaradigan dastlabki jadvallar uchun aniq `service_role` grantlari bilan to'ldirildi.
- pgTAP direct `user_tenants` o'qishini bo'sh natija deb emas, aniq `42501 permission denied` deb tekshiradigan bo'ldi. Edge fixture yangi `sb_secret_...` API key va legacy service-role JWT'ni alohida headerlarda ishlatadi; qiymatlar log/hujjatga yozilmadi.

### Yakuniy verifikatsiya

- Toza local bazada 32/32 migratsiya replay bo'ldi. Cold-start health probe warm-up paytida timeout berdi, lekin diagnostik startdan keyin barcha enabled containerlar `healthy`; Storage/Auth/Studio endpointlari `200` bo'ldi.
- `supabase test db`: 1 fayl, 21/21 test — `PASS`. Real local Auth-token Edge acceptance: 8/8 — `PASS`.
- Node `22.18.0`: type-check, 21/21 test fayli va 101/101 test, production build, 9-file security gate muvaffaqiyatli; production dependency audit high/critical `0`.
- Local Edge server va Supabase stack tekshiruvdan keyin tartibli to'xtatildi.

### Fayllar

- `supabase/migrations/20250212000000_core_schema_baseline.sql`
- `supabase/tests/database/realtime_tenant_isolation.test.sql`
- `supabase/tests/integration/edge_tenant_authorization.test.mjs`
- `docs/{STATUS,PLAN,DEVLOG}.md` va uchta tarjima to'plami

---

## 2026-08-08 — Migration history va local Storage drift yopildi

### Production migration history

- Joriy Supabase changelog va CLI migration hujjatlari tekshirildi. `db push --dry-run` backdated `20250212000000_core_schema_baseline.sql` remote historyda yo'qligini, `--include-all --dry-run` esa faqat shu faylni rejalayotganini ko'rsatdi.
- Production metadata read-only tekshirildi: baseline kutgan 10/10 jadval, 13/13 index, `pgcrypto` va barcha 10 jadvaldagi RLS allaqachon mavjud edi.
- SQL'ni qayta ishlatish o'rniga `supabase migration repair 20250212000000 --status applied --linked` bajarildi. Bu faqat migration-history yozuvini qo'shdi; schema va business data o'zgarmadi.
- Yakuniy `migration list` local/remote versiyalar to'liq tengligini, `db push --linked --dry-run` esa `Remote database is up to date` holatini tasdiqladi.

### Local Storage/full-stack health

- Stale linked metadata local Storage/Auth'ni `v1.58.1/v2.189.0`ga pin qilgan edi. `supabase link`dan keyin pinlar productionga mos `v1.68.1/v2.195.0`ga yangilandi; repo fayllari o'zgarmadi.
- Yangilangan image'lar bilan exclusionsiz local stack ishga tushirildi. Dastlab 2 soniyalik health probe warm-up paytida timeout berdi; diagnostik startdan keyin barcha enabled Supabase containerlari `healthy` bo'ldi.
- Gateway smoke-testlari: Storage `/storage/v1/status` `200`, Auth `/auth/v1/health` `200`, Studio profile `200`.
- `imgproxy` image transformations configda yoqilmagani uchun ataylab stopped; capability kerak bo'lmaguncha bo'sh infratuzilma sifatida yoqilmaydi. Local stack tekshiruvdan keyin to'xtatildi.

### Qolgan operatsion eslatma

- O'rnatilgan Supabase CLI `v2.101.0`, mavjud yangilanish `v2.112.0`; bu tekshiruvlarni bloklamadi.

### Fayllar

- Production migration history: `20250212000000` applied deb muvofiqlashtirildi
- Local-only linked service metadata yangilandi (`supabase/.temp`, Gitga kirmaydi)
- `docs/{STATUS,PLAN,DEVLOG}.md` va uchta tarjima to'plami

---

## 2026-08-08 — Qolgan acceptance tekshiruvlari yopildi

### Fresh migration stack

- Toza lokal DB birinchi urinishda yiqildi: asosiy jadvallar tarixan `supabase/schema.sql` bilan yaratilgan, ammo migratsiya tarixida foundation yo'q edi. Replay keyin `20260417134151_phase0_new_tables.sql` ichidagi noto'g'ri `DO/EXCEPTION` blokida ham to'xtadi.
- CLI scaffoldidan `20250212000000_core_schema_baseline.sql` yaratildi. U seed va policylarni takrorlamasdan asosiy jadvallar/indexlar/RLSni idempotent yaratadi; mavjud muhitga xavfsiz no-op bo'ladi.
- Tarixiy trigger loopiga ichki `BEGIN … EXCEPTION … END` bloki qo'shildi. Shundan keyin bo'sh lokal bazada 32/32 migratsiya oxirigacha replay bo'ldi.
- Backdated baseline productionga yuborilmadi va `20250212000000` remote migration historyda hali yo'q. Keyingi production DB migrationidan oldin dry-run qilib idempotent no-op apply yoki history repair yo'li tanlanadi.
- Linked project va local CLI service-version drift sabab Storage health-check nosog'lom bo'ldi; DB/Auth/Realtime/Edge acceptance stacki `storage-api,imgproxy`ni chiqarib muvaffaqiyatli ishga tushdi. Bu file-storage acceptance emas.
- Lokal `supabase test db`: 1 fayl, 21 test — `PASS`.

### Real Auth tokenli Edge integration

- `supabase/tests/integration/edge_tenant_authorization.test.mjs` qo'shildi. Test faqat local Auth/REST/Edge'da vaqtinchalik tenant va userlar yaratadi, token/keylarni chiqarmaydi va fixturelarni `finally`da tozalaydi.
- `bright-api` real access tokenlari bilan 8/8 holat o'tdi: active own-tenant `200`; cross-tenant, blocked va terminated `401 TENANT_REQUIRED`; super-admin cross-tenant va admin route `200`; blocked admin `403 FORBIDDEN`; employee privileged member-create `403 FORBIDDEN_ROLE`.
- Production Auth user yoki production data yaratilmagan. Local Edge server va Supabase containerlari testdan keyin to'xtatildi; local DB volume backup qoldi.

### Fayllar

- `supabase/migrations/20250212000000_core_schema_baseline.sql`
- `supabase/migrations/20260417134151_phase0_new_tables.sql`
- `supabase/tests/integration/edge_tenant_authorization.test.mjs`
- `docs/{STATUS,PLAN,DEVLOG}.md` va uchta tarjima to'plami

---

## 2026-08-08 — Realtime tenant isolation va Edge authorization qotirildi

### Topilma va qaror

- Production reproducer faol tenant a'zosi o'z `tasks` va `inbox_items` yozuvlarini ko'ra olmasligini ko'rsatdi: policy RLS yoqilgan, ammo policy'siz `user_tenants`ni subquery qilgani uchun default-deny ishlagan. `notifications` esa membership statusini umuman tekshirmas edi.
- Tarixiy migratsiyalar `user_tenants.status` uchun ikki xil kontrakt qoldirgan: production faqat `active/terminated`ni qabul qilgan, kod esa `password_pending/password_set/blocked`ni ham yozadi.
- `getTenantContext` JWT ichidagi `tenant_id/role`ni DB membership statusisiz qabul qilgan; takroriy admin route tekshiruvlari ham active membership/tenantni talab qilmagan.

### Bajarildi

- `20260808014845_harden_realtime_tenant_authorization.sql` productionga qo'llandi: status kontrakti besh lifecycle holatiga birlashtirildi; `private.is_active_tenant_member()` yaratildi; `tasks`, `inbox_items`, `notifications` browser uchun read-only qilindi va policylar faol membership hamda faol tenantga bog'landi.
- `supabase/tests/database/realtime_tenant_isolation.test.sql` 21 ta tranzaksion pgTAP fixture bilan yaratildi. Testlar real `authenticated` DB role/JWT setting, cross-tenant SELECT, uch jadvaldagi INSERT/UPDATE/DELETE deniali, blocked membership va status kontraktini tekshiradi; oxirida `ROLLBACK` qiladi.
- Edge tenant context header/JWT tenant tanlovini DB'da qayta tasdiqlaydi, faqat faol tenant/a'zolikni qabul qiladi va faol `super_admin` cross-tenant huquqini saqlaydi. DB roli canonical bo'ldi.
- `/auth/me` faqat faol assignment va faol tenantlarni qaytaradi. Barcha `/admin/*` route'lar oldiga faol `super_admin/sub_admin` assignment va faol source tenantni talab qiladigan yagona middleware qo'shildi.
- `bright-api` v74 productionga deploy qilindi.

### Verifikatsiya

- Pre-fix pgTAP: 4/21 fail; migrationdan keyin: `ok 21`. Fixture ma'lumotlari saqlanmadi.
- Production metadata: helper `private` sxemada `SECURITY DEFINER`, `search_path=""`; `anon` EXECUTE yo'q, `authenticated` EXECUTE bor. Uch Realtime jadvalida `authenticated` uchun faqat SELECT va bittadan SELECT policy mavjud.
- Migration historyda `20260808014845` mavjud. Security Advisor yangi error bermadi; ma'lum warninglar `vector` public schema va Leaked Password Protection o'chiqligi. Policy'siz server-only jadvallar INFO/default-deny.
- `bright-api` v74 ACTIVE; health `200`; authsiz tenant route `401 TENANT_REQUIRED`; authsiz admin route `401 UNAUTHORIZED`.
- Frontend regression: type-check, 21/21 test fayli va 101/101 test, build, 9-file security gate muvaffaqiyatli; dependency audit high/critical `0`.

### Ochiq verifikatsiya chegarasi

- Docker ishlamagani sabab fresh local Supabase migration/test stacki ishlatilmadi.
- Active/blocked/terminated va role `403` uchun haqiqiy Edge token integration testi maxsus non-production Auth fixturelarini talab qiladi. Productionda vaqtinchalik Auth user yaratilmagan.
- Netlify publishable-key env rollout alohida ochiq ish bo'lib qoladi.

### Fayllar

- `supabase/migrations/20260808014845_harden_realtime_tenant_authorization.sql`
- `supabase/tests/database/realtime_tenant_isolation.test.sql`
- `supabase/functions/server/index.ts`
- `docs/{STATUS,PLAN,DEVLOG}.md` va uchta tarjima to'plami

---

## 2026-08-08 — Risk scanner uchun to'g'ridan-to'g'ri Data API kirishi yopildi

### Kontekst va qaror

- Production inventarizatsiyasi 32/32 public tableda RLS, 8/8 viewda `security_invoker` va 6/6 `SECURITY DEFINER` funksiyada fixed `search_path` hamda `anon/authenticated` uchun yopiq EXECUTE grantlarini tasdiqladi.
- `risk_scans` va `risk_findings` faqat `bright-api`ning service-role clienti orqali ishlatiladi; API `super_admin/sub_admin` rolini tekshiradi. DBdagi eski `auth.role() = 'authenticated'` SELECT siyosati esa istalgan login qilgan foydalanuvchiga bevosita Data API o'qishini ochib qo'ygan edi.
- Productionda `20260724132314_harden_internal_functions_and_rpc_grants`, repoda esa aynan shu SQL `20260724130852_...` nomida bo'lgan. SQL matni production history bilan tengligi tekshirilib, lokal fayl production timestampiga nomlandi; migration history `repair` qilinmadi.

### Bajarildi

- `20260807153154_lock_down_risk_scanner_tables.sql` yaratildi va productionga qo'llandi.
- Ikkala risk jadvalidagi eski read/service policylar olib tashlandi; `anon` va `authenticated` uchun barcha table privilege'lar bekor qilindi; `service_role` CRUD saqlandi va RLS yoqilgan holda qoldi.
- Security o'zgarishlari `3e383b1` commitida `origin/main`ga push qilindi; GitHub CI run `31193931735` to'liq `success` yakunlandi.
- Publishable-key commit `35d4b91` uchun GitHub CI run `31192041119` green, Netlify production deploy `ready` ekanligi tasdiqlandi. Production bundle hali legacy anon fallback ishlatadi: Netlify CLI login/env rollout qolgan, eski env/fallback olib tashlanmadi.

### Verifikatsiya

- Production metadata: risk jadvallarida RLS `true`, policy soni `0`; `anon/authenticated` SELECT/INSERT/UPDATE/DELETE barchasi `false`; `service_role` CRUD `true`.
- Migration history lokal va remote versiyalar uchun to'liq mos.
- Security Advisor: error `0`; ma'lum warninglar — `vector` public schema va Leaked Password Protection o'chiq. Policy'siz jadvallar INFO/default-deny bo'lib qoladi.
- Production `bright-api` health `200`; autentifikatsiyasiz risk scans endpoint `401`; publishable key bilan anonim `risk_scans` Data API SELECT ham `401`.
- `npm run typecheck` — muvaffaqiyatli; `npm run test:run` — 21/21 fayl, 101/101 test; build va 9-file security gate — muvaffaqiyatli; production audit — exceptiondan tashqari high/critical `0`.

### Keyingi qadam

1. Netlify CLI login, production publishable env, redeploy va Auth/Realtime smoke-testni yopish.
2. Test tenant/user fixturelari bilan cross-tenant CRUD/role denial va `user_tenants`ga bog'liq Realtime/RLS oqimini tekshirish.
3. Har bir service-role Edge route ichki authorizationini audit qilish.

### Fayllar

- `supabase/migrations/20260724132314_harden_internal_functions_and_rpc_grants.sql` (production timestampiga nomlandi)
- `supabase/migrations/20260807153154_lock_down_risk_scanner_tables.sql` (yangi)
- `docs/{STATUS,PLAN,DEVLOG}.md` va uchta tarjima to'plami

---

## 2026-08-08 — Publishable-key frontend contract lokal implementatsiya qilindi

### Kontekst va qaror

- Supabase joriy changelog va API-key migration hujjatlari tekshirildi: browser uchun `sb_publishable_...` tavsiya qilinadi; legacy `anon` 2026 oxirigacha deprecate qilinadi.
- Production Supabase loyihasida `default` publishable key borligi qiymatini chiqarmasdan tasdiqlandi.
- Zero-downtime rollout tanlandi: frontend yangi `VITE_SUPABASE_PUBLISHABLE_KEY`ni birinchi ishlatadi, local/rollback uchun legacy anon fallback vaqtincha qoladi. Edge Function `SUPABASE_ANON_KEY`/JWT oqimi bu slice'da o'zgarmadi.
- Netlify connector upsert muvaffaqiyatli deb javob berdi, ammo keyingi metadata list yangi keyni ko'rsatmadi. Shuning uchun Netlify env holati production bundle tekshirilguncha `UNKNOWN`; legacy env olib tashlanmadi.

### Bajarildi

- Config, TypeScript env contract, CI placeholder va `.env.example` publishable-key nomiga o'tkazildi.
- HR Candidate request session yo'q bo'lsa legacy public keyni `Authorization: Bearer`da yubormaydi; request fail-fast qiladi.
- Foydalanilmaydigan hardcoded legacy public key fayli olib tashlandi.
- Security gate frontendda `supabase.from/rpc/storage/functions` business-data bypasslarini va hardcoded Supabase credential literalini taqiqlaydi.
- `CLAUDE`, `DEPLOY_SETUP` va `CONNECTIONS`ning 4 til nusxasi yangi frontend contractga moslandi.

### Verifikatsiya

- Targeted: 2/2 test fayli, 5/5 test o'tdi.
- `npm run typecheck` — muvaffaqiyatli.
- `npm run test:run` — 21/21 test fayli, 101/101 test muvaffaqiyatli.
- `npm run build` — muvaffaqiyatli; oldingi chunk/mixed-import/Browserslist warninglari bloklamaydi.
- `npm run security:check` — 9 build/Netlify fayli va yangi source boundary gate muvaffaqiyatli.
- `npm run audit:production` — exception'dan tashqari high/critical advisory 0; GHSA-qwww vaqtinchalik metadata exceptioni 2026-08-21gacha.

### Keyingi qadam

O'zgarishlarni commit/push qilish, GitHub CI va Netlify deployni tekshirish, production bundle haqiqatan `sb_publishable_...` ishlatayotganini credentialni chiqarmasdan tasdiqlash, so'ng Auth/Realtime smoke-test o'tkazish. Faqat shundan keyin legacy frontend env/fallbackni olib tashlash mumkin.

### Fayllar

- `.github/workflows/ci.yml`
- `frontend/.env.example`, `frontend/src/env.d.ts`
- `frontend/src/app/config.ts`, `frontend/src/shared/lib/supabase.ts`
- `frontend/src/features/hr/candidates/api/candidatesApi.ts`
- `frontend/scripts/security-check.mjs`
- `frontend/src/app/__tests__/config.test.ts`
- `frontend/src/features/hr/__tests__/candidatesApi.test.ts`
- `frontend/src/utils/supabase/info.tsx` (olib tashlandi)
- `docs/{STATUS,PLAN,DEVLOG,CLAUDE,DEPLOY_SETUP,CONNECTIONS}.md` va tarjimalari

---

## 2026-08-07 — P0 commitlari push qilindi va yangi CI green

- Lokal `55ec941`, `a088fef` va `06b5756` commitlari `origin/main`ga push qilindi (`730b3bd..06b5756`).
- GitHub Actions `CI` run `31188866507` commit `06b5756` uchun 42 soniyada `success` yakunlandi.
- `frontend-security-gate`ning barcha qadamlari o'tdi: checkout, Node setup, clean install, typecheck, unit testlar, production dependency audit, production build va bundle/hosting security check.
- Shu bilan P0 lokal va remote baseline yakunlandi. Keyingi faol ish: React Router metadata exception muddatini kuzatish, so'ng publishable-key contract va Supabase/RLS authorization auditi.

---

## 2026-08-07 — GitHub CLI autentifikatsiyasi va remote CI tasdiqlandi

- `gh auth login --web` orqali `sherzot` akkaunti uchun GitHub CLI autentifikatsiyasi keyring'da muvaffaqiyatli tiklandi; token qiymati hujjat yoki logga yozilmadi.
- `gh auth status` HTTPS protocol va kerakli repository/workflow scope'lari bilan login faol ekanini tasdiqladi.
- Remote `CI` workflow active. `main`dagi oxirgi remote commit `730b3bd` uchun run `30099108015` `success` holatida yakunlangan.
- Lokal `55ec941` va `a088fef` commitlari hali push qilinmagan; shu sabab yangi dependency audit gate uchun remote CI run hali mavjud emas.
- Keyingi qadam: pushni alohida tasdiqlash, so'ng yangi run'ni green holatigacha kuzatish.

---

## 2026-08-07 — P0 lokal baseline va dependency audit mustahkamlandi

### Kontekst

2026-07-24 dagi runtime holatini qayta tasdiqlash, hujjat tartibini alohida commit qilish va keyingi xavfsizlik ishlariga ishonchli baseline bilan kirish kerak edi. Dastlabki shell Node.js 21.4.0 bilan ishlayotgani aniqlandi; loyiha CI esa Node.js 22 ni kutadi. Shu tekshiruv vaqtida npm advisory metadata va React Router upstream advisory orasida ham tafovut topildi.

### Bajarildi

- Hujjatlar va doimiy session lifecycle o'zgarishlari `55ec941` (`docs: establish project status and session workflow`) lokal commitiga jamlandi; commit hali remote'ga push qilinmadi.
- Frontend runtime'i Node.js 22 ga `frontend/.nvmrc` va `package.json` `engines` orqali pin qilindi.
- `react-router-dom` va uning `react-router` dependency'si `7.18.2` ga yangilandi. React Router'ning upstream advisory'si bu versiyani v7 liniyasi uchun patched deb ko'rsatadi.
- npm/global advisory metadata hali eski range'ni qaytargani sabab CI uchun tor doiradagi `audit:production` gate yozildi. U audit network/API/JSON xatolarida va barcha boshqa high/critical advisory'larda fail qiladi; yagona vaqtinchalik metadata exception exact `react-router@7.18.2`ga bog'langan va 2026-08-21 da avtomatik eskiradi.
- GitHub Actions production audit qadami yangi scoped gate'ga o'tkazildi.

### Verifikatsiya

- Node.js `22.18.0`, npm `11.5.2` ostida `npm ci` — muvaffaqiyatli.
- `npm run typecheck` — muvaffaqiyatli.
- `npm run test:run` — 19/19 test fayli, 96/96 test muvaffaqiyatli.
- `npm run audit:production` — 0 ta exception'dan tashqari high/critical advisory; vaqtinchalik metadata exception aniq ko'rsatildi.
- Audit endpoint mavjud bo'lmagan holat alohida sinovda gate'ni fail qildi; registry access tiklanganda audit muvaffaqiyatli o'tdi.
- Raw `npm audit --omit=dev --audit-level=high` hali stale global metadata sabab 2 ta high natija ko'rsatadi; bu cheklov yashirilmaydi va 2026-08-21 gacha qayta ko'rib chiqiladi.
- `npm run build` — muvaffaqiyatli. Oldingi bloklamaydigan warninglar saqlanadi: katta main chunk, `supabase.ts` mixed import va eski Browserslist data.
- `npm run security:check` — 9 ta build/Netlify fayli tekshirildi, muvaffaqiyatli.
- Production smoke-test: `bright-api` health — `200`; auth'siz tenant-protected endpoint — `401 TENANT_REQUIRED`.
- Remote GitHub Actions holatini tekshirish bloklandi: lokal `gh` tokeni yaroqsiz. `gh auth login -h github.com` bajarilgach remote run tekshiriladi.

### Keyingi aniq qadamlar

1. GitHub CLI autentifikatsiyasini tiklash va remote Actions run'ni tekshirish.
2. Lokal commitlarni push qilish qarorini alohida tasdiqlash.
3. 2026-08-21 gacha React Router metadata exception'ini qayta tekshirish va imkon bo'lsa olib tashlash.
4. `sb_publishable_...` frontend contract, browser Supabase boundary va RLS/grant/tenant isolation auditiga o'tish.

### Fayllar

- `.github/workflows/ci.yml`
- `frontend/.nvmrc`
- `frontend/package.json`
- `frontend/package-lock.json`
- `frontend/scripts/audit-production.mjs`
- `docs/{STATUS,PLAN,DEVLOG}.md` va uchta tarjima to'plami

---

## 2026-08-07 — Har bir agent sessiyasi uchun majburiy hujjat lifecycle

### Kontekst

Sessiya yakuni protokoli `docs/README.md`da, DEVLOG qoidasi esa `docs/CLAUDE.md`da bor edi, lekin yangi Codex/agent sessiyasi bu hujjatlarni ish boshlashdan oldin o'qishini repo darajasida majburlovchi ko'rsatma yo'q edi.

### Bajarildi

- Repo ildizida `AGENTS.md` yaratildi; u har agent sessiyasiga tatbiq qilinadi.
- Majburiy startup tartibi yozildi: `README → STATUS → DEVLOG top entry → PLAN → git status`.
- Material o'zgarish uchun majburiy closeout yozildi: yangi DEVLOG entry, STATUS/PLAN update, kerak bo'lsa REQUIREMENTS/ROADMAP/ARCHITECTURE va 4 til sinxronizatsiyasi.
- Read-only savol bilan material repo o'zgarishi ajratildi; faqat o'qish uchun keraksiz DEVLOG yozish taqiqlandi.
- Secret/private data'ni hujjat yoki logga yozmaslik va documentation closeout tugamasa taskni “to'liq tugadi” demaslik qotirildi.
- `docs/README.md`dan `AGENTS.md`ga link qo'shildi; `CLAUDE.md`ning 4 til nusxasiga bir xil session lifecycle kiritildi.

### Verifikatsiya

- O'zgarishlar faqat agent/documentation qoidalariga tegishli; application runtime o'zgarmadi.
- `git diff --check` — muvaffaqiyatli.
- Barcha lokal Markdown linklari mavjud targetlarga yechildi.

### Fayllar

- `AGENTS.md` (yangi)
- `docs/README.md`
- `docs/{CLAUDE,English/CLAUDE,Russian/CLAUDE,日本語/CLAUDE}.md`
- `docs/{DEVLOG,English/DEVLOG,Russian/DEVLOG,日本語/DEVLOG}.md`

---

## 2026-08-07 — Hujjatlar source-of-truth tizimiga keltirildi

### Kontekst

`DEVLOG.md` eng to'liq tarixiy manba bo'lib qolgan, ammo `PLAN`, `ROADMAP`, `REQUIREMENTS` va `ARCHITECTURE`da eski checkboxlar hamda bir-biriga zid statuslar bor edi. Xususan, AI Hujjatchining birinchi slice'i bajarilgan bo'lsa ham “keyingi vazifa” deb turardi; HR Candidate esa arxitekturada etalon deb yozilgan, real kodda esa skeleton va `501 NOT_IMPLEMENTED` edi.

### Bajarildi

- `docs/README.md` — hujjatlar xaritasi, source-of-truth ustuvorligi va sessiya yakuni protokoli yaratildi.
- `docs/STATUS.md` — joriy phase, oxirgi tasdiqlangan texnik snapshot, capability holatlari, bloklar va next actionlar uchun canonical handoff yaratildi.
- Eski katta `PLAN.md` 2026-07-24 holatida `docs/archive/`ga saqlandi; yangi `PLAN.md` faqat faol P0/P1/P2 ishlarni saqlaydi.
- `ROADMAP.md` Phase 2 ning bajarilgan va qolgan qismlariga ajratildi.
- `REQUIREMENTS.md` `Done`, `Partial`, `Skeleton`, `Planned` statuslari bilan yangilandi va R-021 AI Hujjatchi binary output talabi qo'shildi.
- `ARCHITECTURE.md`da HR Candidate production-ready etalon emas, TODO/stublari bor target modular scaffold ekani aniqlandi.
- Phase 0 `FIRST_PUSH.md` tarixiy deb, integratsiya/setup fayllari esa joriy status bannerlari bilan belgilandi.
- `STATUS`, `PLAN`, `ROADMAP` va `REQUIREMENTS`ning English, Russian va Japanese nusxalari sinxronlandi.

### Verifikatsiya chegarasi

- Bu sessiyada faqat Markdown hujjatlari o'zgardi; application kodi, DB, Edge Function va hosting konfiguratsiyasi o'zgarmadi.
- Production, GitHub Actions, test va build qayta ishlatilmadi. `STATUS.md` runtime snapshoti 2026-07-24 dagi oxirgi tasdiqlangan DEVLOG dalillariga tayangan va bu cheklovni ochiq ko'rsatadi.

### Fayllar

- `docs/{README,STATUS,DEVLOG,PLAN,ROADMAP,REQUIREMENTS,ARCHITECTURE}.md`
- `docs/{CLAUDE,English/CLAUDE,Russian/CLAUDE,日本語/CLAUDE}.md`
- `docs/{English,Russian,日本語}/{STATUS,DEVLOG,PLAN,ROADMAP,REQUIREMENTS,ARCHITECTURE}.md`
- `docs/archive/**/PLAN_LEGACY_2026-07-24.md`
- `docs/{FIRST_PUSH,DEPLOY_SETUP,CONNECTIONS,R001_EMAIL_SETUP,R002_REALTIME_SETUP,R015_TASK_NOTIFICATIONS,HR_CANDIDATE_ANALYSIS}.md`

---

## 2026-07-24 — Sessiya yakuni va ertangi aniq handoff

### Bugun yakunlangan holat
- Shablonlar kutubxonasi va unga bog'liq mayda UI matnlari `uz`, `ru`, `en`, `ja` tillariga o'tkazildi; productiondagi 15 ta aktiv hujjat shabloni 4 tilda to'ldirildi.
- Light/dark theme yagona `next-themes` holatiga o'tkazildi; theme almashganda yo'qoladigan matnlar, fon, border va placeholder kontrastlari tuzatildi.
- Code review topilmalari yopildi: locale race condition, eski modal holati, klaviatura fokusi, icon-only tugmalar `aria-label`lari, admin/auth/xodim sahifalaridagi qolgan hardcoded matnlar.
- Netlify va Supabase xavfsizlik chegaralari mustahkamlandi: CSP, HSTS, cache, preview protection, PWA authenticated-response cache, CORS, DB-backed rate limit, RPC grantlari va `SECURITY DEFINER` helperlar.
- Egalik qilinmaydigan `aibizconcierge.uz` barcha runtime konfiguratsiyalaridan olib tashlandi. Bu domen sotib olinmagan va loyiha domeni deb hisoblanmaydi.
- Production migration qo'llandi va `bright-api` v72 deploy qilindi; health smoke-test `200`.
- Dependency audit tozalandi; production dependency auditda 0 ta zaiflik qoldi.
- Security CI gate yaratildi: type-check, unit test, production audit, build va bundle/hosting security check.

Tegishli commitlar:
- `0931e50` — 4 til shablonlari va theme support.
- `625231d` — code review locale/theme/accessibility tuzatishlari.
- `db6588a` — Netlify/Supabase security hardening va CI security gate.
- `730b3bd` — clean GitHub runner uchun public test konfiguratsiyasi va Node action yangilanishlari.

### CI xatosi va tuzatishi

GitHub Actions'dagi `frontend-security-gate` avval clean runnerda quyidagi sabab bilan yiqildi:

```text
VITE_SUPABASE_PROJECT_ID va VITE_SUPABASE_ANON_KEY sozlanmagan
```

Bu production secret muammosi emas edi. `config.ts` import vaqtida public Supabase konfiguratsiyasini talab qilgan, testlar esa networkni mock qilsa ham clean CI environmentda bu public qiymatlar mavjud emas edi.

Tuzatish:
- `.github/workflows/ci.yml` job environmentiga faqat test uchun mo'ljallangan, non-production public placeholderlar qo'shildi.
- `actions/checkout@v4` -> `actions/checkout@v5`.
- `actions/setup-node@v4` -> `actions/setup-node@v6`.
- Node.js `22` saqlandi; GitHub'ning Node 20 action runtime warningi bartaraf qilindi.
- `useTasks` boshlang'ich loading testi tugamaydigan mocked promise bilan deterministik qilindi va hook unmount qilindi.

2026-07-24 sessiya oxiridagi local CI-equivalent natija:
- `npm run typecheck` — muvaffaqiyatli.
- `npm run test:run` — 19/19 test fayli, 96/96 test muvaffaqiyatli.
- `npm run build` — muvaffaqiyatli.
- `npm run security:check` — 9 ta build/Netlify fayli tekshirildi, muvaffaqiyatli.
- Git holati tekshiruvdan oldin clean; `HEAD` va `origin/main` bir xil: `730b3bd`.
- Ertaga ishni boshlashdan oldin remote GitHub Actions run ham green ekanini birinchi bo'lib tekshirish kerak.

Builddagi bloklamaydigan warninglar:
- asosiy JS chunk taxminan 1.76 MB; keyinchalik route/module code splitting kerak;
- `supabase.ts` ham statik, ham dinamik import qilinadi, shuning uchun alohida chunkka ajralmaydi;
- Browserslist bazasi eskirgan.

---

## 2026-07-24 — Ertangi asosiy arxitektura: Netlify faqat frontend, Supabase backend platformasi

### Qabul qilingan yo'nalish

Netlify'da faqat React/Vite statik frontend qoladi. Auth, PostgreSQL DB, backend API, Realtime, kelajakdagi Storage, RLS va data authorization Supabase'da bo'ladi.

```text
Internet
   |
   v
Netlify CDN
   `-- React/Vite statik frontend
          |
          |-- Supabase Auth + Realtime
          |      public URL + publishable key + user JWT
          |
          `-- Supabase Edge Function: bright-api
                  |-- JWT/session tekshiruvi
                  |-- tenant/role/permission tekshiruvi
                  |-- PostgreSQL operatsiyalari
                  |-- private Storage/signed URL
                  |-- AI, Telegram va email integratsiyalari
                  |-- rate limit va audit log
                  `-- server-only secretlar
```

Netlify "faqat frontend" bo'lsa ham quyidagi browser/delivery himoyalari Netlify'da qoladi:
- HTTPS va CDN/DDoS qatlami;
- CSP, HSTS, MIME/frame/referrer va Permissions Policy;
- statik asset cache siyosati;
- Deploy Preview uchun `noindex`, `no-store` va access protection.

Data va biznes xavfsizligining asosiy qismi Supabase'da bo'ladi:
- Supabase Auth va session;
- RLS, table/function grantlari va tenant izolyatsiyasi;
- Edge Function authorization;
- private Storage bucket va Storage Policy;
- server secretlari;
- rate limit, audit log va backend input validation.

### Public konfiguratsiya va haqiqiy secret farqi

Frontendda ko'rinishi normal va xavfsizlik hodisasi hisoblanmaydigan qiymatlar:

```text
VITE_SUPABASE_URL=https://<project-ref>.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
VITE_API_BASE_URL=https://<project-ref>.supabase.co/functions/v1/bright-api/...
```

Supabase project/API URL raw database URL emas. Browser ishlatadigan endpoint baribir Network panelda ko'rinadi. Uni "yashirish" xavfsizlik bermaydi.

Frontendga hech qachon chiqmasligi kerak:

```text
postgresql://... database connection string
DATABASE_URL
POSTGRES_PASSWORD
SUPABASE_SERVICE_ROLE_KEY / SB_SERVICE_ROLE_KEY
sb_secret_...
OPENAI_API_KEY
ANTHROPIC_API_KEY
TELEGRAM_BOT_TOKEN
RESEND_API_KEY
Stripe/payment secretlari
webhook signing secretlari
```

Bu qiymatlar faqat Supabase Project Secrets/Edge Function environmentida saqlanadi. `service_role` yoki `sb_secret_...` RLS'ni chetlab o'tishi mumkin, shuning uchun ularning browser bundle, Git, Netlify public environment yoki logga chiqishi critical incident hisoblanadi.

### Nega browser Supabase Auth va Realtime bilan bevosita ishlashda qoladi

Hozirgi frontendda Supabase browser client faqat quyidagi vazifalarda ishlatiladi:
- `AuthContext.tsx` — session, login, logout va auth state;
- `ForgotPasswordPage.tsx`, `ResetPasswordPage.tsx`, `SetupAccountPage.tsx`, `PasswordChangeForm.tsx` — Auth operatsiyalari;
- `useRealtimeInbox.ts`, `useRealtimeTasks.ts`, `useRealtimeNotifications.ts` — Realtime subscriptionlar;
- `apiClient.ts` va `candidatesApi.ts` — user access tokenni olib `bright-api`ga yuborish.

Frontend kodida hozir to'g'ridan-to'g'ri `supabase.from(...)`, `supabase.rpc(...)` yoki `supabase.storage...` business-data chaqiruvi topilmadi. Asosiy CRUD va biznes operatsiyalari allaqachon `bright-api` orqali o'tadi.

Shuning uchun tavsiya qilingan xavfsiz va kam-riskli variant:
- Auth va Realtime browser -> Supabase bevosita;
- barcha biznes/admin/AI/Telegram/email operatsiyalari browser -> `bright-api`;
- DB va Storage authorization RLS/policy bilan;
- jiddiy kalitlar faqat Edge Functionda.

Supabase URL va publishable key'ni ham browserdan butunlay olib tashlash uchun to'liq BFF/cookie proxy yozish mumkin, lekin bu hozir tavsiya qilinmaydi. U Auth refresh, OAuth/reset callback, `HttpOnly` cookie, CSRF, CORS va Realtime relayni qayta yozishni talab qiladi; murakkablik oshadi, lekin public endpointni baribir yashirmaydi.

### Hozirgi backend holati
- Canonical backend: `supabase/functions/server/`, production function nomi `bright-api`.
- Frontend API client barcha authenticated requestlarga Supabase access token qo'shadi.
- Backend user tokenini tekshiradi va tenant/role kontekstini DB orqali aniqlaydi.
- Service-role client faqat Edge Function ichida yaratiladi.
- OpenAI, Anthropic, Telegram va boshqa jiddiy secretlar frontendda emas.
- Storage uchun frontend yoki backendda faol upload/download integratsiyasi hozir topilmadi; Storage qo'shilganda boshidan private bucket + policy + signed URL modeli ishlatiladi.

### Ertaga bajarish tartibi

#### 1. Boshlang'ich holatni tasdiqlash
1. `git status`, `git log` va GitHub Actions `frontend-security-gate` natijasini tekshirish.
2. `npm ci`, type-check, 96 test, production build va security check bilan baseline olish.
3. Supabase production project, `bright-api` health va authsiz protected endpoint `401` holatini smoke-test qilish.
4. Hech qanday secret qiymatini terminal output, DEVLOG yoki commitga chiqarmaslik.

#### 2. Frontend environment kontraktini yangilash
1. Supabase Dashboard'da zamonaviy `sb_publishable_...` key mavjudligini tekshirish.
2. Legacy `VITE_SUPABASE_ANON_KEY`dan `VITE_SUPABASE_PUBLISHABLE_KEY`ga bosqichma-bosqich o'tish.
3. `frontend/src/app/config.ts`, `frontend/.env.example`, Vitest setup, CI placeholder va Netlify production/preview env nomlarini bir xil kontraktga keltirish.
4. Avval yangi key bilan production ishlashini tekshirish; faqat shundan keyin legacy anon keyni revoke/rotate qilish.
5. `DATABASE_URL`, service role yoki boshqa server secret uchun hech qanday `VITE_*` o'zgaruvchi yaratmaslik.

#### 3. Browser-to-Supabase auditini qotirish
1. Frontendda `supabase.from`, `rpc`, `storage`, `functions.invoke` va tashqi secret API chaqiruvlarini qayta qidirish.
2. Auth/Realtimedan boshqa barcha operatsiyalarni `apiClient -> bright-api` chegarasida saqlash.
3. Direct browser DB chaqiruvi keyinchalik qo'shilmasligi uchun security script/testga regressiya qoidasi qo'shishni baholash.
4. Auth va Realtime uchun faqat publishable key ishlatilishini test qilish.

#### 4. Supabase DB va authorization auditi
1. Browserga ta'sir qilishi mumkin bo'lgan barcha `public` table/view/functionlar uchun RLS va grantlarni inventarizatsiya qilish.
2. `anon` va `authenticated`ga keraksiz table/function execute/select huquqlarini revoke qilish.
3. Har tenant jadvalida cross-tenant SELECT/INSERT/UPDATE/DELETE rad etilishini test qilish.
4. `SECURITY DEFINER` funksiyalarda fixed `search_path`, minimal EXECUTE grant va ichki authorization borligini tekshirish.
5. Backend-only obyektlarni `private` schema'ga ko'chirishdan oldin `bright-api`ning PostgREST/service-role access modeliga ta'sirini aniqlash; ko'r-ko'rona schema ko'chirmaslik.
6. Service-role bilan bajariladigan har bir user action oldidan JWT, membership va permission tekshiruvi borligini tasdiqlash.

#### 5. Storage modeli
1. Kerakli bucketlar va fayl path kontraktini aniqlash: masalan, `<tenant_id>/<user_id>/<resource_id>/<filename>`.
2. Bucketlarni default private qilish.
3. Upload/download/delete uchun tenant va userga bog'langan Storage RLS policy yozish.
4. Private download uchun qisqa muddatli signed URL yoki authenticated Edge Function response ishlatish.
5. File type, extension, MIME, size va nom sanitizatsiyasini backendda tekshirish.
6. Storage hali ishlatilmasa, bo'sh infratuzilma yaratib qo'ymasdan, birinchi real feature bilan migratsiya qilish.

#### 6. Backend va network security
1. `bright-api`da Authorization Bearer tokenni server-side `getUser` bilan tekshirish.
2. Har endpoint uchun role/tenant/ownership tekshiruvini qotirish.
3. CORS allowlistga faqat real production origin va boshqariladigan preview/staging originlarini qo'shish.
4. Authenticated/private response uchun `Cache-Control: no-store`.
5. AI, login/reset, upload, webhook va admin endpointlar uchun alohida rate-limit/quota siyosati.
6. Audit loglarda token, cookie, password, raw PII va secretlarni yozmaslik.
7. Preview environmentni production DB/secretlardan ajratish; buning uchun alohida staging Supabase kerakmi, ertaga mavjud Netlify/Supabase resurslari bo'yicha aniqlash.

#### 7. Yakuniy verifikatsiya va deploy
1. Source va `dist/` ichida secret nomlari/qiymatlari yo'qligini security gate bilan tekshirish.
2. `npm run typecheck`.
3. `npm run test:run`.
4. `npm audit --omit=dev --audit-level=high`.
5. `npm run build`.
6. `npm run security:check`.
7. Auth login/logout/reset, 4 til, light/dark theme, template generate va Realtime smoke-test.
8. Authsiz request `401`, noto'g'ri role `403`, boshqa tenant ma'lumoti ko'rinmasligi va private Storage access rad etilishini test qilish.
9. Migrationlarni avval dry-run/audit qilish, keyin productionga qo'llash.
10. `bright-api`ni deploy qilish, health/auth smoke-test, undan keyin frontendni Netlify'ga deploy qilish.
11. Natijalar, migration nomlari, function version va test sonlarini DEVLOG'ga yozish.

### Ertangi yakuniy qabul mezonlari
- Netlify faqat statik frontend va browser-delivery security vazifasini bajaradi.
- Browser bundle ichida faqat Supabase public URL, publishable key va public API base URL mavjud.
- Raw PostgreSQL URL/password, `service_role`, `sb_secret`, AI/Telegram/email/payment secretlari source, bundle, log va Netlify public envda yo'q.
- Auth va Realtime ishlaydi; biznes operatsiyalari faqat `bright-api` orqali o'tadi.
- Barcha exposed data RLS/grant bilan himoyalangan va cross-tenant testlar o'tadi.
- Storage ishlatilsa, private bucket va signed/authenticated access bilan ishlaydi.
- Production va preview environmentlari production secret/data bo'yicha aralashmaydi.
- GitHub Actions security gate green.
- Production health `200`, protected endpoint authsiz `401`, unauthorized role uchun `403`.
- 4 til va light/dark theme regressiyasiz ishlaydi.

### Hali qo'lda yoki ehtiyotkorlik bilan bajariladigan platforma ishlari
- Supabase Dashboard'da Leaked Password Protection'ni yoqish.
- Netlify Personal plan sabab non-production Team Login `422`; plan imkoniyatiga qarab password/SSO yoki boshqa preview protection tanlash.
- `vector` extensionini `public`dan ko'chirishni alohida migration sifatida rejalash.
- `TELEGRAM_WEBHOOK_SECRET` real qiymati mavjudligini tekshirish; yo'q bo'lsa webhook 503 holati davom etadi.
- Production key rotation yoki revoke faqat yangi konfiguratsiya deploy va smoke-testdan keyin amalga oshiriladi.

---

## 2026-07-24 — Netlify + Supabase security hardening

### Bajarildi
- Netlify CSP'dan `script-src 'unsafe-inline'` olib tashlandi; print oynasidagi inline script xavfsiz JS callback bilan almashtirildi
- HSTS, Permissions Policy, COOP/CORP, MIME/frame/referrer himoyasi va asset/PWA cache siyosatlari kuchaytirildi
- Authenticated API javoblarini PWA cache'iga yozish to'xtatildi; preview buildlar `noindex` va `no-store` header oladi
- Egalik qilinmaydigan `aibizconcierge.uz` runtime CORS/CSP/canonical va email fallbacklaridan olib tashlandi
- AI rate limit Edge xotirasidan atomik PostgreSQL `check_rate_limit()` ga ko'chirildi; IP/user kalitlari SHA-256 bilan xeshlanadi
- Internal `SECURITY DEFINER` RPC va trigger helperlar `anon`/`authenticated` uchun yopildi, `search_path` qotirildi
- Production migration qo'llandi va `bright-api` v72 deploy qilindi; health smoke-test `200`
- React Router, Vite, Vitest va transitive dependencylar yangilandi; to'liq `npm audit` — 0 zaiflik
- CI ga type-check, 96 unit test, production audit, build va bundle/security gate qo'shildi
- Eski `frontend/dist.zip` o'chirildi va `*.zip` ignore qilindi

### Platformada qo'lda qolgan ishlar
- Netlify Personal rejasida non-production Team Login API `422` qaytardi
- Supabase'da Leaked Password Protection'ni Dashboard orqali yoqish kerak
- `vector` extensionini `public` sxemadan ko'chirish alohida, ehtiyotkor migratsiya talab qiladi

---

## 2026-07-24 — Loyihani davom ettirish auditi va testlar tiklandi

### Kontekst
Hujjatlar, git tarixi va joriy kod solishtirildi. `DEVLOG.md` 2026-06-04 da tugagan, koddagi oxirgi commit esa 2026-06-12 bo'lgan.

### Bajarildi
- Landing testlarida `LandingNavbar` va `HeroSection` ishlatadigan auth kontekst mock qilindi
- `npm run test:run`: 16/16 test fayli, 89/89 test muvaffaqiyatli
- `npm run build`: production build muvaffaqiyatli
- Phase 1.5 yakunlangani, Phase 2 landing qismi boshlanganligi va HR Candidate Analysis hali 501 skeleton ekanligi tasdiqlandi
- Production Supabase `ACTIVE_HEALTHY`; Anthropic/OpenAI/Resend secretlari mavjudligi tasdiqlandi
- `TELEGRAM_WEBHOOK_SECRET` yo'qligi va Telegram POST webhook shu sabab 503 qaytarishi aniqlandi
- Frontend API fallback ishlamaydigan `server/...` URLdan canonical `bright-api/...` URLga tuzatildi
- Phase 2 AI Hujjatchi birinchi slice: 15 shablon seed migration, template/generate API, dinamik frontend forma va oylik usage limit
- Migration drift xavfsiz tekislandi: lokal `h003`/`m002` fayl timestamplari production tarixiga moslandi
- Production Supabase'ga `h005_match_knowledge_tenant` va 15 shablon seed migration deploy qilindi
- `bright-api` v69 deploy qilindi; health smoke-test `200`, himoyalangan template endpoint authsiz `401`
- Yakuniy tekshiruv: 17/17 test fayli, 92/92 test va production build muvaffaqiyatli

### Fayllar
- `frontend/src/features/landing/__tests__/LandingPage.test.tsx`
- `frontend/src/features/docs/`
- `frontend/src/app/config.ts`
- `supabase/functions/server/services/document-generator.ts`
- `supabase/migrations/20260724051655_seed_phase2_document_templates.sql`
- `docs/{DEVLOG,PLAN,ROADMAP,REQUIREMENTS}.md` va tarjimalari

---

## 2026-06-12 — Frontend UI, layout va theme polishing

### Kontekst
Light/Clean SaaS migratsiyasidan keyin landing, auth, admin va kompaniya dashboardlarida vizual izchillik yaxshilandi. Bu ish `2ae377a` commitida bajarilgan, lekin DEVLOG ga kiritilmagan edi.

### Bajarildi
- Landing sectionlari va umumiy theme tokenlari yangilandi
- Admin/kompaniya layoutlari, sidebar/topbar va dashboard sahifalari yaxshilandi
- Login va protected route komponentlaridagi UI/yo'naltirish holatlari takomillashtirildi

### Fayllar
- `frontend/src/features/landing/`
- `frontend/src/features/admin/components/AdminLayout.tsx`
- `frontend/src/features/reports/`
- `frontend/src/features/auth/`
- `frontend/src/styles/theme-indigo-slate.css`

---

## 2026-06-04 — Light Theme migratsiyasi yakunlandi — push & deploy

### Kontekst
Oldingi sessiyada Light/Clean SaaS theme o'tishi boshlangan edi, lekin grep tekshiruvi `text-white`, `bg-slate-700/800/900` qoldiqlarini topdi: AdminDashboardPage, AdminKnowledgeBasePage, AdminRiskPage, AdminCompaniesPage, AdminContactsPage.

### Bajarildi
- `AdminDashboardPage.tsx`: To'liq qayta yozildi — StatCard `text-white` → `text-slate-900`, `text-slate-300` → `text-slate-600`, trend ranglari `text-emerald-400` → `text-emerald-600`, SEV_CONFIG badge'lar `/10 opacity` → to'liq rang (`bg-red-100 text-red-700`), SecurityPosture/AiStatsPanel icon container `bg-*-500/15` → `bg-*-100`, QuickLink dark: variant'lar olib tashlandi, Yangilash tugmasi `bg-slate-700` → `bg-white border`, DB banner `text-emerald-300` → `text-emerald-700`, skeleton `bg-slate-200` ranglar
- `AdminKnowledgeBasePage.tsx`: Maqola category va tag badge'lari `bg-slate-700 text-slate-300` → `bg-slate-100 text-slate-600`, question matni `text-white` → `text-slate-900`, delete modal `bg-slate-900` → `bg-white`, h3 `text-white` → `text-slate-900`
- `AdminRiskPage.tsx`: Empty state h2 `text-white` → `text-slate-900`, scanning matni `text-white` → `text-slate-900`, "Topilma yo'q" `text-white` → `text-slate-900`, status filter aktiv tugmasi `bg-slate-700` → `bg-indigo-600`
- `AdminCompaniesPage.tsx`: h1 `text-white` → `text-slate-900`, stat card count `text-white` → `text-slate-900`, filter tabs `bg-slate-800` → `bg-white`, search input `bg-slate-800 text-white` → `bg-white text-slate-900`, skeleton `bg-slate-700` → `bg-slate-200`, company name `text-white` → `text-slate-900`, legal form badge `bg-slate-700` → `bg-slate-100`, block modal `bg-slate-800` → `bg-white`, Yangilash tugmasi `bg-slate-700` → `bg-white border`
- `AdminContactsPage.tsx`: h1 `text-white` → `text-slate-900`, filter tabs/search/skeleton/contact name — xuddi shunday tuzatmalar
- Build tekshiruvi: `✓ built in 3.14s` — hech qanday xato yo'q
- Git push va Netlify deploy ishga tushirildi

### Fayllar
- `frontend/src/features/admin/pages/AdminDashboardPage.tsx` (to'liq qayta yozildi)
- `frontend/src/features/admin/pages/AdminKnowledgeBasePage.tsx` (o'zgargan)
- `frontend/src/features/admin/pages/AdminRiskPage.tsx` (o'zgargan)
- `frontend/src/features/admin/pages/AdminCompaniesPage.tsx` (o'zgargan)
- `frontend/src/features/admin/pages/AdminContactsPage.tsx` (o'zgargan)

---

## 2026-06-04 — Light/Clean Modern SaaS theme ga to'liq o'tish

### Kontekst
Ilgari `forcedTheme="dark"` bilan barcha sahifalar qoʻlda yozilgan qora ranglar bilan ishlangan edi. Foydalanuvchi butun loyihani zamonaviy Light/Clean SaaS koʻrinishga (Notion, Linear, Vercel uslubi) oʻtkazishni soʻradi.

### Bajarildi
- `AppProviders.tsx`: `forcedTheme="dark"` → `forcedTheme="light"` — barcha dark: Tailwind classlar avtomatik o'chadi
- `LoginPage.tsx`: Toʻliq qayta yozildi — oq fon, chap tomonda indigo gradient branding paneli (Notion/Linear uslubi), oq forma kartasi
- `ForgotPasswordPage.tsx`: Toʻliq qayta yozildi — `bg-slate-50` fon, oq karta, light input fieldlar
- `ResetPasswordPage.tsx`: Toʻliq qayta yozildi — bir xil light design pattern
- `SetupAccountPage.tsx`: Tashqi fon `bg-gradient dark` → `bg-slate-50`, LocaleSelect `variant="dark"` → `variant="light"`
- `AdminHealthPage.tsx`: Qora komponentlar (`bg-slate-800/50`, `border-white/8`, `text-white`) → oq komponentlar (`bg-white`, `border-slate-200`, `text-slate-900`, `shadow-sm`)
- `AdminAIChatPage.tsx`: Chat hududi, pufakchalar, inputlar — barchasi light mode ranglariga o'zgartirildi
- `AdminAuditPage.tsx`: Action badge ranglari (`text-emerald-300` → `text-emerald-700`), inputlar `bg-white`, payload hududi `bg-slate-100`
- `AdminRiskPage.tsx`: ScoreRing SVG `stroke="#1e293b"` → `stroke="#e2e8f0"`, `text-white` → `text-slate-900`, filter tugmalari `bg-slate-900` → `bg-slate-100`
- `AdminKnowledgeBasePage.tsx`: Barcha input/select `bg-slate-800 text-white` → `bg-white text-slate-900`, modal `bg-slate-900` → `bg-white`
- `AdminDashboardPage.tsx`: SVG hardcoded ranglar — track stroke `#1e293b`/`#334155` → `#e2e8f0`, center fill `#0f172a` → `white`, text `fill="white"` → `fill="#0f172a"`, boʻsh barlar `#1e293b` → `#e2e8f0`

### Fayllar
- `frontend/src/app/providers/AppProviders.tsx` (o'zgargan)
- `frontend/src/features/auth/pages/LoginPage.tsx` (toʻliq qayta yozildi)
- `frontend/src/features/auth/pages/ForgotPasswordPage.tsx` (toʻliq qayta yozildi)
- `frontend/src/features/auth/pages/ResetPasswordPage.tsx` (toʻliq qayta yozildi)
- `frontend/src/features/auth/pages/SetupAccountPage.tsx` (o'zgargan)
- `frontend/src/features/admin/pages/AdminHealthPage.tsx` (toʻliq qayta yozildi)
- `frontend/src/features/admin/pages/AdminAIChatPage.tsx` (toʻliq qayta yozildi)
- `frontend/src/features/admin/pages/AdminAuditPage.tsx` (o'zgargan)
- `frontend/src/features/admin/pages/AdminRiskPage.tsx` (o'zgargan)
- `frontend/src/features/admin/pages/AdminKnowledgeBasePage.tsx` (o'zgargan)
- `frontend/src/features/admin/pages/AdminDashboardPage.tsx` (SVG ranglar o'zgargan)

## 2026-06-04 — Dark Mode Text Ranglari va LatencyGauge Tuzatish

### Kontekst
Dark mode da ba'zi admin sahifalarida `text-slate-900` (qora) yozuvlar ko'rinmasdi — `dark:` variantlari yo'q edi. `LatencyGauge` (DB kechikish) SVG arc'i `pct > 0.5` threshold da sakrab ketardi — 280° arc uchun to'g'ri threshold `180/280 = 9/14`.

### Bajarildi
- `AdminHealthPage.tsx` — barcha `bg-white`, `text-slate-900`, light banner'lar dark slate-800/white ranglar bilan almashtirildi
- `AdminAIChatPage.tsx` — sarlavha, message bubble'lar, input, suggestion tugmalar dark mode uchun tuzatildi
- `AdminDashboardPage.tsx` — `LatencyGauge` `largeArc` threshold: `pct > 0.5` → `pct > 9/14`
- `AdminKnowledgeBasePage`, `AdminAuditPage` — icon rang `text-slate-700` → `text-slate-500`

### Fayllar
- `frontend/src/features/admin/pages/AdminHealthPage.tsx` (o'zgargan)
- `frontend/src/features/admin/pages/AdminAIChatPage.tsx` (o'zgargan)
- `frontend/src/features/admin/pages/AdminDashboardPage.tsx` (o'zgargan)
- `frontend/src/features/admin/pages/AdminKnowledgeBasePage.tsx` (o'zgargan)
- `frontend/src/features/admin/pages/AdminAuditPage.tsx` (o'zgargan)

---

## 2026-06-04 — Dark Mode va Login Redirect Bug Fixes

### Kontekst
1. Admin panel va dashboard sahifalari ko'zni chalkashtiruvchi aralash rangda ko'rinardi — `dark:` Tailwind class'lari `.dark` parent element bo'lmasdan ishlamaydi. `ThemeProvider` umuman qo'shilmagan edi.
2. Super_admin tizimga kirgan holda LP ga kirib, u yerdan "Kirish" tugmasini bossanda `/admin` o'rniga `/app` ga o'tardi — navbar `/login` ga yuborardi, lekin `LoginPage` da `currentTenant` null bo'lishi mumkin.

### Bajarildi
- `AppProviders.tsx` — `next-themes` dan `ThemeProvider` qo'shildi (`attribute="class"`, `defaultTheme="dark"`) — `<html class="dark">` avtomatik o'rnatiladi, barcha `dark:` Tailwind class'lari to'g'ri ishlaydi
- `LandingNavbar.tsx` — "Kirish" tugmasi endi foydalanuvchi holati tekshiradi: login bo'lsa → `/admin` yoki `/app` ga, login bo'lmasa → `/login` ga
- `HeroSection.tsx` — xuddi shunday tuzatish

### Fayllar
- `frontend/src/app/providers/AppProviders.tsx` (o'zgargan)
- `frontend/src/features/landing/components/LandingNavbar.tsx` (o'zgargan)
- `frontend/src/features/landing/components/HeroSection.tsx` (o'zgargan)

---

## 2026-06-03 — Tasks Mock Data Bug Fix (PATCH 500 xatosi)

### Kontekst
`PATCH /tasks/t-2` → 500 xatosi. Tenant da haqiqiy task yo'q bo'lsa `GET /tasks` `getMockTasks()` qaytarardi — `t-1`, `t-2` kabi fake IDlar. User bu "task"larni update qilmoqchi bo'lganda UUID formatida bo'lmagan ID DB da type error berardi (500).

### Bajarildi
- `server/index.ts` — `getMockTasks()` funksiyasi o'chirildi; `GET /tasks` endi bo'sh array `[]` qaytaradi
- `bright-api` redeploy edildi (version 68)

### Fayllar
- `supabase/functions/server/index.ts` (o'zgargan)

---

## 2026-06-03 — Contact Form va Register Form Bug Fixes (ikki muammo)

### Kontekst
`/contact` sahifasida "Server error" (double `/v1` path bug) va `/register?token=...` sahifasida "Server error" (parol validatsiya + error format mismatch) muammolari tuzatildi. Ikkalasi production da test qilindi.

### Bajarildi

**Bug 1: `/contact` → "Server error" (oldingi session):**
- `ContactPage.tsx` — lokal `API_BASE = VITE_API_BASE_URL ?? ""` + `/v1/contact` → double `/v1/contact` yaratardi. `API_BASE_URL` (shared, to'liq URL) ga o'tkazildi
- `config.ts` — fallback URL `server` funksiyasi nomiga yangilandi
- `config.toml` — `[functions.server] verify_jwt = false` qo'shildi (JWT bloklash tuzatildi)
- `bright-api` redeploy — yangi kod deployed edildi

**Bug 2: `/register` → "Server error" (ushbu session):**
- **Root cause:** Backend `password.length < 12` tekshiruvi — 8-11 belgili parol kiritilsa 400 qaytarardi; lekin frontend `json?.error?.message` o'qirdi, backend `failure()` esa `json.meta.errors[0].message` formatida javob berardi → hamma xato "Server error" ko'rinardi
- `server/index.ts:4543` — `password.length < 12` → `< 8` tuzatildi
- `RegisterCompanyPage.tsx` — error format ikki xil formati qo'llab-quvvatlandi: `json?.error?.message ?? json?.meta?.errors?.[0]?.message`
- `RegisterCompanyPage.tsx` — parol inputiga `minLength={8}` qo'shildi
- `bright-api` redeploy edildi

**Invite email kelmayotganligi (hal qilinmagan):**
- Sabab: `RESEND_API_KEY` Supabase Secrets da o'rnatilmagan
- Kerakli harakat: `supabase secrets set RESEND_API_KEY=re_xxx` + Resend da `aibizconcierge.uz` domenini verify qilish

### Fayllar
- `frontend/src/features/landing/pages/ContactPage.tsx` (o'zgargan)
- `frontend/src/features/landing/pages/RegisterCompanyPage.tsx` (o'zgargan)
- `frontend/src/app/config.ts` (o'zgargan)
- `supabase/config.toml` (o'zgargan)
- `supabase/functions/server/index.ts` (o'zgargan)

---

## 2026-06-03 — Dark/Light Theme, Admin Sidebar Kengaytirish, Users va AI Stats sahifalari

### Kontekst
Barcha dashboardlarda (super_admin va kompaniya) to'liq qoʻng'ir/yorqin mavzu qoʻllab-quvvatlash; Admin sidebar yangi guruhlar bilan kengaytirildi; Super admin uchun barcha kompaniya foydalanuvchilarini ko'rish imkoniyati; yangi AI statistika sahifasi.

### Bajarildi

**Dark/light theme — barcha dashboardlar:**
- `AdminLayout.tsx` — to'liq qayta yozildi: yangi `NAV_GROUPS` guruhlangan navigatsiya tuzilmasi, to'liq `dark:` variantlari qo'shildi (sidebar, topbar, navlar, tooltip, avatar, logout)
- `App.tsx` — kompaniya dashboard sidebar, topbar, barcha havolalar va `NavItem` komponenti `dark:` variantlari bilan yangilandi
- `AdminDashboardPage.tsx`, `AdminContactsPage.tsx`, `AdminCompaniesPage.tsx`, `AdminHealthPage.tsx`, `AdminAuditPage.tsx`, `AdminRiskPage.tsx`, `AdminAIChatPage.tsx`, `AdminKnowledgeBasePage.tsx` — 8 ta admin sahifada ommaviy `dark:` variant almashtirish o'tkazildi

**Admin sidebar kengaytirish:**
- Navigatsiya guruhlarga bo'lindi: Asosiy, Boshqaruv, Monitoring, Kontent
- Yangi menular: **Foydalanuvchilar** (`/admin/users`), **AI Statistika** (`/admin/ai-stats`)
- `Globe` ikonasi "Asosiy sayt" uchun, `PanelLeftOpen/Close` collapse/expand uchun
- Collapsed holat tooltip-lari dark mode da to'g'ri ko'rsatiladi

**Yangi admin sahifalar:**
- `AdminUsersPage.tsx` — barcha platforma foydalanuvchilarini ko'rish: email, ism, kompaniya, rol (rangli badge), status, sana; rol filtrlari, qidiruv, paginatsiya
- `AdminAiStatsPage.tsx` — AI foydalanish tahlili: KPI kartalar, kunlik bar grafik, model taqsimoti (progress bar), top kompaniyalar; 7/14/30/60/90 kunlik davr tanlash

**Backend yangi endpoint:**
- `GET /admin/users` — barcha `user_tenants` + `profiles` + `tenants` join; faqat super_admin/sub_admin; 500 ta limit

**Router yangilanishi:**
- `router.tsx` — `/admin/users` → `AdminUsersPage`, `/admin/ai-stats` → `AdminAiStatsPage` qo'shildi

**API qatlami:**
- `adminApi.ts` — `AdminUser` turi va `getAdminUsers()` funksiyasi qo'shildi

### Fayllar
- `frontend/src/features/admin/components/AdminLayout.tsx` (o'zgargan — to'liq qayta yozildi)
- `frontend/src/App.tsx` (o'zgargan — dark mode + NavItem)
- `frontend/src/features/admin/pages/AdminUsersPage.tsx` (yangi)
- `frontend/src/features/admin/pages/AdminAiStatsPage.tsx` (yangi)
- `frontend/src/features/admin/api/adminApi.ts` (o'zgargan — AdminUser + getAdminUsers)
- `frontend/src/app/router.tsx` (o'zgargan — yangi admin routelar)
- `supabase/functions/server/index.ts` (o'zgargan — GET /admin/users)
- `frontend/src/features/admin/pages/*.tsx` (8 fayl — dark mode variantlari)

---

## 2026-06-02 — RBAC, Admin Dashboard, va ULTRA Xavfsizlik Davomi (H-008..H-010)

### Kontekst
Avvalgi sessiyadan davom: login yo'naltirish xatosi, rol huquqlari, admin dashboard uchun yangi panellar, va ULTRA xavfsizlik auditi.

### Bajarildi

**Login yo'naltirish tuzatildi:**
- `LoginPage.tsx` — `super_admin`/`sub_admin` endi `/admin` ga, qolganlar `/app` ga yo'naltiriladi
- `ProtectedLayout.tsx` — admin rollar `/app` ga to'g'ridan-to'g'ri kirsa ham `/admin` ga qaytariladi

**RBAC rollari kengaytirildi:**
- `types.ts` — `sub_admin`, `company_admin`, `manager` rollari qo'shildi
- `index.ts` — `ROLE_ACCESS` xaritasi 9 ta rol uchun to'liq belgilandi:
  - `super_admin`/`sub_admin` — barcha modullar
  - `company_admin` — billing, hr, ai, kb, settings
  - `leader` — reports, inbox, tasks, hr, docs, integrations, settings
  - `hr` — reports, inbox, tasks, hr, docs, settings
  - `accounting` — reports, docs, integrations, billing, settings
  - `department_head`/`manager` — reports, inbox, tasks, docs, settings
  - `employee` — inbox, tasks, settings

**Admin dashboard yangi panellari:**
- `GET /admin/ai-stats` — AI foydalanish statistikasi endpoint (so'rovlar, tokenlar, xarajat, model kesimi, top tenantlar)
- `AdminDashboardPage.tsx` — 2 ta yangi panel:
  - **Xavfsizlik Holati** — 18 ta bajarilgan tuzatish (kritik/yuqori/o'rta) vizual ro'yxati
  - **AI Biznes Tahlil** — kunlik xarajat grafigi + model kesimi + top kompaniyalar

**ULTRA xavfsizlik (davomi):**
- **H-008** — Barcha API javoblariga xavfsizlik headerlari: `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Strict-Transport-Security`, `Content-Security-Policy: default-src 'none'`, `Permissions-Policy`
- **H-009** — Admin mutatsiyalari uchun audit log:
  - `PATCH /admin/tenants/:id/status` → `admin.tenant.status_changed` yozadi
  - `PATCH /admin/contacts/:id/status` → `admin.contact.status_changed` yozadi
- **H-010** — Netlify SPA xavfsizlik headerlari (`netlify.toml` `[[headers]]` bo'limi):
  - CSP: `connect-src` da Supabase va WSS ruxsati
  - HSTS, X-Frame-Options, Referrer-Policy, Permissions-Policy

**Deployment:** Edge Function `supabase functions deploy server` orqali deploy qilindi.

### Fayllar
- `frontend/src/features/auth/pages/LoginPage.tsx` (o'zgargan — login yo'naltirish)
- `frontend/src/features/auth/components/ProtectedLayout.tsx` (o'zgargan — admin guard)
- `frontend/src/features/auth/types.ts` (o'zgargan — yangi rollar)
- `supabase/functions/server/index.ts` (o'zgargan — ROLE_ACCESS, ai-stats, H-008, H-009)
- `frontend/src/features/admin/api/adminApi.ts` (o'zgargan — AiStats tipi + getAdminAiStats)
- `frontend/src/features/admin/pages/AdminDashboardPage.tsx` (o'zgargan — 2 yangi panel)
- `netlify.toml` (o'zgargan — H-010 xavfsizlik headerlari)

---

## 2026-06-02 — Xavfsizlik Mustahkamlash: 14 ta tuzatish (commit `fb5bde5`)

### Kontekst
Tizimning keng qamrovli xavfsizlik auditi o'tkazildi. Jami 14 ta kritik va o'rta darajadagi zaiflik aniqlandi va bartaraf qilindi.

### Bajarildi

**Kritik (K):**
- **K-001** `getTenantContext()` — autentifikatsiyasiz `x-tenant-id` header fallback olib tashlandi; JWT + DB membership tekshiruvi bilan almashtirildi
- **K-002** `/ai/chat` — `system_prompt` parametri rad etiladi (prompt injection vektori yopildi)
- **K-004** `frontend/config.ts` — hardcoded Supabase credentials olib tashlandi; env var yo'q bo'lsa app ishga tushmaydi
- **K-005** `telegram-bot/index.ts` — `TELEGRAM_WEBHOOK_SECRET` majburiy; yo'q bo'lsa 503 qaytaradi
- **K-006** `docs/DEMO_USERS.md` — demo foydalanuvchi parollari hujjatdan o'chirildi

**Yuqori (H):**
- **H-001** CORS — wildcard `*` o'rniga aniq domenlar: `aibizconcierge.uz`, `netlify.app`, `localhost`
- **H-002** AI kvota — `guardUsage()` + `recordUsage()` `/ai/chat` ga ulandi
- **H-004** `RequireRole.tsx` — yangi komponent; `/admin` marshrut DB orqali rol tekshiruvi bilan himoyalandi
- **H-005** `match_knowledge()` — `match_tenant_id` parametri qo'shildi; tenant izolyatsiyasi ta'minlandi
- **H-006** Resend webhook — imzo tekshiruvi majburiy; `RESEND_WEBHOOK_SECRET` yo'q bo'lsa 503
- **H-007** `apiClient.ts` — anon key fallback olib tashlandi; auth token yo'q bo'lsa throw

**O'rta (M):**
- **M-003** Invite token — har resend da yangi token generatsiya qilinadi (eski token bekor bo'ladi)
- **M-005** Hard-delete — `hr` roli olib tashlandi; faqat `leader/company_admin/super_admin`
- **M-006** Notifications mark-read — `tenant_id` filtri qo'shildi
- **M-008** Parol minimal uzunligi 8 → 12 belgiga ko'tarildi (3 joyda)

**Manual bajariladigan (foydalanuvchi tomonidan bajarildi ✅):**
- Supabase anon key rotate qilindi
- Netlify env vars yangilandi (`VITE_SUPABASE_PROJECT_ID`, `VITE_SUPABASE_ANON_KEY`)
- Demo foydalanuvchilar parollari Supabase Auth da yangilandi

### Fayllar
- `supabase/functions/server/index.ts` (o'zgargan)
- `supabase/functions/server/services/knowledge-base.ts` (o'zgargan — H-005)
- `supabase/functions/telegram-bot/index.ts` (o'zgargan — K-005)
- `frontend/src/app/config.ts` (o'zgargan — K-004)
- `frontend/src/shared/lib/apiClient.ts` (o'zgargan — H-007)
- `frontend/src/app/router.tsx` (o'zgargan — H-004)
- `frontend/src/features/auth/components/RequireRole.tsx` (yangi — H-004)
- `docs/DEMO_USERS.md` (o'zgargan — K-006)
- `supabase/migrations/20260602000000_h005_match_knowledge_tenant.sql` (yangi — H-005)

---

## 2026-06-02 — Bugfixlar: AdminRiskPage `color` xatosi, statusFilter, Netlify Node.js

### Kontekst
Risk Scanner sahifasi ishga tushirilgandan keyin bir nechta runtime xatolar topildi. Netlify va local build hashlari ham farq qilardi.

### Bajarildi
- **AdminRiskPage `TypeError: Cannot read properties of undefined (reading 'color')`** — sabab: backend `findings` massivida `status` maydoni yo'q edi → `STATUS_CONFIG[undefined]` crash. Tuzatish:
  - `risk-scan.ts`: barcha `findings.push()` ga `status: "open"` qo'shildi
  - `AdminRiskPage.tsx`: `STATUS_CONFIG[finding.status] ?? STATUS_CONFIG["open"]` fallback qo'shildi
- **`statusFilter` xatosi** — `AdminContactsPage` va `AdminCompaniesPage` da `statusFilter` parametri ishlatilgan, lekin API `filter` kutadi. To'g'irlandi.
- **Netlify hash farqi** — local Node 22 vs Netlify default Node 18 → build output hashlari farq qildi. `netlify.toml` ga `NODE_VERSION = "22"` qo'shildi.
- **`frontend/.gitignore`** — `dist/` yozuvi bilan birinchi marta commit qilindi.

### Fayllar
- `supabase/functions/server/routes/risk-scan.ts` (o'zgargan)
- `frontend/src/features/admin/pages/AdminRiskPage.tsx` (o'zgargan)
- `frontend/src/features/admin/pages/AdminContactsPage.tsx` (o'zgargan)
- `frontend/src/features/admin/pages/AdminCompaniesPage.tsx` (o'zgargan)
- `netlify.toml` (o'zgargan)
- `frontend/.gitignore` (yangi)

---

## 2026-05-30 — B-014 Xavfsizlik Risk Scanner: AdminRiskPage + `POST /risk/scan`

### Kontekst
Super Admin / Sub Admin uchun tizim xavfsizligini real vaqtda skanerlash va natijalarini vizual ko'rsatish funksiyasi kerak edi.

### Bajarildi
- **DB migration** `20260530000000_risk_scanner.sql`:
  - `risk_scans` jadvali — har bir skan sessiyasi: `status`, `score`, `critical/high/medium/low_count`, `duration_ms`, `source`
  - `risk_findings` jadvali — aniq topilmalar: `severity`, `title`, `description`, `location`, `remediation`, `status`
  - RLS: faqat `super_admin/sub_admin` o'qiy oladi
- **Backend** `POST /v1/risk/scan` (`routes/risk-scan.ts`):
  - Hybrid rejim: statik tekshiruvlar + Supabase Advisor API
  - Statik tekshiruvlar: CORS config, env varlar mavjudligi, RLS holati
  - Advisor topilmalari: DB xavfsizlik tavsiyalari (RLS yo'q jadvallar, indeks yo'q FKlar va h.k.)
  - Skan natijasi `risk_scans` + `risk_findings` ga saqlanadi; `score` hisoblanadi
- **Frontend** `AdminRiskPage.tsx` (yangi):
  - "Skan boshlash" tugmasi + loading holati
  - Severity bo'yicha badge: `critical` (qizil), `high` (to'q sariq), `medium` (sariq), `low` (ko'k)
  - Findings ro'yxati: title, description, location, remediation
  - Score ko'rsatkichi (0–100)
- **Router**: `/admin/risk` marshruti qo'shildi
- **AdminLayout**: "Risk Scanner" sidebar linki qo'shildi

### Fayllar
- `supabase/migrations/20260530000000_risk_scanner.sql` (yangi)
- `supabase/functions/server/routes/risk-scan.ts` (yangi)
- `supabase/functions/server/index.ts` (o'zgargan — route ro'yxatdan o'tkazildi)
- `frontend/src/features/admin/pages/AdminRiskPage.tsx` (yangi)
- `frontend/src/app/router.tsx` (o'zgargan)
- `frontend/src/features/admin/components/AdminLayout.tsx` (o'zgargan)

---

## 2026-05-27 — B-005/B-006 DB Optimizatsiya: Performance Indexlar + Audit Triggerlar

### Kontekst
`tasks`, `inbox_items` va `documents` jadvallarida soft-delete (mantiqiy o'chirish) yo'q edi. Tez-tez so'raladigan jadvallar uchun partial indexlar ham yetishmayotgan edi. Audit log triggerlari kerak edi.

### Bajarildi
- **`deleted_at`** ustuni: `tasks`, `inbox_items`, `documents` jadvallariga qo'shildi
- **Partial indexes** (`WHERE deleted_at IS NULL`): `tasks`, `inbox_items`, `documents`, `notifications`, `audit_logs`, `request_logs` uchun — faqat aktiv yozuvlar tezroq so'raladi
- **Audit log triggerlar**: `company_info`, `employee_profiles`, `documents`, `tasks` jadvallariga — muhim o'zgarishlar avtomatik `audit_logs` ga yoziladi

### Fayllar
- `supabase/migrations/20260527105554_b005_b006_optimization.sql` (yangi)

---

## 2026-05-27 — #8 B-013 OpenAPI/Scalar docs — `GET /docs/api` + `GET /docs`

### Kontekst
API hujjatlanmagan edi. Tashqi integratsiyalar va frontend developerlar uchun interaktiv API dokumentatsiya kerak edi.

### Bajarildi
- `supabase/functions/server/openapi.ts` (yangi): to'liq OpenAPI 3.1 spec (`OPENAPI_SPEC` const) — barcha asosiy endpointlar (health, contact, tasks, inbox, employees, KB, audit, analytics) va komponentlar (Error, Task, InboxItem, Employee, KbArticle, AuditLog, AnalyticsData)
- `renderScalarHtml(apiJsonUrl)` funksiyasi — Scalar CDN orqali interaktiv UI (purple/modern tema)
- `server/index.ts`: `openapi.ts` import qo'shildi; `registerRoutes(prefix)` ichiga 2 ta route:
  - `GET ${prefix}/docs/api` → `c.json(OPENAPI_SPEC)` — OpenAPI 3.1 JSON spec
  - `GET ${prefix}/docs` → Scalar HTML UI (URL dinamik, `apiUrl.pathname` replace)
- 4 ta prefixda ham ishlaydi (`BASE_PATH`, `V1_PATH`, `GATEWAY_PREFIX` kombinatsiyalari)

### Fayllar
- `supabase/functions/server/openapi.ts` (yangi)
- `supabase/functions/server/index.ts` (o'zgargan — import + 2 route)

## 2026-05-27 — #7 Reports/Analytics charts — real DB data

### Kontekst
ReportsPage mock data ishlatayotgan edi. Haqiqiy DB aggregatsiyasi va vizualizatsiya kerak edi: task holatlari, 7-kunlik trend, inbox kategoriyalari, xodim statistikasi.

### Bajarildi
**Backend (server/index.ts) — `GET /analytics`:**
- Task stats: total, todo, in_progress, done, overdue (deleted_at IS NULL filter)
- Task trend (7 kun): har bir kun uchun created va done sonlari
- Inbox by category (30 kun): `group by category` analog (JS aggregatsiya)
- Employee stats: total, active, pending, recent_joins (7 kun)

**Frontend:**
- `frontend/src/features/reports/api/analyticsApi.ts` (yangi) — typed API client
- `frontend/src/features/reports/pages/AnalyticsPage.tsx` (yangi):
  - KPI row: jami vazifalar, muddati o'tgan, inbox (30 kun), xodimlar (stagger animatsiya)
  - Task trend → Recharts `AreaChart` (2 area: created/done, gradient fill)
  - Task status → Recharts `PieChart` (donut, 4 rang)
  - Inbox kategoriyalar → Recharts `BarChart` (har bar uchun rang)
  - Employee stats → 4 ta stat box grid
  - Refresh tugmasi + loading/error states
- `App.tsx`: `case "analytics"` → `<AnalyticsPage>` qo'shildi
- `CommandPalette.tsx`: "Analytics" page item qo'shildi

### Fayllar
- `frontend/src/features/reports/api/analyticsApi.ts` (yangi)
- `frontend/src/features/reports/pages/AnalyticsPage.tsx` (yangi)
- `supabase/functions/server/index.ts` (o'zgargan)
- `frontend/src/App.tsx` (o'zgargan)
- `frontend/src/shared/components/CommandPalette.tsx` (o'zgargan)

## 2026-05-27 — #6 PWA manifest — offline shell, home screen install

### Kontekst
Ilova faqat browser tab orqali ishlayotgan edi. Mobile qurilmalarda home screen ga qo'shish va offline ishlash imkoniyati kerak edi.

### Bajarildi
- `vite-plugin-pwa@1.3.0` o'rnatildi (`devDependencies`)
- `vite.config.ts` yangilandi:
  - `VitePWA()` plugin qo'shildi, `registerType: 'autoUpdate'`
  - Web App Manifest:
    - name: "AI Business Concierge", short_name: "AI Concierge"
    - theme_color: `#4f46e5` (indigo), background_color: `#0f172a` (dark)
    - display: `standalone`, start_url: `/app`
    - Icons: `icon.svg` (any/maskable) + `favicon.ico`
  - Workbox config: `globPatterns` JS/CSS/HTML/ICO/SVG/WOFF2
  - Runtime cache: API URL pattern → `StaleWhileRevalidate` (5 min, max 50 entries)
- `frontend/public/icon.svg` (yangi) — SVG app icon (indigo hexagon + spark)
- `frontend/index.html` yangilandi:
  - theme-color → `#4f46e5`
  - `apple-touch-icon`, `apple-mobile-web-app-capable`, `apple-mobile-web-app-title`
  - `mobile-web-app-capable`
- Build natijasi: `dist/sw.js` + `dist/workbox-*.js` yaratildi (9 entry precache, 1.7MB)

### Fayllar
- `frontend/vite.config.ts` (o'zgargan)
- `frontend/public/icon.svg` (yangi)
- `frontend/index.html` (o'zgargan)
- `frontend/package.json` (o'zgargan — vite-plugin-pwa devDep)

## 2026-05-27 — #5 Admin Audit Log viewer + backend

### Kontekst
B-006 trigger orqali audit_logs jadvali to'ldiriladi. Super adminlar uchun bu ma'lumotlarni ko'rish, filtrlash va tekshirish imkoniyati kerak edi.

### Bajarildi
- `GET /admin/audit` backend endpoint (server/index.ts):
  - super_admin / sub_admin tekshiruvi
  - Query params: tenant_id, entity_type, action, from, to, limit (max 500)
  - `audit_logs` jadvaldan tartibli (created_at desc) ma'lumot
- `frontend/src/features/admin/api/auditApi.ts` (yangi) — typed API client
- `frontend/src/features/admin/pages/AdminAuditPage.tsx` (yangi):
  - Header: jami / ko'rsatilgan yozuvlar soni + yangilash tugmasi
  - Filtrlar: qidiruv, entity_type select, action select, sanadan / sanagacha
  - Stagger-animatsiyali ro'yxat
  - Har bir qatorda: action badge (create/update/delete rangli), entity_type, event_type, user_id (qisqartirilgan), vaqt
  - Kengaytirilganda: to'liq payload JSON (pre format)
- Router: `/admin/audit` route qo'shildi
- AdminLayout: `Shield` icon + "Audit Log" nav item (Knowledge Base va Health o'rtasida)

### Fayllar
- `frontend/src/features/admin/api/auditApi.ts` (yangi)
- `frontend/src/features/admin/pages/AdminAuditPage.tsx` (yangi)
- `frontend/src/app/router.tsx` (o'zgargan)
- `frontend/src/features/admin/components/AdminLayout.tsx` (o'zgargan)
- `supabase/functions/server/index.ts` (o'zgargan)

## 2026-05-27 — #4 Admin Knowledge Base CRUD UI + backend

### Kontekst
`knowledge_base` jadvali (pgvector + semantic search) allaqachon mavjud edi, lekin uni boshqarish uchun admin UI yoki CRUD API yo'q edi. Super adminlar maqolalarni qo'shishi, tahrirlashi, o'chirishi va faol/nofaol qilishi kerak edi.

### Bajarildi

**Backend (server/index.ts):**
- `GET /admin/kb` — ro'yxat (locale, category, is_active filter)
- `POST /admin/kb` — yangi maqola yaratish (locale+category+question+answer majburiy)
- `PUT /admin/kb/:id` — maqolani yangilash (allowed fields)
- `DELETE /admin/kb/:id` — maqolani o'chirish
- Barcha endpoint super_admin / sub_admin tekshiruvi

**Frontend:**
- `frontend/src/features/admin/api/kbApi.ts` (yangi) — typed API client
- `frontend/src/features/admin/pages/AdminKnowledgeBasePage.tsx` (yangi):
  - Header: maqola soni / faol soni + yangilash + "Yangi maqola" tugmasi
  - Filtrlar: qidiruv + til select + kategoriya select
  - Stagger animatsiyali ro'yxat (accordion expand)
  - Har bir qatorda: til/kategoriya badge, savol truncate, teglar, toggle switch
  - Kengaytirilganda: to'liq javob + Tahrirlash/O'chirish tugmalar
  - `FormModal` — 2 col locale+category, question input, answer textarea, tags, is_active toggle
  - Delete confirm modal
- `frontend/src/app/router.tsx` — `/admin/knowledge-base` route qo'shildi
- `frontend/src/features/admin/components/AdminLayout.tsx` — `BookOpen` icon + "Knowledge Base" nav item

### Fayllar
- `frontend/src/features/admin/api/kbApi.ts` (yangi)
- `frontend/src/features/admin/pages/AdminKnowledgeBasePage.tsx` (yangi)
- `frontend/src/app/router.tsx` (o'zgargan)
- `frontend/src/features/admin/components/AdminLayout.tsx` (o'zgargan)
- `supabase/functions/server/index.ts` (o'zgargan)

## 2026-05-27 — #3 Framer-motion micro-animatsiyalar

### Kontekst
Framer-motion kutubxonasi allaqachon o'rnatilgan edi, lekin faqat page transition da ishlatilayotgan edi. KPI kartochkalar, employee jadval qatorlari, kompaniya kartochkalarida hover/stagger animatsiyalar kerak edi.

### Bajarildi
- `shared/lib/motionVariants.ts` yangi fayl — umumiy variantlar:
  - `fadeInUp` — sahifa section entrance
  - `staggerContainer` + `staggerItem` — ro'yxat stagger (55ms oralig'i)
  - `cardHover` — scale 1.02 + indigo box-shadow hover
  - `rowHover` — jadval qator hover (subtil)
- `DashboardPage.tsx` o'zgarishlari:
  - KPI grid → `motion.div` (staggerContainer)
  - Har bir `KpiCard` → `motion.div` (staggerItem + cardHover)
- `EmployeesPage.tsx` o'zgarishlari:
  - `<tbody>` → `<motion.tbody>` (staggerContainer)
  - Har bir `<tr>` → `<motion.tr>` (staggerItem) — 55ms stagger
- `AdminCompaniesPage.tsx` o'zgarishlari:
  - Kartochkalar wrapper → `motion.div` (staggerContainer)
  - Har bir kartochka → `motion.div` (staggerItem + border hover indigo)

### Fayllar
- `frontend/src/shared/lib/motionVariants.ts` (yangi)
- `frontend/src/features/reports/pages/DashboardPage.tsx` (o'zgargan)
- `frontend/src/features/hr/pages/EmployeesPage.tsx` (o'zgargan)
- `frontend/src/features/admin/pages/AdminCompaniesPage.tsx` (o'zgargan)

## 2026-05-27 — #2 CommandPalette: ⌘K global modal qidiruvi

### Kontekst
Avvalgi ⌘K faqat search inputga fokus qilardi. Real CommandPalette — modal, fuzzy search, klaviatura navigatsiyasi — kerak edi.

### Bajarildi
- `CommandPalette.tsx` yangi komponent yaratildi (`shared/components/`)
- Framer-motion: backdrop + modal scale/fade animatsiya
- 13 ta page item (Dashboard → Notifications), 1 ta quick action (Add Employee)
- Xodimlar: `listEmployees(tenantId, "active")` — palette ochilganda lazy load
- Fuzzy match: `includes()` + char-by-char fallback; match substring `<span>` highlight
- Keyboard: ArrowUp/Down cursor harakat, Enter → select, Escape → yopish
- Grouped sections: Pages / Quick Actions / Employees + scroll-into-view
- Footer hint: `↑↓ navigate`, `↵ open`, `ESC close`
- `App.tsx` o'zgarishlari:
  - `paletteOpen` state qo'shildi
  - ⌘K handler: `setPaletteOpen(prev => !prev)` (toggle)
  - Search input → click-to-open button (⌘K badge ko'rsatadi)
  - `<CommandPalette>` layout pastiga render (portal orqali `document.body`)
  - `employee-detail:` prefix navigatsiya employee detail sahifasiga o'tadi

### Fayllar
- `frontend/src/shared/components/CommandPalette.tsx` (yangi)
- `frontend/src/App.tsx` (o'zgargan)

## 2026-05-27 — B-005 + B-006 + B-011: DB indekslar, audit triggers, structured logging

### Kontekst
Saqlash jadvallari indekssiz edi — tenant scope bo'yicha so'rovlar katta hajmda sekin ishlaydi. Audit log faqat manual yozilardi (trigger yo'q). Hono logger oddiy text format chiqarardi — Supabase log observability uchun noqulay.

### Bajarildi

**B-005 — Performance indekslar + soft-delete:**
- `tasks`, `inbox_items`, `documents` jadvallariga `deleted_at timestamptz` ustun qo'shildi
- `idx_tasks_tenant_status_del` — `(tenant_id, status, deleted_at)` partial index (deleted_at IS NULL)
- `idx_tasks_tenant_due` — `(tenant_id, due_date)` partial index (deleted_at IS NULL)
- `idx_inbox_tenant_created_del` — `(tenant_id, created_at desc, deleted_at)` partial
- `idx_notifications_user_unread` — `(user_id, created_at desc)` where read_at IS NULL
- `idx_notifications_tenant_created` — `(tenant_id, created_at desc)`
- `idx_documents_tenant_created_del` — `(tenant_id, created_at desc)` partial
- `idx_audit_logs_tenant_created` — `(tenant_id, created_at desc)`
- `idx_audit_logs_entity` — `(entity_type, entity_id, created_at desc)`
- `idx_request_logs_tenant_created` — `(tenant_id, created_at desc)`

**B-006 — Audit log triggers:**
- `fn_audit_log_change()` PL/pgSQL trigger funksiyasi yaratildi (SECURITY DEFINER)
- INSERT → `event_type = 'table.create'`, payload = NEW row JSON
- UPDATE → `event_type = 'table.update'`, payload = `{before: OLD, after: NEW}`
- DELETE → `event_type = 'table.delete'`, payload = OLD row JSON
- Triggerlar: `trg_audit_tasks`, `trg_audit_inbox_items`, `trg_audit_documents` (tasks/inbox_items/documents/hr_cases)

**B-011 — Structured JSON logging (Hono middleware):**
- `import { logger } from "npm:hono/logger"` olib tashlandi
- Yangi `app.use('*', async (c, next) => {...})` middleware:
  - `X-Trace-Id` headerni oladi yoki yangi UUID yaratadi
  - Response vaqtini o'lchaydi (`Date.now()` before/after)
  - status ≥ 500 → `level: "error"`, ≥ 400 → `"warn"`, duration > 2000ms → `"warn"`, boshqa → `"info"`
  - `logRequest()` orqali JSON formatda chiqaradi: `{level, message, traceId, tenantId, userId, data: {method, path, status, duration_ms}}`
  - 2000ms dan oshgan so'rovlarda `slow_query: true` flag

### Fayllar
- `supabase/migrations/20260527000000_b005_b006_optimization.sql` (yangi)
- `supabase/functions/server/index.ts` (o'zgargan — logger import olib tashlandi, structured middleware qo'shildi)
>
> **Protokol (CLAUDE.md §...):** Har bir o'zgarish bu faylga va 4 til tarjimaga yoziladi.

---

## 2026-05-27 — UI/UX #10: Onboarding tooltips (TourProvider, TourOverlay)

### Bajarildi

- `OnboardingTour.tsx`: `TourProvider` + `useTour` hook + `TourOverlay` component
  - Spotlight: `box-shadow` bilan target element atrofida qorong'i overlay
  - `requestAnimationFrame` orqali target pozitsiyasi kuzatiladi (scroll ham ishlaydi)
  - `placement: "top"|"bottom"|"left"|"right"` — avtomatik viewport cheklash
  - Progress bar, step hisobi (1/4), "O'tkazib yuborish" + "Keyingi" tugmalar
  - Keyboard: `Escape` → yopish, `ArrowRight`/`Enter` → keyingi qadam
- `AppProviders.tsx`: `<TourProvider>` qo'shildi
- `App.tsx`: `DASHBOARD_TOUR` (4 qadam: nav, qidiruv, bildirishnomalar, mavzu) + `HelpCircle` tugma → `startTour()`
- Search input ga `data-tour="search"` attribute qo'shildi

### Fayllar

- `frontend/src/shared/components/OnboardingTour.tsx` (yangi)
- `frontend/src/app/providers/AppProviders.tsx` (o'zgargan)
- `frontend/src/App.tsx` (o'zgargan)

---

## 2026-05-27 — UI/UX #9: Klaviatura shortcutlar (⌘K qidiruv, ⌘N xodim)

### Bajarildi

- `App.tsx` da `keydown` listener: `Cmd/Ctrl+K` → search input ga focus + select; `Cmd/Ctrl+N` → `hr-add-employee` sahifasiga o'tish (faqat HR ruxsati bor bo'lsa)
- Mac/Windows mod key detection (`navigator.platform`)
- Qidiruv input placeholder: `"... (⌘K)"` hint qo'shildi

### Fayllar

- `frontend/src/App.tsx` (o'zgargan)

---

## 2026-05-27 — UI/UX #8: Jadval paginatsiyasi (EmployeesPage, AdminCompaniesPage)

### Bajarildi

- `Pagination` component: ellipsis bilan sahifa tugmalar, `ChevronLeft/Right`, "N–M / total ta" ko'rsatkich; `paginateArray` helper
- **EmployeesPage**: `PAGE_SIZE=20`, tab/search/statusFilter o'zgarganda page reset, `paginateArray(filtered, page, PAGE_SIZE).map(...)`
- **AdminCompaniesPage**: `PAGE_SIZE=15`, filter/search o'zgarganda page reset, paginatsiya list ostida

### Fayllar

- `frontend/src/shared/components/Pagination.tsx` (yangi)
- `frontend/src/features/hr/pages/EmployeesPage.tsx` (o'zgargan)
- `frontend/src/features/admin/pages/AdminCompaniesPage.tsx` (o'zgargan)

---

## 2026-05-27 — UI/UX #7: Dark/Light mode toggle

### Bajarildi

- `useTheme` hook: localStorage saqlash (`ai-bc-theme`), OS preferense fallback, `<html>` ga `.dark` class qo'shish/olish
- `ThemeToggle` component: `Sun`/`Moon` ikonka, `aria-label`, `dark:` hover renglari
- App.tsx topbar ga `<ThemeToggle />` qo'shildi (LocaleSelect chap tomonida)
- AdminLayout topbar ga ham `<ThemeToggle />` qo'shildi
- `theme.css` da `.dark` CSS variables allaqachon to'liq tayyor edi

### Fayllar

- `frontend/src/shared/hooks/useTheme.ts` (yangi)
- `frontend/src/shared/components/ThemeToggle.tsx` (yangi)
- `frontend/src/App.tsx` (o'zgargan)
- `frontend/src/features/admin/components/AdminLayout.tsx` (o'zgargan)

---

## 2026-05-27 — UI/UX #6: Employee onboarding step wizard

### Bajarildi

- `AddEmployeePage` 3 qadam wizardga o'tkazildi:
  - **Step 1**: Mode tanlash — katta visual kartalar (`Send`/`Lock` ikonka, tanlangan badge)
  - **Step 2**: Ma'lumotlar formasi — ikonkali input lar, mode ko'rsatkich + "O'zgartirish" link, yuborilayotganda spinner
  - **Step 3**: Muvaffaqiyat — `CheckCircle2` katta ko'k doira, "Yana qo'shish" va "Xodimlar ro'yxati" tugmalar
- `StepIndicator` component: numbered circles (active/done/future), connector chiziqlar (rang o'zgaradi), step labels
- `onSuccess?` prop qo'shildi — step 3 da tashqi callback imkoni

### Fayllar

- `frontend/src/features/hr/pages/AddEmployeePage.tsx` (to'liq qayta yozildi)

---

## 2026-05-27 — UI/UX #5: Notifications UI polish

### Bajarildi

- **Badge**: `animate-ping` halqa (qizil nuqta atrofida pulsatsion ring) + ichki qizil raqam badge
- **"Barchasini o'qi"** tugma: header da `CheckCheck` ikonka + `Promise.allSettled` parallel mark
- **Empty state**: `BellOff` ikonka + matn (avval faqat matn)
- **Har bir notification**: tur ikonkasi (emoji), o'qilmagan holat uchun indigo nuqta, `bg-indigo-50` fon
- **Header** qo'shildi: "Bildirishnomalar" sarlavha + o'qilmagan hisobi bor bo'lsa "Barchasini o'qi"
- `CheckSquare` → tur emoji'si (task/hr/invoice/system/🔔 default)

### Fayllar

- `frontend/src/features/notifications/components/NotificationsDropdown.tsx` (to'liq qayta yozildi)

---

## 2026-05-27 — UI/UX #4: Mobile responsive tekshiruv (3 sahifa)

### Bajarildi

- **AdminCompaniesPage** header: `flex-wrap gap-3 + shrink-0` — kichik ekranda tugma keyingi qatorga o'tadi
- **AdminContactsPage** header: xuddi shunday `flex-wrap` tuzatish
- **EmployeeDetailPage**: loading → to'liq skeleton (header + 5 maydon qatori); error state → ikonka + xabar (avval shunchaki matn edi)
- Summary cards `grid-cols-2 sm:grid-cols-4` — allaqachon responsiv edi, saqlandi

### Fayllar

- `frontend/src/features/admin/pages/AdminCompaniesPage.tsx` (o'zgargan)
- `frontend/src/features/admin/pages/AdminContactsPage.tsx` (o'zgargan)
- `frontend/src/features/hr/pages/EmployeeDetailPage.tsx` (o'zgargan)

---

## 2026-05-27 — UI/UX #3: Skeleton loaderlar + Empty states (4 sahifa)

### Bajarildi

- **AdminCompaniesPage**: spinner → 5 ta karta skeleton (`animate-pulse`); empty state → `Building2` ikonka + kontekstual xabar (filter aktiv bo'lganda "Filtrlarni tozalang")
- **AdminContactsPage**: spinner → 5 ta karta skeleton; empty state → `Users` ikonka + kontekstual xabar; import ga `Users` qo'shildi
- **AdminHealthPage**: bitta qator matn → header + banner + 4 ta stat kartasi skeleton
- **EmployeesPage**: oddiy matn → jadval skeleton (thead + 6 ta qator); empty state → `UserPlus` ikonka + kontekstual xabar

### Fayllar

- `frontend/src/features/admin/pages/AdminCompaniesPage.tsx` (o'zgargan)
- `frontend/src/features/admin/pages/AdminContactsPage.tsx` (o'zgargan)
- `frontend/src/features/admin/pages/AdminHealthPage.tsx` (o'zgargan)
- `frontend/src/features/hr/pages/EmployeesPage.tsx` (o'zgargan)

---

## 2026-05-27 — UI/UX #1-2: AdminLayout sidebar + AdminDashboard SVG grafiklari

### Bajarildi

**#1 — AdminLayout sidebar qayta yozildi:**
- Desktop: ikonkalar-only rejim (w-16) ↔ kengaytirilgan (w-56) — `PanelLeftClose/Open` tugma
- Mobile: drawer (`-translate-x-full` → `translate-x-0`) + overlay; alohida `mobileOpen` holati
- `NavItem`: tooltip (collapsed da `fixed` pozitsiya), chap aktiv chiziq (animatsiyali balandlik), icon scale hover da
- Badge: contactlar uchun pulsatsion qizil nuqta (collapsed) / raqam (expanded)
- `Avatar`: ismdan bosh harflar, `[\s@._-]` bo'yicha ajratiladi
- Topbar: yangi murojaat hisobi, avatar o'ng yuqorida

**#2 — AdminDashboardPage SVG grafiklari (tashqi kutubxonasiz):**
- `DonutChart`: sof SVG, trigonometriya bilan yoy yo'llar, markaziy teshik, markaziy matn
- `MiniBarChart`: SVG bar chart, kompaniyalar `created_at` dan 7 kunlik qovushlar
- `LatencyGauge`: SVG yoy gauge, ranglar bilan kodlangan (yashil ≤50ms, sariq ≤200ms, qizil >200ms)
- `StatCard`: haftalik trend (↑/↓), hover `scale-[1.01]`
- Skeleton loaderlar: `animate-pulse` divlar yuklanayotganda
- 30s auto-refresh; adminDashboardApi ga yangi `getDashboardStats` type

### Fayllar

- `frontend/src/features/admin/components/AdminLayout.tsx` (to'liq qayta yozildi)
- `frontend/src/features/admin/pages/AdminDashboardPage.tsx` (to'liq qayta yozildi)

---

## 2026-05-27 — Vazifa 4: B-001 Unit testlar (inbox modul)

### Kontekst

B-001 bo'yicha `features/inbox/` moduli uchun qo'shimcha unit testlar yozildi. Mavjud 76 ta test 89 ga ko'paydi (+13 yangi test, 16 test fayl).

### Bajarildi

**`inbox/__tests__/inboxApi.test.ts` (6 ta yangi test):**
- `snake_case is_read` → `camelCase isRead` normalizatsiyasi
- `is_read` yo'q bo'lganda `false` deb qabul qilish
- To'g'ri endpoint va `tenantId` bilan murojaat
- Bo'sh array → bo'sh list
- Bir nechta item — isRead to'g'ri normalizatsiya
- API xato bo'lsa exception tashlash

**`inbox/__tests__/useInbox.test.ts` (7 ta yangi test):**
- Yuklanganda itemlar olinishi
- `filter=all` — barcha itemlar ko'rsatilishi
- `filter=HR` — faqat HR itemlar filtrlash
- `filter=Sales` — faqat Sales itemlar filtrlash
- Tenant izolyatsiya — boshqa `tenantId` bilan alohida API so'rovi
- API xato → `error` holati, `items=[]`
- `selectedItem` birinchi itemga avtomatik o'rnatilishi

### Holat

| Fayl | Testlar |
|------|---------|
| `tasks/tasksDomain.test.ts` | 5 ✅ |
| `tasks/tasksApi.test.ts` | 6 ✅ |
| `tasks/useTasks.test.ts` | 6 ✅ |
| `inbox/inboxDomain.test.ts` | 3 ✅ |
| `inbox/inboxApi.test.ts` | 6 ✅ **yangi** |
| `inbox/useInbox.test.ts` | 7 ✅ **yangi** |
| Boshqa 10 ta fayl | 56 ✅ |
| **Jami** | **89 ta test, hammasi o'tdi** |

### Fayllar

- `frontend/src/features/inbox/__tests__/inboxApi.test.ts` (yangi)
- `frontend/src/features/inbox/__tests__/useInbox.test.ts` (yangi)

---

## 2026-05-27 — Vazifa 3: B-007 Prompt injection himoya + input sanitizatsiya

### Kontekst

AI chat endpointlar hech qanday input tekshiruvisiz to'g'ridan-to'g'ri Claude/OpenAI ga yuborilyapti edi. Bu injection xavfini keltirib chiqaradi: foydalanuvchi system prompt ni o'zgartirishga yoki tizimni aldashga urinishi mumkin. B-007 bo'yicha `services/ai-safety.ts` service yaratildi va `/v1/ai/chat` ga ulandi.

### Bajarildi

**`services/ai-safety.ts` (yangi fayl):**
- `checkAiSafety(rawInput, userId)` — asosiy funksiya:
  - 25 ta injection pattern (EN/RU/UZ/JA + system markers: `<system>`, `[INST]`, `<|user|>` va h.k.)
  - HTML/script teg stripping (DoS-xavfsiz: `{0,200}` regex)
  - Max 16 000 belgi (~4000 token) tekshiruvi
  - Per-user rate limit: 10 xabar/daqiqa (in-memory sliding window)
  - `SafetyResult` type: `{ safe: true, sanitized }` yoki `{ safe: false, code, message, messageRu }`
- `wrapUserMessage(sanitized)` — prompt layering helper:
  - User xabarini `"User message:\n..."` blokiga o'raydi
  - System kontekstdan aniq ajratadi → injection samaradorligi kamayadi

**`/v1/ai/chat` endpoint yangilandi:**
- `checkAiSafety()` — KB va AI chaqirishdan oldin tekshiriladi
- 422 → `INJECTION_DETECTED` yoki `INPUT_TOO_LONG`
- 429 → `RATE_LIMITED` (til-mos xabar: uz yoki ru)
- `safeMessage` — sanitizatsiya qilingan xabar butun handler davomida ishlatiladi
- `wrapUserMessage()` — Claude + OpenAI fallback chaqiruvlarda qo'llaniladi

### Fayllar

- `supabase/functions/server/services/ai-safety.ts` (yangi)
- `supabase/functions/server/index.ts` (o'zgargan: import + `/v1/ai/chat` handler)

---

## 2026-05-27 — Vazifa 1: ai_usage_logs wiring (billing cost tracking)

### Kontekst

API kreditlar kutilayotgan paytda kredit talab qilmaydigan backend ishlarni boshladik. Birinchi vazifa: `ai_usage_logs` jadval 2026-05-14 da yaratilgan edi, lekin `/v1/ai/chat` va `/v1/admin/ai/chat` endpointlar hali bu jadvalga yozmayotgan edi. Bu billing uchun hal qiluvchi — har qaysi tenant qancha AI kredit sarflayotganini bilmasak, Phase 3 to'lov tizimi ishlay olmaydi.

### Bajarildi

**`insertAiUsageLog` helper funksiya (yangi, non-blocking):**
- `supabase.from("ai_usage_logs").insert(...)` — service_role client ishlatadi (RLS bypass)
- `provider` normalizatsiya: `"openai_fallback"` → `"openai"` (DB constraint: `('claude','openai','fallback')`)
- Non-blocking: `.then(({ error }) => ...)` — asosiy request sekinlamaydi
- `AiUsageLogEntry` type — typed interface

**`/v1/ai/chat` endpoint yangilandi:**
- `insertAiUsageLog()` chaqiriladi har AI so'rovdan keyin
- Saqlangan ma'lumotlar: `tenant_id`, `user_id`, `endpoint`, `model`, `provider`, `complexity`, `prompt_tokens`, `completion_tokens`, `cost_usd`, `cached`, `latency_ms`, `trace_id`

**`/v1/admin/ai/chat` endpoint yangilandi:**
- Token tracking o'zgaruvchilari qo'shildi: `adminModel`, `adminProvider`, `adminInputTokens`, `adminOutputTokens`, `adminCostUsd`, `adminCached`
- `callClaude()` va `callOpenAI()` javob ma'lumotlari to'planadi
- Admin chat uchun `ai_usage_logs` ga yozilmaydi (`tenant_id` FK bor, admin da tenant yo'q) — `console.info()` bilan loglanadi
- TODO: kelajakda `tenant_id nullable` yoki alohida `admin_ai_usage_logs`

**Aniqlik:**
- `/v1/docs/search` endpoint allaqachon mavjud (line 2916) — `ILIKE` bilan ishlaydi
- `match_documents()` pgvector funksiyasi bor, lekin OpenAI embedding kredit kerak — kredit kelgach ulash
- Vazifa 2 (`match_documents()` wiring) kreditga bog'liq, o'tkazib yuborildi

### Fayllar

- `supabase/functions/server/index.ts` (o'zgargan: `insertAiUsageLog` helper + 2 endpoint ulandi)

---

## 2026-05-15 — Web takomillashtirish (tugallandi): 8 ta muhim UI/UX o'zgarish

### Kontekst

API kreditlar kutilayotganda 8 ta web takomillashtirish ro'yxatini tartib bilan bajardik.

### Bajarildi

**1. ProfileForm — real ma'lumotlarga ulandi:**
- `useUserSettings` hook qayta yozildi — AuthContext dan real `fullName` va `email` o'qiydi
- `PATCH /v1/settings/profile` backend endpoint yaratildi (full_name, phone)
- `refetchProfile()` save'dan keyin chaqiriladi — sidebar darhol yangilanadi

**2. EmployeeDetailPage — edit mode qo'shildi:**
- Barcha 23 ta employee_profiles maydoni forma sifatida ko'rsatiladi
- 5 bo'lim: Shaxsiy, Mehnat, Aloqa, Favqulodda, Izohlar
- `PATCH /v1/tenants/:id/members/:userId/profile` — HR xodimni upsert qiladi

**3. Unit testlar (B-001):**
- 9 test: `adminApi.test.ts` — getAdminCompanies, updateCompanyStatus, getAdminHealth
- 12 test: `settingsDomain.test.ts` — validatePassword, validateFullName
- 7 test: `useUserSettings.test.ts` — real ma'lumot, snake_case body, refetchProfile
- LandingPage.test.tsx tuzatildi: I18nProvider wrapper qo'shildi
- Jami: 76 test, hammasi o'tdi

**4. EmployeesPage — filter + qidiruv + bloklash:**
- Status filter chips: all/active/password_pending/password_set/blocked
- Qidiruv maydoni (isim/email bo'yicha)
- Block/Unblock tugmalar har bir qatorda
- `PATCH /v1/tenants/:id/members/:userId/status` backend endpoint

**5. Docs sahifasi — shablonlar kutubxonasi:**
- 15 ta shablon (shartnomalar, arizalar, buyruqlar)
- Kategoriya filter + qidiruv
- "tez orada" badge — AI kreditlar kutilmoqda

**6. Admin dashboard — 30s auto-refresh + sidebar badge:**
- `setInterval(30_000)` — AdminDashboardPage avtomatik yangilanadi
- Sidebar "Murojaatlar" navida qizil badge (yangi murojaatlar soni)

**7. Reports sahifasi — AI audit o'chirildi:**
- "AI Audit" tugmasi disabled holatga o'tkazildi — "tez orada" label

**8. Notifications sahifasi — to'liq bildirishnomalar tarixi:**
- `NotificationsPage.tsx` — filter (all/unread/read), bulk mark-read
- `NotificationsDropdown` ga "Barchasini ko'rish" link qo'shildi (`onViewAll` prop)
- App.tsx da `case "notifications"` ulandi

### Fayllar

- `supabase/functions/server/index.ts` (o'zgargan — 4 yangi endpoint)
- `frontend/src/features/settings/hooks/useUserSettings.ts` (qayta yozildi)
- `frontend/src/features/settings/components/ProfileForm.tsx` (qayta yozildi)
- `frontend/src/features/hr/pages/EmployeeDetailPage.tsx` (qayta yozildi)
- `frontend/src/features/hr/api/employeesApi.ts` (o'zgargan)
- `frontend/src/features/hr/pages/EmployeesPage.tsx` (o'zgargan)
- `frontend/src/features/admin/__tests__/adminApi.test.ts` (yangi)
- `frontend/src/features/settings/__tests__/settingsDomain.test.ts` (yangi)
- `frontend/src/features/settings/__tests__/useUserSettings.test.ts` (yangi)
- `frontend/src/features/landing/__tests__/LandingPage.test.tsx` (tuzatildi)
- `frontend/src/features/docs/components/TemplatesLibrary.tsx` (yangi)
- `frontend/src/features/docs/pages/DocsPage.tsx` (qayta yozildi)
- `frontend/src/features/admin/pages/AdminDashboardPage.tsx` (o'zgargan)
- `frontend/src/features/admin/components/AdminLayout.tsx` (o'zgargan)
- `frontend/src/features/reports/pages/ReportsPage.tsx` (o'zgargan)
- `frontend/src/features/notifications/pages/NotificationsPage.tsx` (yangi)
- `frontend/src/features/notifications/components/NotificationsDropdown.tsx` (o'zgargan)
- `frontend/src/App.tsx` (o'zgargan)

---

## 2026-05-15 — Web takomillashtirish (davom): TenantSettings, EmployeeDetail, Parol, Landing nav/footer

### Kontekst

API kreditlar kutilayotganda web qismini davom ettirish — 6 ta web takomillashtirish ro'yxatining 3-6 bandlari.

### Bajarildi

**3. TenantSettingsPage (to'liq qayta yozildi):**
- `GET /v1/tenants/:id/profile` va `PATCH /v1/tenants/:id/profile` backendi
- Form: name, legal_form, stir, employee_count_range, activity_type, reg_date, legal_address, website, description, contact_phone, contact_email, bank_name, bank_account
- Stub `<div>Tenant settings</div>` o'rnini oldi

**4. EmployeeDetailPage (yangi):**
- `GET /v1/tenants/:id/members/:userId` endpoint — user_tenant + employee_profiles JOIN
- `EmployeeDetailPage` komponenti: 5 bo'lim (Shaxsiy, Mehnat, Aloqa, Favqulodda, Izohlar)
- EmployeesPage ga `onViewEmployee` callback qo'shildi
- App.tsx ga `selectedEmployeeId` state va "Kompaniya profili" nav elementi qo'shildi

**5. PasswordChangeForm (yangi):**
- `supabase.auth.updateUser({ password })` orqali parol o'zgartirish
- Eye/EyeOff toggle, validatsiya (min 8 belgi, mos kelishi), success/error holatlari
- SettingsPage ga qo'shildi

**6. Landing nav + footer (yangilab):**
- LandingNavbar: `features`, `pricing`, `faq` anchor link label qo'shildi; markdown hamburgersiz chiroyli anchor nav (md+ da ko'rinadi); smooth scroll
- LandingFooter: navigatsiya havolalar qatori (Funksiyalar, Narxlar, Savollar, Murojaat) qo'shildi
- FeaturesSection ga `id="features"`, PricingSection ga `id="pricing"` qo'shildi
- i18n 4 ta lokalizatsiya yangilandi: nav (features/pricing/faq), footer.links (4 ta link)

### Fayllar

- `supabase/functions/server/index.ts` (o'zgargan: yangi endpointlar)
- `frontend/src/features/tenants/pages/TenantSettingsPage.tsx` (qayta yozildi)
- `frontend/src/features/hr/pages/EmployeeDetailPage.tsx` (yangi)
- `frontend/src/features/hr/pages/EmployeesPage.tsx` (o'zgargan: onViewEmployee)
- `frontend/src/features/settings/components/PasswordChangeForm.tsx` (yangi)
- `frontend/src/features/settings/pages/SettingsPage.tsx` (o'zgargan)
- `frontend/src/features/landing/components/LandingNavbar.tsx` (o'zgargan)
- `frontend/src/features/landing/components/LandingFooter.tsx` (o'zgargan)
- `frontend/src/features/landing/components/FeaturesSection.tsx` (id qo'shildi)
- `frontend/src/features/landing/components/PricingSection.tsx` (id qo'shildi)
- `frontend/src/features/landing/i18n.ts` (o'zgargan: nav + footer.links)
- `frontend/src/App.tsx` (o'zgargan: EmployeeDetail, TenantSettings, navigate helper)

---

## 2026-05-15 — Phase 1.5 tugallash + Phase 2.3 boshlash: AdminCompaniesPage, FAQ, SEO

### Kontekst

API kreditlar (Anthropic/OpenAI) kutilayotgan paytda web qismi takomillashtirildi. Phase 1.5 da yetishmayotgan `/admin/companies` sahifasi yaratildi, Phase 2.3 dan Landing page ga FAQ bo'limi va SEO meta tags qo'shildi.

### Bajarildi

**1. Backend — `GET /v1/admin/companies` endpoint (yangi):**
- `tenants` jadvalidan barcha maydonlar: id, name, status, legal_form, stir, legal_address, activity_type, contact_phone, contact_email, website, employee_count_range, bank_name, bank_account, blocked_reason, blocked_at, approved_at, created_at
- Har tenant uchun `member_count` (user_tenants dan, terminated emas)
- Status filtrlash: `?status=pending_approval|active|suspended|blocked`
- Faqat super_admin / sub_admin uchun

**2. Frontend — `adminApi.ts` kengaytirildi:**
- `Company` type (barcha tenant maydonlari + member_count)
- `CompanyStatus` type
- `getAdminCompanies(status?)` funksiyasi
- `updateCompanyStatus(id, status, blocked_reason?)` funksiyasi → `PATCH /admin/tenants/:id/status` ga yuboradi

**3. Frontend — `AdminCompaniesPage.tsx` (yangi):**
- 4 ta status summary karta (pending/active/suspended/blocked)
- Filter tabs + qidiruv (nom, STIR, email, telefon)
- Kengaytiriladigan qatorlar: yuridik ma'lumotlar, bank, bloklash sababi
- Amallar: Tasdiqlash, To'xtatish, Blokdan chiqarish, Bloklash (sabab modal bilan)
- Route: `/admin/companies` → `RequireAuth` wrapper

**4. Frontend — Landing FAQ bo'limi:**
- `FaqSection.tsx` — accordion, accessible (aria-expanded), animatsiya
- 6 ta savol-javob 4 tilda (uz/ru/en/ja) `i18n.ts` ga qo'shildi
- `LandingDict` tipiga `faq: { title, items: FaqItem[] }` qo'shildi
- `LandingPage.tsx` da PricingSection → FaqSection → LandingCtaBanner tartibida

**5. SEO — `index.html` yangilandi:**
- `<title>` o'zgartirildi (mahsulot nomi + tavsif)
- `<meta name="description">`, keywords, author, robots
- Open Graph meta tags (og:title, og:description, og:type, og:locale)
- Twitter Card meta tags
- `<link rel="canonical">`
- `<meta name="theme-color" content="#0f172a">`
- `<html lang="uz">` qo'shildi

### PLAN.md holati yangilanishi

- B-019: Company registration flow → **DONE** (AdminCompaniesPage qo'shildi, Phase 1.5 tugallandi)
- Phase 2.3 Landing page: **BOSHLANDI** (FAQ + SEO done; qoldi: hujjat generatsiya kredit kerak)

### Fayllar
- `supabase/functions/server/index.ts` (GET /admin/companies qo'shildi)
- `frontend/src/features/admin/api/adminApi.ts` (Company type + getAdminCompanies + updateCompanyStatus)
- `frontend/src/features/admin/pages/AdminCompaniesPage.tsx` (yangi)
- `frontend/src/app/router.tsx` (/admin/companies route qo'shildi)
- `frontend/src/features/landing/i18n.ts` (FaqItem type + faq 4 tilda)
- `frontend/src/features/landing/components/FaqSection.tsx` (yangi)
- `frontend/src/features/landing/pages/LandingPage.tsx` (FaqSection import + render)
- `frontend/index.html` (SEO meta tags)
- `docs/{DEVLOG,English/DEVLOG,Russian/DEVLOG,Uzbek/DEVLOG,日本語/DEVLOG}.md` (sinxron)

---

## 2026-05-14 — security: 5 view SECURITY INVOKER ga o'tkazildi

### Kontekst

Supabase Security Advisor 5 ta "Security Definer View" xatosini ko'rsatdi:
`employee_invite_stats`, `v_beta_stats`, `v_beta_daily_activity`, `v_beta_model_usage`, `v_beta_feedback`.

SECURITY DEFINER view yaratuvchi nuqtai nazaridan ishlaydi — RLS ni chetlab o'tishi va tenant izolyatsiyasini buzishi mumkin.

### Bajarildi

**Migration `20260514120000_views_security_invoker.sql`:**
- 5 ta view qaytadan yaratildi `with (security_invoker = true)` (PG15+)
- `v_beta_*` views — faqat `service_role` uchun SELECT (admin dashboard backend orqali)
- `employee_invite_stats` — `authenticated` va `service_role` uchun (HR tenant ichida ko'radi, RLS o'zi cheklaydi)
- Comment har birida: "SECURITY INVOKER — caller RLS qoidalariga rioya qiladi"

### Sabab

Bu pattern avval qo'llanilgan (`20260304_fix_tenant_daily_stats_security.sql`, `20260429120000_security_hardening.sql`). Multi-tenant SaaS uchun SECURITY DEFINER view jiddiy xavfsizlik risk.

### Tasdiq

Push'dan keyin: Dashboard → Advisors → Security → **Refresh** → 5 errors → 0.

### Fayllar
- `supabase/migrations/20260514120000_views_security_invoker.sql` (yangi)
- `docs/{DEVLOG,English/DEVLOG,Russian/DEVLOG,Uzbek/DEVLOG,日本語/DEVLOG}.md` (sinxron)

---

## 2026-05-14 — Scale fundament: AI cost tracking + doc_chunks RAG + R-016..R-020

### Kontekst

`docs/ai-business-concierge-scale-prompt.md` (2026-05-11) talablari bo'yicha "darhol" qilinishi kerak bo'lganlari amalga oshirildi. Phase 1.5 holatini tekshirish va etib bormagan urgent ishlarni yopish.

### Bajarildi

**1. DB migration `20260514000000_ai_usage_and_doc_vector.sql`:**
- `ai_usage_logs` jadvali — har AI chaqiruv: tenant, user, endpoint, model, provider, complexity, prompt/completion tokens, cost_usd, cached, latency, trace_id. Generated column `total_tokens`. 3 ta index. RLS bilan tenant izolyatsiya + super_admin/sub_admin barchasini ko'radi
- `v_ai_usage_summary` view — kunlik tenant agregat (Admin dashboard uchun)
- `doc_chunks.embedding vector(1536)` ustun — pgvector RAG uchun
- `doc_chunks_embedding_idx` HNSW index (m=16, ef_construction=64)
- `match_documents(query_embedding, threshold, count, tenant_id)` funksiyasi — RAG search, security definer, search_path locked, faqat authenticated/service_role uchun execute
- `doc_chunks` uchun document_id va tenant_id indekslari

**2. REQUIREMENTS.md yangilandi:**
- R-016 HR Candidate Analysis (skeleton mavjud, full impl Phase 2'da)
- R-017 AI Rate Limiting (qisman done — in-memory `contactRateMap` + Telegram daily limit)
- R-018 AI Cost Tracking (migration done — backend wiring keyingi sessiyada `/v1/ai/chat` endpoint'dan)
- R-019 Vector Search RAG (migration done — backend integration keyingi sessiyada)
- R-020 Admin Dashboard (super_admin/sub_admin uchun health, contacts, AI chat — Phase 4'da to'liq monitoring)

**3. Hozirgi holat tekshirildi:**
- Phase 1.5 5 ta migration applied: contact_requests, tenant_company_info, roles_update (sub_admin/company_admin/accountant/manager qo'shildi), employee_profiles, employee_invites
- Backend admin endpoints mavjud: `/admin/contacts`, `/admin/health`, `/admin/ai/chat`, `/admin/contacts/:id/status`, `/admin/tenants/:id/status`
- Frontend admin pages real impl: `AdminContactsPage`, `AdminHealthPage`, `AdminAIChatPage` + `adminApi.ts`
- docs/ tuzilishi to'g'ri: `English/`, `Russian/`, `Uzbek/`, `日本語/` har birida DEVLOG.md + boshqa tarjimalar

### Defer qilingan (kelajak)

- Prompt caching middleware (`scale-prompt` Vazifa 1.2) — Phase 1.5 yakuni
- HR Candidate Analysis full impl — Phase 2 (PLAN.md v3.0 bo'yicha)
- Backend wiring: `/v1/ai/chat` endpoint'da `ai_usage_logs` ga INSERT — keyingi sessiya (services/llm-router.ts dan token usage olish)
- `match_documents()` ni `POST /v1/docs/search` endpoint'iga ulash — keyingi sessiya
- Full admin debug/log UI (real-time Sentry, query EXPLAIN) — Phase 4

### Fayllar
- `supabase/migrations/20260514000000_ai_usage_and_doc_vector.sql` (yangi)
- `docs/REQUIREMENTS.md` (R-016..R-020 qo'shildi)
- `docs/DEVLOG.md` (bu entry)
- `docs/{English,Russian,Uzbek,日本語}/DEVLOG.md` (sinxron tarjima)

### Sabab — nima uchun shu vazifalar darhol

`ai_usage_logs` bo'lmasa billing (Phase 2) ishlay olmaydi — har AI chaqiruv qaysi tenantga tegishli ekanligini bilmasak, cost share qila olmaymiz. `match_documents()` bo'lmasa AI Concierge "Hujjatlarim ichidan top" tool'i `ILIKE` ishlatadi — natija sifati past.

---

## 2026-05-06 — Phase 1.5 (4): B-027/B-028/B-029

### Qilingan o'zgarishlar

**B-027 — In-app Notifications for HR (Realtime):**
- `createHrSetupCompleteNotification` — xodim setup tugaganda HR/leader larga bildirishnoma yuboradi
- `createEmployeeConfirmedNotification` — HR xodimni tasdiqlaganda xodimga bildirishnoma
- `useRealtimeNotifications` hook — Supabase realtime orqali `notifications` jadvalga subscribe
- `NotificationsDropdown` — `userId` prop qabul qiladi, yangi bildirishnoma kelganda avtomatik yangilanadi (polling emas)

**B-028 — /admin/health (System Monitoring):**
- Backend: `GET /admin/health` — super_admin only; DB latency + tenants/users/contacts/notifications statistikasi
- Frontend: `AdminHealthPage` — stat cards, DB latency banner (green/amber), refresh button; route: `/admin/health`

**B-029 — /admin/ai-chat (Admin AI Chat):**
- Backend: `POST /admin/ai/chat` — super_admin only; Claude + OpenAI fallback; live platform stats as context
- Frontend: `AdminAIChatPage` — chat UI, typing indicator, suggestion chips, locale-aware; route: `/admin/ai-chat`
- `adminApi.ts` — `getAdminHealth()` + `sendAdminAIMessage()` API helpers

---

## 2026-05-06 — Phase 1.5 (3): B-026 Email Templates (7 ta)

### Qilingan o'zgarishlar

**Backend — 7 ta email template (Resend API, dark indigo theme):**
1. `company_invite` — mavjud (admin contact → invite_sent)
2. `company_registered_pending` — POST /register/company → leader emailiga "Admin tasdiqlashini kuting"
3. `company_rejected` — PATCH /admin/contacts/:id/status → status=rejected → contact emailiga
4. `company_approved` — yangi PATCH /admin/tenants/:id/status → status=active → leader emailiga
5. `employee_invite` — POST /members → mode=invite → xodimga branded email (Supabase ga qo'shimcha)
6. `employee_welcome` — POST /auth/setup-complete → "Xush kelibsiz, akkauntingiz tayyor"
7. `admin_new_registration` — POST /register/company → ADMIN_NOTIFY_EMAIL ga bildirishnoma

**Yangi env var:** `ADMIN_NOTIFY_EMAIL` — yangi company ro'yxatdan o'tganda admin xabardor bo'lishi uchun

**Yangi endpoint:** `PATCH /admin/tenants/:id/status` — super_admin/sub_admin kompaniyani active/suspended/blocked qila oladi; tasdiqlanganda company_approved email ketadi

**Arxitektura:**
- `sendResendEmail(to, subject, html, tag)` — generic Resend wrapper
- `emailLayout(content)` + `emailBtn(href, label)` — reusable HTML builder helpers
- Barcha email sendlar non-blocking (await qilinmaydi — asosiy request sekinlamaydi)

---

## 2026-05-06 — Phase 1.5 (2): Matn Tuzatishlar + Language Selector

### Qilingan o'zgarishlar

**Matn va tarjima tuzatishlari (4 ta tilda — uz/ru/en/ja):**
- `landing/i18n.ts` — "ChatGPT bu bilmaydi." iborasi olib tashlandi — O'zbekiston qonunlari tavsifidan keraksiz taqqoslash
- `landing/i18n.ts` — "4 tilda" tavsifi to'g'irlandi: "O'zbekistondagi yapon, xitoy, turk kompaniyalari o'z tilida foydalana oladi." → "O'zbekistondagi xalqaro kompaniyalar istalgan tilda foydalana oladi." (barcha 4 tilda analogik)

**Login sahifasi — tarjima tuzatildi:**
- `app/i18n.ts` — `auth.platformSubtitle` kaliti 4 tilda qo'shildi (ilgari hardcoded o'zbek tilida edi)
- `LoginPage.tsx` — hardcoded o'zbek matni `translate("auth.platformSubtitle")` ga almashtirildi

**Til tanlash — button → selector:**
- `LandingNavbar.tsx` — button group → `<select>` dropdown ga o'zgartirildi
- `LoginPage.tsx` — button group → `<select>` dropdown ga o'zgartirildi
- `LanguageSwitcher.tsx` (Settings) — button group → `<select>` dropdown ga o'zgartirildi

---

## 2026-05-05 10:00 — Phase 1: Telegram Bot

### Qilingan ishlar

**Arxitektura (Clean Architecture / DDD):**
- `supabase/functions/telegram-bot/` — Edge Function
- `handlers/` — start, help, language, message, feedback, stats, media
- `services/` — session.ts, maslahatchi.ts
- `supabase/functions/server/services/` — llm-router.ts, knowledge-base.ts

**Bot funksionalligi:**
- 4 til: uz / ru / en / ja
- `/start` — yangi/qaytuvchi foydalanuvchi farqi
- `/help` — til bo'yicha yordam
- `/til`, `/language`, `/язык` — til o'zgartirish
- `/stats` — admin-only statistika (ADMIN_CHAT_ID env var orqali)
- Rate limit: 5 so'rov/kun (free plan)
- LLM Router: Haiku 3.5 (~80%) + Sonnet 4.6 (~20%) murakkablikka qarab
- KB semantic search: pgvector + OpenAI text-embedding-3-small

**Beta monitoring:**
- `v_beta_stats` — jami/bugungi/7kunlik foydalanuvchilar, tillar bo'yicha
- `v_beta_daily_activity` — kunlik so'rovlar, narx, latency
- `v_beta_feedback` — 👍/👎 statistika
- `v_beta_model_usage` — model bo'yicha ishlatilish va narx

---

## 2026-05-05 14:00 — Deployment: Xatolar va Yechimlar

### ❌ 401 Unauthorized (Webhook)
**Sabab:** Supabase JWT verification webhook so'rovlarini bloklagan.
**Yechim:** `supabase/config.toml` ga qo'shildi:
```toml
[functions.telegram-bot]
verify_jwt = false
```
Deploy: `supabase functions deploy telegram-bot --no-verify-jwt`

---

### ❌ curl: Malformed URL
**Sabab:** Copy-paste da smart quotes (`"`) oddiy qo'shtirnoq o'rniga kirib qolgan.
**Yechim:** GET format bilan yozildi, JSON body ishlatilmadi.

---

### ❌ TELEGRAM_WEBHOOK_SECRET not found
**Sabab:** Secret hech qachon set qilinmagan, lekin kod tekshirgan.
**Yechim:** Secret olib tashlandi — webhook auth shart emas.

---

### ❌ getMe 404: Not Found
**Sabab:** Supabase da saqlangan TELEGRAM_BOT_TOKEN noto'g'ri/boshqa token edi.
**Yechim:** `supabase secrets set TELEGRAM_BOT_TOKEN="..."` bilan to'g'ri token qayta set qilindi.

---

### ❌ CLAUDE_ERROR:400 credit balance too low
**Sabab:** Anthropic API krediti yo'q.
**Holat:** Foydalanuvchi kredit qo'shishi kerak ($5+). Bot javob bera olmaydi.

---

### ❌ OpenAI 429 insufficient_quota
**Sabab:** KB seed skripti OpenAI embedding API ga murojaat qildi, kvota yo'q.
**Holat:** Anthropic bilan birga hal qilinadi. `scripts/seed_kb.ts` tayyor (53 ta yozuv).

---

### ❌ /stats ishlamadi
**Sabab:** `ADMIN_CHAT_ID` secret set qilinmagan.
**Yechim:** `supabase secrets set ADMIN_CHAT_ID="6132360728"`

---

### ❌ BotFather menyusi faqat yapon tilida
**Sabab:** Til-specific komandalar set qilingan, foydalanuvchi Telegram ilovasi yapon tilida.
**Yechim:** Default (til ko'rsatilmagan) komandalar set qilindi — hammaga ko'rinadi.

---

## 2026-05-06 10:00 — Bot UX Yaxshilashlar

### Qilingan o'zgarishlar

**1. Matn bo'lmagan xabarlar (`handlers/media.ts` — yangi fayl)**
- Rasm, ovoz, fayl, sticker, video → foydalanuvchi tilida "faqat matn yuboring" xabari.

**2. Qaytuvchi foydalanuvchi `/start` (`handlers/start.ts`)**
- `session.isNew === false` → "Xush kelibsiz qayta!" til bo'yicha, keyboard ko'rsatilmaydi.
- Yangi foydalanuvchi → to'liq xush kelibsiz + til tanlash keyboard.

**3. Qolgan limit ko'rsatish (`handlers/message.ts`)**
- Har bir javob oxiriga `📊 Bugun qolgan: X/5 so'rov` qo'shildi.
- `checkRateLimit` qaytargan `{used, limit}` dan hisoblanadi.

**4. Feedback tili tuzatish (`handlers/feedback.ts`)**
- Oldin: `const lang = "uz"` hardcoded.
- Endi: `getOrCreateSession` dan real locale olinadi → 👍/👎 toast user tilida.

---

## 2026-05-06 11:30 — Til Tizimi (Locale) Tuzatishlar

### Root Cause Tahlili

Foydalanuvchi `/til` → `日本語` tanlaganda confirmation xabari yapon tilida keldi, lekin `/help` o'zbek tilida chiqdi. Sabab: **`updateLocale("ja")` DB da silent fail bo'lgan.**

### ❌ DB Check Constraint — Asosiy Xato
**Sabab:** `ai_conversations.locale` ustunida constraint:
```sql
CHECK (locale IN ('uz', 'ru', 'en'))  -- 'ja' yo'q!
```
`updateLocale("ja")` chaqirilganda DB rad etgan, lekin `LANG_SET["ja"]` hardcoded bo'lgani uchun confirmation xabari yapon tilida ko'ringan — foydalanuvchi muvaffaqiyatli o'zgartirdi deb o'ylagan.

**Yechim:** Migration `20260506000000_add_ja_locale.sql`:
```sql
ALTER TABLE ai_conversations DROP CONSTRAINT IF EXISTS ai_conversations_locale_check;
ALTER TABLE ai_conversations ADD CONSTRAINT ai_conversations_locale_check
  CHECK (locale IN ('uz', 'ru', 'en', 'ja'));
```

---

### ❌ Disclaimer faqat uz/ru — en/ja foydalanuvchilar o'zbek disclamer olgan
**Sabab:** `knowledge-base.ts` da faqat 2 ta disclaimer:
```typescript
return answer + (locale === "ru" ? DISCLAIMER_RU : DISCLAIMER_UZ);
// en → DISCLAIMER_UZ (noto'g'ri!)
// ja → DISCLAIMER_UZ (noto'g'ri!)
```
**Yechim:** 4 ta disclaimer qo'shildi, `addDisclaimerIfNeeded` kengaytirildi.

---

### ❌ `addDisclaimerIfNeeded` ga `kbLocale` berilgan
**Sabab:** `maslahatchi.ts` da `kbLocale = "ja" ? "en" : locale` — ya'ni yapon foydalanuvchisi uchun ingliz disclaimer berilgan.
**Yechim:** `locale` (to'liq TelegramLocale) berildi.

---

### ❌ `llm-router.ts` default system prompt faqat uz/ru
**Sabab:** Fallback `locale === "ru" ? RU : UZ` — en/ja uchun o'zbek system prompt.
**Yechim:** Barcha 4 til uchun default system prompt qo'shildi.

---

### ❌ `updateLocale` da error logging yo'q
**Sabab:** Silent fail — DB xatosi log ga tushmagan.
**Yechim:** `if (error) console.error(...)` qo'shildi.

---

## 2026-05-06 13:00 — Kredit Kerak Bo'ladigan Joylar (Bajarish Uchun Shart)

### Anthropic API — Claude (ANTHROPIC_API_KEY)

| Joy | Fayl | Tavsif |
|-----|------|--------|
| Telegram bot | `telegram-bot/services/maslahatchi.ts` | Har bir foydalanuvchi savoliga javob (Haiku 3.5 + Sonnet 4.6) |
| Web chat | `server/index.ts` ~1804 qator | `/ai/chat` endpoint — asosiy LLM (Claude primary) |
| HR CV Parser | `server/services/hr-candidate/cv-parser.ts` | CV matnini tahlil qilish (TODO, hali implement qilinmagan) |
| HR Scorer | `server/services/hr-candidate/candidate-scorer.ts` | Nomzodlarni baholash (TODO) |
| HR Report | `server/services/hr-candidate/report-generator.ts` | Hisobot yaratish (TODO) |

**Kredit qo'shish:** [console.anthropic.com](https://console.anthropic.com) → Billing → $10+ qo'shish tavsiya qilinadi

---

### OpenAI API (OPENAI_API_KEY)

| Joy | Fayl | Tavsif | Chastota |
|-----|------|--------|----------|
| KB Seed | `scripts/seed_kb.ts` | 53 ta KB yozuvi uchun embedding generatsiya | **Bir martalik** |
| KB Search (bot) | `server/services/knowledge-base.ts` → `getEmbedding()` | Har bir bot savolini vektorga aylantirish | Har so'rovda |
| KB Search (web) | `server/index.ts` ~1789 qator | Web chat da KB qidiruv | Har so'rovda |
| Web chat fallback | `server/index.ts` ~1860 qator | Claude ishlamasa → `gpt-4o-mini` fallback | Xatolikda |

**Muhim:** OpenAI `text-embedding-3-small` KB qidiruvda DOIM ishlatiladi — faqat seed uchun emas.
**Kredit qo'shish:** [platform.openai.com](https://platform.openai.com) → Billing → $5+ qo'shish

---

### Kredit Kelganda Bajarish Tartibi

1. **OpenAI kredit qo'shish** → `supabase secrets set OPENAI_API_KEY="..."` → `scripts/seed_kb.ts` ishga tushirish (KB to'ldirish)
2. **Anthropic kredit qo'shish** → `supabase secrets set ANTHROPIC_API_KEY="..."` → bot test qilish
3. **Bot savolga javob berishi** tekshiriladi → KB semantic search ishlayaptimi?
4. **Web chat** `/ai/chat` endpoint tekshiriladi
5. **HR module** Claude integratsiyasi (cv-parser, scorer, report-generator)

---

## 2026-05-06 13:30 — Joriy Holat

### ✅ Ishlayotganlar
- Bot webhook va deployment
- 4 til to'liq: uz/ru/en/ja (DB constraint tuzatildi)
- `/start`, `/help`, `/til`/`/language`/`/язык`, `/stats`
- Rate limit (5/kun), feedback (👍/👎), qaytuvchi user xabari
- Matn bo'lmagan xabarlar uchun javob
- Qolgan limit ko'rsatish
- Beta monitoring views + admin `/stats` komandasi

### ⏸ Bloklangan (Kredit kutilmoqda)
- Bot javoblari: Anthropic kredit ($5+) kerak
- KB seed: OpenAI kredit kerak (`scripts/seed_kb.ts` tayyor, 53 yozuv)

### 📋 Keyingi Rejalar
- Web dashboard yaxshilashlari
- Knowledge Base to'ldirish (kredit kelgach)
- Bot profil rasmi (BotFather)
- 50 beta foydalanuvchi onboarding

---

## 2026-05-06 06:50 — Phase 1.5 (1): DB Migrations + Landing Company Onboarding

### DB — 5 ta migration (Supabase ga apply qilindi ✅)

| Migration | Nima qildi |
|---|---|
| `phase15_contact_requests` | Kompaniya murojaatlari CRM jadvali + RLS (faqat admin) |
| `phase15_tenant_company_info` | `tenants` ga: status, STIR, yuridik ma'lumotlar, bank, tasdiqlash |
| `phase15_roles_update` | `user_tenants` ga: sub_admin, company_admin, accountant, manager + status/position |
| `phase15_employee_profiles` | To'liq HR ma'lumotlari jadvali (pasport, JSHSHIR, maosh, favqulodda) |
| `phase15_employee_invites` | Bir martalik invite token jadvali (24 soat TTL, resend hisobi) |

### Landing Page

- **CompanyOnboardingSection** — yangi komponent: 4 qadam kartalar + features grid + CTA
- **LandingNavbar** — "Murojaat/Contact Us" tugmasi qo'shildi (anchor link)
- **i18n** — `companyOnboarding` + `nav.contact` barcha 4 tilda: uz/ru/en/ja
- Sahifa tartibida: HowItWorks → **CompanyOnboarding** → Pricing

### Keyingi qadam (Phase 1.5 davomi)
- `/contact` sahifasi — murojaat formasi
- Backend: `POST /v1/contact` endpoint
- Admin: `/admin/contacts` — murojaat ko'rish va boshqarish

---

## 2026-05-06 06:15 — Arxitektura: Kompaniya Onboarding, Rol Tizimi, Admin AI

### Qilingan ishlar (docs)

**SPEC.md v3.0** — To'liq yangilandi:
- §2 Rollar: `super_admin=sub_admin` → `company_admin` → `hr/accountant/manager/employee`
- §11 Kompaniya onboarding jarayoni: murojaat → invite → ro'yxat → pending → tasdiqlash → active
- §12 Xodim onboarding: HR yaratadi → email → parol → HR tasdiqlaydi → active
- §13 Login/Auth sahifalari: holat xabarlari, parol tiklash, murojaat sahifasi
- §14 Super Admin AI tizimi: 4 ta maxsus agent (KB, Support, Analytics, Health)

**PLAN.md v3.0** — To'liq yangilandi:
- Phase 1.5 (YANGI, DARHOL): Company Auth & Management — Hafta 6-8
  - 6 ta yangi DB jadvali/ustun: `contact_requests`, `employee_invites`, tenant holatlari
  - 15+ yangi API endpoint: murojaat, kompaniya boshqarish, xodim onboarding
  - 10+ yangi sahifa: `/contact`, `/register`, `/set-password`, `/admin/contacts`, `/app/employees`
  - 7 ta email shablon, real-time HR bildirishnomalar
- B-018..B-030 backlog qo'shildi

**CLAUDE.md** — Rol arxitekturasi bo'limi qo'shildi

### Nima uchun Phase 1.5 DARHOL:
Billing (Click/Payme) ishlashi uchun kompaniyalar to'g'ri ro'yxatda, rollari aniq, account holatlari to'g'ri bo'lishi SHART. Ro'yxatdan o'tish → billing → daromad zanjiri shu phaseda.

---

## 2026-05-06 05:30 — Global Locale Unification

### Muammo

Landing page `"landing_locale"` localStorage kalitiga yozardi.
`I18nProvider` (butun app) esa `"abc_locale"` kalitidan o'qirdi.
Natija: foydalanuvchi landing page da tilni o'zgartirsa, `/app` da eski til ko'rinardi (sahifa yangilanmasa).

### Yechim

`useLandingLocale` hook to'liq qayta yozildi — endi `useI18n()` ni delegate qiladi.
Bir React state, real-time sinxronizatsiya, sahifa yangilanishsiz ishlaydi.

**O'zgargan fayllar:**
- `frontend/src/features/landing/hooks/useLandingLocale.ts` — `useI18n()` ga delegate
- `frontend/src/features/landing/types.ts` — `getDefaultLocale` endi `"abc_locale"` o'qiydi
- `frontend/src/features/landing/__tests__/useLandingLocale.test.ts` — `I18nProvider` wrapper qo'shildi

**Natija:** 14/14 test o'tdi. LP → App locale real-time ishlamoqda.

---

## Muhim Ma'lumotlar

| Parametr | Qiymat |
|----------|--------|
| Supabase project ref | `ufhepwdkjqptjvxrmpjn` |
| Bot username | `@ai_business_concierge_bot` |
| Admin chat ID | `6132360728` |
| LLM Router | Haiku 3.5 (simple) + Sonnet 4.6 (complex) |
| Embedding model | `text-embedding-3-small` (OpenAI) |
| Rate limit | 5 so'rov/kun (free) |
| Til fallback (KB) | `ja` → `en` (KB faqat uz/ru/en) |

---

## 2026-07-24 — 4 til va theme yakuniy tuzatishi

- `uz`, `ru`, `en`, `ja` uchun Shablonlar kutubxonasi, tablar, qidiruv, kategoriyalar, modal, validatsiya va format matnlari to'liq locale kontraktiga o'tkazildi.
- Production bazadagi 15 ta aktiv shablonning sarlavha, tavsif, barcha maydon labeli va hujjat tanasi 4 tilda to'ldirildi (`20260724065619_localize_document_templates_four_languages.sql`).
- Hujjat API si va OpenAPI locale enumlari 4 tilni qabul qiladi; locale endi frontendda `uz`ga qisqartirilmaydi.
- `next-themes` yagona theme manbasi qilindi; majburiy light theme olib tashlandi va eski utility ranglari uchun dark-mode kontrast qatlami qo'shildi.
- Umumiy navigatsiya, bildirishnomalar, sozlamalar, kompaniya profili, analytics, AI chat va command palette mayda matnlari locale tizimiga o'tkazildi.
- Tekshiruv: frontend build muvaffaqiyatli, 95/95 test o'tdi, backend bundle muvaffaqiyatli; production DB tekshiruvida `15/15` title, body va field locale to'liq.

## 2026-07-24 — Code review tuzatishlari

- Bildirishnoma turlari, admin navigatsiyasi, auth konfiguratsiya xatolari va xodim profilining barcha mayda UI matnlari `uz`, `ru`, `en`, `ja` tarjima kalitlariga o'tkazildi.
- Dark-mode compatibility qatlami endi komponentlarning aniq `dark:*` klasslarini bosib ketmaydi; background, matn, border va placeholder kontrasti saqlanadi.
- Shablonlar kutubxonasida locale tez almashgandagi async race yopildi: eskirgan javob yangi til natijasini almashtirmaydi va ochiq eski shablon modali yopiladi.
- Parolni ko'rsatish tugmasi klaviatura fokusiga qaytarildi, icon-only tugmalarga tarjima qilinadigan `aria-label` qo'shildi.
- Regressiya testi qo'shildi; yakuniy tekshiruv: 19/19 test fayli, 96/96 test va production build muvaffaqiyatli.
