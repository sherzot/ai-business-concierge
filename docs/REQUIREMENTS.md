# AI Business Concierge — requirements

## 2027-01-02 JST — FA-10 — RP-D01…08 tasdiqlandi, hisobotlar va KPI lokalda

Owner RP-D01…08 tavsiyalarini tasdiqladi va lokal implementation/test/docsga ruxsat berdi. Oldingi holat faqat reja edi. Endi Finance → Hisobotlar va KPI: UZS oylik registr qoldiqlari, signed cash movement/transfer lineage, AR/AP aging va eligible unallocated payments, reviewed operatsion to‘lov budjeti–fakt, bank coverage/farqlar, approved close nusxalari va current approval queue. Faqat native4 own tenant; current Auth/session/role/tenant har read/export/download’da tekshiriladi. Platform/JIT/HR/department/AI grants kengaymagan. Accrual siyosati saqlanadi; cash≠revenue/profit, CBU estimator≠financial fact. Generic g1-07-v1 va uning unavailable KPIlari saqlangan.

Additive migration20270101120000 (54 lokal) private forced-RLS report runs/events va service-only finance_reports_command qo‘shdi; source calculations trusted finance lock ichida, exact SQL decimal text. Actor/scope/source-bound immutable run, full-filter totals/50-row pages, stale source409, 5min expiry; source/period/day watermark va atomic fail-closed audit. Same-scope unchanged run muddatida qayta ishlatiladi. CSV≤10000rows/5MiB, fresh Auth/DB TOTP≤300s, actor-bound authenticated download, no raw source dump/formula text injection. Accountant eksporti approval vakolatini bermaydi. Technical run expiry avtomatik physical deletion emas; retention/purge alohida boshqaruv gate’i, financial/audit history o‘chirilmagan.

Live current-knowledge va approved snapshot ajratildi. Eski snapshot numeric JSON SQL’da exact textga olinadi; yo‘q field snapshot_metric_not_captured/null, live fill/rewrite yo‘q. Reopen/expiry status yakunlanmagan deb ko‘rsatiladi. Budjet trendi faqat comparable complete closed adjacent months/same policy/basis/mode/unfiltered scope; denominator0 uchun percent=null va absolute delta saqlanadi. Boshqa isbotlanmagan trend unavailable.4 til responsive Finance UI, names/no rendered UUID, source/readiness, filters/drilldown/MFA va authorized dashboard balance card.

Yakuniy verifikatsiya: PGlite50; backend384 passed/3 existing ignored; frontend55files/337 passed; backend/frontend typecheck0. Fresh54 migrations/16pgTAPfiles/519 PASS; ACL/ownership saqlangan full fresh dump alohida scratch DBga restore va519 PASS. Dastlab postgres role bilan restore ownership gate’da to‘xtadi; alohida yangi scratch DBda existing supabase_admin orqali ownership/ACLni o‘zgartirmasdan yakunlandi. Production restore da’vosi yo‘q. Real local Auth/MFA/Edge/Chromium36 PASS, actual Finance UI/CSV, native4/AAL1/foreign actor/tenant/revoke/stale checks va UZ/EN/RU/JA desktop/mobile8 screenshots/no runtime errors/no viewport overflow. Synthetic5 Auth/membership tozalangan,2 tenant blocked, immutable synthetic report/finance history saqlangan; oldingi bounded failed harness runs final countsga qo‘shilmaydi. Build/security12/audit0high-critical/fmt/lint PASS; existing chunk/Browserslist warnings saqlanadi. Initial fixture/config/type/SQL alias kamchiliklari final checksdan oldin tuzatildi.

Chegara: real Xalq CSV/source/privacy-retention/professional/cutover acceptance, accrual P&L/tax/FX/ERP B va FA-11/12 ochiq. Synthetic arithmetic real-bank verification emas; existing real-bank close blocker saqlanadi. R-026 partial: FA-10 lokal, productionning oxirgi recorded holati PR28/53/bright-api88, remote qayta tekshirilmadi. Main ad40c73; no commit/push/deploy, provider/Auth policy/dependency/Telegram o‘zgarishi yo‘q. Owner16 artifacts hash-o‘zgarmagan. Dalillar /tmp/ai-concierge-fa10-impl/ logs, final-browser, protected backup va CHECKPOINT.md. Keyingi: owner lokal Moliya → Hisobotlar va KPI review; publication faqat alohida ruxsat bilan.

Changed: supabase/migrations/20270101120000_finance_reports.sql; server index/routes/finance-reports{,.test}.ts/services/finance/reports{,.test}.ts; frontend FinancePage/ReportsWorkspace/reportsApi/tests/financeReportTranslations/i18n/RoleBasedDashboard/workplace.css; scripts/test-finance-reports.mjs; pgTAP/integration finance_reports; CI; canonical FA-10/README/AUDIT_KPI_CONTRACT and four-language DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE.

## 2027-01-01 JST — FA-10 — moliyaviy hisobotlar va KPI rejasi lokalda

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

## 2027-01-01 JST — FA-09 — BP-D01…08 tasdiqlandi, budjet va hisob davrlari lokalda

Owner BP-D01…08ni tasdiqladi va lokal implement/test/docsga ruxsat berdi. Oldingi holat faqat reja edi. Endi UZS oylik operatsion to‘lov budjeti, stable department/category, versionlangan reviewed mapping, original/current budget revision, signed posted-expense-minus-reversal actual, advisory overspend, source-dependent close va scoped24h reopen lokalda. Accrual accounting saqlanadi; to‘lov budjeti accrual P&L emas. Native4 finance role/own draft, independent leader/company_admin + real Auth/DB MFA≤300s, CAS/idempotency/receipt, atomic audit/lock/immutable snapshot. HR/department/platform/JIT/AI huquqlari kengaymagan.

Davr: open → close_requested (write-frozen) → closed; preview blockers, source fingerprints, old/original/effect/carry-forward/coverage oylarining FA-05…08 wrapper guardlari. Reopen explicit action scopes (budget/mapping/transactions/arap/reconciliation/opening), independent MFA va24h; expiry locked-incomplete, retry deadline’ni cho‘zmaydi, no auto cascade/backdate. Reclose v2 v1ni saqlaydi; approved close detail o‘sha snapshotni ko‘rsatadi. Approved unpaid/overdue AP close’ni bloklamaydi va snapshotga kiradi. Unclassified actual partial; missing/zero/negative va -0.01 alohida.4 til Finance UI: original/current/actual/remaining, per-line farqlar, ismlar, source verification, MFA, preflight, deadline va tarix; synthetic banner real-bank proof deb ko‘rsatilmaydi.

Verifikatsiya: PGlite56/56, backend360/360 (yangi14), full frontend53files/319 (yangi13), frontend/backend full typecheck0. Fresh53 migrations/15pgTAPfiles/488 PASS; ACL saqlangan dump alohida scratch DBga restore va488 test natijasi yakuniy evidence’da. Real local Auth/MFA/Edge/Chromium40/40: mustaqil browser approval/replay/receipt, parallel close200/409, freeze/reopen/reclose, actual maker UI create-submit va checker UI approval,8 UZ/EN/RU/JA desktop/mobile ko‘rinish, no UUID/runtime/overflow. Har run synthetic3 Auth/membership tozalangan,2 blocked tenantda immutable tarix saqlangan; runlar counts qo‘shilmaydi. Build/security12/audit0high-critical, fmt/lint PASS; oldingi chunk/Browserslist warninglari qolgan. Oldingi selector/fixture assertion va SQL alias kamchiliklari final dalillardan oldin tuzatildi.

Chegara: real Xalq CSV adapter/source/privacy-retention/professional/cutover/checker acceptance ochiq. Participating bank accountli real-mode close blok; synthetic mode explicit, real-bank proof emas. Budget/mapping revisions to‘liq yangi versiya; submitted edit yo‘q — withdraw/new. Department Head scoped read, accrual actual, forecasts/reservations/FX/ERP B/statutory close alohida scope. R-026 partial: FA-09 lokal; oxirgi recorded production PR27/52/bright-api87, yangi remote tekshiruv/deploy yo‘q. Asosiy lokal DB reset qilinmadi;53-migratsiya va final routines sync, fresh reset faqat alohida sessiya scratch DBda. Haqiqiy tenant/demo ma’lumotlari o‘zgarmadi.

Changed: migration20270101080000; server routes/finance-budget{,.test}.ts, services/finance/budget{,.test}.ts, index; frontend budget API/workspace/tests/translations/i18n/FinancePage/presentation/styles; scripts/test-finance-budget.mjs, pgTAP va local-only integration; CI; canonical FA-09/policy/README va4 til DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE. Baseline main0a840c8, barcha o‘zgarishlar uncommitted; original15 owner artifacts + existing deno.lock16 hash-o‘zgarmagan. Dalillar /tmp/ai-concierge-fa09-impl/{logs,accepted-browser,backup,CHECKPOINT.md}. No commit/push/deploy/provider/Auth-policy/Telegram/dependency change. Keyingi: owner lokal Moliya → Budjet va hisob davrlari review; real-source gates, keyin alohida publication ruxsati.

## 2027-01-01 JST — FA-09 — budjet va hisob davrlari rejasi lokalda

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

## 2027-01-01 JST — FA-08 — RC-D01…08 tasdiqlandi, Xalq banki CSV/reconciliation lokalda

Owner RC-D01…08ni tasdiqladi, birinchi bank sifatida Xalq bankini tanladi va lokal implementation/test/docsga ruxsat berdi. [Joriy kontrakt](FINANCE_A_RECONCILIATION.md): UTF-8 CSV≤5MiB/10000rows, immutable private source/normalized rows, draft→submit→independent fresh-MFA acceptance, exact1:1 reviewed match, full unmatch, duplicate/overlap/coverage/farqlar. Import/match/unmatch cash yoki AR/AP qoldig‘ini o‘zgartirmaydi. FA-06 cash reversal va opening correction guardlari, FA-07 allocation guard, tenant/native4 role/session/owner/platform-deny va atomic audit/receipt saqlangan. Asl CSV private PostgreSQL evidence; importer yoki leader/company_admin authenticated/audited download, public Storage bucket yo‘q. Tasdiqlovchiga aynan proposed line/effect, source/date/amount/name ko‘rinadi.4 til Finance UI va eski guardlar uchun tushunarli xabarlar.

Lokal dalillar: PGlite45/45; backend346/346 (yangi targeted11); full frontend51files/306, final affected Finance11files/84; frontend/backend types0. Fresh52 migratsiya/14pgTAPfiles/454, ACL-preserving scratch restore454 PASS. Yakuniy real local Auth/MFA/Edge/Chromium48/48: browser upload/accept/match/replay, UI file input-submit-independent approval, BOM byte preservation/private download, tenant/employee/revoke deny, match/match va match/reversal races200/409, no double cash, unmatch va4 til desktop/mobile/noUUID/runtime/overflow. Oldingi41/45/45 runlar saqlangan, counts qo‘shilmaydi. Build/security12/audit0 high-critical PASS; local advisor faqat eski public.vector WARN. Chunk/Browserslist warninglari qolgan. Initial test env placeholder bilan sozlandi; SQL alias va test harness setup kamchiliklari final dalillardan oldin tuzatildi.

Chegaralar: `synthetic-csv-v1` — haqiqiy Xalq banki eksportiga hali moslashtirilmagan. Bank tanlangan, ammo sanitized real format, source/coverage/privacy-retention/professional/cutover/checker review ochiq; bank API/external accounting/FX/ledger avtomatik yoqilmaydi. Draft source overwrite yo‘q: tuzatish yangi upload/old pending withdraw; stable-ID duplicates blok, no-ID duplicate candidate har row uchun distinct acknowledgement/sabab va independent approval. Approved overlapping coverage full status bermaydi. Reconciled faqat kiritilgan davr/shablon shartlari bo‘yicha; asOf joriy server read vaqti, arbitrary historical status snapshot API yo‘q. R-026 partial: FA-08 lokal, production oxirgi qaydi FA-07/PR26/51/bright-api86, remote qayta tekshirilmadi. Push/deploy/commit yo‘q.

Changed: migration20270101052714; server finance-reconciliation route/service/tests/index va accounts/transactions error mappings; frontend reconciliation API/workspace/tests/translations, FinancePage/i18n va eski guard messages; PGlite/pgTAP/local-only integration; CI; canonical FA-08/policy/README va4 til DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE. Baseline main435cca3; oldingi planning docs va original15 owner fayli hash-o‘zgarmagan. Local acceptance DB reset qilinmadi; missing migration source files tiklanib faqat52 qo‘llandi, history repair yo‘q. Har run synthetic Auth/membership tozalandi, blocked tenantlarda immutable tarix saqlandi. Dalillar /tmp/ai-concierge-fa08/ logs/proofs/screenshots/protected backup; production data restore da’vosi yo‘q. Keyingi: Xalq banki sanitized CSV mapping/privacy/source/pilot review; release faqat alohida owner ruxsati bilan.

## 2027-01-01 JST — FA-08 — bank ko‘chirmalari bilan solishtirish rejasi lokalda

Owner FA-08ning aniq ishlar, ruxsatlar, matching va approval qoidalarini tayyorlashni so‘radi; faqat docs. [Canonical reja](FINANCE_A_RECONCILIATION.md):10 ish paketi,8 ochiq RC-D01…08, tenant/rol/egalik/private evidence matritsasi, safe import/dedup/overlap, exact1:1 manual match, independent checker+fresh MFA, full unmatch va FA-06/07 reversal/opening/period guard dependency’lari. Bank match qarz–to‘lov allocation’dan alohida; cash/ARAP summalarini o‘zgartirmaydi.

Birinchi bo‘lak tavsiyasi: bitta owner tanlagan bank, UZS bank account, bitta UTF-8 CSV adapter;5MiB/10000row limitlari taklif. Bank/format/retention hali tanlanmagan yoki tasdiqlanmagan; XLSX/PDF/API, tolerance/split, auto cash adjustment, FX/ledger va external accounting connector keyingi scope. FA01-D-06 oldingi Deferred qarorini reja so‘rovi avtomatik yopmaydi. Native finance4 rol, mustaqil leader/company_admin, batch accept/match/unmatchda fresh MFA≤300s tavsiya, no self approval. Closed-period mutation uchun aniq siyosat kerak; today-only FA-06 backdate bilan kengaymaydi.

Koddagi gaplar targeted qidiruv bilan tekshirildi: native Finance statement/import/reconciliation API/UI/model yo‘q; opening bank_statement reference va eski SaaS billing reconciliation buning o‘rnini bosmaydi.10 ish dependency va parsing/ACL/Storage/dedup/race/audit/as_of/UI/restore acceptance matritsasi yozildi. R-026 partial: FA-07 deployed, FA-08 planned; professional/source/cutover/checker/privacy gate ochiq. Keyingi: RC-D01…08ni review, birinchi bank va sanitized format, keyin alohida lokal implementation ruxsati.

Baseline main435cca3; oldingi production51/bright-api86/PR26 qaydi yangi remote tekshiruvi emas. Application kod/SQL/config/DB/push/deploy o‘zgarmadi; test/build/migration/smoke bajarilmadi. Docs verification: local links,8 decision ID,10 work ID,4 til closeout, diff whitespace va original15 owner fayli hash-o‘zgarmagan. Changed: FINANCE_A_RECONCILIATION.md, README,4 til DEVLOG/STATUS/PLAN/REQUIREMENTS. SPEC/ROADMAP/ARCHITECTURE/policy o‘zgarmadi: bu yangi design taklifi, runtime yoki provider tanlovi emas.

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


## 2026-12-28 — Tasdiqlangan target talablar (planned)

50–200 xodimli SMB uchun AI-native Business OS va Digital Workplace. Barcha xodimlar kundalik ishini role-based workspace ichida bajaradi. Telegram bot/kanal/guruh/webhook/API/connector to‘liq targetdan chiqarilgan. Native Messenger, Inbox, bildirishnoma, AI Concierge, Tasks, Approvals, Docs va Reports uning biznes vazifalarini qoplaydi. Boshqa zarur business data connectorlar alohida review bilan qolishi mumkin.

| ID | Capability | Status | Acceptance / scope |
|---|---|---|---|
| R-023 | Role-Based Workspace | Partial — deployed | 5 native rol va alohida platform metadata dashboard productionda, scoped API/ACL; real browser59/59 PASS. To‘liq native workflow qolgan. |
| R-024 | Native collaboration | Planned | Messenger, e’lonlar, Inbox, notification, approval; member-only realtime |
| R-025 | Digital Workplace editors | Planned | Docs version/ACL/review, xavfsiz spreadsheet, export va workflow |
| R-026 | Finance A | Partial — Finance A through FA-09 deployed | UZS hisoblar/opening/correction/reversal, kirim/chiqim/transfer, AR/AP/linking, synthetic CSV reconciliation va versioned budget/mapping/period close/scoped reopen deployed. PR28/main4d792e9, migration53/bright-api88/Netlify6b37592b7c85bc50ab515de2; production smoke43+artifact21 PASS. BP-D01…08 approved; real Xalq/source/privacy/professional gates, accrual actual/FA-10…12/ERP B alohida. [Contract](FINANCE_A_BUDGET_PERIODS.md), [STATUS](STATUS.md). FA-10 reporting/KPI local: RP-D01…08 approved; migration54; PGlite50/backend384/frontend337/pgTAP519/restore519/Auth-browser36. Not published. |
| R-027 | ERP B / Payroll | Planned | Ledger balans, privacy/maker-checker, country validation |
| R-028 | Verified reports & decisions | Partial — operational data-truth guard deployed | Scoped current counts/provenance and unavailable finance/health/trends; production smoke45/45. Finance/report snapshots/decision register remain planned. [Contract](AUDIT_KPI_CONTRACT.md). |
| R-029 | Security & permission design | Partial — G1-01..07 + JIT/MFA/ownership deployed | Production46 migrations, bright-api80, real browser/Auth smoke36/36; UI enrollment/step-up, JIT request/independent approval/revoke va explicit unowned-resource review. Real owner mapping, recovery/removal, retention va umumiy atomic actor/outcome qolgan. |
| R-030 | Landing UX 3.0 | Partial — deployed | 4 tildagi LP va synthetic demo productionda, public4 variant PASS; to‘liq native onboarding va keyingi UX feedback qolgan. |
| R-031 | Telegram sunset | Planned | Public LP/contact CTA olib tashlandi; backend dependency retirement hali bajarilmadi. |

[BUSINESS_OS_DESIGN.md](BUSINESS_OS_DESIGN.md) · [ADR-001](adr/ADR-001-native-workplace.md) · [ADR-002](adr/ADR-002-privileged-access.md) · [ADR-003](adr/ADR-003-finance-erp.md)

> Existing capability rows below are recorded MVP evidence; the planned target does not change their runtime state. R-003 is platform subscription billing. Status rows above distinguish implemented partial/local capabilities from planned scope.

> Yangilandi: 2026-08-22
> Holat qiymatlari: **Done** — ishlaydigan implementatsiya bor; **Partial** — bir qismi yoki operatsion verifikatsiya qolgan; **Skeleton** — scaffold bor, business logic ishlamaydi; **Planned** — boshlanmagan.

## Hozirgi platforma capabilitylari

| Capability | Holat | Izoh |
|---|---|---|
| Supabase Auth | Done | Email/password, reset va setup oqimlari |
| Multi-tenant va RBAC | Done | Tenant membership, role guards va tenant switcher |
| Reports | Partial — source truth guard deployed | Current operational counts/provenance; unavailable finance/health/trends stay unavailable. Immutable report history remains planned. |
| Inbox | Partial | UI/API mavjud; real Resend delivery qayta tasdiqlanishi kerak |
| Tasks | Done | Board/list CRUD, Realtime, assignment notification va acknowledge |
| HR employee management | Done | Employee profile/invite/status oqimlari |
| Docs library | Done | List, search, CRUD va 15 ta 4 tilli template |
| AI Hujjatchi | Production binary + staged AI polish preview | Qoralama va real PDF/DOCX/private Storage productionda; polishing frontend productionda, migration/Edge stagingda. Staging provider secreti va production backend rollout kutilmoqda |
| Integrations | Partial | Existing legacy Telegram: retirement pending R-031; Resend/other approved connectors by actual evidence |
| AI Concierge | Partial | Router, safety, cost log va RAG fundamenti bor; to'liq semantic/citation UX qarzi mavjud |
| Admin platforma | Partial | Asosiy boshqaruv/monitoring sahifalari bor; advanced agent va billing qismlari yo'q |
| Settings va lokalizatsiya | Done | Profil, til, theme; `uz`, `ru`, `en`, `ja` |

## Requirementlar

### Yuqori prioritet

| ID | Talab | Holat | Keyingi aniq ish |
|---|---|---|---|
| R-001 | Real email inbox | Partial | Resend receiving, signature, mapping va real delivery smoke-test |
| R-002 | Supabase Realtime | Done (MVP) / G1-06 deployed | Previous production release44/v78; local G1-07 regression28/28 WS PASS. [STATUS](STATUS.md). |
| R-015 | Task assignment notifications | Done (MVP) / G1-06 deployed | Scoped task/document/HR notification permissions; latest local G1-07 regression PASS; no new production change. |
| R-016 | HR Candidate Analysis | Partial | Provider-independent va mocked-provider boundarylar, typed `AI_UNAVAILABLE`, 30s deadline, quota/accounting va frontend tayyor (backend HR 101/101; frontend 12/12); live smoke, active route va full-flow qolgan |
| R-017 | AI rate limiting | Partial | Polishing daily reservation va HR tenant minute/day/concurrency lease service-role-only PostgreSQLda race-safe; HR lease denial/success/error/cleanup lifecycle'i `finally` bilan testlangan, staging pgTAP 22-case success. Production rollout, qolgan endpointlar uchun yagona quota siyosati va `Retry-After` qolgan |
| R-018 | AI cost tracking | Partial | Log wiring mavjud; usage API, tenant dashboard va plan enforcement |
| R-019 | Vector Search (RAG) | Partial | Embedding/match fundamenti bor; explicit docs tool, citation va cache |
| R-020 | Admin Dashboard | Partial | Billing/MRR/churn va advanced AI agent monitoring |
| R-021 | AI Hujjatchi binary output | Production / authenticated acceptance green | Real PDF/DOCX, embedded Noto Sans JP, O(n) PDF wrap, binary-before-DB publish, private immutable Storage, lease/CAS, restrictive RLS va 60s signed URL productionda. Authenticated DOCX/PDF download green; direct Storage `400`, cross-tenant `404`, delete `200`, authoritative residue 0/0/0 va final fixture 0/0/0/0/0. Smart CDN invalidatsiyasi 60 soniyagacha tarqalishi mumkin |
| R-022 | AI Hujjatchi polishing preview | Partial | Tenant-scoped endpoint, current-draft input, untrusted-data prompt, full-body timeout, atomic quota, stale-draft himoyasi, viewport scroll, scoped cache va 4-locale UX local/CI green; frontend productionda, staging 37/37 va `bright-api` v11. Stagingda `ANTHROPIC_API_KEY` yo'qligi sabab real-provider smoke `503 AI_UNAVAILABLE`; secret o'rnatish va production backend rollout qolgan |
| R-003 | Billing/To'lovlar | Planned | Click/Payme, subscription lifecycle va idempotency |
| R-004 | Audit log | Partial — G1-07 deployed | Metadata-only new writes, canonical application actor, append-only/strict intent-read audit verified production; historical retention and atomic human actor/outcome remain. |
| R-005 | Export/Import | Planned | Reports/Tasks CSV/Excel va bulk import |

### O'rta prioritet

| ID | Talab | Holat | Izoh |
|---|---|---|---|
| R-006 | Push/email bildirishnomalar | Partial | In-app mavjud; browser Web Push va umumiy email notification yo'q |
| R-007 | Mobil/PWA | Partial | Manifest/offline shell bor; chuqur offline sync va push yo'q |
| R-008 | Ko'p tillilik | Done | `uz`, `ru`, `en`, `ja`; yangi featurelar shu kontraktni saqlashi kerak |
| R-009 | Custom branding | Planned | Tenant logo/ranglar |
| R-010 | API rate limiting | Partial | AI DB-backed limit bor; barcha endpointlar uchun unified policy yo'q |

### Past prioritet

| ID | Talab | Holat | Izoh |
|---|---|---|---|
| R-011 | SSO/OAuth | Planned | Google/Microsoft |
| R-012 | MFA / 2FA | Partial — deployed | Partial — deployed TOTP enrollment/step-up UI, haqiqiy AAL2/browser smoke; recovery/removal va kengroq acceptance qolgan. |
| R-013 | Advanced analytics | Partial — provenance guards deployed | ACL-scoped current operational counts; versioned clients reject missing/partial sources instead of fabricated zeros; immutable snapshots/drilldown remain planned. |
| R-014 | Outbound webhooks | Planned | Tashqi tizimlarga event yuborish |

## Talab qo'shish qoidasi

1. Keyingi bo'sh `R-XXX` ID tanlanadi.
2. Muammo, acceptance criteria, modul, prioritet va qaramlik yoziladi.
3. Holat faqat kod va verifikatsiya daliliga ko'ra o'zgartiriladi.
4. Faol ish [PLAN.md](PLAN.md)ga, yakuniy natija [DEVLOG.md](DEVLOG.md)ga yoziladi.
5. Multi-tenant, role, localization, audit va secret boundary talablari har yangi feature uchun majburiy.

## Arxitektura talablari

- Feature-based frontend va typed API qatlam.
- Business data faqat `bright-api` orqali; browser direct Supabase faqat Auth/Realtime.
- Har data operatsiyasi tenant/role/ownership bilan tekshiriladi.
- Private fayllar private Storage + RLS + signed/authenticated access bilan ishlaydi.
- Server secretlari browser yoki `VITE_*` envga chiqmaydi.
