# Finance A — olinadigan va to‘lanadigan qarzlar

## Joriy production holati — v0.4 / 2027-01-01 JST

[PR26](https://github.com/sherzot/ai-business-concierge/pull/26): source f995e848dd59a9d76ba95cf2067b45ee1dc7cfae → main c7997633b845a0348edbf06a3938f5a736f2e9c1. Production51 migrations; bright-api86 ACTIVE, verify_jwt=false, source SHA256 2d230058c5f9a2862ff5bc640eb9b4dc0ec666e69af7a8384b49c94810d39920. Netlify 6b3724eb0211cbf468ab7d34 ready, published 2027-01-01T04:01:12.064Z, 27s. Assets /assets/index-Df_a_G9m.js / /assets/index-cim_7erK.css.

Owner push/deploy/smoke ruxsati bajarildi. Production smoke79/79 va public/artifact16/16 PASS;4 til desktop/mobile, independent fresh MFA, partial AR/AP, no duplicate cash, unlink, active-link reversal guard va race200/409 tekshirildi. Synthetic Auth/memberships tozalangan, blocked tenantlarda immutable tarix saqlangan. Mavjud demo o‘zgarmagan; AR/AP demo avtomatik seed qilinmagan. CI335/298/PGlite68/types0/build/security PASS. R-026 partial va professional pilot/source/cutover/checker gate ochiq. Quyidagi v0.3 lokal kontraktning texnik qoidalari productionga ham tegishli; “push/deploy yo‘q” jumlalari o‘sha tarixiy lokal delivery holatini anglatadi. To‘liq dalillar STATUS/DEVLOGda.

## Joriy lokal kontrakt — v0.3 / 2027-01-01 JST

AP-D01…08 owner tomonidan tasdiqlangan va lokalda amalga oshirilgan. Quyidagi v0.1 — tarixiy taklif; joriy tekshirilgan holat ushbu bo‘lim va STATUS/DEVLOGda. Push/deploy bajarilmagan. Lokal migration51: `20261231154821_finance_ar_ap.sql`.

### Foydalanuvchi oqimi va vakolatlar

1. Moliya → **Qarzlar va to‘lovlar**: olinadigan qarzlar (AR), to‘lanadigan qarzlar (AP), to‘lovlar, kontragentlar, takliflar.
2. Native finance rollari mavjud tenant chegarasida ishlaydi; creator faqat o‘z draftini tahrirlaydi, yuboradi yoki qaytarib oladi. Platforma roli finance write huquqini bermaydi.
3. Boshqa leader/company_admin manba, sana, summa va trade purpose’ni tekshiradi, evidence belgisini qo‘yadi va oxirgi300 soniyada Auth/DB tasdiqlagan MFA bilan tasdiqlaydi. Creator/submitter o‘z ishini tasdiqlay olmaydi. Rad etish mustaqil checkerga ruxsat, non-posting bo‘lgani uchun MFA talab etilmaydi.
4. Taklif turlari: `party`, `party-update`, `party-archive`, `invoice`, `void`, `binding`, `allocation`, `unlink`. Holatlar: draft/submitted/rejected/withdrawn/approved. Approved effect overwrite yoki delete qilinmaydi.
5. Avval kontragent, so‘ng AR/AP invoice; mavjud posted income/expense uchun reviewed binding, so‘ng invoice–payment allocation. Transfer/reversal payment sifatida ishlatilmaydi. Yangi ham, eski ham posted cash alohida reviewed binding oladi; FA-06 yozuvi o‘zgartirilmaydi.
6. Har allocation bir invoice va bir paymentni bog‘laydi; bir nechta mustaqil taklif orqali many-to-many. Qisman/full to‘lov, ochiq qarz va payment available server hisobida; ortiqcha pul unallocated qoladi. Bir faol juftlik duplicate bo‘la olmaydi.
7. Xato allocation uchun full `unlink` mustaqil tasdiqlanadi: qarzning ochiq summasi va payment available qaytadi, pul qoldig‘i o‘zgarmaydi. Cash reversal oldidan barcha faol allocationlar yechilishi shart. Invoice void faol yoki draft/submitted allocation borida bloklanadi; replacement uchun yangi haqiqiy reference kerak.
8. Kontragent nomi independent-approved update orqali o‘zgaradi; approved type/reference birinchi scope’da immutable. Ochiq qarz, faol allocation yoki bog‘liq pending proposal bo‘lsa archive/rebinding bloklanadi. Freeze/archive’dan keyin ham haqiqiy eski posted cashga non-cash bog‘lash mavjud qoidalarga muvofiq mumkin.

### Hisoblash, sanalar va xavfsizlik

- Faqat UZS, musbat canonical fixed decimal,12 butun/2 kasr. Invoice, binding, allocation va unlink **pul harakatini qayta yaratmaydi**. Cash faqat FA-06da posted bo‘ladi.
- AR → income / `trade_receipt`, AP → expense / `trade_payment`, bir tenant va stable party. Known loan/capital/advance/internal kategoriyalar rad etiladi. Erkin matnning o‘zi trade purpose’ni isbotlamaydi: checker asl hujjatni tekshirishi zarur.
- Recording/effect sanasi bugun Asia/Tashkent; invoice documentDate tenant cutover…today, dueDate≥documentDate. Locked period va original invoice/unlink period guard. Kelajak asOf rad etiladi, tarixiy asOf’da mutation o‘chiq.
- Due today overdue emas;1–30/31–60/61–90/91+ aging, EOD effective-date as-of. Summary paginationdan mustaqil, barcha filtered yozuvlar bo‘yicha. Bu P&L/tax/ledger emas.
- UUID canonicalization dependency tekshiruvlaridan oldin amalga oshiriladi. Finance tenant va IAM locking: allocation/reversal, overpayment/rebinding va archive races serializatsiyalangan. Approvaldan keyin ham joriy session/rol/MFA va kun o‘zgarmagani qayta tekshiriladi.
- API faqat bright-api orqali; public service-only RPC, fixed search_path,11 private forced-RLS jadval, browser/service direct CRUD revoke. Atomic effect+audit+version+receipt; rollback va replay current authorization bilan. Idempotency payload/actor/tenant/actionga bog‘liq.
- UI rol/tenant/token o‘zgarganda remount, offline/hidden/error’da private holatni tozalash, stale-response guard,15s/focus/reconnect revalidation. Unknown outcome faqat receipt tekshirish yoki aynan bir key bilan explicit retry; avtomatik mutation retry yo‘q.

### API va ko‘rinishlar

`/v1/finance/arap`: GET/POST `proposals`; GET `proposals/:id`; POST `proposals/:id/{edit,submit,withdraw,reject,approve}`; GET `requests/:key`, `parties`, `obligations`, `payments`. Read cursor50; detail history/latest invoice links100 va `linksMore`, qolgan tarix paged proposalsda saqlanadi. Actor ism-familiyasi tenant participant projectiondan; raw UUID yorliq emas. Source reference va immutable identity alohida. API body8192byte/3s, strict tenant/asOf/field validation; log va xatolar sanitizatsiyalangan.

Manba fayllari: `supabase/functions/server/{routes/finance-arap.ts,services/finance/arap.ts}`; `frontend/src/features/finance/{api/arapApi.ts,pages/ArapWorkspace.tsx}`; migration yuqorida. Testlar: `scripts/test-finance-arap.mjs`, `supabase/tests/database/finance_arap.test.sql`, `supabase/tests/integration/finance_accounts.test.mjs` va frontend/backend testlari. CI yangilangan.

### Yakuniy lokal dalillar va qolgan ishlar

PGlite68/68; backend335 (329+6), targeted12; full frontend49files/298, final affected9files/76; typecheck0/0; fresh51 migrations va13files/420 pgTAP; ACL-preserving scratch restore420. Real local Auth/MFA/Edge/Chromium final138, focused reversal/allocation race88; oldingi147 dalili saqlangan (takroriy testlar qo‘shilmaydi). Build/security12, audit0 high/critical. Dalillar `/tmp/ai-concierge-fa07/`. Bu production backup/restore yoki production readiness emas. Eski public.vector/chunk/Browserslist warninglari qolgan.

Keyingi: owner lokal UX review, real pilot professional/source/cutover/checker tasdig‘i. FX/import/bank execution/official EHF/VAT/ledger, write-off/netting/partial reversal keyingi scope. R-026 partial; production FA-07 hali chiqarilmagan. Hozirgi ruxsat faqat lokal implementation/test/docs uchun.

## AP-D01…08 — owner tasdig‘i / v0.2

Owner joriy suhbatda AP-D01…08 tavsiyalarini to‘liq tasdiqladi va lokal implementation/test/docsga ruxsat berdi. Scope: UZS manual AR/AP; stable tenant counterparty va reviewed payment binding;4 finance rol, own maker/independent leader-company_admin checker, fresh MFA≤300s; invoice/allocation pulni qayta yozmaydi; partial/full many-to-many limits, unallocated overpayment; today record/allocation va pilot cutover…today invoice date, due/aging/as-of/period guard; full unlink, allocation-aware FA-06 reversal/void/party guards; reference-only evidence va historical posted paymentga non-cash link freeze/archive’dan keyin ham mumkin. Bu real pilot professional/source/cutover/checker va FA-01ning qolgan siyosatlarini avtomatik yopmaydi. Push/deploy taqiqlangan. Quyidagi v0.1 takliflar tasdiqlangan scope’ning tarixiy asosidir; joriy implementation dalili STATUS/DEVLOGda.


FA-07 v0.1 · 2027-01-01 JST. **Owner so‘ragan lokal reja; yangi siyosatlar taklif, implementation ruxsati emas.** Kod, SQL, konfiguratsiya, DB, push yoki deploy o‘zgarmaydi. FA-06 uchun TX-D01…08 tasdig‘i FA-07 qarorlarini avtomatik tasdiqlamaydi.

Manbalar: [policy va FA01-D-13](FINANCE_A_POLICY.md), [target §2](BUSINESS_OS_DESIGN.md), [ADR-003](adr/ADR-003-finance-erp.md), [FA-06 kontrakt](FINANCE_A_TRANSACTIONS.md), [STATUS](STATUS.md), [ruxsat/audit chegaralari](ARCHITECTURE.md). Baseline main163cf3f. Mavjud FA-06: UZS pul harakati registri, independent MFA posting, full reversal va opening guard. AR/AP invoice/allocation registri, stable counterparty ID, aging va payment-link reversal guard hali yo‘q. Production qayta tekshirilmadi; oldingi deployment dalili STATUSda.

## 1. Maqsad va birinchi bo‘lak chegarasi

- AR (olinadigan qarz): mijoz qancha to‘lashi kerak. AP (to‘lanadigan qarz): kompaniya yetkazib beruvchiga qancha to‘lashi kerak.
- Taklif: xizmat ko‘rsatish pilotiga mos, qo‘lda kiritiladigan UZS majburiyat hujjati (invoice/reference), kelishilgan to‘lov muddati va mavjud posted kirim/chiqimga qisman yoki to‘liq bog‘lash. Hisobdagi pul bilan ochiq qarz ajratiladi.
- Invoice tasdig‘i kassa/bank qoldig‘ini o‘zgartirmaydi. Allocation (qarz–to‘lov bog‘lanishi) ham yangi kirim/chiqim yaratmaydi. Pul faqat FA-06 transaction postingida bir marta o‘zgaradi.
- Approved invoice avtomatik buxgalteriya revenue/expense yoki rasmiy elektron hisob-faktura emas. Accrual recognition/evidence, tax va rasmiy hujjat qoidalari professional reviewda qoladi. Birinchi bo‘lakda gross hujjat summasi saqlanadi, VAT/tax avtomatik hisoblanmaydi.
- FX/currency conversion, bank/payment execution, avtomatik matching/import, tarixiy qarz importi, oldindan to‘lovni avtomatik qarzga aylantirish, credit note/write-off/refund/partial reversal, qarama-qarshi qarzlarni netting, payroll, tashqi EHF va ledger keyingi scope. Bular uchun “to‘landi”ni qo‘lda belgilash bypassi yo‘q.

## 2. Obyekt va majburiy ma’lumotlar

| Obyekt | Taklif etilgan minimum | Invariant |
|---|---|---|
| Counterparty | Tenant-owned stable ID, display name, customer/supplier/both, active/archive | Ism tengligi identity yoki payment match emas; tarixiy reference saqlanadi |
| Obligation / invoice | Tenant/id, AR yoki AP, counterpartyId, internal/document reference, hujjat sanasi, recording date, due date, UZS final amount, source reference, description, optional department/cost-center, policy version | Summa musbat fixed decimal,2 kasr/12 butun raqam; currency UZS; hujjat dalili majburiy |
| Revision/approval | Creator/editor/submitter/checker, timestamps, expectedVersion, immutable approved snapshot | Summaga/kontragentga tahrir eski approvalni bekor qiladi; posted hujjat overwrite/delete qilinmaydi |
| Allocation proposal | Invoice ID, posted transaction ID, amount, evidence reference, creator/version, status, date | Bitta taklif bir invoice va bir transactionni bog‘laydi; transfer/reversal yozuvi payment emas |
| Allocation effect / reversal | Original proposal/effect ID, approved actor/time, signed amount, operation date, trace/receipt | Faol ajratilgan summa manfiy emas; full unlink yangi mustaqil approved effect bilan |
| History/report | Append-only events/snapshots, source/version/as-of | Raw note/amount/PII umumiy audit metadata yoki logga ko‘chirilmaydi |

Hujjat dedup taklifi: (tenant, AR/AP side, counterpartyId, normalized document reference); normalized qoidasi trim + case-sensitive, jim transliteration/case-fold yo‘q. Void/archive tarixiy identityni bo‘shatmaydi. Internal unique ID va tashqi document reference alohida. Invoice reference va cash transaction sourceRef turli hodisalarni anglatadi: bir invoicega bir nechta to‘lov bo‘lsa har cash postingning o‘z manbasi/reference’i bo‘ladi. FA-06 global sourceRef uniqueness qoidasi yashirin yumshatilmaydi.

Evidence birinchi bo‘lakda nazorat qilinadigan reference/izoh. Reference tashqi hujjat haqiqiyligini o‘zi isbotlamaydi; checker asl dalilni tekshiradi. File upload/export keyin private Storage ACL va retention bilan. TIN, bank rekvizitlari va salary ma’lumotlari oddiy izohga joylanmaydi.

## 3. Ruxsatlar — yangi taklif

Har so‘rov active Auth/session + native tenant membership + role/action + resource/ownership + state/version tekshiradi. Browser → apiClient → bright-api → private registr. Invoice, counterparty, allocation va transaction tenantlari bir xil; faqat UUIDni bilish ruxsat bermaydi. Current-tenant actor ismlari, missing-name fallback, UUID immutable auditda.

| Rol | Ko‘rish | Tayyorlash | Tasdiqlash | Bekor qilish / unlink |
|---|---|---|---|---|
| accounting/accountant | O‘z tenantidagi finance AR/AP | O‘z draft/revision, submit/withdraw; counterparty va allocation proposal | Yo‘q | Sabab/evidence bilan taklif |
| leader/company_admin | O‘z tenantidagi finance AR/AP | Maker bo‘lishi mumkin, boshqa checker shart | O‘z yozuvini emas; barcha summalarda fresh MFA | Mustaqil checker+MFA bilan |
| manager/HR/employee | Birinchi bo‘lakda yo‘q | Yo‘q | Yo‘q | Yo‘q |
| Super/Sub Admin | Platforma roli bilan yo‘q | Yo‘q | Yo‘q | Yo‘q |
| AI/jobs | Alohida authority yo‘q; ruxsatli actor uchun taklif | Avtomatik yozish/approval yo‘q | Yo‘q | Yo‘q |

Department metadata access grant bermaydi. Export/bulk, manager bo‘lim ko‘rinishi, JIT finance read/write, delegation va payment execution alohida scope. Mavjud JIT AR/AP uchun avtomatik yoqilmaydi. Same actor boshqa rol/sessiya bilan maker-checkerni chetlab o‘tolmaydi. Counterparty identity yaratish/tahrirlash ham auditlanadi; birinchi bo‘lakda uning ta’sirli o‘zgarishlari mustaqil tasdiqqa qo‘yilishi tavsiya.

Proposed permissions: finance.obligation.read/prepare/submit/approve/void.prepare/void.approve; finance.allocation.prepare/approve/reverse.prepare/reverse.approve; finance.counterparty.prepare/approve. Nomlar detailed designda yakunlanadi; hozir amaldagi grantlar emas.

## 4. Tasdiqlash va holatlar

### Invoice / majburiyat

- Lifecycle: draft → submitted → approved; rejected/withdrawn revision orqali qayta tayyorlanadi. Approval oldidan amount/counterparty/due date/source/version tekshiriladi.
- Creator, oxirgi moliyaviy editor va submitter checker bo‘la olmaydi. Accountni tarixda yaratgan shaxs avtomatik invoice maker hisoblanmaydi. Independent checker yo‘q — submitted qoladi.
- Tavsiya: approval hamda financially meaningful counterparty approval/void uchun AAL2 va so‘nggi300s TOTP + sourceVerified; draft/read/submit uchun active session. Server role/session/factorni joriy holatda qayta tekshiradi.
- Approval obligation effektini, snapshot/audit/receiptni bitta DB transactionida yozadi; pul effecti yaratmaydi. Duplicate request boshqa obligation yoki effect yaratmaydi.
- Settlement holati lifecycle’dan alohida hisoblanadi: unpaid (0 allocation), partially_paid, paid. Ochiq summa bor va due_date < as_of bo‘lsa overdue flag; due bugun bo‘lsa hali overdue emas. Draft/rejected/voided invoice agingga kirmaydi.
- Approved hujjatni oddiy edit/delete qilish yo‘q. Birinchi bo‘lak taklifi: faqat allocation yo‘q bo‘lsa reason/evidence + independent MFA bilan full void; keyin yangi manba hujjati/reference’i bor corrected invoice original bilan bog‘lanadi. Bir xil reference bilan qayta yaratish yo‘q; bir xil hujjat raqamini saqlagan reissue/revision uchun alohida design kerak. To‘langan hujjatda avval allocation unlink qilinadi. Void pulni qaytarmaydi. Credit/write-off/full accounting correction alohida.

### Allocation / to‘lovni bog‘lash

- Buxgalter posted payment va approved invoice’ni tanlab, summa/manba bilan taklif yuboradi. Taklif bosqichida qarz o‘zgarmaydi.
- Boshqa rahbar kontragent, yo‘nalish, summa, dalil va to‘lov qoldig‘ini tekshiradi; fresh MFA bilan tasdiqlaydi. Cash transaction oldin approved bo‘lsa ham yangi allocation mustaqil approvalni talab qiladi.
- Allocation lifecycle: draft → submitted → approved; rejected/withdrawn takliflar tarixda qoladi. Tasdiq va effect/audit/idempotency atomik. Bitta taklifda bitta pair; keyinchalik bir payment ko‘p invoice’ga, bir invoice ko‘p paymentga bir nechta tasdiqlangan pair orqali bog‘lanishi mumkin. Bulk atomic batch bu bo‘lakda yo‘q.
- Faol allocationni tahrirlash/o‘chirish yo‘q. Full unlink proposal → independent fresh-MFA approval → bog‘langan qarama-qarshi allocation effect. Partial unlink kerak bo‘lsa oldingi pair to‘liq bekor qilinib, to‘g‘ri summa yangi pair bilan tasdiqlanadi. Cash o‘zgarmaydi.

## 5. Qarz–to‘lov bog‘lashning qat’iy qoidalari

1. AR faqat unreversed posted **income** bilan, AP faqat unreversed posted **expense** bilan bog‘lanadi. Transfer, reversal, draft/submitted payment, qarz hujjatining o‘zi, negative va zero summa payment sifatida qabul qilinmaydi. Ineligible loan/capital/internal cash classification invoice settlement deb o‘z-o‘zidan olinmaydi.
2. Currency va tenant bir xil. Stable counterparty identity teng va checker tomonidan tasdiqlangan bo‘lishi kerak. Bitta shaxs customer/supplier bo‘lsa ham AR va AP o‘zaro net qilinmaydi.
3. Invoice open = approved amount − net approved allocations. Payment available = original posted cash amount − net approved allocations. Har ikkalasi ≥0; proposal amount ≤ invoice open va ≤ payment available. Float yoki tolerance bilan ortiqcha bog‘lash yo‘q.
4. Cash payment invoice’dan katta bo‘lishi mumkin: masalan payment1 200 000, invoice1 000 000. Faqat1 000 000 bog‘lanadi;200 000 **bog‘lanmagan pul** sifatida qoladi. Tasdiqlangan cashni orqadan rad qilish, salbiy invoice yoki avtomatik refund/advance yaratish yo‘q. Avans siyosati alohida.
5. Taklif qilingan, hali approved bo‘lmagan allocation pul/qarzni band qilmaydi. Parallel checkerlar bir available summani ikki marta ishlatmasligi uchun approve’da lock+sum qayta hisoblanadi; yutqazgan so‘rov conflict oladi. Draftda ko‘ringan available kafolat emas.
6. Allocation approval cash amount/effects/account registerBalance’ni o‘zgartirmaydi; mavjud payment IDni reference qiladi. Shu paymentni yangi transaction sifatida qayta yaratish taqiqlanadi. Amount/name/date yaqinligi bo‘yicha avtomatik match yo‘q.
7. Unlink invoice open va payment available’ni qaytaradi, cashni emas. Invoice paid → partially_paid/unpaid bo‘lishi mumkin; overdue original due_date/as-of bo‘yicha qayta hisoblanadi.
8. Faol allocations bor cash transactionning FA-06 reversalini **bloklash** tavsiya. Avval barcha tegishli full unlinklar independent MFA bilan tasdiqlanadi, keyin original cash reversal alohida FA-06 approvaldan o‘tadi. Transfer/reversal allaqachon payment-eligible emas. Reverse/unlink/approve poygalarida bir lock boundary va final invariant ishlaydi; yashirin auto-unlink yo‘q.
9. Account freeze/arxiv cashning tarixiy posted dalilini o‘chirmaydi. Tavsiya: mavjud unreversed posted paymentni allocation qilishga accountning keyingi freeze/archive holati o‘zi to‘sqinlik qilmaydi; yangi pul posting/reversal esa mavjud FA-06 active-account/period talablariga bo‘ysunadi. Bu faqat non-cash link uchun yangi qaror.
10. Invoice void yoki counterparty arxivlash active/pending allocationni chetlab o‘tmaydi. Tavsiya: draft/submitted yoki active allocation bo‘lsa invoice void deny; counterparty arxivida qo‘shimcha approved open invoice yoki submitted invoice borligi ham deny; pending avval withdraw/reject, active avval approved unlink. Referential links va audit saqlanadi.

## 6. Mavjud FA-06 bilan integratsiya bo‘shliqlari

- Hozir counterparty free-text label. Stable identity yo‘q: bir xil nom bilan matching xavfli. Taklif: yangi transactionlarda tenant-owned counterpartyId; eski posted transactionlar overwrite qilinmaydi, alohida immutable **payment-party binding** proposal/effect bilan identity tekshiriladi. Binding ham independent fresh-MFA approval; creator/editor/submitter/binding maker checklisti saqlanadi. Nomi mosligi yetarli emas. Binding bo‘lmasa paymentni allocation qilish yopiq.
- Bindingni mavjud approved allocations borida boshqa partyga almashtirish yo‘q. Avval unlink; so‘ng alohida reviewed rebinding. Eski cash amount/source/posted approval o‘zgarmaydi. Bu migration yangi financial approvalni eski yozuvga avtomatik bermaydi.
- Hozir cash reversal allocationlarni bilmaydi. New table paydo bo‘lishidan oldin DB guard/locking, actor receipt replays va current-state tekshiruvlari FA-06 bilan bitta kontraktga keltiriladi. Guard yo‘q paytda AR/AP real-data go-live yopiq.
- Existing opening guard saqlanadi. Invoice/allocationdan pul uchun ikkinchi private effect yaratish yoki mavjud cash postingni qayta hisoblash yo‘q.
- Hozir period guard private, close/reopen UI yo‘q. AR/AP oldingi sana, closed-period obligation/unlink va correction siyosati alohida tasdiqlanishi kerak; period lockni chetlab o‘tish yo‘q.
- Mavjud transaction UI faqat UZS/today-only. FA-07ning hujjat/due sanalari bu qoida yoki tarixiy cash kiritishni avtomatik kengaytirmaydi. Bank reconciliation holati hali yo‘q; invoice paid va bank-reconciled alohida tushunchalar.

## 7. Sana, aging va hisobot taklifi

- Record/approval/allocation sanasi bugungi Asia/Tashkent, UTC event timestamp alohida. Invoice source document date alohida: pilot cutoverdan oldingi qarzlar alohida migration; future issue date deny, due_date≥document_date. Future due date normal, avtomatik to‘lov rejalashtirish emas.
- Tavsiya: birinchi bo‘lakda invoice document date pilot cutover…today oralig‘ida, lekin record/financial effect today; historical as-of’da approvaldan avval qarz paydo bo‘lmaydi. Bu professional recognition/backdate tasdig‘i emas. Actual obligation date/basis reviewer bilan kelishiladi.
- Aging taklifi: not_due (due≥as_of), overdue1–30,31–60,61–90,91+ kun; faqat approved open>0. Olinadigan va to‘lanadigan qarzlar alohida, net qilib yashirilmaydi. Toplam initialda UZS; FX unavailable.
- As-of projection approval/allocation/unlink/voidning effective date va immutable sequence’idan hisoblanadi; hozirgi paid holatini tarixiy sana hisobotiga ko‘chirish yo‘q. Invoice issue date va event-effective date alohida ko‘rsatiladi.
- Minimal UI: Olinadigan / To‘lanadigan / To‘lovlarni bog‘lash; invoice list/detail, total/allocated/open/due/overdue, counterparty, manba, maker/checker, approval steps, linked cash va available qismi. Unallocated payment alohida. Empty/error/unknown “—”; missing debt data nol deb chiqarilmaydi.4 til, mobil/keyboard, state clear/reconnect/revoke va explicit unknown-outcome receipt/retry.
- KPI faqat approved manbalar va as-of bilan; qarzlar jadvali P&L yoki cash forecast emas. Reminder/external email/SMS jo‘natish bu scope’da avtomatik yoqilmaydi.

## 8. Tasdiqlanishi kerak bo‘lgan qarorlar

| ID | Tavsiya etilgan variant | Tegishli gate |
|---|---|---|
| AP-D01 | Manual UZS AR/AP obligations + partial/full linking; FX/credit/refund/write-off/import keyin | Owner+buxgalter; FA01-D-01/03/13 |
| AP-D02 | Stable tenant counterparty ID; yangi cash optional identity, eski posted cash uchun reviewed immutable binding | Owner+buxgalter; D-05/08/16, migration/FA-06 compatibility |
| AP-D03 |4 finance rol read/maker, o‘z drafti; independent leader/company_admin checker; barcha muhim approval/binding/void/unlink fresh MFA≤300s | Owner/security; D-10/11/18 |
| AP-D04 | Invoice tasdig‘i qarz effektini yaratadi, pulni emas; own lifecycle va computed unpaid/partial/paid/overdue; posted immutable | Owner+buxgalter; D-03/05/13 |
| AP-D05 | Same tenant/UZS/stable party, AR-income/AP-expense; bir pair/taklif, aggregate limits, many-to-many ketma-ket pairlar, ortiqcha qism unallocated | Owner+buxgalter; D-09/13/19 |
| AP-D06 | Record/allocation today, invoice document date cutover…today, due≥document date; aging1–30/31–60/61–90/91+, versioned as-of, closed period deny | Owner+buxgalter; D-04/07/12/13 |
| AP-D07 | Full approved unlink; allocations bor cash reversal/party change/void blocked; avtomatik unlink/refund yo‘q; approved invoice void faqat links yo‘q bo‘lsa | Owner+buxgalter/security; D-12/13, FA-06 guard |
| AP-D08 | Reference-only evidence, counterparty/master-data review, department grant emas; non-cash link historical posted paymentga freeze/archive’dan keyin ham mumkin; professional pilot/sign-off | Owner+buxgalter/security; D-01/16/17/20 |

**8 ta qaror ochiq.** Bu hujjat ularni tasdiqlamaydi, FA01-D-13 yoki qolgan20 siyosatni avtomatik yopmaydi. Codingdan oldin tanlangan variantlar, qolgan real-data blockerlar va mas’ullar qayd etiladi. Mamlakat/tax/accounting framework/retention defaulti taxmin qilinmaydi.

## 9. Bajarish tartibi va aniq ishlar

| ID | Ish | Chiqish mezoni / bog‘liqlik |
|---|---|---|
| FA-07-01 | AP-D01…08 sign-off va scope | Tanlovlar/real-data blockerlar qayd etilgan, alohida implementation ruxsati |
| FA-07-02 | Domain/state/permission/API kontrakti | Cash vs obligation/allocation, date/as-of, independent actors, idempotency/errors/locking/evidence; 01 |
| FA-07-03 | Counterparty va payment-party binding dizayni | Tenant identity, approved references, eski posted cashga overwrite yo‘q, compatibility/dedup fixtures; 02 |
| FA-07-04 | Private obligations/revisions/approval/effect/audit schema | Forced RLS/minimal grants, fresh replay, rollback/fix-forward va backup/restore acceptance; 02–03 |
| FA-07-05 | Invoice prepare/review/void | MFA, immutable source, lifecycle vs settlement, versions/receipts/audit atomic; 04 |
| FA-07-06 | Allocation prepare/review va many-to-many limits | Cash/invoice existingbalance locks, no double posting, concurrency/fault rollback; 03–05 |
| FA-07-07 | Full unlink va FA-06 reversal/binding guards | Allocation vs cash reversal race; pending/active link rules; old client/API compatible, no silent cascade; 06 |
| FA-07-08 | Aging/as-of va4 til UI | AR/AP/unallocated/balances/source/steps, no profit claim, responsive/private-state/error handling; 05–07 bilan birga |
| FA-07-09 | Acceptance/test/docs va pilot gate | Quyidagi matritsa, real local Auth/MFA/Edge/browser, fresh replay/ACL restore, professional review; 04–08 bilan birga |
| FA-07-10 | Alohida ruxsat bilan rollout | CI → migrations/compatible FA-06 guard → backend → UI → isolated smoke →4-language closeout; 09. Bu batchda yo‘q |

Proposed API families: /v1/finance/counterparties, /obligations, /allocations va linked binding/unlink/void commands. Exact URL/body/status contract02da; ular hozir mavjud endpoint emas. Separate human post/payment execution authority yo‘q. Existing errors401/403/404/409/422 bilan mosligi detailed designda tekshiriladi.

## 10. Acceptance va synthetic misollar

1. AR invoice1 000 000 approved: qarz1 000 000, cash o‘zgarmaydi. Posted income400 000ni approved link: open600 000, payment available0; cash faqat oldingi FA-06 kirimida400 000ga o‘zgargan.
2. AP invoice800 000, posted expense300 000: approved linkdan keyin open500 000, cash ikkinchi marta kamaymaydi.
3. Payment1 200 000 → invoice1 000 000: link1 000 000, unallocated200 000.1 000 001ni link qilish reject; receipt replay bitta effect.
4. Bitta payment600 000ni invoice A400 000 + B200 000ga bog‘lash; A uchun ikki payment150 000+250 000 ham mumkin. Sum limits, exact decimals, no transfer-as-payment.
5. Full unlink400 000 → AR open1 000 000/payment available400 000, cash o‘zgarmaydi. Keyingi cash reversal alohida MFA; active allocation borida oldin deny. Unlinkning o‘zi cash refund emas.
6. Tenant A/B, foreign payment/invoice/party; AR-expense/AP-income, FX/transfer/reversal/nonposted/loan-capital classification mismatch deny. Name-only match deny; old payment binding yo‘q bo‘lsa deny; cross-party update bilan history o‘zgarmaydi.
7. Self/dual-role/submitter/editor approval deny; MFA old/removed/revoked session/role/factor; HR/platform/JIT default-deny; department field grant emas. Direct browser/anon/authenticated RPC/tables/Storage deny va minimal service grants.
8. Parallel allocations open/payment available’dan oshmaydi; cash reversal vs allocation approval, unlink vs void/rebinding races serialize. Ikkinchi effect/audit/receipt failure hammasini rollback qiladi; partial cash/AR/AP write yo‘q. Stale expectedVersion va same key/different payload conflict.
9. Invoice dedup after void/archive, posted overwrite/delete deny, pending void/archive deny, paid/partial/open recompute va source/history retained; full unlink double retry/new key conflict.
10. Asia/Tashkent due-today vs yesterday, aging boundary30/31/60/61/90/91, year/month boundary, future/cutover/closed period, historical as-of before/after approval/link/unlink/void. Current state tarixga jim yozilmaydi.
11.4 locale desktop/mobile/keyboard, pending vs approved, no raw actor UUID, API error/unknown receipt/retry, private-state clear/revalidation on scope/token/role/reconnect/revoke. Read-data yo‘q → unavailable, fake finance KPI yo‘q.
12. pgTAP/PGlite/domain/API/UI, real local Auth/MFA/Edge/browser; fresh full migration replay, ACL-preserving isolated restore, deployment smoke faqat keyingi authorized release’da. Bu planning batchda application test/build/migration/runtime smoke bajarilmaydi.

## 11. Handoff

Keyingi aniq ish — AP-D01…08ni tavsiyalari bilan paket sifatida owner/buxgalter/security reviewiga berish. Shundan keyin alohida ruxsat bilan detailed design/lokal implementation. Eng muhim dependency: stable counterparty/binding va FA-06 reversal guard. Ular bo‘lmasa real payment linking ochilmaydi. Real pilotning reviewer/source/cutover/accounting recognition gate’lari alohida qoladi. R-026 partial; FA-07 planned.
