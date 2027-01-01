# Finance A — budjet va hisob davrlari

FA-09 v0.3 · 2027-01-01 JST. **BP-D01…08 tasdiqlangan, owner push/deploy/smoke ruxsati bajarildi.** [PR28](https://github.com/sherzot/ai-business-concierge/pull/28)/main4d792e90534e5a597301839d73779a0041858011: production53 migrations, bright-api88, Netlify6b37592b7c85bc50ab515de2. Production smoke43/43 + artifact21/21 PASS. Alohida operatsion to‘lov budjeti; accrual siyosati saqlanadi. Real Xalq/source/privacy/professional gates ochiq; synthetic proof real-bank readiness emas. Joriy dalillar STATUS/DEVLOGda.

Manbalar: [policy](FINANCE_A_POLICY.md), [target design](BUSINESS_OS_DESIGN.md), [ADR-003](adr/ADR-003-finance-erp.md), [FA-05](FINANCE_A_ACCOUNTS_OPENING.md), [FA-06](FINANCE_A_TRANSACTIONS.md), [FA-07](FINANCE_A_AR_AP.md), [FA-08](FINANCE_A_RECONCILIATION.md), [STATUS](STATUS.md), [ARCHITECTURE](ARCHITECTURE.md). Baseline main0a840c8; joriy production PR28/53 migrations/bright-api88; deploy va smoke ushbu release’da qayta tekshirildi.

## 1. Tasdiqlangan asos va aniqlangan kamchiliklar

Owner tanlagan asos saqlanadi: UZS asosiy hisobot, accrual hisob siyosati va alohida cash-flow ko‘rinishi; kalendar yil, oylik davrlar, Asia/Tashkent. Platforma asosiy registr, bank ko‘chirmasi solishtirish dalili. Ushbu reja bu qarorlarni almashtirmaydi.

Mavjud source: FA-05 opening/correction, FA-06 posted cash effects/reversal, FA-07 obligations/allocation, FA-08 CSV/match/unmatch. `private.finance_locked_periods(tenant_id,month)` guardi mavjud; Finance API/UI’da budjet reyestri, stable budget dimensions, owner-initiated close/reopen va immutable close snapshot oqimi yo‘q. FA-06/07/08 period guardlari borligi FA-09 acceptance tugaganini anglatmaydi.

Kamchiliklar va ishga kirishish dependency’lari:

- FA-06 `category`, `department`, `cost_center` — erkin text. Ularni bevosita authorization yoki tasdiqlangan xarajat klassifikatsiyasi deb ishlatib bo‘lmaydi; tenant-owned stable dimension IDs va versionlangan reviewed mapping kerak.
- Accrual recognition evidence/date/cost mapping va professional review hali to‘liq emas. Cash `expense`, AP invoice yoki bank debit o‘z-o‘zidan accrual P&L xarajati emas.
- Budget baseline/revision, actual basis/completeness, overspend va missing-budget holatlari bo‘yicha approved contract yo‘q.
- Closing audit/snapshot, preflight blockers, close-pending freeze, chronological dependency va reopen lifecycle yo‘q. Private lock table’ga CRUD UI qo‘shish yetarli emas.
- Opening approval/correction/cutover va keyingi davrga carry-forward ta’siri barcha yopiq davrlar bilan tizimli tekshirilishi kerak; mavjud FA-05 guardlari FA-09ning to‘liq period contracti emas.
- FA-07 original/effect dates va FA-08 butun statement coverage oylarini yagona close/reopen locklar bilan muvofiqlashtirish kerak.
- Haqiqiy Xalq banki CSV format/source/privacy/professional pilot gate hali ochiq. Synthetic reconciliation’dagi `reconciled` bayrog‘i real-bank close evidence o‘rnini bosmaydi.

## 2. Birinchi scope — tasdiqlanishi kerak bo‘lgan tavsiya

- UZS, oylik **operatsion to‘lov budjeti**: tenant → stable department → stable operating category. Company total terminal bo‘lim/kategoriya satrlaridan hisoblanadi; parent total qayta budget line sifatida qo‘shilmaydi. Unassigned bucket alohida, jim bo‘lim taqsimoti yo‘q.
- Birinchi fakt manbasi sifatida reviewed operating-category mapping’ga ega FA-06 posted expense va uning linked reversal net cash effectlari tavsiya qilinadi. UI nomi “Operatsion to‘lov budjeti”; bu **accrual xarajat fakti yoki foyda hisoboti emas**. BP-D02 tasdiqlandi; bu basis operatsion to‘lov budjeti uchun tanlandi. Accrual umumiy hisob siyosati saqlanadi; accrual budget–actual professional recognition mappinggacha unavailable.
- Birinchi bo‘lak overspend ogohlantiradi, payment/cash postingni avtomatik bloklamaydi. Budget approve/close/reopen pul o‘tkazmaydi, AR/APni yopmaydi yoki account openingni o‘zgartirmaydi.
- Operational period close — Finance A registrini nazoratli muzlatish. ERP B balanced ledger, trial balance/statutory closing, tax/payroll, forecast, commitments/reservations, carry-over va avtomatik budjet taqsimlash bu scope’da yo‘q.
- Closing/reopen faqat tasdiqlangan source/readiness bilan; synthetic test va haqiqiy pilot evidence ajratiladi. Owner FA-09 uchun lokal coding/test/docs ruxsatini berdi; publish alohida ruxsat talab qiladi.

## 3. Budjet obyekti va approval lifecycle

| Obyekt | Kerakli ma’lumot | Invariant |
|---|---|---|
| Dimension catalog/mapping | Tenant-owned stable department/category ID, operating/financing/transfer classification, version, effective date, reviewer/source | Ism/erkin text ownership emas; mapping o‘zgarishi eski actual/snapshotni jim qayta tasniflamaydi |
| Budget revision | Tenant/period, basis/currency, terminal lines, source/note, previous approved revision, policy/calculation version, maker/editor/submitter/checker, expectedVersion | Summalar UZS fixed decimal, explicit zero mumkin; bir satr key takrorlanmaydi; active approved chain yagona |
| Actual projection | Matched source IDs/effect IDs, date, signed amount, dimension mapping version, completeness/unclassified, asOf/watermark | Bitta iqtisodiy harakat bir marta; unknown/unmapped/partial nol emas |
| Close request/checklist | Tenant/month, source revision set/digests/watermarks, blocker counts, source readiness, maker/submitter/checker, sourceVerified | Preview tasdiq emas; stale facts bilan close bo‘lmaydi |
| Closed snapshot | Period/version, budget baseline/current revision, actual basis/source set, AR/AP/cash/reconciliation status, policy/mapping/calculation versions, checksum, approved actor/time | Append-only, private ACL; current profile names source fingerprint emas |
| Reopen event/window | Original close version, reason/source/impact, permitted period/actions, deadline, independent checker/MFA, reclose link | Old close snapshot o‘zgarmaydi, cascade unlock yo‘q |

Budget: draft → submitted → approved yoki rejected/withdrawn. Maker o‘z draftini tahrirlaydi; mazmun o‘zgarsa submitted approval qaytariladi va yangi revision/version kerak. Creator/editor/submitter o‘z revisionini tasdiqlamaydi. Approved baseline immutable; keyingi approved revision originalni overwrite qilmaydi.

Original baseline, current approved plan va signed adjustment UI’da alohida ko‘rsatiladi. Current revisionning boshlanishi/ta’sir davri aniq; closed yoki close_requested periodda budget revision approval blok. Bo‘limlararo reallocation yangi revision bilan, eski plan/source saqlanadi. Concurrent revision approvalsda bittasi active bo‘ladi, boshqasi stale409; bir xil key/payload replay ikkinchi approved budget yaratmaydi.

## 4. Budjet–fakt qoidalari — BP-D02 uchun tavsiya

### 4.1 Fakt manbasi va ikki marta hisoblashni oldini olish

- Only posted operating expense, approved stable category mapping va tegishli department. Rejected/draft/withdrawn proposal, initial balance/correction, transfer legs, bank balance/import/match/unmatch, AR/AP invoice/binding/allocation/unlink budjet faktiga qo‘shilmaydi.
- Loan principal/capital/internal financing, payroll/HR salary va tasniflanmagan kategoriya avtomatik operating cost emas. Birinchi operating allowlist mutaxassis bilan tasdiqlanadi; boshqa yo‘nalishlar alohida ko‘rsatiladi, jim yo‘qolmaydi. Operating ekanligi noma’lum yozuv borida completeness=partial, “tasdiqlangan to‘liq fakt” deb ko‘rsatilmaydi.
- Fakt transaction/cash effect identity bo‘yicha unique. Bir to‘lovni invoice yoki bank match orqali ikkinchi marta sanash yo‘q. Expense original + uning linked reversal’i sign bilan net hisoblanadi; reversal alohida income yoki yangi expense sifatida qo‘shilmaydi.
- Cash-basis taklifi bo‘yicha effect accountingDate oyi olinadi. Boshqa oydagi reversal o‘sha reversalning o‘z oyida credit/net reduction bo‘ladi; original oy snapshoti jim kamaytirilmaydi. Salbiy net actual yashirilmaydi yoki0ga clamp qilinmaydi. Accrual recognition mapping kelajakda alohida versiya; formula almashtirish bilan eski approved snapshotga tatbiq yo‘q.
- Today-only FA-06 cash posting/reversal qoidasi saqlanadi. Period reopen backdate yoki historical transaction rewrite vakolati bermaydi.

### 4.2 Formula va ko‘rsatish

| Ko‘rsatkich | Formula / qoida |
|---|---|
| Approved budget | Tanlangan approved revisionning terminal satrlari jami; original baseline alohida |
| Net actual | Included posted operating outflows − shu basis/periodga tegishli linked expense reversals |
| Remaining | Approved budget − net actual; bu bank/kassa qoldig‘i emas |
| Overspend | max(net actual − budget,0), faqat budget va actual coverage ma’lum bo‘lsa |
| Utilization | actual / budget ×100, faqat budget>0; zero-budgetda N/A va explicit amount |
| Budget yo‘q | Missing/unapproved,0 deb qabul qilinmaydi; actual ma’lum bo‘lsa alohida ko‘rsatiladi |
| Partial actual | Included subtotal + unclassified/excluded counts/source; total/remaining provisional yoki unavailable |

Money SQL/fixed precision, binary float summation yo‘q; tashqi valyutalar CBU estimator bilan actualga aylantirilmaydi. Har ko‘rsatkich tenant/scope, basis, UZS, period_start/end, Asia/Tashkent, source/mapping/calculation version, asOf, completeness va drilldownga ega. Reversal/date/department o‘zgarishi yangi server projection/revision bilan; pagination page summasi company total o‘rniga ishlatilmaydi.

## 5. Ruxsat va mustaqil tasdiqlash — taklif

Birinchi scope native4 finance role bilan; Department Headning scoped budget read targeti FA-11/explicit policy uchun qoladi. Budget owner sifatida biriktirish full finance/bank/HR huquqini bermaydi. Stable department mapping joriy membershipdan olinadi; bodydagi department yoki text yorlig‘i access grant emas.

| Amal | accounting / accountant | leader / company_admin | Department Head / manager / HR / employee / auditor / platform / AI |
|---|---|---|---|
| Ruxsatli tenant budget/actual/checklist/snapshot read | Finance scope’da | Shu tenant scope’da | Birinchi scope default deny; optional scoped aggregate read alohida tasdiq bilan |
| Own draft budget/edit/submit/withdraw | Ha | Ha | Yo‘q |
| Budget/reallocation revision approve | Yo‘q | Mustaqil checker + fresh MFA≤300s | Yo‘q |
| Close preview/request/cancel own pending | Ha | Ha | Yo‘q |
| Close yoki reopen request approve | Yo‘q | Mustaqil checker + fresh MFA≤300s | Yo‘q |
| Reopen request/source/impact tayyorlash | Ha | Ha | Yo‘q |
| Submitted proposal reject | Yo‘q | Mustaqil checker, sabab; non-posting, MFA shart bo‘lmasligi tavsiya | Yo‘q |
| Bank original evidence | FA-08 existing importer cheklovi | Existing authorized checker | Yangi grant/JIT yo‘q |
| Snapshot raw export/purge/role grant | Ushbu scope’da yo‘q | Ushbu scope’da yo‘q | Yo‘q |

Session/tenant/membership/current native role, action/resource/field va expectedVersion har read/mutation/retryda serverda tekshiriladi. Platform JIT budget/close supportga avtomatik kengaymaydi. HR/salary/private bank details budget aggregate orqali oshkor qilinmaydi. AI faqat actor-delegated draft taklif berishi mumkin; approver/role owner emas, birinchi implementationga yangi AI tool qo‘shilmaydi.

MFA enrollment yetarli emas; real Auth/DB AAL2/TOTP≤300s va factor/session revoke tekshiruvi. Budget approve, close approve, reopen approve’da step-up; read/save/submit uchun tavsiya etilmaydi. Creator/editor/submitter o‘zini checker deb belgilay olmaydi. 1 kishilik jamoa uchun bypass yo‘q; boshqa authorized checker kerak.

## 6. Davrni yopish va preflight

Monthly boundary taklifi: Asia/Tashkent oy boshi inclusive → keyingi oy boshi exclusive; system timestamps UTC, accountingDate alohida. Owner tanlagan oylik/kalendar yil qayta tanlanmaydi; aniq cutoff/effective-date mapping BP-D06da tasdiqlanadi. Kelajak yoki hali tugamagan oyni yopish yo‘q. Pilotning birinchi davri tasdiqlangan cutover bilan belgilanadi; cutover oldidagi oylar uchun soxta nol close yaratilmaydi.

Lifecycle taklifi: open → close_requested (write-frozen) → closed; rejected/cancelled request open holatga qaytadi, oldingi close snapshot yo‘qolmaydi. Preview yozuvlarni bloklamaydi; close request faqat blockerlar yo‘qligida atomik qabul qilinadi. `close_requested`/closed paytida tegishli financial mutations to‘xtaydi. Tuzatish zarur bo‘lsa maker own close requestni sabab bilan cancel qiladi; checklist qayta yaratiladi.

Preflight faqat shu davrga ta’sir qiluvchi obyektlarni va original/carry-forward dependency’larini tekshiradi:

| Tekshiruv | Close uchun qoida |
|---|---|
| Pilot/source readiness | Professional/cutover/checker va kerakli manbalar tasdiqlangan. Synthetic test evidence real tenant readiness bayrog‘iga aylanmaydi |
| Hisoblar/opening | Ishtirok etuvchi hisoblarning initial/source/correction va cutoveri dalilli; frozen/archived historical hisoblar jim tashlab ketilmaydi |
| Draft/submitted work | Shu davrga tegishli unresolved financial draft/submitted approval, correction/reversal/unlink/void/match/unmatch yo‘q. Har item resolve yoki explicit withdraw; auto delete/approve yo‘q |
| Categories/actual | Mapping tasdiqlangan, unclassified operating ta’sirlar hal qilingan; completeness partial bo‘lsa approved-full actual snapshot yo‘q |
| Bank accounts | Har ishtirok etuvchi bank account uchun period coverage/source/opening/closing va both-side matching tekshirilgan, missing/ambiguous/overlap/farq0. Real Xalq format gate ochiq bo‘lsa real-bank close blok |
| Cash accounts | Tegishli cash-count/source review bor; bank CSV bilan cash count almashtirilmaydi. Banki yo‘q tenant uchun bank coverage N/A sabab bilan, missing emas |
| AR/AP | Approved ochiq qarzlar/overdue normal holat sifatida snapshotga kiradi; barcha qarzlar to‘langan bo‘lishi talab qilinmaydi. Pending/contradictory allocations va invalid lifecycle blok |
| Budjet | Kerakli approved revision/baseline va basis ko‘rsatilgan yoki first-cutover no-budget holati oldindan policyda aniqlangan; missing plan’ni0ga aylantirish yo‘q |
| Chronology | Oldingi tegishli oy closed; birinchi pilot davri explicit. Keyingi closed snapshotlarga ta’sir qiluvchi carry-forward o‘zgarishi yashirilmaydi |
| Atomic freshness | Source versions/digests/watermarks, mapping/budget revision, period generation va auth/MFA unchanged; preview stale bo‘lsa qayta tekshirish |

Approval checklistni va underlying source rowsni lock ostida qayta hisoblaydi. Snapshotda moliyaviy davr cutoffi va knowledge_as_of/closedAt alohida: periodga tegishli facts qaysi sanagacha, dalillar qaysi vaqtgacha ma’lum bo‘lganini ko‘rsatadi. FA-08da historical-status API hozir yo‘q; yangi close snapshot o‘sha close vaqtida ma’lum bo‘lgan reconciliation dalilini saqlaydi, avvalgi noma’lum tarixni rekonstruksiya qilmaydi.

Close event + lock + immutable snapshot + idempotent receipt + actor/outcome audit bir transactionda; audit/snapshot saqlanmasa hammasi rollback. New posting yoki membership revoke bilan race’da bittasi izchil yutadi; “approved close, lekin yozuv kirib qolgan” holatga yo‘l yo‘q. Count/read-only UI oldindan hisoblangan natijani serverga authoritative dalil qilib qaytarmaydi.

Close bu Finance A operational lock; tax declaration, statutory close yoki full ERP ledger acceptance emas. Davr yopilgach current source to‘liq tugaganini ko‘rsatish faqat snapshotning o‘sha as-of/versioniga tegishli; kelajakdagi new source/correction oldingi tarixni overwrite qilmaydi.

## 7. FA-05…08 lock integratsiyasi va reopening

| Oqim | Tekshirilishi kerak bo‘lgan ta’sir | Yopiq/pending-close holatida |
|---|---|---|
| FA-05 opening/correction | Cutover/source/effective opening va affected carry-forward/closed periods | Oldingi balanslar jim o‘zgarmaydi; request va approve guardlari bir xil, hozirgi CSV/transaction guards saqlanadi |
| FA-06 cash/reversal | New accountingDate va reversal original accountingDate/affected periods | Old yoki yangi ta’sir davri locked bo‘lsa rad; reopen today-onlyni o‘zgartirmaydi |
| FA-07 invoice/allocation/unlink/void | Recording/effect date va referenced invoice/allocation original period | Tegishli barcha davrlar tekshiriladi; invoice documentDate/recognition alohida, backdated cash yo‘q |
| FA-08 batch accept/match/unmatch | Statementning barcha coverage oylari, current approval month, referenced posted effect period | Coverage oylaridan bittasi locked bo‘lsa approve blok; upload/private read draft sifatida mumkin, reconciliation status o‘zgarishi yo‘q |
| Budjet/mapping | Target period, active revision va historical projection | Closed snapshotga qayta mapping/budget almashtirish yo‘q; yangi version/reopen policy kerak |
| Metadata/read/revoke | Historical figuresga ta’sir qilmaydigan read va security revoke | Finance lock privacy revoke yoki authorized historical readni to‘xtatmaydi; names/current ACL raqam snapshotini o‘zgartirmaydi |

Mavjud `finance_locked_periods` bilan backward compatibility/migration dizayni alohida: existing lock rows source-of-truth bo‘lib qoladi yoki versionlangan yangi lifecycle bilan atomik sinxronlanadi. Eski endpoint/cached client/service_role orqali lockni aylanib o‘tish yo‘q; frontend disabled button enforcement o‘rnini bosmaydi. Yangi lifecycle lock/pending guardlari native finance IAM→tenant→period/resource yagona tartibida, original/effect periodlar deterministik tartibda lock qilinadi. Bu jadval schema yoki endpoint yaratmaydi.

Reopen taklifi:

1. Buxgalter/authorized maker original close version, sabab/evidence, zarur amallar va ta’sirni ko‘rsatadi. Faqat eng so‘nggi closed tegishli davr; undan keyingi closed davr bor bo‘lsa avval dependency review, auto cascade unlock yo‘q.
2. Boshqa leader/company_admin fresh MFA bilan tasdiqlaydi. Tavsiya: maqsadli **24 soatlik reopened write window**, actual deadline serverda; period/davomiylik/scope approvalning bir qismi. Vaqt owner tanlovigacha taklif.
3. Reopened holatdagi har amal odatdagi FA-05…08 permission/MFA/source guardlari bilan; no backdate/overwrite/force adjustment. Old closed snapshot va original audit saqlanadi.
4. Tuzatishdan keyin yangi preflight va mustaqil close approval → snapshot version2, original v1ga link. Eski v1 o‘sha eski as-of uchun ko‘rinadi, joriy verified holat deb aralashtirilmaydi.
5. Window tugasa yozish bloklanadi (`reopen_expired_locked`), lekin avtomatik muvaffaqiyatli close/snapshot yaratilmaydi. Davr incomplete deb ko‘rsatiladi; qayta ruxsat yoki reclose uchun odatdagi mustaqil oqim. Expired requestni retry qilish yangi write window ochmaydi.

## 8. Misollar va xato holatlari

Quyidagi summalar sintetik, real kompaniya balanslari emas.

- Yanvar operatsion to‘lov budjeti1000000, included net expense actual800000 → remaining200000, utilization80%. Bu “Operatsion zaxira” bank balansini o‘zgartirmaydi va uning balansiga tenglashtirilmaydi.
- Shu oy expense reversal100000 bo‘lsa net actual700000, remaining300000. AP invoice100000 hali to‘lanmagan bo‘lsa cash-basis budget actualga qo‘shilmaydi, AR/AP alohida qoladi.
- Budget0 approved, actual50000 → overspend50000, utilization N/A. Budget umuman yo‘q bo‘lsa “Missing”,0budget deb hisoblanmaydi.
- Included actual800000 + unclassified chiqim50000 → included subtotal800000 va partial coverage; to‘liq actual/remaining tasdiqlangandek ko‘rsatilmaydi.
- Bank ko‘chirmasida komissiya2000 unmatched → close blok; silent expense/posting yoki “farqni yopish” cash entry yo‘q. FA-06 orqali tegishli ruxsatli amallar va real source review kerak.
- Approved AP qarz300000/overdue bo‘lishi close’ni o‘zi bloklamaydi; qarz/open/aging snapshotda saqlanadi. Pending AP allocation yoki yopiq originalga ta’sir qiluvchi unmatch blok.
- Close requestdan keyin yangi source version, parallel posting yoki revoke → approval stale/conflict/deny; lock/snapshot/audit yarim qolmaydi.
- Reopen deadline tugagan → write denied, eski snapshot o‘zgarmagan va joriy davr “reopened incomplete”; avtomatik closed yozilmaydi.

## 9. Tasdiqlangan qarorlar — BP-D01…08

Barcha8 band **owner-approved**. Professional hisob/pilot manbalari review’i alohida qoladi; yangi department/platform/AI grant yo‘q.

| ID | Qaror | Tavsiya etilgan variant | Bog‘liq gate |
|---|---|---|---|
| BP-D01 | Budjet scope/dimensions | UZS/oylik operatsion to‘lov budjeti, tenant/department/operating category terminal lines, explicit unassigned; annual aggregate hisoblanadi, boshqa currency/forecast keyin | D-08/14, stable catalog/mapping |
| BP-D02 | Faktning manbasi va basis | Posted operating cash expense − linked reversals, effect month, no invoice/bank double count; label cash/payment budget, accrual actual unavailable until reviewed recognition | D-03/04/08/09/14/15, professional classification |
| BP-D03 | Budjetni tasdiqlash va o‘zgartirish | Independent fresh-MFA approval, immutable original baseline/current approved revision, no historical overwrite; closed monthda revision approval yo‘q | D-10/11/14 |
| BP-D04 | Limit oshsa nima bo‘ladi | First scope warning/advisory; no automatic payment block, no carryover/reservation. Missing/zero/partial/negative-net alohida | D-14, truthful metric definition |
| BP-D05 | Kim ko‘radi va MFA qayerda | Native4 finance roles; own maker, independent leader/company_admin approve budget/close/reopen with MFA≤300s. Department Head/AI/platform access kengayishi alohida, birinchi scope deny | D-10/11/16/18 |
| BP-D06 | Close qachon va nimalarni bloklaydi | Oylik tugagan davr, no unresolved relevant proposals/classification/bank/source gaps, open debt allowed; close_requested write freeze + atomic recheck/snapshot/lock | D-04/07/12/13/19, FA-05…08 source readiness |
| BP-D07 | Reopen tartibi | Latest closed period, reason/impact, independent MFA, scoped24h window, no auto cascade/backdate; expiry locks incomplete, reclose new snapshot version | D-10/11/12, carry-forward chronology |
| BP-D08 | Hisobot/snapshot va release acceptance | Versioned immutable operational snapshot/source fingerprints/current ACL; real source/privacy/pilot gate, synthetic bank status real-bank proof emas; verified profit/ERP B out of scope | D-01/05/15/16/17/19, FA-10/12 |

BP-D02 bo‘yicha owner alohida operatsion to‘lov budjetini tanladi. Accrual accounting saqlanadi; accrual xarajat/P&L fakti hali reviewed recognition source/date/classification va professional fixturesgacha unavailable. To‘lov faktini accrual foyda deb nomlash mumkin emas.

## 10. Bajarish tartibi va acceptance

| Ish | Natija / acceptance | Dependency |
|---|---|---|
| FA-09-01 | BP-D01…08 sign-off, basis/name/readiness va actual mas’ullarni qayd etish | Owner/buxgalter/security review, alohida coding ruxsati |
| FA-09-02 | Stable categories/departments/mapping va existing text migration/review contract | 01; no silent remap/authorization by text |
| FA-09-03 | Budget revision/period state/snapshot/domain/API/permission/lock-order/rollback contract | 01–02 |
| FA-09-04 | Private budget drafts/approval/revisions, versioning/MFA/idempotency/audit | 03 |
| FA-09-05 | Deterministic scoped budget–actual/source/completeness projection va independent totals | 02–04; basis approval |
| FA-09-06 | Close preflight, source readiness, pending freeze, atomic close snapshot/lock | 03–05 + real FA-08 gates |
| FA-09-07 | FA-05…08 cross-period compatibility/guards, legacy lock migration | 06; original/effect/carry-forward matrix |
| FA-09-08 | Reopen window/deadline/dependency/reclose/new-snapshot flow | 06–07 |
| FA-09-09 |4 til UI va quyidagi test matritsasi, local real Auth/browser, fresh replay/ACL restore/docs | 04–08 bilan birga |
| FA-09-10 | Alohida ruxsatli CI/backup/migration/backend/frontend/synthetic rollout va4-language closeout | 09; bu batchda yo‘q |

Minimal acceptance/test matritsasi — hozir faqat reja:

- Budget positive/zero/missing/duplicate terminal key, baseline/revision/reallocation, no auto overspend posting/block, signed reversal/negative net, precision va zero denominator.
- Posted vs draft, transfers/loan/capital/opening/ARAP/bank-match exclusion, unmapped mapping partial, immutable mapping version, no double counting va whole-filter totals/cursor pagination.
- Ikki tenant, native4 roles/own draft/self-checker deny, department text spoof/cross-department read, platform/JIT/AI deny, fresh/expired/revoked MFA/session/role/tenant, bank original existing ACL.
- Asia/Tashkent month/year boundary, first cutover/midmonth, partial coverage, future/current incomplete month, every original/effect/carry-forward period, FA-05 opening hole regression, FA-06 today-only/ARAP/bank guards saqlanishi.
- Close vs cash posting/reversal, invoice/allocation/unlink/void, CSV accept/match/unmatch, budget approval/mapping change; lock ordering/deadlock handling, stale preview, exactly-once retries, audit/snapshot/receipt fault rollback.
- Reopen/latest-period dependency, request-version scope, actual24h deadline, expiry locked/incomplete, revoked permission during window, no auto cascade/close, reclose v2 va v1 immutable/as-of evidence.
- Cash-only tenant bank N/A vs missing bank, all participating frozen/archived accounts, unpaid debt vs pending debt mutation, real-bank readiness vs synthetic reconciled status; no fabricated full close.
- UZ/EN/RU/JA desktop/mobile/dark/accessibility, labels/source/basis/period/completeness/status/next action, authorized drilldown, no UUID/private PII leaks, offline/reconnect/revocation/unknown result receipt.
- CI/unit/integration/typecheck/build/security/audit; fresh migrations, minimal grants/forced RLS, real local Auth/MFA/Edge/Chromium, ACL-preserving scratch restore. Production smoke faqat alohida owner ruxsati, synthetic fixtures bilan.

## 11. Joriy handoff

BP-D01…08, FA-09-01…10 va owner-authorized release yakunlandi. Owner production Moliya → Budjet va hisob davrlari UXni review qiladi. Real Xalq CSV/source/privacy/professional/cutover/checker va umumiy Finance A acceptance ochiq; real-mode bank close verified adaptergacha blok. FA-10 verified reports, FA-11 scoped UX, FA-12 acceptance va ERP B alohida keyingi scope. Yangi kod uchun alohida owner so‘rovi kerak.

## 12. Lokal implementation kontrakti

- Migration `20270101080000_finance_budget_periods.sql`;53 migratsiyali lokal replay.5 private forced-RLS jadval: `finance_bp_proposals`, `finance_bp_periods`, `finance_bp_snapshots`, `finance_bp_receipts`, `finance_bp_events`. Browser va service_role direct table CRUD yo‘q. Faqat service-role `finance_budget_command` RPC; har read/write/receipt/retry’da real Auth/DB session, active tenant/native role qayta tekshiriladi.
- HTTP `GET/POST /finance/budgets`; `GET /preview?month=YYYY-MM-01`, `GET /:id`, `GET /requests/:key`; `POST /:id/{edit,submit,withdraw,reject,approve}`. Native4 finance read/maker, faqat mustaqil leader/company_admin approve/reject. Approval fresh verified Auth+DB MFA≤300s, `sourceVerified=true`, expectedVersion va UUID idempotency key bilan. Owner-only draft edit; submitted mazmun overwrite yo‘q: withdraw/new proposal. Unknown natija receipt yoki aynan old key/payload retry; avtomatik yangi yozuv yo‘q.
- Taklif kindlari: setup, department, category, mapping, budget, close, reopen. Setup firstMonth real cutover oyiga mos; `mode=real|synthetic`, sourceRef/reason va mustaqil tasdiq. Synthetic mode UI’da alohida banner va closed snapshot’da explicit; u real-bank verification emas. Approved setup/dimension/mapping/budget/snapshot overwrite qilinmaydi.
- Stable finance-owned department/category IDs; unassigned department=null. Erkin text authorization yoki trusted classification emas. Mapping source expense originaliga explicit; operating/excluded, sourceRef/reason, `previousId`. Corrected classification yangi approved revision; actual original/reversal uchun faqat oxirgi approved mappingni oladi, eski revisionlar qoladi. Original oy va barcha linked reversal oylarining lock/scope’i tekshiriladi. Approved mapping/revision professional reviewed allowlist o‘rnini bosmaydi; inson source/classification uchun javobgar.
- Budget full replacement revision: previousId va1…200 unique terminal satr (departmentId/categoryId/decimal amount). Explicit0 mumkin; original baseline va current revision alohida. Stale concurrent revision409. Fakt server SQL projection, UZS fixed decimal, posted operating expense minus linked reversal; own effect month, negative net saqlanadi. Transfer/opening/income/ARAP invoice/allocation/bank match actualni ikki marta yozmaydi. Unknown mapping partial; UI complete remaining/usage ko‘rsatmaydi. AsOf/periodEnd/Tashkent/basis/calculation version bor. UI total va satr farqlari exact minor-unit bilan; `-0.01` minus belgisi saqlanadi. Limit advisory, payment blocking/carryover/reservation yo‘q.
- Close preview faqat tugagan oy, source/cutover/readiness, oldingi oy, tegishli pending va original/effect dependencies, tasnif, approved budget, cash/source/opening va barcha participating bank accountsni tekshiradi. Draftlarni resolve yoki explicit withdraw qilish kerak; delete/auto approve yo‘q. Approved unpaid/overdue AR/AP close’ni o‘zi bloklamaydi, snapshotga kiradi. Birinchi bo‘lakda har close uchun approved budget kerak, no-budget cutover exception qo‘shilmagan.
- Real bank adapter yo‘q: `mode=real` va participating bank account bo‘lsa `real_bank_format_unverified` blocker. Synthetic mode’da ham exact full-period coverage/reconciled/no differences talab. Cash-only bank N/A; cash review dalili close sourceRef va mustaqil sourceVerified orqali inson tomonidan tekshiriladi. Hujjat referensi asl hujjatni avtomatik tasdiqlamaydi.
- Submit close blocker-free holatdagina `close_requested` va legacy `finance_locked_periods` lockni atomik yozadi. Approval source fingerprints/current auth/MFA’ni qayta tekshiradi; snapshot+lock+receipt+audit bir transaction. Snapshot UZS budget/actual, opening/effects, unpaid/aging AR/AP, bank evidence status/digests, cutoff va knowledgeAsOf/policy versionni saqlaydi. Approved close detail live preview o‘rniga aynan o‘sha saqlangan snapshotni ko‘rsatadi.
- Reopen `snapshotId`, source/reason va explicit `actions`1…6 bilan: budget, mapping, transactions, arap, reconciliation, opening. Mustaqil fresh-MFA checker faqat latest tegishli yopilgan oyga24h beradi; oldingi v1 immutable. Window ichida ham faqat approved action scopes va existing domain rules; opening carry-forward/original/effect/bank coverage guardlari saqlanadi, FA-06 today-only kengaymaydi. Retry deadline’ni cho‘zmaydi. Expiry schedulerga bog‘liq emas: har write’da vaqt tekshiriladi, UI `reopen_expired_locked`. Yangi mustaqil request bilan renewal mumkin; automatic close yo‘q. Reclose yangi preflight va approval → v2 linked to v1; interrupted reclose cancel existing snapshot bor oyga expired/locked incomplete qaytaradi.
- FA-05…08 public RPC wrappers bir xil IAM→tenant lock tartibida guardlarni qo‘llaydi; existing receipts exact replays o‘z natijasini qaytaradi. Old private cores service/browser uchun executable emas. Initial balance o‘zgarishi barcha affected closed/carry-forward oylarni, allocation/unlink original datesni va CSV coverage hamma oylarini tekshiradi. Security revoke/readni financial lock to‘xtatmaydi.
- UZ/EN/RU/JA Finance tab: oy, synthetic banner, original/current budget, actual/completeness, remaining/overspend, department/category satrlari, proposal maker/checker ismlari, source-review/MFA, preflight blockers, scoped reopen/deadline va immutable close tarixi. Token/tenant remount va online/focus/15s authorized refetch; deny/offline/hidden private qiymatlarni tozalaydi. Department Head/HR/employee/auditor/platform/JIT/AI avtomatik grant olmaydi.

### Verifikatsiya va rollout

Yakuniy natijalar STATUS/eng yangi DEVLOGda; faqat lokal dalil. Reproducible tests: `node scripts/test-finance-budget.mjs <PGLITE_MODULE>`; backend `routes/finance-budget.test.ts` + `services/finance/budget.test.ts`; frontend BudgetWorkspace/budgetApi tests; pgTAP `finance_budget_periods.test.sql`; local-only real integration `node supabase/tests/integration/finance_budget_periods.test.mjs <LOCAL_SUPABASE_WORKDIR> <PLAYWRIGHT_MODULE>` (FINANCE_EVIDENCE_DIR va optional FINANCE_CHROMIUM_EXECUTABLE). Harness hosted Supabase URLni rad qiladi; synthetic Auth/membership tozalanadi, blocked tenantlarda immutable tarix saqlanadi.

Owner publication ruxsat berdi: protected backup → migration53 → compatible backend88 → main Git CD frontend → production43+artifact21 smoke bajarildi. Keyingi release ham alohida owner ruxsati va shu tartibni talab qiladi. Rollback’da approved finance/audit/snapshots o‘chirilmaydi yoki locklar ochilmaydi: UI accessni to‘xtatib, forward fix bilan invariantlar saqlanadi. Ushbu batch dependency/provider/Auth policy/Telegram yoki haqiqiy kompaniya moliyaviy ma’lumotlarini o‘zgartirmaydi.

Yakuniy lokal natijalar: PGlite56; backend360; frontend53files/319; frontend/backend full typecheck0; fresh53 migrations/15pgTAPfiles/488; ACL-preserving isolated restore488; real local Auth/MFA/Edge/Chromium40,8 locale/viewport variant va real maker/checker UI; build/security12/audit0high-critical/fmt/lint PASS. Dalillar `/tmp/ai-concierge-fa09-impl/` va sessiya CHECKPOINT. Haqiqiy bank acceptance yoki production restore/deploy da’vosi yo‘q.

Production release verification: PR28/source624daec → main4d792e9;53 migrations/bright-api88/Netlify6b37592b7c85bc50ab515de2, published2027-01-01T07:44:07.140Z. PR/main CI360+319 PASS. Production43 va artifact21 PASS; synthetic3 Auth/membership tozalandi,2 tenant blocked/history saqlandi, existing6 demo unchanged. Dalillar `/tmp/ai-concierge-fa09-release/`. Production restore mashqi da’vosi yo‘q.
