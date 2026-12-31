# Finance A — kirim, chiqim va hisoblararo o‘tkazmalar

## Production release / v0.4 — 2027-01-01 JST

Owner GitHub push/production deploy/smoke ruxsati bajarildi. PR25 source3bdd931 → main85c60bf; production50 migrations/bright-api85/Netlify6b3673cd551d856c7a30b1bd ready, published2026-12-31T15:25:32.442Z. Production synthetic smoke41/41 + artifact15/15 PASS,4 til desktop/mobile va haqiqiy browser posting. CI backend323/frontend287/types0/PGlite45+51+75/build/security/audit PASS. Mavjud demo5+owner qo‘shgan hisob va real kompaniya ma’lumotlari saqlangan, yangi transactionlar ularga avtomatik seed qilinmagan;3 synthetic Auth/membership tozalangan,2 test tenant blocked, immutable audit saqlangan. Full professional real-pilot acceptance hali ochiq; FX/import/AR/AP/ledger alohida. [STATUS](STATUS.md)dagi eng yangi dalil oldingi lokal-only yozuvlarni supersede qiladi. FA-06-10 release tugagan, keyingi ish owner production UX review.


## Lokal implementation / v0.3

TX-D01…08 owner-approved, lokal kod/test/docs bajarildi; productionga chiqarilmadi. Native4 finance rol; own draft edit/submit/withdraw; independent checker+fresh MFA; approval/posting bitta DB tranzaksiyasi. GET/POST /v1/finance/transactions, GET detail, POST edit/submit/withdraw/reject/approve/reverse, GET /v1/finance/transaction-requests/:key. Approvaldan keyin posted; alohida post job yo‘q. Reverse posted originaldan submitted bog‘langan taklif yaratadi, fresh-MFA independent checker tasdiqlaydi. Rejected reversalni yangi taklif bilan qayta tayyorlash mumkin. Manual sourceRef tenant ichida posted yozuvlar uchun case-sensitive unique; har posting yangi yagona source reference, split/import keyin. Accounting date bugungi Asia/Tashkent; actual movement shu sana deb tasdiqlanadi, alohida backdate field yo‘q. Category/counterparty reference labels; hali verified catalog yoki accrual recognition emas. Period private guard, close/reopen endpoint yo‘q.

Private6 jadval + service-only command; browser/service direct CRUD deny; tenant/account locks, no overdraft, idempotency/CAS, audit fail-closed. Account detail/list qo‘shimcha registerBalance: opening/incoming/outgoing/balance/currency/asOf/cutoverDate; old client/backward-compatible optional field. Opening correction/reversal transaction effect borida, ular bekor qilingandan keyin ham bloklanadi. Incoming/outgoing barcha signed posted effectsni, transfer/reversalni ham o‘z ichiga oladi; revenue/expense KPI emas.

Tekshiruvlar: PGlite45; backend317; final frontend287; types0; real local Auth/MFA/Edge/browser101; fresh50 migrations/pgTAP361; ACL-preserving fresh backup/restore361; build/security12/audit0 high-critical PASS. Advisors faqat oldingi vector WARN. [Joriy dalil va handoff](STATUS.md). Bu professional/real-data pilot acceptance tugadi degani emas. Keyingi: owner lokal UX review, actual pilot/source/cutover/checker, alohida publication ruxsati.


FA-06-01…08: lokal kod/kontrakt/test/docs bajarildi. FA-06-09: owner lokal UX va professional real-pilot acceptance qolgan. FA-06-10: chiqarish bu suhbatda taqiqlangan; alohida ruxsat kerak.

## TX-D01…08 — owner tasdig‘i / v0.2

Owner joriy suhbatda TX-D01…08 tavsiyalarining barchasini tasdiqladi va lokal implementation/test/docsga ruxsat berdi. UZS manual kirim/chiqim/transfer;4 finance rol read/maker, independent leader/company_admin checker; barcha posting/full reversal fresh MFA≤300s va atomic approve/post; musbat fixed decimal/no overdraft/no reservation; bugungi Asia/Tashkent sanasi-only; minimal reference/category/counterparty, optional department/cost-center; full linked reversal va posted transactionli openingni tuzatish/reversal guard; manager/export/platform/JIT write yopiq. Real pilot reviewer/source/professional sign-off avtomatik yopilmadi. Push/deploy taqiqlangan. Quyidagi v0.1 takliflar ushbu owner-approved tanlovlar bo‘yicha tarixiy planning asosidir; bajarilish dalili STATUS/DEVLOGda.


FA-06 v0.1 · 2026-12-31. **Lokal reja, implementation emas.** Owner faqat ishlar/ruxsat/tasdiqlash/bajarish tartibini tayyorlashga ruxsat berdi. Quyidagi yangi defaultlar tavsiya; hisoblar uchun AB-D01…08 tasdiqlari transactionga avtomatik tatbiq qilinmaydi. Kod/SQL/config/DB/push/deploy yo‘q.

Manbalar: [policy](FINANCE_A_POLICY.md), [accounts/opening](FINANCE_A_ACCOUNTS_OPENING.md), [target §2/§3/§6](BUSINESS_OS_DESIGN.md), [ADR-003](adr/ADR-003-finance-erp.md), [STATUS](STATUS.md). Joriy R-026 partial: hisoblar, UZS opening/correction/reversal va CBU estimator bor. Transaction registri, uning ruxsatlari va quyidagi oqimlar hali joriy capability emas. Runtime qayta sinovdan o‘tkazilmadi.

## 1. Birinchi delivery chegarasi — taklif

- Qo‘lda kiritiladigan UZS kirim, chiqim, bitta tenantning ikki turli UZS hisobi orasidagi o‘tkazma. Faqat faol, tasdiqlangan amaldagi boshlang‘ich qoldig‘i bor hisoblar.
- Pul harakati qaydi; bankka pul yuborish funksiyasi emas. Manba haqiqatan bajarilgan pul harakatini tasdiqlaydi; kelajakdagi to‘lov topshirig‘i keyingi scope.
- UZS summalari musbat, decimal-string, ko‘pi bilan2 kasr/12 butun raqam; float, jim rounding va manfiy summa yo‘q. Kirim/chiqim turi yo‘nalishni belgilaydi.
- Foreign currency hisoblar draft sifatida qoladi. FX transfer, komissiya, bank importi, refund/partial reversal, AR/AP settlement, payroll, tax, budget, ledger va full closing alohida scope. Ular oddiy “boshqa” kategoriya bilan yashirin kiritilmaydi.
- Kirim revenue, chiqim accounting expense deb avtomatik olinmaydi. Loan/capital/advance bo‘lishi mumkin. Transfer kompaniya daromadi/xarajati emas. Accrual recognition va profit KPI professional reviewgacha unavailable.

## 2. Yozuv va ekran kontrakti

Transaction: tenant/id, kind, accountId; transferda fromAccountId/toAccountId; amount/currency; accountingDate (Asia/Tashkent), actual movement date, source type/reference; counterparty (transferda ichki hisoblar), category/cash classification, optional department/cost-center, qisqa izoh; maker/submitter/approver, timestamps, version, policyVersion, sourceId/dedup reference, original/reversal bog‘lanishi. Soliq yoki xom bank rekvizitlari umumiy izohga kiritilmaydi. Minimum evidence reference majburiy; bu reference haqiqiy hujjat tekshirilganini o‘zi kafolatlamaydi. File upload kerak bo‘lsa private Storage ACL/retention dizayni alohida; birinchi bo‘lakda reference-only taklifi.

Moliya → Operatsiyalar: tur/sana/hisob/holat filtrlari, summa/valyuta/manba/tayyorlovchi/tasdiqlovchi va keyingi qadam. Detail: “Tayyorlandi → Tekshiruvga yuborildi → Tasdiqlandi → Registrga yozildi”, immutable tarix; transfer ikkala hisobni ko‘rsatadi. Hisob detailda opening, posted kirim/chiqim/transfer, registr bo‘yicha qoldiq va as-of ko‘rinadi. Pending summa alohida, posted qoldiqqa qo‘shilmaydi. UZ/EN/RU/JA; mobil, keyboard, loading/empty/deny/conflict/MFA/unknown-outcome holatlari. Unknown balans “—”, nol emas. Actor ism-familiyasi current tenantdan, UUID auditda; missing name uchun xavfsiz fallback.

## 3. Taklif etilgan ruxsatlar

Har amalda active Auth/session + native tenant membership + resource/ownership + state/version; transferning ikkala hisobi bir tenantdan. Browser business DB/Storagega bevosita kira olmaydi: apiClient → bright-api → private registr. UI tugmasini yashirish yagona nazorat emas.

| Rol | O‘qish | Tayyorlash/yuborish | Tasdiqlash/post | Reversal |
|---|---|---|---|---|
| accounting/accountant | O‘z tenantining finance yozuvlari | O‘z draftini yaratish/tahrirlash/submit/withdraw | Yo‘q | Taklif tayyorlaydi |
| leader/company_admin | O‘z tenantining finance yozuvlari | Tavsiya: tayyorlashi mumkin, keyin boshqa checker kerak | Mustaqil checker, fresh MFA | Boshqa shaxs taklifini fresh MFA bilan tasdiqlaydi |
| manager/HR/employee | Birinchi bo‘lakda yo‘q | Yo‘q | Yo‘q | Yo‘q |
| Super/Sub Admin | Platforma roli bilan yo‘q | Yo‘q | Yo‘q | Yo‘q |
| AI / background job | Alohida vakolat oshishi yo‘q | Inson review uchun taklifdan ortiq emas | Mustaqil tasdiqlamaydi | Mustaqil bajarmaydi |

Department maydoni access grant emas. Manager bo‘lim ko‘rinishi va maxfiy category/attachment/export ACL alohida tasdiqlanmaguncha yopiq. Mavjud JIT financega avtomatik grant bermaydi; ushbu modul uchun qo‘llash alohida qaror. Chegaralangan read JIT bo‘lsa ham financial approve/post huquqi bermaslik tavsiya. Export/bulk/import va service_role foydalanuvchi sifatida bypass yo‘q.

Permission vocabulary (proposed): finance.transaction.read/prepare/submit/approve/post/reverse.prepare/reverse.approve. Alohida permissions audit qilinadi; birinchi bo‘lakda post faqat tasdiqlangan server use-case ichida, erkin “post” endpoint/job huquqi yo‘q.

## 4. Tasdiqlash va holatlar — taklif

1. Maker draft yaratadi; faqat o‘z draftini tahrirlaydi. Submitda talab maydonlar tekshiriladi, pending balansni o‘zgartirmaydi.
2. Submitted yozuv o‘zgarmaydi. Maker withdraw qilishi mumkin; checker sabab bilan reject qiladi. Tahrir/new revisiondan keyin yangi submit va yangi approval. Eski tasdiq boshqa summaga ko‘chmaydi.
3. Checker shu tenantning faol leader/company_admini. Creator/submitter/oxirgi moliyaviy tahrirchi o‘z yozuvini boshqa rol yoki sessiya bilan ham tasdiqlamaydi. Hisobni tarixda yaratgan odamni transaction maker bilan aralashtirmaslik: transaction-specific makerlar tekshiriladi, account creator bo‘lgani uchun abadiy deny qo‘yish taklif etilmaydi. Independent checker yo‘q — submitted qoladi.
4. Summa limitisiz har uch tur uchun fresh AAL2/TOTP ≤300s va “manba, sana, summa, hisoblarni tekshirdim” tasdig‘i. Maker draft/submit/read uchun active session; MFA ehtiyoji qaror jadvalida. Revoked session/role/factor approvaldan oldin qayta tekshiriladi.
5. Target approved va postedni ajratadi. Birinchi taklif: bir server DB transactionida approval event + immutable posting + audit + receipt; muvaffaqiyatda posted. Mustaqil uzoq “approved, lekin hali posted emas” queue yo‘q. Posting bajarilmasa approval ham commit qilinmaydi. Bu soddalashtirish owner tasdig‘ini talab qiladi.
6. Posted yozuv overwrite/delete qilinmaydi. Reversal yangi bog‘langan taklif; boshqa checker + MFA; asl yozuv va effect tarixda qoladi. Bir yozuvga bitta to‘liq reversal, retry yangi effect yaratmaydi. Pending reversal posted balansni o‘zgartirmaydi.
7. Transaction reversal opening reversalidan farq qiladi: pul effectini qarama-qarshi effect bilan bekor qiladi; openingni o‘chirmaydi, hisobni avtomatik muzlatmaydi. Haqiqiy pul qaytarish amalga oshmagan bo‘lsa refund deb noto‘g‘ri ko‘rsatilmaydi; bu registr xatosini tuzatish. Refund alohida oqim.

## 5. Pul invariantlari va xato holatlari

- Registr qoldig‘i = amaldagi approved opening + posted kirim − posted chiqim + transfer-in − transfer-out + posted reversal effects. Opening summasi/history overwrite qilinmaydi. As-of hisoblash accounting date + barqaror ordering bilan; bankdagi real qoldiq deb kafolatlanmaydi, reconciled holati hali yo‘q.
- Transfer bitta aggregate, bitta approval, ikkita ajralmas effect: A −X, B +X. A≠B, bir tenant/UZS, ikkalasi active va effective opening mavjud. Umumiy summa o‘zgarmaydi. Yarim transfer yo‘q; ikki tomoni yoki hech biri commit.
- Idempotency key actor/tenant/action/payloadga bog‘liq. Replayda joriy access/MFA qayta tekshiriladi; boshqa payload bilan bir key conflict. CAS version, account locks deterministik tartibda; parallel chiqimda overdraft cheklovi serial tekshiriladi.
- Tavsiya: overdraft yo‘q, mavjud mablag‘ yetmasa posting reject. Pending reservation birinchi bo‘lakda yo‘q. Backdated yozuv/reversal keyingi har bir tarixiy qoldiqni ham manfiy qilmasligi kerak; aks holda reject. Bu qoidaning murakkabligi uchun dastlab bugungi sana-only variant qaror sifatida ochiq.
- Opening freeze/correction/reversal bilan yangi posting bir account lockdan o‘tadi. Frozen/archived/cancelled/no effective opening — posting deny. Tavsiya: posted transactions mavjud bo‘lsa opening correction/reversal bloklanadi; tarixiy balansni yashirin o‘zgartirmaslik uchun alohida adjustment dizayni kerak. Mavjud opening kodi bu yangi invariantni hali bajarmaydi — implementationda integratsiya majburiy.
- Period before cutover/future date deny. Closed periodga yozish/reversal deny; full close/reopen keyin bo‘lsa ham backend period guard kontrakti kerak. Tegishli gate bo‘lmasa real financial posting ochilmaydi.
- Atomic append-only business audit va redacted metadata. Actor/action/object/tenant/time/trace/outcome; xom summa/reference/note PII umumiy logda yo‘q. Audit failure yuqori xavfli write’ni rollback qiladi. Read/deny audit kontrakti va retention ochiq G1 follow-up bilan moslanadi.

## 6. Ochiq qarorlar — implementationdan oldin

| ID | Tasdiqlash uchun tavsiya | Mas’ul / bog‘liqlik |
|---|---|---|
| TX-D01 | UZS manual cash-movement registri, uch tur; bank execution/import/FX keyin | Owner; D-02/D-05/D-06 |
| TX-D02 | Accounting maker; leader/company_admin ham maker bo‘la oladi, mustaqil checker shart | Owner; D-10 |
| TX-D03 | Barcha summa/turlarda mustaqil approval + fresh MFA; atomic approve/post | Owner/security; D-10/D-11 |
| TX-D04 | Positive fixed decimal; overdraft/reservation yo‘q; parallel balance check | Owner+buxgalter; D-09 |
| TX-D05 | Tavsiya: dastlab bugungi Toshkent sanasi-only; backdate/future/closed period deny | Owner+buxgalter; D-04/D-07/D-12. Tarixiy kirim zarur bo‘lsa alohida as-of invariant design |
| TX-D06 | Minimal category/counterparty/source reference; department optional; reference-only evidence | Owner+buxgalter; D-08/D-16. Loan/capital/advance recognition alohida |
| TX-D07 | Full linked reversal, independent MFA; refund/partial keyin; openingga transaction bo‘lsa edit/reversal guard | Owner+buxgalter; D-12 |
| TX-D08 | Tenant-wide4 finance rol read; manager/export/JIT finance write yo‘q; pilot approver va source/sign-off | Owner/security+buxgalter; D-01/D-16…20 |

Bular **8 ta ochiq taklif**, tasdiqlangan deb olinmaydi. FA-01ning20 qarori va professional review avtomatik yopilmaydi. Hozir uzoq savol-javobni boshlash emas, bitta paket review uchun tayyorlandi.

## 7. Aniq ishlar va bajarish ketma-ketligi

| ID | Ish | Tayyorlik mezoni / oldingi bog‘liqlik |
|---|---|---|
| FA-06-01 | TX-D01…08 scope/policy sign-off | Tanlovlar va qolgan real-data blockerlar yozilgan; yangi coding ruxsati |
| FA-06-02 | Permission/state/API/DB kontrakti | Tenant/ownership/action/MFA, source/date validation, error codes, idempotency, transfer/reversal/period invariants; 01 |
| FA-06-03 | Private transaction/proposal/effect/receipt schema va migration | Fresh replay, browser direct deny, service minimal grant, backup/restore reja va rehearsal; 02 |
| FA-06-04 | Kirim/chiqim server use-case | Atomic approval/post/audit, independent maker-checker, concurrency/overdraft/receipt; 03 |
| FA-06-05 | Transfer | Ikki account deterministic locks, ikkala effect atomik, total conserved; 04 |
| FA-06-06 | Transaction reversal va opening integratsiyasi | Full paired reversal, duplicate/race deny, frozen/period guard, posted transaction bor opening correction/reversal deny; 04–05 |
| FA-06-07 | Operatsiyalar va hisob qoldig‘i UI | 4 til, role actions, original/pending/posted/reversed ajratilgan, explicit unknown-outcome receipt/retry; 04–06 bilan birga |
| FA-06-08 | Test va docs closeout | Quyidagi matritsa + actual counts; 03–07 bilan birga |
| FA-06-09 | Lokal acceptance va real-pilot gate | Synthetic scenario, buxgalter review, source/cutover/checker, restore/period/security gate; 08 |
| FA-06-10 | Alohida ruxsatdan so‘ng release | CI → migration/backend/frontend tartibi → smoke →4 til docs; push/deploy bu batchda yo‘q |

Proposed API: GET/POST /v1/finance/transactions; detail/draft-edit/submit/withdraw/reject/approve-post; linked reversal-proposal/review. Aniq URL/body/status kodlari02da belgilanadi, mavjud endpoint deb ko‘rsatilmaydi. Invalid input422, auth401, forbidden403, not-found404, version/idempotency conflict409 semantikasi mavjud APIga mos review qilinadi.

## 8. Acceptance va test matritsasi

- Musbat kirim/chiqim, zero/negative/excess fraction/overflow reject; immutable opening + posted movements formula.
- Tenant A/B IDs va transferning ikkinchi hisobi; rol/egalik/bo‘lim field/PII, browser direct table/RPC/Storage deny, platform no bypass.
- Self/dual-role/session approval deny; MFA expired/revoked/removed/session/role revoke; missing source confirmation deny; normal independent approve/post.
- Draft/submitted/rejected/withdrawn/posted state; editdan keyin old approval ishlamasligi; repeated receipt/replay/new payload conflict; API unknown outcome, manual retry same key.
- Parallel spending, transfer-vs-freeze/opening-correction, transfer reverse race; fault injection ikkinchi effect/audit failureda ikkala tomon rollback. Deadlock/order va unchanged totals.
- Original kirim100000 + chiqim30000 → net70000; A→B20000 → A50000/B20000, total70000. Transfer reversal → A70000/B0. Birinchi chiqim reversal → A100000/B0. Bu synthetic misol, actual demo balanslari emas.
- Opening correction/reversal transaction borida deny; frozen/archive/no opening/closed/future/before-cutover deny. Backdate tanlansa har tarixiy intermediate balans/ordering test.
- Reversal history retained, no duplicate/partial refund shortcut; effective opening yo‘qligi nol deb olinmaydi; transfer income/profitga kirmaydi.
- Real local Auth/MFA/Postgres/Edge + browser-origin CORS/idempotency tests; 4 til desktop/mobile/accessibility; private-state clear on tenant/token/role/reconnect/revoke. pgTAP/PGlite/domain/API/UI va full types/build/security gates.
- Har deliveryda actual test counts yoziladi; ushbu planning batchda application test/migration/smoke bajarilmadi.

## 9. Kamchiliklar va handoff

Transactions uchun private registr/API/UI yo‘q; opening bilan umumiy balans/locking shartnomasi yo‘q; mablag‘ yetarliligi, period guard, transaction reversal, transfer conservation, actor/field/export ACL va professional classification acceptance hali ishlab chiqilmagan. Existing accounts deployment bu bo‘shliqlarni yopmaydi. Hozirgi estimator accounting-rate snapshot o‘rniga ishlatilmaydi.

Keyingi aniq action: TX-D01…08 tavsiyalarini owner/buxgalter/security bilan paket sifatida review qilish, tanlovlarni hujjatga qayd etish; shundan keyin alohida ruxsat bilan FA-06-02 detailed design/lokal implementation. Haqiqiy data/push/deployga avtomatik o‘tilmaydi.
