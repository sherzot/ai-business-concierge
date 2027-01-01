# FA-01 — Finance A scope’i va hisob siyosati loyihasi

## 2027-01-01 JST — FA-09 production release

BP-D01…08 va owner publication ruxsati bajarildi: PR28/main4d792e9, production53/bright-api88/Netlify6b37592b7c85bc50ab515de2, smoke43+artifact21 PASS. UZS payment budget, versionlangan mapping/budget va operational close/scoped24h reopen productionda; accrual umumiy hisob siyosati o‘zgarmaydi. Real Xalq/source/privacy/professional acceptance ochiq, synthetic proof real-bank readiness emas; ERP B/statutory closing alohida. STATUS/DEVLOG va [FA-09](FINANCE_A_BUDGET_PERIODS.md) joriy manba.

## 2027-01-01 JST — BP-D01…08 tasdiqlandi, FA-09 lokal

Owner oylik UZS operatsion to‘lov budjeti, posted operating expense minus linked reversals, versionlangan mustaqil fresh-MFA approvals, advisory overspend, source-dependent operational close va scoped24h reopenni tasdiqladi. Bu alohida cash/payment-budget basis; oldingi accrual + separate cash-flow siyosati saqlanadi. Synthetic proof real-bank/professional acceptance emas; real Xalq format/source/privacy gates ochiq. Lokal implementation/test/docs ruxsatli; push/deploy ruxsati yo‘q. [Joriy FA-09 kontrakti](FINANCE_A_BUDGET_PERIODS.md#12-lokal-implementation-kontrakti), joriy dalillar STATUS/DEVLOGda.

## 2027-01-01 JST — FA-08 production release

PR27 orqali synthetic-csv-v1/UZS bank reconciliation productionga chiqarildi: migration52, bright-api87, smoke49+artifact18 PASS. RC-D01…08/Xalq banki tanlovi saqlanadi; bu real bank eksporti, privacy-retention/professional/source/cutover/checker yoki to‘liq Finance A sign-off emas. Real CSV mapping/connector gate ochiq; [joriy FA-08](FINANCE_A_RECONCILIATION.md), STATUS/DEVLOG dalillari ustun.

## 2027-01-01 JST — FA-08 bank/import tanlovi

Owner RC-D01…08 va lokal implementationni tasdiqladi, birinchi bank sifatida Xalq bankini tanladi. UZS/file-only CSV, exact reviewed1:1, independent fresh MFA va no-auto-posting qoidalari tasdiqlangan. FA01-D-06 endi bank/scope jihatidan qisman tanlangan; haqiqiy sanitized export mapping, privacy/retention/source/professional/cutover/checker va external connector acceptance hali ochiq. Bank API/provider credentials tanlanmadi. Quyidagi eski Deferred/provider-unselected qaydlari ushbu tanlovdan oldingi tarixiy holatdir; joriy lokal dalil [FA-08](FINANCE_A_RECONCILIATION.md) va STATUSda. Bu professional FA-01 sign-off yoki production ruxsati emas.

## 2026-12-31 JST — Demo va yangi Moliya productionga chiqarildi

[PR22](https://github.com/sherzot/ai-business-concierge/pull/22) source e9c40ef7a040daf34747abe4e1189132e0908d38 → main3fa4f0aed6d4784a2eceead71b2d8f4bfacfe900. Ownerning demo ko‘rinishi/interfeys/push/deploy talabi bajarildi. Quyidagi dalillar oldingi UI rollout PENDING qaydini almashtiradi. Mavjud rahbar hisobi bilan sahifani yangilab, kompaniya menyusidan “DEMO — Biznes namunalari” yoki Moliya → “Demo kompaniyani ochish” tanlanadi; demo uchun yangi login shart emas.

Production CI277+308/browser20+API9+artifact14 PASS; backend83/migrations48 unchanged. [STATUS](STATUS.md). Owner real saytda demo bilan ishlaydi va keyingi aniq UX feedback beradi; keyin professional real-pilot acceptance. Demo ma’lumotlarini haqiqiy tenantga ko‘chirmaslik.

## 2026-12-31 JST — Ko‘rinadigan demo kompaniya va sodda Moliya ekrani

Owner rasmlar bilan demo ko‘rinmasligini va Finance tushunarsizligini ko‘rsatib,5 tadan namunani o‘z hisobida ko‘rish, interfeysni soddalashtirish, test/push/deployni tasdiqladi. Oldingi dataset faqat local-business-demo-v1 lokalida qolgan edi. Endi productionda alohida demo-business-visible-v1 / “DEMO — Biznes namunalari” ochildi. Rasmdagi Acme kompaniyasining yagona faol rahbar assignmenti tekshirilib, faqat shu mavjud hisobga demo leader membership qo‘shildi. Asl tenant/rol/ma’lumotlar o‘zgartirilmadi; yangi umumiy bypass yoki public-access policy yo‘q. Bu alohida owner-authorized synthetic production batch, oldingi local-only seed cheklovini barcha ma’lumotlar uchun bekor qilmaydi.

Ko‘rinadigan modullarda5 tadan hisob, employee_profile, task, Inbox, document va owner notification bor; qo‘shimcha5 web AI conversation/message. Besh synthetic Auth foydalanuvchi faqat demo tenantda, shu jumladan mustaqil maker/checker. Finance5 initial/5 effect,6 correction taklifi, ulardan1 pending: real Auth/API va yangi TOTP/MFA bilan yaratildi, immutable/audit chetlab o‘tilmadi. Ismlar va mavzular DEMO ekanini ko‘rsatadi. Global shablonlar, Telegram, billing/provider, salary/KPI yoki hali implement qilinmagan modullarga prod namuna qo‘shilmadi. Documents — matnli demo; soxta PDF/Storage fayli yoki ingest muvaffaqiyati deyilmaydi. Ownerga tegishli notificationni boshqa demo leader o‘qiy olmaydi. Provisioning database/unattributed audit bilan belgilandi, tekshirilmagan human actor sifatida ko‘rsatilmagan.

Finance hisoblar bilan ochiladi; estimator ikkinchi bo‘lim. Kichik sarlavha, ko‘rinadigan hisoblar soni, pending/faol/bekor holatlari, exact decimal format, hisob/summa/holat/keyingi-qadam qatorlari. Bitta hisob ochilganda “yaratildi → summa/manba → yuborildi → boshqa rahbar tasdiqladi”4 bosqichi va keyingi amal ko‘rinadi. Reversal nolga aylanmaydi, unknown/error/loading hisoblagichlari “—”. Demo banner barcha modullarda; Finance’da faqat mavjud demo assignmenti bor foydalanuvchiga bir bosishli o‘tish. Native tenant switch va token/tenant/role remount/clearing, mavjud API/MFA/idempotency/CAS saqlandi.

[STATUS](STATUS.md). Owner sahifani yangilaydi, kompaniya menyusidan “DEMO — Biznes namunalari”ni yoki Moliya’dagi demo tugmasini ochadi. Keyingi scope: real pilot acceptance; FX/transactions/ledger alohida.

## 2026-12-31 JST — Tuzatish/reversal productionda; lokal dataset yakunlandi

Owner ruxsati bajarildi: [PR21](https://github.com/sherzot/ai-business-concierge/pull/21), source155b950893540610ed6ffa33b48dd205ae391c2c → main d0539c04eb527b63e2f0448f29dc4ff107b28f81. Oldin bu oqim faqat lokalda edi, endi productionda. Quyidagi dalillar oldingi PENDING/local-only rollout qaydlarini almashtiradi; synthetic5-per-table dataset esa faqat lokalda qoldi.

Production48 migrations/bright-api83/Netlify6b358f1fb27f4bbfb790a901. PR21, CI308+273, production57+14 PASS. [STATUS](STATUS.md).

Owner production Hisoblar → freeze → correction/reversal → mustaqil MFA review oqimini ko‘rib chiqadi. Keyin haqiqiy pilot sana, dalil, checker shaxsi va professional acceptance. FX opening/transactions/import/ledger/payroll/full Auth+Storage DR alohida scope.

## 2026-12-31 JST — Tuzatish/reversal va barcha lokal biznes modullari uchun synthetic dataset

Owner lokal implement/test/docs va GitHub push/production deploy/smoke’ni tasdiqladi. Baseline main79c01ae; oldin openingni freeze/archive qilish bor, linked correction/reversal yo‘q edi. Endi muzlatilgan UZS hisobga manba reference’i va sabab bilan yangi correction yoki reversal taklifi yuboriladi. Alohida draft bosqichi yo‘q: yuborish submitted yaratadi. Maker qaytarib oladi; boshqa leader/company_admin rad etadi yoki yangi300s TOTP/AAL2 bilan sourceVerified=true tasdiqlaydi. Taklif muallifi ham, asl hisob yaratuvchisi ham o‘z yozuvini tasdiqlamaydi, hatto roli yoki sessioni o‘zgarsa ham.

Yangi private.finance_corrections va immutable finance_balance_effects, RLS+FORCE va to‘g‘ridan-to‘g‘ri browser/service DML taqiqi. Bitta pending taklif/hisob; version CAS, oldingi effect linki, tenant serialization, IAM/session guard, joriy ruxsat va MFA recheck, idempotency hamda metadata audit bir transactionda. Audit xatosi effect/proposal/account/receiptni rollback qiladi. Pending taklifda archive taqiqlangan. Asl opening/initial_balance/cutover o‘zgarmaydi. Correction oldingi amaldagi summani bekor qilganini va yangi summani saqlaydi, hisob active bo‘ladi. Reversal amount=null va status=reversed; hisob frozen qoladi, UI hech qachon buni tasdiqlangan0 deb ko‘rsatmaydi. Reversalni takrorlash taqiqlangan; yangi mustaqil correction orqali haqiqiy0 ham tasdiqlanishi mumkin. UI asl/effective qoldiq va oxirgi100 effectni ajratadi, 4 til va mavjud private-state clearing saqlangan. Bu opening tuzatishi, ledger/transaction reversal yoki joriy bank balansi emas.

Lokal-only scripts/seed-local-business.mjs: alohida local-business-demo-v1,5 synthetic Auth foydalanuvchi/rol va5 kompaniya;22 biznes jadvalining har birida5 yozuv. HR, task, Inbox, document/template/generated, notification, web AI conversation/message/feedback, knowledge, catalog/inert cancelled order, contact CRM, expired subscription/cancelled payment va Finance account/opening/initial/correction/effect. Billing bir tenantga bitta subscription chekloviga muvofiq5 kompaniyaga taqsimlangan; boshqa namunalar asosiy demo tenantda. Finance faqat haqiqiy lokal Auth/API/TOTP bilan, maker-checker/auditni chetlab o‘tmasdan yaratildi:3 correction va2 reversal. Qayta run bir xil id/key bilan dublikat yaratmaydi. API loopback va aniq Docker project labeli majburiy; remote/wrong-project guard2/2 PASS. Credential/MFA sir fayli faqat /tmp/0600, Git/docs/logda sir yo‘q. Seed avtomatik migration/deploy tarkibida bajarilmaydi. Telegram bot/webhook, haqiqiy provider, xavfsizlik/audit/usage telemetry va hali implement qilinmagan modullarga soxta natija yaratilmagan. Generated document namunalarida file yo‘q, download isboti deyilmaydi. Productionga ushbu dataset ko‘chirilmaydi.

[STATUS](STATUS.md). Release CI va production smoke natijalarini qayd etish; keyin owner UI review va haqiqiy pilot sana/manba/checker/professional acceptance. FX opening, transactions/import/ledger/payroll va full Auth/Storage DR alohida.

> Production release / 2026-12-30: Production47 migrations/bright-api82, native tenant/maker-checker/MFA, atomic audit/idempotency/private registr/freeze/archive; PR20/CI305+269, production44 role/Auth/MFA/browser +14 artifact PASS. To‘liq Finance A/transactions/FX/correction hali qolgan. R-026 **Partial — deployed accounts/UZS openings**. Keyingi aniq qadam: owner production Moliya → Hisoblar ekranini va ikki shaxsli approval oqimini review qiladi. Haqiqiy pilot cutover/source/checker shaxsi va professional review, linked correction/reversal alohida qoladi; real pilot qoldig‘i avtomatik kiritilmadi. Foreign opening/history FX/rounding, transactions/import/simulator/ledger/payroll bu releasega kirmaydi. Yangi implementation yoki real-data batch alohida scope bilan. [STATUS](STATUS.md). Earlier local/pending entries are historical; PR20 production evidence supersedes their deployment qualifiers.

> 2026-12-30 · FA-05 local v0.6: Owner qolgan AB-D05…08 tavsiyalarini tasdiqlab, hisoblar va UZS boshlang‘ich qoldiqlarini lokal implement/test/docs bilan bajarishni so‘radi. Baseline main@ae77c35; oldin8 qarordan4 tasi tasdiqlangan va productionda faqat estimator bor edi. Endi AB-D01…08 siyosatlari owner-approved (8/8), lokal coding ruxsati bor; push/deploy yo‘q. Bu FA-01dagi barcha20 qaror, haqiqiy cutover/source/reviewer yoki real-data go-live tasdiqlandi degani emas. R-026 **Partial — local accounts/UZS openings; deployed read-only estimator**. Keyingi birinchi action: owner lokal Hisoblar ekranini va ikki shaxsli approval oqimini ko‘rib chiqadi. Real pilot sanasi/manbalar/checker shaxsi va professional review, linked correction/reversal hamda backup/restore/fresh full replay go-live gate’lari qoladi. Foreign opening/historical CBU/FX rounding, bank import/simulator/transactions/ledger/payroll alohida. Production46 migrations/bright-api81 oldingi qayd bo‘yicha; bu batch remote holatni o‘zgartirmadi va qayta tekshirmadi. Alohida push/deploy ko‘rsatmasisiz lokalda qoladi. [Contract](FINANCE_A_ACCOUNTS_OPENING.md).

> Current v0.13 / 2026-12-30: Haqiqiy CBU va Finance UI productionda: bright-api81, PR19; backend285/frontend251; production46 role/Auth/browser +14 artifact +16 visual tekshiruv PASS. Faqat read-only estimator; posting/import/ledger hali yo‘q. R-026 **Partial — deployed read-only estimator**. To‘liq Finance A hali tugamagan. Bank importi, simulator, ledger/posting, real financial record saqlash, historical recognition, rounding va closing keyingi alohida scope. 15s visible-result reauthorization instant push revoke kafolati emas. Keyingi aniq qadam: owner production Finance ekranini review qiladi; undan keyin accounts/write/approval uchun acceptance va policy/audit/permission kontrakti tasdiqlanadi. Ushbu release uchun qo‘shimcha owner ruxsati kerak emas; keyingi write scope uchun kerak. [STATUS](STATUS.md). Owner-authorized production release supersedes earlier local-only publication restrictions for this estimator release; earlier policy entries remain historical.

> Historical v0.12 / 2026-12-30: Finance ekranida summa/5 valyuta, exact UZS estimate, source/rate/nominal/effective date/as-of/fetched time; UZS identity CBU talab qilmaydi. UZ/EN/RU/JA, mobile/light/dark va visible estimate disclosure. Token/user/tenant/rol almashganda keyed subtree reset; input change/visibility hidden/offline old outputni tozalaydi, abort/sequence kech javobni rad etadi. Visible natija15sdan keyin tozalanib reauthorize+recalculate qilinadi,12s client timeout; error/deny/provider outage natijani0ga aylantirmaydi. Bu instant push revocation kafolati emas. Cleanup mustaqil lokal SQL: finance-ui synthetic Auth users/tenants/memberships/documents/tasks/notifications/Realtime hints har biri0; immutable metadata audit saqlandi. Original owner15 path hash bilan saqlandi. Remote DB/Auth/env/secret o‘zgarmadi. Bank importi, simulator, ledger/posting, historical accounting-date mapping/rounding/closing va real financial record saqlash hali scope tashqarisida. R-026 Partial — local integrated estimator. Keyingi action: owner lokal Finance ekranini review; write/accounts/approval kabi keyingi batchning acceptance kontraktini belgilash. Publish uchun alohida ruxsat kerak. Earlier no-wiring/no-code records are historical for this authorized local estimator scope.


> Current v0.5 / 2026-12-30: Owner avval estimatorni rejalashtirishni, simulyatorni keyingi bosqichga qoldirishni tasdiqladi. Bu delivery tartibining tasdig‘i; implementation yoki Google/CBU provider tanlovi emas. UZS base/accounting/report, original-currency saqlash va UZS/USD/EUR/JPY/RUB ro‘yxati tasdiqlangan holda qoladi. D-02 FX source/date va tegishli review sabab qisman;18 Open +2 Partial/0 closed. Earlier delivery-order statements are historical; this update supersedes them.


> Current update v0.4 / 2026-12-30: Owner operatsiyalarni asl valyutada saqlashni, asosiy hisob va umumiy hisobotni UZSda yuritishni tasdiqladi. UZS/USD/EUR/JPY/RUB ro‘yxati saqlanadi. FX source/rate/date/revaluation/rounding hali ochiq; D-02 qisman tasdiqlangan,18 Open +2 Partial/0 closed. Google kursli estimator va what-if simulyator owner taklifi sifatida qayd etildi, implementatsiya yoki provider tanlovi tasdiqlanmadi. Taklif: estimator manba/as_of/stale bilan taxminiy; simulator ssenariysi posted yozuv, approved report yoki audit tarixini o‘zgartirmaydi. Google Finance aniqlik kafolatlamaydi va foydalanish cheklovlari bor; tijoriy integration huquqi/API/valyuta qamrovi tekshirilishi kerak. Earlier v0.3 base/report-pending statements below are historical; this update supersedes them.


Sana: 2026-12-30. Hujjat versiyasi: FA-01 v0.12. Holat: **Draft — owner va buxgalter review/tasdig‘i kutilmoqda**.

Owner bu batchda faqat hujjatlashtirishni tasdiqladi. Kod, SQL/schema, sozlamalar, secret, connector ulash, ma’lumot importi, push yoki deploy uchun ruxsat berilmadi. Hujjat tayyorligi hisob siyosati tasdiqlanganini yoki R-026 amalga oshirilganini anglatmaydi.

Manbalar: [Business OS design §2, §3, §4, §9–10](BUSINESS_OS_DESIGN.md), [ADR-003](adr/ADR-003-finance-erp.md), [SPEC](SPEC.md), [REQUIREMENTS: R-026/R-027/R-028/R-029](REQUIREMENTS.md), [audit/KPI kontrakti](AUDIT_KPI_CONTRACT.md), [STATUS](STATUS.md). Kanonik matn — ushbu o‘zbekcha hujjat; [English](English/FINANCE_A_POLICY.md), [Русский](Russian/FINANCE_A_POLICY.md), [日本語](日本語/FINANCE_A_POLICY.md) — bir xil qaror IDlari bilan lokalizatsiyalangan review xulosalari.

## 1. Joriy holat va maqsad

Repo baseline: main@0ed7441fb4686616d199e4e9fef4e43a4741aa03. R-026 Finance A — **Partial — local domain foundation**. services/finance/foundation.ts mavjud; API/UI/DB/live CBU/posting hali ulanmagan. Rahbar/buxgalter ish stollari mavjud, moliyaviy bloklar Rejada. Mavjud subscriptions/payments — SaaS obunasi to‘lovlari; tenantning ichki moliyasi uchun authoritative manba emas. Reporting’da monthlyRevenue unavailable; to‘liq moliyaviy model va tasdiqlangan recognition basis yo‘q. Ushbu batch yangi runtime/remote tekshiruvi emas; oldingi production dalili STATUSda.

Finance A maqsadi: tenantning kassa/bank hisobi, operatsiyalari, qarzdorligi va budjetini dalilli boshqarish; tanlangan tashqi accounting manbasi bilan tekshirish va ruxsatli hisobot berish. Platforma billing tushumi va tenant revenue alohida doira bo‘lib qoladi.

## 2. Scope va delivery chegarasi

| Doira | Finance A yakuniy acceptance’iga kiradi | Chegara / bog‘liqlik |
|---|---|---|
| Hisoblar | Kassa/bank, account currency, tasdiqlangan boshlang‘ich qoldiq | Accounting journal/GL bilan tenglashtirilmaydi |
| Operatsiyalar | Kirim/chiqim/transfer/refund, kontragent, kategoriya, bo‘lim, sanalar, reference, private evidence | Tasdiqlangan policy va posting oqimi kerak |
| AR/AP | Invoice, muddat, qisman settlement, ochiq qarz, aging, credit/refund | Invoice, cash receipt va revenue alohida tushunchalar |
| Nazorat | Mustaqil approval, idempotent posting, reversal/correction, period lock | Aniq vakolatlar va MFA kontrakti FA-02/G4da |
| Reconciliation | Statement/import, matching, unmatched/conflict navbati, audit, sync freshness | Tanlangan accounting connector va manba vakolati D-05/D-06da |
| Budjet va forecast | Budget–actual, source/basis/period, forecast assumptions va uncertainty | Forecast actual bilan aralashtirilmaydi |
| Hisobot | Cash, AR/AP, budget–actual; tasdiqlangan basis bo‘lsa revenue/cost/profit | Source/version/as_of, ACL drilldown, tasdiqlangan snapshot |
| Ish muhiti | Ruxsatli buxgalter/rahbar, bo‘lim budjeti; UZ/RU/EN/JA, mobil/dark holatlar | Har data/action serverda tekshiriladi |

Birinchi foydali implementation bo‘lagi kelajakda hisoblar + opening balances + nazoratli operatsiyalar bo‘lishi mumkin. Bu **partial Finance A**, to‘liq R-026 acceptance emas. CSV/manual pilot connector o‘rnini avtomatik bosmaydi; tanlangan accounting integratsiyasi va reconciliation tekshiruvi to‘liq gate’da qoladi. Employee expense request, auditor role va maxsus connectorlar alohida scope tanlovi; mavjud deb e’lon qilinmaydi.

**Finance A’dan tashqari:** ERP B chart of accounts, balanced general ledger, trial balance, statutory financial statements, payroll calculation/payslip, mamlakat soliq hisobi/deklaratsiyasi; bankdan haqiqiy pul jo‘natish yoki autonomous AI payment. Ular R-027 yoki alohida risk/go-live tasdig‘i bilan. Mavjud HR salary ma’lumoti Finance A’ga avtomatik import qilinmaydi. Tasdiqlangan tashqi payroll natijasiga kelajak reference alohida privacy kontraktini talab qiladi.

Stack o‘zgarmaydi: React/Vite → bright-api → Supabase. Bu hujjat DB jadvali, endpoint yoki yangi grantni yaratmaydi. Mavjud JIT avtomatik yangi finance resurslariga kengaymaydi.

## 3. Hisob siyosati kontrakti

Quyidagi tamoyillar oldingi tasdiqlangan targetdan olingan. Aniq hisob usuli, parametr va mas’ullar §4dagi ochiq qarorlardir. Bu mamlakatga xos accounting yoki soliq bo‘yicha tayyor normativ siyosat emas.

1. **Bitta haqiqat manbasi.** Har financial fact uchun origin, external/source ID, account va evidence aniq. Bitta hodisa bank, invoice, manual entry va connector orqali takror kelganda ikki marta post qilinmaydi. Bankdagi settlement dalili va accounting recognition manbasi alohida bo‘lishi mumkin; authority har obyekt bo‘yicha belgilanadi.
2. **Pul aniqligi.** Currency-aware fixed precision; binary float ishlatilmaydi. Aniq scale, rounding, FX rate source/time va conversion qoidasi D-02/D-09da. Turli valyutadagi qiymatlar conversion dalilisiz jamlanmaydi. Faqat UI ko‘rsatishdagi rounding authoritative qiymatni o‘zgartirmaydi.
3. **Sana va period.** Transaction/effective date, recognition date, provider/bank date va system recorded_at ma’nolari ajratiladi. Timezone, fiscal calendar va cutoff D-04da. Kech kelgan import va backdated correction yopiq davrni yashirin o‘zgartirmaydi.
4. **Cash va revenue.** Cash receipt revenue bilan bir xil emas; transfer, qarz yoki kapital tushumi avtomatik revenue emas. Cash outflow avtomatik expense emas. Recognition basis va advance/refund/fee/tax tasnifi D-03/D-08da buxgalter bilan belgilanadi. Tasdiqlanmaguncha profit/revenue KPI unavailable.
5. **Account balance.** Boshlang‘ich qoldiq + posted kirim − posted chiqim, tegishli transfer tomonlari bilan. Imported bank balance mustaqil solishtirish dalili; uni yana kirim qilib qo‘shish yo‘q. Opening balance sana/manbasi va historical import overlap qoidasi D-07da.
6. **Approval va posting.** Taklif oqimi draft → submitted → approved → posted → reconciliation. Invoice, settlement va importning o‘z lifecycle’i alohida aniqlanadi. Approval aniq versiyaga bog‘lanadi; mazmunli o‘zgarish qayta tasdiq talab qiladi. Mustaqil checker zarur bo‘lganda self-approval yo‘q; kichik jamoa uchun yashirin bypass yo‘q. Approval bankda pul o‘tganining dalili emas.
7. **Yaxlitlik.** Posting va tegishli balance effect/actor/audit atomik bo‘lishi kerak. Ikki tomonli transfer yarim yozilmaydi. Bir idempotency key va bir xil request qayta kelishi ikkinchi posting bermaydi; o‘sha key bilan boshqa mazmun conflict bo‘ladi. Race/retry/import dedup G4da batafsil loyihalanadi.
8. **Tuzatish va closing.** Posted record overwrite/delete bilan yo‘qotilmaydi; linked reversal/correction va sabab/audit bilan. Reversal originalni tarixdan olib tashlamaydi. Period close/reopen, authorized adjustment va xato opening balance tuzatish siyosati D-12da.
9. **AR/AP.** Invoice obligation, settlement allocation va cash movement alohida. Partial payment ochiq qarzni kamaytiradi; duplicate yoki ortiqcha allocation yopiladi yoki tasdiqlangan overpayment siyosatiga tushadi. Aging sanasi/bucketlari va credit/refund qoidasi D-13da.
10. **Hisobot va forecast.** Metric definition, source, currency/basis, period/timezone, calculation_version, as_of, completeness va last_sync aniq. Zero/missing/stale/estimated/verified farqlanadi. Tasdiqlangan snapshot keyingi import bilan jim o‘zgarmaydi; correction versiyasi bog‘lanadi. Gross/operating/net profit va forecast formulalari D-14/D-15da tasdiqlanadi.
11. **Maxfiylik.** Tenant/action/object/department/field scope majburiy. Platform admin doimiy finance read/write olmaydi. Attachment va export ham finance ACL bilan tekshiriladi. Realtime keng kanalda amount/bank detail/PII yubormaydi. AI faqat ruxsatli facts bilan draft/taklif beradi; mustaqil approver yoki funds operator emas.
12. **Audit va saqlash.** Tasdiqlangan inson aktori, action, scope, versiya va outcome posting bilan bog‘lanadi. Raw moliyaviy fayl, token va bank maxfiy ma’lumotlari logga yozilmaydi. Read/export auditi va transactional mutation audit ma’nolari ajratiladi. Retention muddati yoki tarixiy purge D-17 tasdig‘isiz belgilanmaydi.

## 4. Tasdiqlanishi kerak bo‘lgan qarorlar reyestri

Holat: **14 qaror Ochiq, D-01…D-05 Qisman tasdiqlangan, D-06 Deferred; to‘liq yopilgan qaror0**. Owner mamlakat va pilot turini tanladi; hisob standarti va professional reviewer hali ochiq. Owner D-02 uchun UZS, USD, EUR, JPY va RUB ro‘yxatini tanladi; asosiy hisob/report valyutasi va FX qoidalari hali ochiq. Tavsiya yoki sukut tasdiq o‘rnini bosmaydi.

| ID | Qaror va kerakli javob | Review/tasdiq mas’uli | Bloklaydigan natija |
|---|---|---|---|
| FA01-D-01 | **Qisman tasdiqlangan:** birinchi pilot — O‘zbekistondagi xizmat ko‘rsatish MChJ. Accounting framework va professional tekshiruvchi hali ochiq | Mamlakat/pilot turi: owner tasdig‘i bor; buxgalter/reviewer tasdig‘i kutilmoqda | Framework/reviewer tanlanmaguncha D-01 to‘liq yopilmaydi |
| FA01-D-02 | **Qisman tasdiqlangan:** UZS, USD, EUR, JPY (Yaponiya yeni), RUB (Rossiya rubli). Base/report currency, FX source/time/conversion hali ochiq | Valyutalar ro‘yxati: owner tasdig‘i bor; FX/accounting review kutilmoqda | Asosiy/report valyutasi va kurs qoidalarisiz D-02 to‘liq yopilmaydi |
| FA01-D-03 | Accrual + separate cash-flow: owner approved; detailed recognition/classification/accountant review pending | Buxgalter + owner | Recognition evidence/date and classifications pending; D-03 partial |
| FA01-D-04 | Calendar year Jan1–Dec31; monthly periods; Asia/Tashkent owner-approved; cutoff/recognition/late-import review pending | Buxgalter + owner | D-04 qisman; cutoff/late-import va buxgalter review pending |
| FA01-D-05 | Platform primary financial register; bank statements reconciliation evidence: owner-approved. Object mapping/sync/conflict reviewer pending | Owner + buxgalter | D-05 qisman; mapping/sync/conflict reviewer kutilmoqda |
| FA01-D-06 | Bank/provider/import integration deferred by owner; no format/provider selected | Owner + buxgalter; texnik feasibility review | Deferred — bank/import hozir kechiktirilgan |
| FA01-D-07 | Opening balance cutover sanasi, dalil va tasdiqlovchi; historical import oralig‘i, overlap va farqlarni hal qilish | Buxgalter + owner | Hisobni ishga tushirish va migration fixtures |
| FA01-D-08 | Account/category/cost-center/department catalog; counterparty va evidence minimumi; tax/fee classification chegarasi | Buxgalter + owner | Operatsiya klassifikatsiyasi; tax engine bu scope’da emas |
| FA01-D-09 | Currency scale/rounding, rounding bosqichi, FX aniqligi va qoldiq farqlarini hisobga olish | Buxgalter; texnik vakillik review | Monetary invariant va test natijalari |
| FA01-D-10 | Prepare/approve/post/close/reopen/export bo‘yicha shaxsiy vakolatlar, limitlar va delegation; mustaqil checker va kichik jamoa oqimi | Owner + buxgalter | FA-02 approval matritsasi; self-approval bypass yo‘q |
| FA01-D-11 | Qaysi finance actionlarga fresh MFA kerakligi; session/revoke/recovery tartibi va amaldagi G1 bilan mosligi | Owner + security mas’uli; buxgalter review | Privileged action acceptance; hozirgi MFA sozlamasi o‘zgarmaydi |
| FA01-D-12 | Close/reopen/adjustment va backdate vakolati, sabab/evidence, davrga ta’sir va reversal siyosati | Buxgalter + owner | Posted correction va period lock |
| FA01-D-13 | AR/AP due date, aging bucket/as-of, partial/overpayment allocation, credit/refund va valyuta qoidalari | Buxgalter + owner | Qarzdorlik va reconciliation misollari |
| FA01-D-14 | Budget owner/dimensions, actual basis/FX/period, forecast assumptions/version va uncertainty ko‘rinishi | Owner + buxgalter | Budget–actual/forecast acceptance |
| FA01-D-15 | Cash/revenue/cost/gross/operating/net profit ta’rifi, source/period/currency, snapshot/correction va export statusi | Buxgalter + owner | FA-10 verified metric catalog |
| FA01-D-16 | Finance field/attachment/export privacy, bo‘lim ko‘rinishi, data residency/saqlash talabi va qonuniy review mas’uli | Owner + buxgalter; zarur mutaxassis review | FA-02 field ACL va private evidence kontrakti |
| FA01-D-17 | Audit/evidence retention muddati va asoslari, deletion/legal hold istisnolari, audit read/export vakolati va actor/outcome kontrakti | Owner + buxgalter + security/zarur mutaxassis | Posting audit va saqlash acceptance; historical purge ruxsati emas |
| FA01-D-18 | Finance support uchun JIT kerakmi; explicit resource/field/read scope, mustaqil approver, TTL va emergency review | Owner + security mas’uli; buxgalter review | Alohida finance support dizayni; qarorgacha default access yo‘q |
| FA01-D-19 | Import dedup key scope, reconciliation matching/tolerance, ambiguous match review, replay va xato qayta ishlash siyosati | Buxgalter + owner; texnik review | FA-08 reconciliation fixtures; tolerance soni hozir tanlanmaydi |
| FA01-D-20 | Pilotning aniq scope’i, acceptance dataset/expected totals, data owner, restore talabi, sign-off va alohida go-live mezoni | Owner + buxgalter; engineering/security dalillari | G2/G4 va keyingi rollout gate |

Qaror har biri uchun alohida yoziladi; umumiy «hammasi yaxshi» texnik yoki moliyaviy tanlovni aniqlamaydi. Mamlakat/soliq/retention bo‘yicha tasdiq zarur mutaxassis review’iga bog‘liq, bu hujjat ularning qoidalarini taxmin qilmaydi.

## 4.1. D-01 — owner tanlovi qaydi

- Record: FA01-D-01/owner-01; qayd sanasi2026-12-30, policy draft v0.2. Bu scope tanlovining qaydi; operatsion effective/cutover sana hali belgilanmagan.
- Tanlangan mamlakat: **O‘zbekiston**. Pilot turi: **xizmat ko‘rsatish MChJ**, birinchi pilot bitta yuridik shaxs doirasida.
- Tasdiq manbasi: ownerning joriy suhbatdagi aniq javobi: «Ha, birinchi pilotni O‘zbekistondagi xizmat ko‘rsatish MChJ bilan boshlaymiz.»
- Rationale: birinchi pilot doirasini aniq mamlakat va kompaniya turi bilan cheklash; buxgalter bilan tekshiriladigan misollarga kontekst berish. Bu tanlov boshqa mamlakatlarning qo‘llab-quvvatlanishini tasdiqlamaydi.
- Tanlanmagan: real kompaniya nomi/rekvizitlari, aniq accounting framework, professional buxgalter/reviewer va uning tasdiq referensi. Soliq rejimi yoki imtiyozlar taxmin qilinmaydi.
- Holat: **Qisman tasdiqlangan**. To‘liq hisob siyosati, D-02 valyuta, D-03 basis va implementation/go-live tasdig‘i berilmagan.
- O‘zgarish tarixi: v0.1da20 qaror ochiq edi; v0.2da faqat ushbu owner tanlovi qayd etildi. Oldingi drafting dalillari DEVLOGda saqlanadi.

## 4.2. D-02 — owner valyuta tanlovi qaydi

- Record: FA01-D-02/owner-01; qayd sanasi2026-12-30, policy draft v0.3.
- Owner tanlagan qo‘llab-quvvatlanadigan valyutalar: **UZS — O‘zbekiston so‘mi; USD — AQSh dollari; EUR — yevro; JPY — Yaponiya yeni; RUB — Rossiya rubli**.
- Tasdiq manbasi: joriy suhbatdagi owner javobi: «UZS, USD, EUR, Yapon YEN, Rassiya RUBL». JPY/RUB standart texnik kodlar sifatida yozildi; yangi valyuta qo‘shilmadi.
- Ro‘yxat multi-currency talabini belgilaydi. Har bir valyutada real hisob yoki operatsiya allaqachon mavjudligi tasdiqlangan emas; actual accounts va source mapping keyin aniqlanadi.
- **Ochiq:** base/accounting currency; consolidated report currency; accountlar uchun currency mapping; FX source, rate turi/sanasi, conversion/revaluation siyosati va D-09 precision/rounding. Kurs, soliq talabi yoki buxgalter tasdig‘i avtomatik tanlanmaydi.
- Tavsiya, tasdiq emas: O‘zbekiston pilotining asosiy hisobi va umumiy hisobotini UZSda, foreign amountlarni asl valyutada ham saqlash; conversion va rate dalili bilan UZS ekvivalentini alohida ko‘rsatish. UZS, USD, EUR, JPY, RUB miqdorlari kurs dalilisiz jamlanmaydi.
- Holat: **Qisman tasdiqlangan**. Keyingi action — ownerdan base/report UZS bo‘lishini aniqlashtirish; keyin FX savollari va buxgalter review’i. D-03ga o‘tish D-02 ochiq bandlarini avtomatik yopmaydi.
- Version history: v0.2da faqat variantlar bor edi; v0.3da ownerning besh valyuta tanlovi qayd etildi. Oldingi drafting/D-01 tasdiq tarixi saqlanadi; kodlash/import/push/deploy ruxsati emas.

## 5. Qarorni qayd etish va sign-off

Har D-ID uchun to‘ldiriladigan maydonlar: tanlangan javob; rationale; alternative/rejected variant; aniq qo‘llanish doirasi; effective date/policy version; bog‘liq D-ID va fixture ID; owner tasdiq referensi/sanasi; buxgalter yoki tegishli reviewer tasdiq referensi/sanasi; holat (Ochiq/Taklif/Tasdiqlangan/Rad etilgan). D-01 mamlakat/pilot turi §4.1da, D-02 besh valyuta ro‘yxati §4.2da owner javobi sifatida qayd etilgan; boshqa javoblar va tegishli professional approval referenslari **belgilanmagan**. Shaxsiy moliyaviy fayl yoki credential ushbu reyestrga qo‘yilmaydi.

| Sign-off | Holat | Talab |
|---|---|---|
| FA-01 hujjat loyihasi | Tayyor — review uchun | Scope, tamoyil, ochiq qaror va keyingi gate yozilgan |
| Hisob siyosati va Finance A scope tasdig‘i | Kutilmoqda | D-01…D-20 javobi va tegishli owner/buxgalter/reviewer dalillari |
| G2 accounting misollari | Kutilmoqda | Buxgalter tekshirgan synthetic dataset va expected totals |
| FA-02/G4 detailed design | Keyingi, alohida scope | Qarorlar asosida permission/API/DB/audit/test kontrakti |
| Kodlash / real import / production | Ruxsat yo‘q | Tegishli alohida owner instruction; review tasdig‘i deploy ruxsati emas |

FA-01 policy gate barcha 20 qaror tegishli tasdiq bilan yopilganda qabul qilinadi. Qo‘llanmaydigan band uchun «N/A» ham sabab, scope va tegishli tasdiq bilan yoziladi; ochiq TBD yashirin defaultga aylantirilmaydi. Early partial design faqat aniq qayd qilingan cheklovlar bilan review qilinishi mumkin; ochiq qarorlar bloklayotgan implementation/go-live boshlanmaydi.

Keyingi o‘zgarish policy versiyasini yangilaydi; mavjud approved/post/snapshotga orqadan yashirin tatbiq qilinmaydi. Oldingi approval va izohlar tarix sifatida saqlanadi. D-05/D-06 o‘zgarsa source-authority va reconciliation misollari qayta tekshiriladi.

## 6. Buxgalter tekshiradigan acceptance misollari

Quyidagilar **reja**, bajarilgan test yoki tasdiqlangan hisob natijasi emas. Summalar, currencies, sanalar va expected totals D-qarorlardan keyin synthetic datasetda to‘ldiriladi.

| ID | Misol | Tasdiqlanishi kerak bo‘lgan natija |
|---|---|---|
| FA01-T-01 | Ikki o‘z hisobimiz orasidagi transfer | Ikkala tomon mos, double income yo‘q; FX bo‘lsa alohida policy |
| FA01-T-02 | Loan/capital receipt | Cash va recognition tasnifi alohida, avtomatik sales revenue emas |
| FA01-T-03 | Invoice va partial settlement, keyin credit/refund | Ochiq AR/AP, cash va revenue tasdiqlangan basis bo‘yicha, double posting yo‘q |
| FA01-T-04 | Bir hodisa manual + connector + bank statement orqali | Bitta economic effect, origin link va reconciliation dalili saqlanadi |
| FA01-T-05 | Opening balance va overlap historical import | Cutover tekshiruvi, boshlang‘ich qoldiq qayta qo‘shilmaydi |
| FA01-T-06 | Chet valyuta/rounding; multi-currency bo‘lmasa explicit unsupported | Approved FX/precision; manbasiz currency jamlanmaydi |
| FA01-T-07 | Kech kelgan yozuv, yopiq davr va reversal | Eski approved snapshot jim o‘zgarmaydi; correction izi bor |
| FA01-T-08 | Concurrent posting/retry va audit outage | Ikkinchi posting yoki auditdan uzilgan mutation yo‘q |
| FA01-T-09 | O‘zini approve qilish, foreign tenant, revoked rol, platform operator | Vakolatsiz mutation/read/export rad; MFA/JIT bo‘yicha tasdiqlangan scope |
| FA01-T-10 | Source yo‘q/stale, haqiqiy zero va forecast | Alohida holatlar; unavailable yoki estimate verified actual deb ko‘rsatilmaydi |

## 7. Qaramliklar va keyingi tartib

FA-01 qarorlari → FA-02 permission/maker-checker → FA-03 model/API → FA-04 atomic posting/audit → FA-05 accounts/opening → FA-06 transactions → FA-07 AR/AP → FA-08 reconciliation/connector → FA-09 budget/period → FA-10 verified reports → FA-11 role UX → FA-12 acceptance/rollout. Test va UI tegishli implementation bo‘lagi bilan birga yetkaziladi; faqat oxirida tekshirish yo‘q. Bu ketma-ketlik coding ruxsati emas.

Birinchi keyingi action: D-02 base/report valyutasi va FX ochiq bandlarini owner/buxgalter bilan ko‘rib chiqish; D-01 framework/reviewer ochiq qolganini saqlash. Keyin owner va buxgalter D-03…D-07 bo‘yicha basis/source/cutover javoblarini beradi; so‘ng D-08…D-20 nazorat va acceptance qarorlarini yopadi. Bitta accounting provider yoki mamlakat avtomatik tanlanmaydi. FA-02ga handoff — tasdiqlangan javoblar, qolgan blockerlar va synthetic misollar ro‘yxati. Qolgan G1 legacy mapping/recovery/retention vazifalari yo‘qolmaydi; finance posting actor/audit va privileged accessga ta’sir qiladiganlari G4/go-live uchun majburiy bog‘liqlik.

## 8. Ushbu batch verifikatsiyasi va checkpoint

Faqat docs review, lokal link/decision-ID/language synchronization va git diff tekshiruvi. Application test/build/DB/remote smoke bu batchda bajarilmaydi, yangi runtime sertifikatsiyasi yo‘q. R-026 Planned saqlanadi. FA-01 drafting bajarilgan, policy approval ochiq. Kod/config/schema/secret va user-owned diagramma/nusxalar o‘zgarmaydi. Push/deploy yo‘q. Joriy handoff va tekshiruv sonlari [STATUS](STATUS.md) / eng yangi [DEVLOG](DEVLOG.md)da.

## D-02 owner-02 / v0.4

Owner operatsiyalarni asl valyutada saqlashni, asosiy hisob va umumiy hisobotni UZSda yuritishni tasdiqladi. UZS/USD/EUR/JPY/RUB ro‘yxati saqlanadi. FX source/rate/date/revaluation/rounding hali ochiq; D-02 qisman tasdiqlangan,18 Open +2 Partial/0 closed. Google kursli estimator va what-if simulyator owner taklifi sifatida qayd etildi, implementatsiya yoki provider tanlovi tasdiqlanmadi. Taklif: estimator manba/as_of/stale bilan taxminiy; simulator ssenariysi posted yozuv, approved report yoki audit tarixini o‘zgartirmaydi. Google Finance aniqlik kafolatlamaydi va foydalanish cheklovlari bor; tijoriy integration huquqi/API/valyuta qamrovi tekshirilishi kerak.

Source review: [Google Finance disclaimer](https://www.google.com/googlefinance/disclaimer/), [GOOGLEFINANCE usage restrictions](https://support.google.com/docs/answer/3093281?hl=en). No rates fetched or stored; no integration implemented.

## D-02 owner-03 / v0.5

Owner avval estimatorni rejalashtirishni, simulyatorni keyingi bosqichga qoldirishni tasdiqladi. Bu delivery tartibining tasdig‘i; implementation yoki Google/CBU provider tanlovi emas. UZS base/accounting/report, original-currency saqlash va UZS/USD/EUR/JPY/RUB ro‘yxati tasdiqlangan holda qoladi. D-02 FX source/date va tegishli review sabab qisman;18 Open +2 Partial/0 closed.

Keyingi review taklifi: Markaziy bank (CBU) rasmiy API manbasi; hisobdagi UZS ekvivalenti uchun buxgalter bilan tasdiqlanadigan operatsiya/recognition sanasida amal qiluvchi kurs, estimator uchun eng so‘nggi amal qiluvchi e’lon qilingan kurs. Kurs sanasi, nominali, source va fetched_at alohida saqlanadi; manba yo‘q bo‘lsa unavailable/stale, soxta real-time yoki jim Google fallback yo‘q. Bankning haqiqiy konvertatsiya kursi/komissiyasi alohida dalil. Bu variantlar hali owner/buxgalter tomonidan tasdiqlanmagan.

Reference: [CBU official API documentation](https://cbu.uz/uz/arkhiv-kursov-valyut/veb-masteram/). Documentation reviewed; no rate feed integration, historical accounting validation or currency-coverage acceptance executed.

## D-02 owner-04 / v0.6

Owner CBUni hisob va estimator uchun kurs manbasi sifatida aniq tanladi. UZS base/accounting/report va UZS/USD/EUR/JPY/RUB, estimator avval/simulyator keyin saqlanadi. Provider tanlovi tasdiqlandi; kurs sanasi/effective-date/timezone, missing-day/outage, rate turi, revaluation va D-09 rounding hali ochiq. D-02 qisman,18 Open +2 Partial/0 closed; R-026 Planned. Google source tanlanmagan, avtomatik fallback yo‘q.

Navbat — sana siyosati review: hisob uchun tasdiqlangan operatsiya/recognition sanasida amal qiluvchi CBU kursi (buxgalter review); estimator uchun eng so‘nggi e’lon qilingan, hozir amal qiluvchi kurs. Future effective rate erta ishlatilmaydi. Requested date, CBU Date, fetched_at va Nominal ajratiladi. Dam olish kunida faqat haqiqatan amal qiluvchi oldingi kurs; taxminiy kun qoidasi yo‘q. Provider uzilishi normal non-publication bilan tenglashtirilmaydi; historical rate tasdiqlanmasa posting bloklash va estimator stale/unavailable taklifi. Bu sana/failure qoidalari hali tasdiqlanmagan.

[CBU effective Date and Nominal reference](https://cbu.uz/uz/arkhiv-kursov-valyut/veb-masteram/). Documentation review only; no rates imported, no API integration or accounting-rule certification.

## D-02 owner-05 / v0.7

Owner tasdiqladi: hisobdagi UZS ekvivalenti — tegishli hisobga olish sanasida amal qiluvchi CBU kursi; estimator — eng so‘nggi e’lon qilingan, hozir amal qiluvchi CBU kursi; dam olish kuni faqat amal qilishi tasdiqlangan oldingi kurs; historical kursni tekshirib bo‘lmasa posting to‘xtaydi, estimator stale/unavailable. Eski posted qiymat joriy kurs bilan jim o‘zgarmaydi. CBU Date, requested date, fetched_at va nominal alohida.

Aniq recognition sana mappingi operatsiya turiga qarab buxgalter bilan tekshiriladi; timezone/calendar D-04, revaluation va precision/rounding D-09 hamda tegishli policy review hali ochiq. D-02 partial saqlanadi:18 Open +2 Partial/0 closed. D-01 framework/reviewer kutilmoqda, R-026 Planned. Keyingi: D-03 cash vs accrual tanlovi. Taklif — accrual daromad/xarajat hisobi va alohida cash-flow ko‘rinishi; bu ikki raqobatdagi hisob siyosati yoki owner tasdig‘i emas.

Approval reference: owner explicit current-chat confirmation of the proposed rate-date policy, recorded2026-12-30. This is policy scope approval, not code/import/deploy authorization.

## D-03 owner-01 / v0.8

Owner hisoblash usuli (accrual) va alohida cash-flow ko‘rinishini aniq tasdiqladi. Bu yagona recognition basis va alohida pul harakati hisoboti; cash/accrual orasida foydani o‘zgartiruvchi almashtirish emas. Daromad ishlab topilgan, xarajat yuzaga kelgan davrga tegishli bo‘ladi; tushum/to‘lov va qarzdorlik alohida kuzatiladi.

D-03 Qisman tasdiqlangan: advance/fee/refund/loan/capital tasnifi, xizmat bo‘yicha recognition evidence/date va gross/operating/net ta’riflari buxgalter review’ida qoladi. D-01/D-02 ochiq follow-up saqlanadi;17 Open +3 Partial/0 closed. R-026 Planned. D-04 taklif (hali tasdiq emas): kalendar yil1-yanvar…31-dekabr; oylik period, chorak/yillik agregatlar; Asia/Tashkent; davr start inclusive/end exclusive, keyingi oy00:00 chegarasi. UTC system timestamp va local accounting date alohida. Kech import yopiq davrni jim o‘zgartirmaydi; close/reopen qoidasi D-12da.

Approval: explicit current-chat owner confirmation, recorded2026-12-30. No accounting framework, statutory compliance, detailed tax rule, implementation or publication approval inferred.

## D-04 owner-01 / v0.9

Owner hisob yilini1-yanvar–31-dekabr, asosiy hisob davrlarini kalendar oylar va vaqt mintaqasini Asia/Tashkent sifatida tanladi. Tasdiq hisob davri/timezone scope’iga tegishli; rasmiy framework yoki recognition/late-import qoidalari tasdiqlandi deb olinmaydi.

D-04 qisman tasdiqlangan: effective/recognition/cutoff date mappingi, late import va closing/reopen vakolatlari buxgalter review’i/D-12da qoladi. End-exclusive keyingi oy00:00 va UTC system timestamp/local accounting date ajratilishi detailed-design taklifi, alohida tasdiq kutiladi.16 Open +4 Partial/0 closed; R-026 Planned. Navbat D-05 — account/transaction/invoice/settlement/balance bo‘yicha authority, sync yo‘nalishi va conflict mas’ulini tanlash. Platforma registri, bank dalili va tashqi accounting bir hodisani qayta post qilmasligi kerak.

Approval reference: owner explicit current-chat selection, recorded2026-12-30. No implementation, import, push or deploy authorization.

## D-05 owner-01 / v0.10

Owner platformamiz asosiy moliyaviy registr bo‘lishini, bank ko‘chirmalari bilan solishtirishni tasdiqladi. Tasdiqlangan platforma yozuvi moliyaviy registr authority’si; ko‘chirma real bank harakati va reconciliation dalili. Ko‘chirma registrni jim almashtirmaydi va bitta hodisa qayta post qilinmaydi.

D-05 qisman: obyekt/field bo‘yicha mapping, import/sync yo‘nalishi, opening balances, settlement linking va conflict reviewer vakolatlari hali tasdiqlanishi kerak. Farqlarni review navbatiga chiqarish, silent overwrite yo‘qligi — detailed-design taklifi; approver shaxsi avtomatik tanlanmaydi.15 Open +5 Partial/0 closed; R-026 Planned. Navbat D-06: birinchi bank/provider, real statement formati va minimal read-only import scope. Tavsiya — bank qo‘llasa CSV/XLSX file upload bilan pilot reconciliation; bank API va accounting connector alohida keyingi scope. Bu format/provider tanlovi yoki R-026 integratsiya acceptance tugallanganini anglatmaydi.

Approval reference: explicit owner current-chat instruction, recorded2026-12-30. Scope/policy choice only; no code/import/commit/push/deploy authorization.

## Local development batch / v0.11

Owner D-06dagi bank/import murakkabligini hozircha keyinga qoldirib, D-01…D-05 tanlovlari asosida developmentga o‘tishni so‘radi. Bu lokal poydevor bo‘lagi uchun coding ruxsati; oldingi no-code qaydlari ushbu scope uchun tarixiy. Barcha20 policy band yopilishi bu cheklangan modul uchun shart qilinmaydi; actual posting/real-data/go-live uchun tegishli ochiq qarorlar gate bo‘lib qoladi. D-06 Deferred, D-01…D-05 Partial;14 Open+5 Partial+1 Deferred/0 closed. Bank reconciliation targeti bekor qilinmadi.

VERIFIED implementation: services/finance/foundation.ts — frozen pilot sozlamalari (UZS/USD/EUR/JPY/RUB, UZS base/report, accrual+separate cash-flow, calendar-year/monthly/Asia-Tashkent, CBU, platform register), qat’iy currency va decimal-string validatorlar. estimateUzs BigInt orqali amount×rate/nominalni aniq hisoblaydi; source/effective date/fetched_at/nominal dalilini saqlaydi va estimated qaytaradi.128-belgili input bound currency rounding siyosati emas. Non-terminating decimal ROUNDING_POLICY_REQUIRED; float/scientific notation, unsupported currency, missing/wrong source, future effective rate, invalid date/rate/nominal rad etiladi. Oldingi rate uchun caller explicit applicability dalili talab qilinadi; bu flag authorization yoki live CBU verifikatsiyasi emas.

Chegara: yangi modul HTTP/DB/Auth/Storage/Realtime/frontendga ulanmagan, CBU feed chaqirilmagan; estimator faqat kiritilgan synthetic/validated rate evidence bilan pure funksiya. Static pilot config barcha tenantga avtomatik policy/grant emas. Posting/snapshot/revenue yo‘q; live estimator, UI, tenant-scoped API va CBU adapter keyingi implementation. R-026 Partial — local domain foundation, moliyaviy mahsulot acceptance emas. Recognition, monetary rounding, rate applicability/freshness va privileged-write audit uchun keyingi kontraktlar kerak.

Keyingi action: read-only estimator uchun tenant/API permission va CBU adapter applicability/freshness/error kontraktini belgilab, keyin Finance UIga ulash; bank importi, simulyator, posting va real financial data uchun alohida scope. Push/deploy ruxsati yo‘q.

VERIFIED local Deno2.1.14: targeted finance12/12; full CI backend list263/263; lint/fmt2 files PASS; full server/index.ts + bright-api/index.ts + finance typecheck0. CI workflow now includes finance tests/quality paths. No new remote CI/build/deploy/browser/DB/CBU acceptance; frontend unchanged. Synthetic rates only, not market quotations. Evidence: /tmp/ai-concierge-finance-foundation-20261230/{tests-final,backend-tests,lint-final,fmt-final,types-final}.log. Initial fetch-time review added impossible-date and millisecond regression coverage before final263/263.

## Local integrated estimator / v0.12

Owner estimatorni haqiqiy CBU, lokal Finance UI, tenant/rol ruxsatlari, test va docs bilan ulashni tasdiqladi; push/deploy yo‘q. Baseline main@0ed7441 va oldingi FA-01/domain o‘zgarishlari saqlandi. Oldin faqat pure domain foundation bor edi; yangi endpoint/UI yo‘q edi.

POST /finance/estimate joriy native Auth subject/session, native_session_active va DB membership/active tenant/platform exclusionni tekshiradi. Faqat leader/company_admin/accounting/accountant; HR/employee/department_head/manager/platform/unknown deny. Tenant header faol membership bilan tekshiriladi, user/role/rate/date bodydan olinmaydi. Strict amount/currency JSON body1024 byte/3s; no-store, server trace bilan metadata-only audit fail-closed; auditda amount/body yo‘q. CBU kutishidan keyin Auth/session/tenant/rol yana tekshiriladi. ACCOUNTANT aliasiga faqat finance permission qo‘shildi; boshqa yangi grant yoki RLS/migration yo‘q.

CBU adapter fixed HTTPS host/date/currency path, redirect:error,8s full fetch/body timeout,32KiB response bound, JSON/currency/rate/nominal/effective-date tekshiruvi. Sana server Asia/Tashkent. Date-specific response bilan prior effective rate qabul qilinadi, future rate rad; bu historical accounting/revaluation sertifikatsiyasi emas. Faqat public rate evidence currency/date bo‘yicha60s cache, ko‘pi bilan8 entry; private amount/tenant/result cache yo‘q, failure yoki Google fallback yo‘q. Latest means latest observed within this60s bound; fetched_at/effective date alohida.

Finance ekranida summa/5 valyuta, exact UZS estimate, source/rate/nominal/effective date/as-of/fetched time; UZS identity CBU talab qilmaydi. UZ/EN/RU/JA, mobile/light/dark va visible estimate disclosure. Token/user/tenant/rol almashganda keyed subtree reset; input change/visibility hidden/offline old outputni tozalaydi, abort/sequence kech javobni rad etadi. Visible natija15sdan keyin tozalanib reauthorize+recalculate qilinadi,12s client timeout; error/deny/provider outage natijani0ga aylantirmaydi. Bu instant push revocation kafolati emas.

VERIFIED lokal: backend285/285 (oldingi263 +6 CBU +16 HTTP), frontend42 files/251/251 (29 yangi), full server/bright-api va frontend typecheck0; new backend lint/fmt6 files PASS. Build Vite6.4.3 PASS, index-DQpWZKqc.js/index-gPo5NzZX.css; security12 files PASS, deploy-env14/14, production dependency audit0 high/critical. Haqiqiy isolated local Auth/Edge/PostgreSQL/Chromium+public CBU:7 native identity bo‘yicha39 check, platform2 rol6/6; jami9 rolning tegishli45 checklari PASS. Leader5 currency real UI, foreign tenant4role deny, actual role revoke403 va15s refreshda output clear, audit/session boundaries unitda. Alohida5 locale/theme/mobile variant16/16 PASS, runtime errors0/overflow0; dark input text fix screenshot bilan ko‘rildi. Bular production smoke emas.

Cleanup mustaqil lokal SQL: finance-ui synthetic Auth users/tenants/memberships/documents/tasks/notifications/Realtime hints har biri0; immutable metadata audit saqlandi. Original owner15 path hash bilan saqlandi. Remote DB/Auth/env/secret o‘zgarmadi. Bank importi, simulator, ledger/posting, historical accounting-date mapping/rounding/closing va real financial record saqlash hali scope tashqarisida. R-026 Partial — local integrated estimator. Keyingi action: owner lokal Finance ekranini review; write/accounts/approval kabi keyingi batchning acceptance kontraktini belgilash. Publish uchun alohida ruxsat kerak.
