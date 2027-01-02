# Finance A — moliyaviy hisobotlar va KPI

FA-10 v0.3 · 2027-01-02 JST. **RP-D01…08 tasdiqlangan; owner ruxsati bilan GitHubga push va production deploy bajarildi. Yakuniy production smoke36+artifact24 PASS.**

Manbalar: [policy](FINANCE_A_POLICY.md), [target report contract](BUSINESS_OS_DESIGN.md#42-report-contract), [ADR-003](adr/ADR-003-finance-erp.md), [audit/KPI](AUDIT_KPI_CONTRACT.md), [FA-05](FINANCE_A_ACCOUNTS_OPENING.md), [FA-06](FINANCE_A_TRANSACTIONS.md), [FA-07](FINANCE_A_AR_AP.md), [FA-08](FINANCE_A_RECONCILIATION.md), [FA-09](FINANCE_A_BUDGET_PERIODS.md), [STATUS](STATUS.md). Baseline main ad40c73; production bu batchda tekshirilmadi.

## 1. Tasdiqlangan asos va hozirgi imkoniyat

UZS asosiy hisobot, accrual umumiy hisob siyosati + alohida cash-flow; kalendar yil/oylik davrlar/Asia-Tashkent; platforma asosiy registr, bank ko‘chirmasi solishtirish dalili. FA-09 uchun owner alohida **operatsion to‘lov budjeti**ni tanlagan. U cash expensega asoslanadi, accrual xarajat yoki foyda hisobotiga aylantirilmaydi. Budjet hisobga emas, kompaniya/oy/bo‘lim/kategoriyaga tegishli.

Source’da FA-05…09 money/effects/ARAP/matching/budjet/snapshot mavjud. Generic Dashboard/Reports `g1-07-v1` esa resource/count kontraktida: monthlyRevenue, health, generic pendingApprovals va percentage trends unavailable. [reporting.ts](../supabase/functions/server/services/reporting.ts), [reportingContract.ts](../frontend/src/features/reports/api/reportingContract.ts) va [ReportsPage.tsx](../frontend/src/features/reports/pages/ReportsPage.tsx) hali native finance registridan yaxlit moliyaviy report olmaydi. ReportsPage CSVsi client-side operational stats; u FA-10 audited financial export emas.

Shuning uchun eski “manba yo‘q” G1 matni hozir barcha Finance domeni uchun umumiy fakt emas: yangi manbalar bor, lekin generic KPI integratsiyasi va accrual recognition hali yo‘q. Cash income’ni `monthlyRevenue`ga yoki cash net’ni `profit`ga ulash mumkin emas.

## 2. Owner tasdiqlagan birinchi report paketi

| Hisobot / KPI | Birinchi scope | Chegara |
|---|---|---|
| Registr qoldiqlari | UZS bank/kassa, opening, davr harakati, ending; faol/frozen/archived historical scope | Registr balansi bankdagi erkin mablag‘ kafolati emas; noma’lum qoldiq0 emas |
| Pul harakati | Kirim/chiqim yo‘nalishlari, own-account transfers alohida, linked reversals signed | Cash tushum revenue yoki foyda emas; operatsion/financing taqsimoti faqat reviewed mapping bo‘lsa |
| AR/AP va aging | Approved invoice/open/allocated/overdue, qarz–to‘lov bog‘lanishi va unallocated payment | Invoice va allocation yangi pul harakati yaratmaydi |
| Operatsion to‘lov budjeti–fakt | Original/current revision, reviewed actual, remaining/overspend/usage, bo‘lim/category | Account filter bilan company budjetini noto‘g‘ri taqqoslamaslik; partial/missing alohida |
| Bank solishtirish holati | Davr qamrovi, opening/closing farqi, unmatched ikkala tomon, overlap, source mode | Synthetic reconciled real-bank verified emas; CSV qayta cashga qo‘shilmaydi |
| Yopilgan davr | Approved snapshot ID/revision/digest, close/knowledge times, original vs reclose history | Eski snapshot o‘zgarmaydi; yo‘q metricni live ma’lumotdan jim to‘ldirish yo‘q |
| Finance tasdiq navbati | Faqat joriy submitted takliflar, modul/kind bo‘yicha unique count | Generic Inbox tags emas; pending count “siz tasdiqlay olasiz” degani emas; historical queue birinchi scope’da yo‘q |

Birinchi date selector oylik; ochiq oy uchun month-to-date va knowledge time, AR/AP uchun tanlangan cutoff kungi holat. Erkin ko‘p yillik interval, forecast/runway/risk score, tax/payroll/P&L/ERP B, raw snapshot/CSV-source dump, yangi AI tool va avtomatik posting scope’dan tashqari tavsiya qilinadi. Server CSV eksporti RP-D06dagi yangi alohida tanlov.

## 3. Source catalog va aniqlangan kamchiliklar

| Source / mavjud dalil | Ishlatiladigan fakt | FA-10 uchun aniq gap |
|---|---|---|
| `finance_accounts`, `finance_cutovers`, `finance_initial_balances` | Tenant/account/kind/currency/status, haqiqiy cutover va approved opening | Scope/initialized vs missing, cutover-oldingi davr va historical participating account siyosati; account statusni “spendable” deb atamaslik |
| `finance_balance_effects`, `finance_corrections`, versions | Approved opening correction/reversal chain, account_version, approved/posted knowledge | Current latest-opening helper tarixiy knowledge API emas; reversed/missing openingni0ga aylantirmaydigan adapter kerak |
| `finance_transactions`, `finance_transaction_effects` | Posted unique effects, accounting_date/posted_at, original/reversal lineage va transfer legs | Bir transaction amount va effectni birga sanamaslik; account vs company gross/net va internal-flow tasnifi |
| `finance_obligations`, voids/allocations/unlinks/bindings, ARAP proposals | Effective date, invoice amount, allocations, due date va approved source | `documentDate` recognition emas; as-of effective-date read oldingi vaqtda nima ma’lum bo‘lganini isbotlamaydi; invoice/payment original dates va knowledge joins kerak |
| `finance_bp_proposals` va `finance_bp_actual` | Original/current budget, stable department/category, latest reviewed mapping, signed actual | Same basis/filter/calculation metadata; source-backed completeness bilan real/professional readiness’ni ajratish |
| `finance_bank_batches/lines/proposals/matches/unmatches` | Immutable input/normalized source, active match, current configured reconciliation | Faqat synthetic adapter; current view latest openingni oladi. Arbitrary historical status/as-known API yo‘q; real Xalq/privacy/source gates ochiq |
| `finance_bp_periods`, `finance_locked_periods`, `finance_bp_snapshots/events` | Pending freeze, closed/reopened/expired lifecycle, immutable close versions | Snapshot revision va schema version alohida; eski snapshotda to‘liq harakat qatorlari/beginning/all metrics bo‘lmasligi mumkin |
| Workflow proposal tables | Hozirgi submitted requests | Modullar status va period maydonlari turlicha. Current queue qoidasi kerak; bank batch/proposal yoki period/request ikki marta sanalmasin |
| Generic `reporting.ts` / reporting frontend | G1 availability/provenance/count va private cache clearing | Finance permission gate, consistent financial query, money DTO va yangi moliyaviy contract ulanmagan |
| Current client CSV | Operational stats download | Server-authorized finance export/audit, source-bound pagination, CSV text safety, volume va expiry kontrakti yo‘q |

Kod dalillari: [register balance](../supabase/migrations/20261231133601_finance_transactions.sql) latest opening + barcha effects bilan current ko‘rinish; [AR/AP](../supabase/migrations/20261231154821_finance_ar_ap.sql) effective-date projections; [bank view](../supabase/migrations/20270101052714_finance_bank_reconciliation.sql) current opening/matching; [BP actual/snapshots](../supabase/migrations/20270101080000_finance_budget_periods.sql). Bular source inventory, production’da yangi xato yoki leak tekshirildi degani emas.

## 4. Hisoblash qoidalari va formulalar

Belgilash: P=[S,E) — Toshkent vaqtidagi oy boshi inclusive/keyingi oy boshi exclusive. Accounting `date` maydonlari shu mahalliy sanaga tegishli; UTC system timestamps alohida. Ochiq oy D=min(today,E−1kun); tarixiy oy D=E−1kun. S>today bo‘lgan kelajak oy uchun cash/debt actual so‘rovi birinchi scope’da rad etiladi yoki explicit not-started/unavailable; kelajak budjet rejasi alohida, fact0/forecast emas. K — serverning izchil source read/knowledge vaqti. `snapshot` rejimida S/E/K va figures aynan tanlangan approved snapshotdan.

Barcha summalar PostgreSQL numeric/decimal-string; JS Number orqali money summation yo‘q. First scope faqat UZS; boshqa valyutalarni qo‘shish yoki CBU estimator bilan jim tarixiy hisobotga aylantirish yo‘q.

### 4.1 Hisob qoldig‘i va cash bridge

C_i — hisob cutover sanasi; O_i(K) — tasdiqlangan opening/correction chainning tanlangan knowledge basisdagi haqiqiy qiymati. Valid opening bo‘lmasa balance unavailable; C_i dan oldingi tarix fabricated0 emas.

`B_i(D,K) = O_i(K) + SUM(posted delta_i; C_i ≤ accounting_date ≤ D; tanlangan source read’da mavjud)`.

Bu **current-knowledge restated balance** formulasi; arbitrary eski K source rekonstruksiyasi implement qilinmagan. Closed snapshot rejimi live latest openingni chaqirmaydi. Opening reversal/null source uchun0 emas, explicit source state qaytariladi; reversed opening siyosati/projection adapteri FA-10-02da tekshiriladi.

`Tenant register total = SUM(B_i)` faqat scope’dagi barcha kerakli UZS hisoblari valid bo‘lsa to‘liq. Qisman ma’lum subtotal, missing account count va completeness alohida; faqat active hisoblarni summalab frozen/archived historical ta’sirlarni yashirmaslik. “Faol hisoblar registr qoldig‘i” alohida ko‘rsatkich bo‘lishi mumkin, lekin bankdagi erkin likvidlik emas.

`Ending = beginning + admitted opening + SUM(all posted deltas in P)` — bitta izchil knowledge basisda. First-cutover oyida admitted opening alohida, pul kirimi emas. Frozen previous close’ni boshqa knowledge’dagi live ending bilan aralashtirib farqni to‘ldirish mumkin emas. Approved opening restatement bo‘lsa explicit source/version bridge yoki comparison unavailable; hech qanday “farqni yopish” adjustment entry yaratilmaydi.

### 4.2 Kirim/chiqim, transfer va reversal

| Metric | Formula / mazmun |
|---|---|
| Account credited/debited | Scope’dagi effects uchun SUM(delta>0) / −SUM(delta<0); transfers va refunds shu hisob harakatining haqiqiy qismi |
| Company external cash in/out | Original transaction kind income/expense bo‘lgan effects ichida positive / negative magnitudes; own-account transfer lineage chiqariladi |
| Net external cash | External credits − external debits; revenue/profit emas |
| Net receipts by origin | SUM(delta) for original income, linked reversals bilan; oyda negative bo‘lishi mumkin |
| Net payments by origin | −SUM(delta) for original expense, linked reversals bilan; oyda negative bo‘lishi mumkin |
| Transfers | Ikkala leg bir identity bilan; butun kompaniyada net0. Bitta account/subsetda boundary transfer-in/out cash bridge’da alohida |

Expense reversal credit cash-in yo‘nalishida ko‘rinishi mumkin, lekin yangi revenue emas; income reversal debit ham avtomatik accrual expense emas. Reversal o‘z effect oyida, original oy frozen snapshotini jim kamaytirmaydi. Draft/rejected/withdrawn, initial/correction values, AR/AP invoice/allocation va bank import/match cash turnoverga qayta qo‘shilmaydi. Loan/capital kabi cash kirimlari ham daromad deb nomlanmaydi; operating split uchun reviewed classification kerak.

### 4.3 AR/AP, payment availability va aging

Tanlangan D bo‘yicha approved/effective invoice I:

- `Allocated_I(D) = SUM(approved allocations effective≤D, effective≤D unlink bo‘lmagan)`.
- `Open_I(D) = amount − Allocated_I(D)`; effective≤D void bo‘lsa0, lekin void tarixi/sababi saqlanadi. Allocation cap/negative ochiq qarz anomaly bo‘lsa yashirin clamp emas, explicit source conflict.
- `AR/AP open total = SUM(Open_I)` har tomon/party bo‘yicha alohida; AR−AP “pul qoldig‘i” yoki foyda emas.
- `Overdue amount = SUM(Open_I>0 AND due_date<D)`; due_date=D overdue emas. Current date ishlatib eski hisobotni yangilash yo‘q.
- Aging: not_due,1–30,31–60,61–90,91+ kun; faqat open amount bucketga kiradi, settled/void alohida.
- `Unallocated eligible payment = posted payment amount − active allocations(D)`; tanlangan Dgacha reversed bo‘lgan paymentni available deb ko‘rsatmaslik. AR va AP yo‘nalishlari alohida; unallocated receipt yangi qarz yoki revenue emas.

Invoice documentDate, effective/record date, payment date va server knowledge time ajratiladi. Hozirgi `finance_obligation_view(...,D)` current knowledge asosidagi effective-date projection; oldin nima ma’lum bo‘lganini anglatmaydi. Eski knowledge uchun approved snapshot yoki kelajakda alohida tasdiqlanadigan temporal design kerak.

### 4.4 Budjet–fakt

`Plan = selected approved terminal lines SUM`, original baseline alohida. `Actual = reviewed operating posted expense − linked expense reversal`, own effect month, latest approved mapping **live rejimda**; closed rejimda stored mapping/actual snapshot.

`Remaining = Plan−Actual`; `Overspend=max(Actual−Plan,0)`; `Usage=Actual/Plan×100` faqat Plan>0. Plan0 uchun usage N/A va actual/overspend summasi; plan missing/unapproved null. Unclassified actual partial bo‘lsa included subtotal/count va provisional/unavailable remaining; authoritative full difference emas. Negative net actual yashirilmaydi.

Account filter cash hisobotiga tegishli. Kompaniya/bo‘lim/kategoriya budjetini bitta hisobdan tanlangan actual bilan jim taqqoslash yo‘q. Shared bank hisobining barcha pulini bo‘limga erkin text bilan ajratib berish ham yo‘q. Budget/mapping revisions original va currentni ko‘rsatadi; eski close v1ga latest revision/mapping almashtirilmaydi.

### 4.5 Reconciliation, workflow va taqqoslash

- `Closing difference = statement closing − register closing at statement cutoff`, xuddi shu account/basis/knowledge. Opening difference ham ko‘rsatiladi. Unmatched bank rows va register effects, overlap va coverage alohida: difference0 o‘zi reconciliation complete degani emas.
- Synthetic reconciled = configured test-source matching, real-bank external verification emas. Real format hali tekshirilmaganligi report/source badge’da qoladi; report yaratish FA-09 close blockerini olib tashlamaydi.
- Finance pending = har moduldagi current submitted proposals soni, key=(module,proposal_id). Opening/correction/transaction/ARAP/bank/BP statuses aniq map qilinadi; period.close_requested va shu BP request bir taklif. Bu joriy navbat, historical monthly total emas. Own/non-own/eligible flags action guardsga alohida; pending number “approveable now”ga teng emas.
- Birinchi trend tavsiyasi: faqat bir xil currency/basis/scope/source-mode va mos calculation/mapping bo‘yicha to‘liq yopilgan oylar. `Absolute delta = current−previous`; `% delta = (current−previous)/previous×100` faqat approved metric va previous>0; otherwise N/A. Joriy MTDni to‘liq eski oy bilan yoki v1→v2 correctionni oylik growth deb ko‘rsatish yo‘q. Taqqoslanadigan source bo‘lmasa trend unavailable.

## 5. Report kontrakti, tarix va izchillik

Taklif: moliyaviy `finance-reports-v1` kontrakti generic `g1-07-v1`dan alohida; nom/endpoint hali implement qilinmagan. Bodydagi actor/role/metric/source proof authoritative emas. Server tasdiqlangan Auth/session/native finance role/tenant va allowed filtersdan source projection hosil qiladi.

Har report/metric: report_id/run_id, metric_id/definition, source/version/owner, currency/unit/basis, authorized filters/scope, S/E/cutoff/Asia-Tashkent, generatedAt/knowledgeAsOf/source watermark, calculation/mapping/budget versions, availability/completeness/reason, source-mode va reconciliation/readiness. Snapshot bo‘lsa source_snapshot_id/revision/digest/closedAt/source-adapter alohida.

| Holat | Ko‘rsatish qoidasi |
|---|---|
| Available + complete | Source-backed arithmetic; professional/statutory audit sertifikati emas |
| Zero | Initialized va authorized source muvaffaqiyatli o‘qildi, haqiqiy natija0 |
| Missing/unavailable | Metric null va sabab; error/currency/source yo‘qni0ga almashtirish yo‘q |
| Partial | Known subtotal + missing/unclassified coverage; full total/remaining/trend da’vosi yo‘q |
| Stale | Old generatedAt/watermark aniq; current deb berilmaydi, export yangidan reauthorize qilinadi |
| Estimated | Estimator faqat o‘z labelida; posted/closed fact o‘rnini bosmaydi |
| Synthetic / real-unverified | Arithmetic complete bo‘lsa ham real-bank/professional readiness bilan aralashmaydi |

Ochiq oy default live operational; closed oy default latest approved snapshot. Reopened/expired/pending-close holatida eski snapshot tarix sifatida alohida, joriy finalized report emas. Source disclosure va readiness flags metric-level bo‘lishi kerak: bir bo‘lim unavailable bo‘lsa boshqasining ma’lum raqamini yasamaslik yoki yashirmaslik.

Mavjud snapshot `version` — close revision (v1/v2), schema version emas. Uning accounts qismida cumulative effects/latest opening correction bor, to‘liq transaction-flow yoki beginning barcha metriclari bo‘lmasligi mumkin. Old snapshotda yo‘q metric: `snapshot_metric_not_captured`; live rows bilan fill yo‘q. Yangi reader adapter numeric JSON qiymatlarini **SQL’da exact decimal text**ga chiqaradi; JS floatga parse qilib pul hisoblamaydi. Original snapshot/digest o‘zgarmaydi; derived projection version alohida. Kengroq snapshot schema kelajakda owner-approved additive contract, historical rewrite emas.

Summary+details+CSV bir source run/watermarkga tegishli bo‘lishi tavsiya qilinadi. Bitta trusted transactionda mavjud IAM→tenant finance guard/writer tartibi bilan consistent aggregation; yangi ledger writesni report yaratish uchun talab qilmaslik. Server-side totals butun authorized filter bo‘yicha, page50 summasi emas. HTTP sahifalar o‘rtasida source o‘zgarsa stable run yoki explicit stale/reload; bir long DB transactionni user sahifalashi davomida ochiq tutish yo‘q. Hozir generic reporting pagination bu kafolatni bermaydi.

## 6. Tasdiqlangan ruxsatlar va audit

| Amal | accounting / accountant | leader / company_admin | Department Head / HR / employee / auditor / platform / AI |
|---|---|---|---|
| Own-tenant financial summary/detail | Native finance gate bilan | Native finance gate bilan | Birinchi scope deny; FA-11 scoped read alohida |
| Existing approved snapshot read | Current ACL/session bilan | Current ACL/session bilan | Avtomatik yangi grant yo‘q |
| Ordinary refresh/generate read projection | Ha, fresh MFA majburiy emas | Ha, fresh MFA majburiy emas | Yo‘q |
| Bounded server CSV (RP-D06 tasdiqlangan) | Same read scope + fresh MFA≤300s + audit | Same read scope + fresh MFA≤300s + audit | Yo‘q |
| Budget/close/reopen approval | Yo‘q | Existing independent BP/TX/AP/RC guards va fresh MFA | Yo‘q |
| Original bank CSV / raw snapshot export | FA-08 original ACL saqlanadi; yangi grant emas | Existing allowed original ACL; raw dump bu scope’da yo‘q | Yo‘q |

Hisobot filteri ruxsat grant emas. Department free text/cost_center yoki finance catalog ID HR membership/ownership o‘rnini bosmaydi. Generic Reports sahifasiga kirishning o‘zi private finance o‘qish ruxsati emas; yashirilgan UI card ham API authorization o‘rnini bosmaydi. Platform metadata/JIT support grantlari bu yangi resourcega avtomatik kengaymaydi.

Current helpers privileged approval role va MFA’ni bog‘laydi; accountant eksporti tanlansa alohida **read-export step-up** kontrakti kerak, approval/write vakolati berilmaydi. Read reportni ikkinchi odam “tasdiqlashi” tavsiya etilmaydi; yopilgan davrning maker/checker tasdig‘i existing FA-09dan. CSV — audited read/export, yangi financial approval yoki bank amali emas.

Har read/drilldown/run/page/export/download’da tenant/member/session/role va resource/field ACL tekshiriladi; report ID other-tenant readni ochmaydi. Audit deliverydan oldin fail-closed: actor/action/tenant/report/scope/period/source-version/trace/outcome, raw amounts/CSV/source body/TOTP/JWT yoki private PII emas. Audit authorization/download intent yetkazilgan bytes isboti emas. Current ACL eski snapshotga ham qo‘llanadi; old creator/checker nomlari frozen vs current label bilan, raw UUID user matni o‘rniga emas.

## 7. Tasdiqlangan UI va CSV scope’i

- Finance → Hisobotlar va KPI; oy/mode/source-state ko‘rinadi, keyin balance/cash movement/ARAP/budget/reconciliation/close history. Account/party/department/category filterlari faqat tegishli hisobotda; bad filter combination422, jim boshqa scope emas.
- Raqam → authorized source drilldown; original bank file mavjud ACL orqali. Raw HR salary, token, bank full reference va unapproved financial fields summary/exportdan chiqariladi.
- Generic dashboardga faqat native finance audience uchun yangi versioned finance cards; monthlyRevenue/health/AI claims unavailable holati o‘z-o‘zidan almashtirilmaydi. AI-generated financial conclusions/new tools birinchi scope’da yo‘q; kelajak summary faqat server-authorized report facts bilan, browser promptdagi raqamlar authoritative emas.
- Server CSV tavsiyasi: bir oy/same run, ≤10000 rows va ≤5MiB, limitdan oshsa explicit error/torroq filter; silent truncation yo‘q. Exact money/currency/timezone/basis/source/completeness/snapshot version metadata; source-private columns chiqarilmaydi. Quote escaping bilan birga formula-like **text** cells (=,+,-,@,tab/CR) xavfsizlantiriladi; haqiqiy signed decimal money typed contract bilan saqlanadi. PDF/XLSX/public link/bulk schedule/keyless download keyin.
- Source-bound export handle bo‘lsa actor/tenant/scope/versionga bog‘liq, short expiry (tavsiya5min), guessable/public URL yo‘q; download current ACL va auditni yana tekshiradi. Logout/role revoke/tenant switch/offline old export/cache yopiladi; old authorized bytesni qaytarib olish kafolati yo‘q.
- UZ/EN/RU/JA, desktop/mobile/dark/accessibility; missing/partial/stale/synthetic/reopened-incomplete label va exact sums. Current15s finance refetch pattern starting point; bu instant revocation yoki yangi o‘lchangan freshness SLO emas.

## 8. Sintetik acceptance misollari

1. «Operatsion zaxira» A opening1000000, kassa B opening200000. A external receipt500000, expense300000, A→B transfer100000: A ending1100000; B300000; company1400000. Company opening1200000 + net external200000 =1400000. Transfer bank/cash income/revenue sifatida qayta sanalmaydi.
2. Shu expense uchun **to‘liq300000 reversal** shu oyda: operating actual0, company cash1700000. Keyingi oy reversal bo‘lsa o‘sha oy net operating payment−300000; eski close snapshot kamaymaydi. Qisman reversal yangi scope deb o‘ylab kiritilmaydi.
3. Approved budget400000, reviewed actual300000 → remaining100000, usage75%, overspend0. Budget revision500000 → current remaining200000, baseline400000. Old approved close v1 o‘z400000 planini saqlaydi; v2 alohida. Unclassified qo‘shimcha chiqim bo‘lsa full actual/remaining partial,0 emas.
4. AR500000, active allocation200000 → open300000; eligible receipt500000dan unallocated300000. AP150000 unpaid alohida, cash/payment actualga avtomatik qo‘shilmaydi. Due-date=D not overdue;31 kun overdue open summa31–60 bucketda.
5. Bank closing difference0, lekin unmatched debit va credit bor → reconciliation incomplete. Real adapter unverified bo‘lsa source mode/readiness badge va close blocker saqlanadi.
6. Closed snapshotda period movement breakdown yo‘q → shu metric unavailable, current ledger bilan “eski report” yasalmaydi. Reopened period v1 history + live incomplete aniq; eski cached closed badge authoritative emas.

## 9. Tasdiqlangan qarorlar — RP-D01…08

**Owner tasdig‘i:** RP-D01…08 tavsiyalari to‘liq tasdiqlandi. Moliyaviy hisobotlar/KPI, testlar va hujjatlar uchun lokal implementation ruxsati berildi. CSV: native4 read scope, fresh MFA≤300s, 10000 qator/5MiB/5min handle. Push va deploy taqiqlangan. Real Xalq/professional/FA-12 gates saqlanadi.

| ID | Sodda qaror | Tavsiya | Gate |
|---|---|---|---|
| RP-D01 | Qaysi hisobotlardan boshlaymiz? | Yuqoridagi UZS oylik pack + current finance queue; filter per-report, account≠budget scope | FA-05…09 source catalog |
| RP-D02 | Qaysi manba va formula haqiqat? | Posted effects/approved obligations/reviewed payment budget; no double count, signed reversal, no cash→profit/FX estimator | Accrual/recognition va external validation alohida |
| RP-D03 | Davr va tarix qanday olinadi? | Tashkent S/E/cutover, live current-knowledge vs exact approved snapshot; reopened incomplete, arbitrary historical-known-at unavailable | Snapshot content/schema adapter/gaps |
| RP-D04 | To‘liq/yo‘q/eskirgan va trendni qanday ko‘rsatamiz? | Per-metric availability/completeness/readiness, no fake0; trend faqat comparable complete closed periods, denominator0=N/A | Definition/version/filter consistency |
| RP-D05 | Kim ko‘radi? | Native4 own tenant, current ACL har read; Dept Head/HR/employee/auditor/platform/JIT/AI uchun avtomatik grant yo‘q | FA-11 scoped policy keyin |
| RP-D06 | MFA, tasdiq va eksport qayerda kerak? | Ordinary read no step-up/new checker; bounded server CSV native4 + fresh MFA/audit,10k rows/5MiB/5min handle taklifi | Read-export MFA must not grant accountant approval writes |
| RP-D07 | Qayerda ko‘rsatamiz? | Finance report tab + permitted finance dashboard cards, separate contract;4 til/drilldown/clear source badges, AI/tax/P&L placeholder rost | G1 contract compatible, source UI honesty |
| RP-D08 | Qachon tayyor deb hisoblaymiz? | Below test matrix, reconciled formulas/source scope, real vs synthetic gates, isolated restore/browser and separately authorized release | Real Xalq/professional/FA-12 unresolved remain |

## 10. Bajarish tartibi

| Ish | Natija / acceptance | Oldingi shart |
|---|---|---|
| FA-10-01 | RP-D01…08 sign-off, report/basis/export scope, mas’ullar | Owner review; alohida implementation ruxsati |
| FA-10-02 | Source catalog, metric formulas, cutover/knowledge/close-schema adapters, comparison fixtures |01; mutaxassis source review, unsupported metrics explicit |
| FA-10-03 | Private readonly aggregation/API/DTO, IAM/tenant/current ACL/audit/run-watermark contract |02; no broad private grants or financial side effects |
| FA-10-04 | Account balance/cash bridge/external/internal/reversal projection |02–03; exact numeric + full-filter totals |
| FA-10-05 | AR/AP aging/payment availability/current proposal counts |02–04; effective-date vs knowledge + unique modules |
| FA-10-06 | Budget/reconciliation/closed-version readers va readiness |02–05; no old snapshot rewrite/live fill |
| FA-10-07 | Four-language Finance report UI/drilldown/authorized dashboard integration |03–06; legacy G1 guards retained |
| FA-10-08 | Tasdiqlangan bounded server CSV/read-export step-up/audit/expiry |RP-D06 +03–07; source-bound, no raw dump |
| FA-10-09 | Quyidagi tests, real local Auth/browser, fresh migrations/ACL restore/docs |04–08 bilan; no production data manipulation |
| FA-10-10 | Alohida authorized CI/protected backup/compatible rollout/synthetic smoke/closeout |09 + explicit owner publish permission |

Acceptance/test matritsasi — tasdiqlangan scope; bajarilgan lokal dalillar11-bo‘limda, external gates ochiq:

- Cutover/missing/reversed opening, correction-chain/current-knowledge/restated vs snapshot, frozen/archived participating accounts, initialized-zero vs no account setup,5currency/UZS-only/precision/large decimals/negative cents.
- Account and company two-leg transfers/subset boundary, no amount+effect duplicate, same/different-month full reversal, income reversal not expense, loan/capital not revenue, pending/rejected effects excluded; cash bridge equality and no fabricated adjustments.
- Partial/full/void/unlink/reversed payments, dueToday/aging buckets/month-year boundaries/leap day/Tashkent midnight; invoice documentDate≠effective date; AR/AP/CSV allocation no double cash.
- Original/current/reallocated budget, mapping revisions, unbudgeted lines/zero/partial/negative actual, full-filter totals beyond page50, invalid cross-report filters and unsupported prior source.
- Closed v1/v2 revision vs schema, missing snapshot metric/decimal JSON adapter, reopen/expiry/pending flags, current ACL on historical source, no backfill from current rows, comparable vs incomparable/zero-denominator trends.
- Two tenants; all native4/own scope; Dept Head/HR/employee/auditor/platform/JIT/AI deny; spoofed actor/tenant/filter/source/run ID; revoked membership/session/role/factor/MFA expiry; accountant read-export step-up does not allow budget/close approval.
- Report refresh vs concurrent posting/reversal/allocation/matching/budget revision/close/reopen: coherent run/source watermark, stale retry, summary/detail/export equality; limit/timeout/source/query/audit failure fail-closed, not0/partial-success.
- Export row/byte cap, no silent truncation, formula-injection text/quotes/BOM/Unicode, exact signed money, expired/stolen/foreign/revoked handles, raw CSV/HR/bank reference/secret/UUID leaks, offline cache/export clearing.
- UZ/EN/RU/JA desktop/mobile/dark/a11y, missing/partial/stale/synthetic/readiness, no unsupported P&L/health claim, old backend/old client rollout compatibility.
- Targeted unit/integration → full typecheck/build/security/audit → fresh replay/pgTAP/minimal grants/forced RLS → real local Auth/MFA/browser → ACL-preserving isolated restore. Production smoke faqat alohida owner ruxsati bilan synthetic fixturesda.

## 11. Lokal implementation va handoff

Owner RP-D01…08 tavsiyalarini tasdiqladi va lokal implementation/test/docsga ruxsat berdi. Oldingi holat faqat reja edi. Endi Finance → Hisobotlar va KPI: UZS oylik registr qoldiqlari, signed cash movement/transfer lineage, AR/AP aging va eligible unallocated payments, reviewed operatsion to‘lov budjeti–fakt, bank coverage/farqlar, approved close nusxalari va current approval queue. Faqat native4 own tenant; current Auth/session/role/tenant har read/export/download’da tekshiriladi. Platform/JIT/HR/department/AI grants kengaymagan. Accrual siyosati saqlanadi; cash≠revenue/profit, CBU estimator≠financial fact. Generic g1-07-v1 va uning unavailable KPIlari saqlangan.

Additive migration20270101120000 (54 lokal) private forced-RLS report runs/events va service-only finance_reports_command qo‘shdi; source calculations trusted finance lock ichida, exact SQL decimal text. Actor/scope/source-bound immutable run, full-filter totals/50-row pages, stale source409, 5min expiry; source/period/day watermark va atomic fail-closed audit. Same-scope unchanged run muddatida qayta ishlatiladi. CSV≤10000rows/5MiB, fresh Auth/DB TOTP≤300s, actor-bound authenticated download, no raw source dump/formula text injection. Accountant eksporti approval vakolatini bermaydi. Technical run expiry avtomatik physical deletion emas; retention/purge alohida boshqaruv gate’i, financial/audit history o‘chirilmagan.

Live current-knowledge va approved snapshot ajratildi. Eski snapshot numeric JSON SQL’da exact textga olinadi; yo‘q field snapshot_metric_not_captured/null, live fill/rewrite yo‘q. Reopen/expiry status yakunlanmagan deb ko‘rsatiladi. Budjet trendi faqat comparable complete closed adjacent months/same policy/basis/mode/unfiltered scope; denominator0 uchun percent=null va absolute delta saqlanadi. Boshqa isbotlanmagan trend unavailable.4 til responsive Finance UI, names/no rendered UUID, source/readiness, filters/drilldown/MFA va authorized dashboard balance card.

Yakuniy verifikatsiya: PGlite50; backend384 passed/3 existing ignored; frontend55files/337 passed; backend/frontend typecheck0. Fresh54 migrations/16pgTAPfiles/519 PASS; ACL/ownership saqlangan full fresh dump alohida scratch DBga restore va519 PASS. Dastlab postgres role bilan restore ownership gate’da to‘xtadi; alohida yangi scratch DBda existing supabase_admin orqali ownership/ACLni o‘zgartirmasdan yakunlandi. Production restore da’vosi yo‘q. Real local Auth/MFA/Edge/Chromium36 PASS, actual Finance UI/CSV, native4/AAL1/foreign actor/tenant/revoke/stale checks va UZ/EN/RU/JA desktop/mobile8 screenshots/no runtime errors/no viewport overflow. Synthetic5 Auth/membership tozalangan,2 tenant blocked, immutable synthetic report/finance history saqlangan; oldingi bounded failed harness runs final countsga qo‘shilmaydi. Build/security12/audit0high-critical/fmt/lint PASS; existing chunk/Browserslist warnings saqlanadi. Initial fixture/config/type/SQL alias kamchiliklari final checksdan oldin tuzatildi.

Chegara: real Xalq CSV/source/privacy-retention/professional/cutover acceptance, accrual P&L/tax/FX/ERP B va FA-11/12 ochiq. Synthetic arithmetic real-bank verification emas; existing real-bank close blocker saqlanadi. R-026 partial: FA-10 lokal, productionning oxirgi recorded holati PR28/53/bright-api88, remote qayta tekshirilmadi. Main ad40c73; no commit/push/deploy, provider/Auth policy/dependency/Telegram o‘zgarishi yo‘q. Owner16 artifacts hash-o‘zgarmagan. Dalillar /tmp/ai-concierge-fa10-impl/ logs, final-browser, protected backup va CHECKPOINT.md. Keyingi: owner lokal Moliya → Hisobotlar va KPI review; publication faqat alohida ruxsat bilan.

### Takrorlash va ish tartibi

- FA-10-01…09 lokal delivery bajarildi; real-source/professional gates saqlanadi. FA-10-10 (publication) ruxsatsiz bajarilmaydi.
- API: GET /v1/finance/reports?kind=accounts|cash|arap|budget|bank|history|queue&month=YYYY-MM-01; optional report-specific accountId/partyId/departmentId/categoryId/snapshotId. GET /:reportId?offset=0|50…; POST /:reportId/export; GET /:reportId/download. Service-only finance_reports_command; UI hech qachon service key olmaydi.
- Summary/details/CSV bitta immutable run; selected rows page50, totals butun filter. Run expired/stale bo‘lsa yangidan generate. Budget actual unclassified bo‘lsa included subtotal partial, authoritative remaining null. Snapshotda saqlanmagan baseline/cash flow/payment availability unavailable. Budjet snapshotida saqlanmagan dimension labels ham unavailable; current labels bilan almashtirilmaydi.
- Ordinary read no fresh MFA/checker; export/download fresh MFA va current membership; factor/role/session/tenant revoke fail-closed. Download audit intent bytes yetkazilganining kafolati emas.
- CI: node scripts/test-finance-reports.mjs PGLITE_MODULE; deno test new report route/service; npm run test:run/typecheck/build/security:check/audit:production; supabase test db.
- Repeatable real local acceptance: FINANCE_EVIDENCE_DIR=EXISTING_PRIVATE_DIR PLAYWRIGHT_EXECUTABLE_PATH=LOCAL_CHROMIUM node supabase/tests/integration/finance_reports.test.mjs LOCAL_SUPABASE_WORKDIR PLAYWRIGHT_MODULE. Local Vite5175/API54321 talab qilinadi; hosted URL taqiqlangan. Local Kong legacy anon adapter faqat browser testida, product Auth/API mocks emas.
- Compatible rollout kelajakda: additive migration54 → report routes backend → frontend. Old clients/G1 ishlashi saqlanadi; yangi frontend old backend bilan unavailable, raqam yasamaydi. Protected backup/CI/synthetic smoke va alohida publication ruxsati kerak.

Changed: supabase/migrations/20270101120000_finance_reports.sql; server index/routes/finance-reports{,.test}.ts/services/finance/reports{,.test}.ts; frontend FinancePage/ReportsWorkspace/reportsApi/tests/financeReportTranslations/i18n/RoleBasedDashboard/workplace.css; scripts/test-finance-reports.mjs; pgTAP/integration finance_reports; CI; canonical FA-10/README/AUDIT_KPI_CONTRACT and four-language DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE.

## 12. Production release

Owner push/deploy/smoke ruxsati bajarildi. PR29 source f64effb16c85fc26624d3318e496e222ba42ce03 → first main0be9c467e89f9216d484b9e5c8e1768e0ed8776c; PR30 source b7f3ec7fe62d06e777e3f39248a8a12f5413717d → final application mainf20ea1301821f999040ec441b292fca6fbcd125e. Production54 migrations; bright-api89 ACTIVE, verify_jwt=false with verified app Auth, source SHA256 ef5141cd7e754ea2565f288e4c192d4007714cf6b34e02a4ef0ae75c07e5b29b. Netlify6b38ad2518de1ffa85c37b90 production ready/published2027-01-02T07:54:46.108Z,31s; commitf20ea1301821f999040ec441b292fca6fbcd125e.

Birinchi production brauzer smoke yangi report client /v1 ni ikki marta qo‘shib404 olayotganini aniqladi. API/public tekshiruvlar o‘tgan bo‘lsa ham brauzer natijasi pass deb berilmadi. PR30 faqat frontend report base’ni /finance/reports ga mosladi; generate/page/download URL regression testi qo‘shildi. Targeted19/typecheck0, PR30 va final main CI SUCCESS; frontend338/backend targeted372/PGlite75+51+45+68+45+56+50/deploy-env14/seedguards2/build/security12/audit0high-critical. Oldingi local full backend384/3ignored, fresh54/16pgTAP519/ACL-preserving restore519/Auth36 dalillari saqlanadi, production countsga qo‘shilmaydi. Hotfixda DB/backend qayta o‘zgarmadi.

Yakuniy production real Auth/MFA/Edge/Chromium smoke36/36 PASS: native4 own tenant reads, AAL1 eksport deny, accounting fresh MFA export/download, foreign tenant/actor/employee deny, posted source change stale409, exact1500000.03 UI/CSV, barcha7 hisobot, invalid cross-report scope deny, current membership revoke old run/download deny. UZ/EN/RU/JA desktop/mobile8 ko‘rinish names/no UUID/runtime/overflow va haqiqiy UI CSV yuklash tekshirildi; HTTP/Auth/API interception yo‘q. Public/artifact24/24: health200/anonymous401, production-only endpoint/CSP/HSTS, no secret/JWT, report/MFA/source contract/CSS shipped. Har synthetic run5 Auth/membership tozalangan,2 tenant blocked, immutable tarix saqlangan; oldingi failed runs final countsga qo‘shilmagan. Postflight users0/membership0/active smoke tenants0. Mavjud6 demo account code/status/version unchanged, DEMO_2active/v10 saqlandi. Owner/haqiqiy kompaniya nomidan moliyaviy amal/bank execution yoki automatic demo seed yo‘q.

Faqat20270101120000 migration:2 private forced-RLS table, service-only report RPCtrue/browserfalse/direct service readfalse. Protected schema/data va backend88 source nusxasi0600/root0700 saqlandi. Oldingi collation/circularFK backup warninglari va3 advisor WARN unchanged; deny-all INFO55→57 kutilgan. Preview existing staging loyiha bilan quriladi; production-only preview CSP assertion qo‘llanmas edi, production24 tekshiruvda to‘g‘ri loyiha tasdiqlandi. Netlify Pages changed NEUTRAL informational; required CI/security gates passed. Provider/env/Auth-policy/dependency/Telegram o‘zgarmadi.16 owner artifacts hash-unchanged, release’dan tashqarida; hech qanday fayl/branch o‘chirilmagan.

R-026 partial: FA-10 deployed; real Xalq CSV/source/privacy-retention/professional/cutover acceptance, physical report retention/purge governance, accrual P&L/tax/FX/ERP B va FA-11/12 ochiq. Run5min expiry physical deletion emas; real-bank close blocker saqlanadi. Keyingi: owner production Moliya → Hisobotlar va KPI/dashboard review; FA-11 scoped UX yoki real-source acceptance alohida scope. [PR29](https://github.com/sherzot/ai-business-concierge/pull/29), [PR30](https://github.com/sherzot/ai-business-concierge/pull/30), [final main CI](https://github.com/sherzot/ai-business-concierge/actions/runs/53268820681), [production deploy](https://app.netlify.com/projects/ai-business-concierge1/deploys/6b38ad2518de1ffa85c37b90). Evidence /tmp/ai-concierge-fa10-release/: production/local-proof.json,8 screenshots/browser-export.csv, artifact-proof.json, CI logs, protected backups, CHECKPOINT.md.
