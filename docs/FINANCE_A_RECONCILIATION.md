# Finance A — bank ko‘chirmalari bilan solishtirish

## Joriy production holati — v0.4 / 2027-01-01 JST

[PR27](https://github.com/sherzot/ai-business-concierge/pull/27): source0482a713660700e8c38e5b71d2f672f7404b639f → mainb6db8feea6a2a08bc2401b78722b299e4d9bc057. Production52 migrations; bright-api87 ACTIVE, verify_jwt=false, source SHA256 f8fa6da3f726f64d167dd0010ac6c71173c6333920bb23c7fad2899114f3d65f. Netlify6b3745e27306bbda33e9fc8b ready, published2027-01-01T06:21:47.192Z, 23s. Assets /assets/index-sz27yFXK.js / /assets/index-D95i0wpT.css.

Owner push/deploy/smoke ruxsati bajarildi. Production smoke49/49 + public/artifact18/18 PASS: CSV/browser upload, private original download/BOM, independent fresh MFA, match/unmatch/no double cash, cash reversal va parallel race guards,4 til desktop/mobile. Synthetic Auth/memberships tozalandi, blocked tenantda immutable tarix saqlandi, mavjud6demo hisob o‘zgarmadi. CI346/306/types0/PGlite45/build/security PASS. Quyidagi v0.3 texnik kontrakt productionga ham tegishli; eski lokal-only gaplar o‘sha deliveryning tarixiy holatidir.

**Haqiqiy Xalq banki eksportiga moslik hali tasdiqlanmagan.** Shipped adapter synthetic-csv-v1, real bank sanitized sample/mapping/privacy-retention/source/professional/pilot gates ochiq. Bank API yo‘q, automatic financial adjustment yo‘q. Bu deployment to‘liq real-bank/Finance A acceptance emas. R-026 partial; next owner production UX review va Xalq CSV namuna, keyin FA-09 scope. To‘liq dalillar STATUS/DEVLOGda.

## Joriy lokal kontrakt — v0.3 / 2027-01-01 JST

RC-D01…08 owner tomonidan tasdiqlangan; birinchi bank **Xalq banki**. CSV import, independent acceptance, exact1:1 bank-line/cash-effect matching va full unmatch lokalda tekshirildi. Bu Xalq bankining haqiqiy eksportiga moslik yoki bank API integratsiyasi da’vosi emas. Adapter `synthetic-csv-v1`, real sanitized bank namunasiga mapping, privacy/retention/professional/source/cutover/checker review hali kerak. Push/deploy/commit bajarilmadi; production oldingi FA-07da qolgan, bu sessiyada remote tekshirilmadi. Quyidagi v0.1 taklif — tarixiy asos, sakkiz RC qaror endi Open emas.

### Ishlaydigan oqim

Moliya → **Bank bilan solishtirish** → CSV namuna/yuklash → bank hisobi, ko‘chirma reference, davr, opening/closing va kerak bo‘lsa distinct row raqamlari/sabab → validatsiyalangan draft → tekshiruvga yuborish → boshqa leader/company_admin original dalilni tekshirib fresh MFA≤300s bilan tasdiqlaydi. Accepted ko‘chirma hali reconciled emas. Keyin bank satri va mavjud posted registr effect/transfer leg tanlanadi, sana farqi bo‘lsa dalil/sabab yoziladi; boshqa checker sourceVerified va fresh MFA bilan matchni tasdiqlaydi.

Tasdiqlovchi alohida panelda **aynan taklif qilingan bank satri/reference/sana/yo‘nalish/summa va registr reference/sana/summa**ni ko‘radi; target satr paginationdan tashqarida ham ko‘rinadi. Tayyorlovchi/tasdiqlovchi nomlari joriy tenant membershipdan; UUID foydalanuvchiga yorliq sifatida chiqmaydi.4 til, desktop/mobile; cached private holat offline/hidden/scope/permission o‘zgarishida tozalanadi,15s/focus/reconnect revalidation, timeout/abort/stale-response guard.

Match/unmatch pul va AR/AP qoldiqlarini o‘zgartirmaydi. Aktiv match bor cash reversal bloklanadi; avval sababli independent-MFA unmatch. FA-07 allocation guard ham saqlanadi. Accepted statement mavjud opening correction alohida statement/period reviewigacha bloklangan. Mavjud Accounts/Transactions ekranlarida shu blok uchun keyingi qadam tushunarli xabar bilan beriladi. Today-only posting, yopiq davr va no-overdraft qoidalari kengaymadi.

### CSV va manba chegarasi

- Faqat UTF-8 (BOM/CRLF/quoted CSV qo‘llanadi),≤5MiB,1…10000 qator. Header **aniq**: `external_id,book_date,value_date,direction,amount,currency,reference`.
- ISO `YYYY-MM-DD`, `direction=credit|debit`, musbat UZS decimal≤12 butun/2 kasr, no float/exponent/guess/rounding. Text-reference/external ID boshida formula belgisi, control characters, NUL/invalid UTF-8/malformed quote/unknown header rad etiladi. Tizim CSV formulalarini bajarmaydi.
- Account reference mavjud UZS bank accountga mos, opening/cutover tasdiqlangan; cash/draft/cancelled/foreign account rad. Statement opening+credits−debits=closing tekshiriladi. Book dates qamrov ichida va cutover…today; future value date rad. Xato satrlar jim tushirib qoldirilmaydi: butun upload422. Hozir xato umumiy CSV diagnostics bilan, batafsil satrma-satr tuzatish editori yo‘q.
- Source CSV draftda ham overwrite qilinmaydi. Tuzatish yoki distinct-row qarorini o‘zgartirish uchun eski pending draftni withdraw qilib yangi upload qilinadi; eski provenance saqlanadi. CSVning dastlabki BOM/CRLF byte ko‘rinishi saqlanishi real browser sinovida tekshirildi.
- Accepted digest yoki statement identity takrori bloklanadi; stable external ID bir tenant/account/bank scope’da takror bo‘lsa distinct flag ham uni chetlab o‘tmaydi. Stable ID yo‘q fingerprint duplicate candidate bo‘lsa, har bir tegishli ordinal `distinctRows` va sabab bilan ko‘rsatilishi, mustaqil checker tasdiqlashi kerak. Bir xil ko‘ringan ikki haqiqiy satr o‘chirilmaydi. Overlapping accepted coverage summary’da alohida ko‘rinadi va full statusni bloklaydi.
- Bir line↔bir eligible posted effect, exact amount va direction, bir account/davr. Sana farqi shu qamrov ichida manual evidence bilan; qamrovdan tashqaridagi timing, net fee, split/aggregate, FX, eski missing cash — unresolved exception; auto adjustment/backdate yo‘q.
- `reconciled` faqat shu kiritilgan davr/shablon bo‘yicha: accepted, ikkala tomonda unmatched0, overlap0, bank/register opening va closing teng. Bu butun hisob tarixini, bank eksportining haqiqiyligini yoki tashqi accounting integratsiyasini tasdiqlamaydi. `asOf` — joriy server read vaqti; arbitrary historical reconciliation-status snapshot API birinchi scope’da yo‘q. Immutable match/unmatch/audit tarixi saqlanadi.

### API / DB / private evidence

Migration `20270101052714_finance_bank_reconciliation.sql`, lokal52.7 private forced-RLS jadval: `finance_bank_batches`, `finance_bank_lines`, `finance_bank_proposals`, `finance_bank_matches`, `finance_bank_unmatches`, `finance_bank_receipts`, `finance_bank_events`. Direct browser va service_role table CRUD yopiq. Public service-only `finance_reconciliation_command`, fixed search_path va mavjud `finance_arap_auth` bilan active native4 role/session/tenant/platform-deny + IAM/tenant finance locks; fresh DB/Auth MFA va current authorization qayta tekshiriladi.

Asl CSV **private PostgreSQL text evidence** sifatida saqlanadi; Storage bucket/public URL qo‘shilmadi. Normalized satrlar alohida, CSV/file digest/provenance immutable. Original download faqat importer yoki tenant leader/company_admin, har read auditlanadi; authorized API response’dan client SHA-256ni qayta tekshiradi. Auto purge/retention duration/raw export yo‘q; real-bank data gate ochiq. Receipt faqat payload SHA-256, target/result/version; umumiy metadata eventlarda raw CSV/account detail/summa yo‘q. Effect/proposal/audit/receipt atomic; audit xatosida rollback. ExpectedVersion va idempotency actor/tenant/action/target/payloadga bog‘liq; unknown result receipt yoki explicit aynan bir key retry bilan, avtomatik mutation retry yo‘q.

Routes `/v1/finance/reconciliation`: GET list / POST upload; GET `/requests/:key`, `/effects?batchId=&after=`, `/:id?lineAfter=`, `/:id/original`; POST `/:id/{submit,approve,reject,withdraw}`, `/match`, `/unmatch`. List/effects50, lines50, history100; summary barcha davr yozuvlari bo‘yicha, paged subtotal emas. JSON byte/time limits, strict input/output contract va sanitized errorlar. Cash va account old core wrapperlari private/service-unexecutable; old API’dan bank guardni chetlab o‘tish yo‘q.

Source: `server/routes/finance-reconciliation.ts`, `server/services/finance/reconciliation.ts`, frontend `features/finance/{api/reconciliationApi.ts,pages/ReconciliationWorkspace.tsx}`. Tests: `scripts/test-finance-reconciliation.mjs`, `supabase/tests/database/finance_reconciliation.test.sql`, `supabase/tests/integration/finance_reconciliation.test.mjs`, backend/frontend tests. CI wiring yangilangan. Local real harness loopback54321 va localhost5173ga cheklangan; workdir va Playwright module argumentlari, `FINANCE_EVIDENCE_DIR` va `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` bilan ishlaydi; remote loyiha nishonlanmaydi.

### Lokal dalillar

PGlite45/45; backend CI to‘plami lokal346/346 (yangi11); full frontend51files/306, yakuniy affected Finance11files/84; frontend/backend typecheck0. Fresh52 migrations/14pgTAPfiles/454 PASS, ACL saqlangan dump alohida scratch DBga tiklanib454 qayta o‘tdi. Yakuniy real local Auth/MFA/Edge/Chromium48/48: browser CSV upload/independent acceptance/match/replay, UI file input/submit/checker approval, original BOM bytes/download ACL, cross-tenant/employee/revoke, match/match va match/cash reversal200/409, no double posting/unmatch,4 til desktop/mobile no UUID/runtime/overflow. Oldingi41/45/45 yugurishlar dalili saqlangan, overlapping counts qo‘shilmaydi. Har yugurish synthetic Auth/membershiplarini tozaladi;2 blocked test tenantda immutable tarix saqlandi. User demo va haqiqiy kompaniya ma’lumotlari o‘zgartirilmadi.

Build/security12/audit0high-critical PASS; eski chunk/Browserslist va local public.vector WARN saqlangan. Dalillar `/tmp/ai-concierge-fa08/` log/proof/screenshots va protected backup. Bu production data restore yoki bank/provider acceptance emas. Asl lokal acceptance DB reset qilinmadi; migration source folderidagi yetishmagan48 tarixiy fayl nusxasi tiklanib faqat yangi52-migratsiya qo‘llandi, history repair kerak bo‘lmadi. O‘z fresh scratchi alohida, owner15 fayli saqlangan.

**BLOCKER — haqiqiy bank adapteri:** Xalq bankining sanitized CSV eksport namunasi yo‘q; uning ustun/sana/sign/coverage qoidalariga moslik hali tasdiqlanmaydi. Lokal sintetik oqim tekshirilgan.

Keyingi: Xalq bankining sanitized haqiqiy CSV namunasi bilan adapter mapping/coverage/date/sign/dedupni tekshirish; real source/privacy-retention/professional/cutover/checker gate. Keyin alohida owner ruxsati bilan release; FA-09 budget/period undan keyin. RC-D01…08 qarorlarini qayta tasdiqlash so‘ralmaydi. Push/deploy hozir taqiqlangan.

## RC-D01…08 tasdig‘i — v0.2

Owner barcha8 tavsiyani tasdiqladi va CSV import/reconciliation uchun lokal implementation/test/docsga ruxsat berdi. Push/deploy yo‘q. Bir bank/UZS/exact1:1/manual independent MFA, dedup/overlap, immutable full unmatch, FA-06/07 guards va no-auto-posting qoidalari tasdiqlangan. Birinchi bank: owner Xalq bankini tanladi. Sanitized real format, professional/source/privacy-retention/cutover/checker hali aniqlanmagan; shu sabab birinchi lokal adapter faqat aniq belgilangan synthetic CSV kontrakti bilan. Real bank compatibility yoki production import da’vosi yo‘q. Quyidagi v0.1 tarixiy taklifdir.

FA-08 v0.1 · 2027-01-01 JST. **Lokal reja; implementation, bank ulanishi yoki production ruxsati emas.** Owner aniq ishlar, ruxsatlar, moslashtirish va tasdiqlash qoidalarini tayyorlashni so‘radi. RC-D01…08 quyida tavsiya etiladi, hali tasdiqlanmagan. Kod, SQL, konfiguratsiya, DB, push va deploy o‘zgarmaydi.

Manbalar: [Finance A policy, D-05/D-06/D-19 va ketma-ketlik](FINANCE_A_POLICY.md), [tasdiqlangan target](BUSINESS_OS_DESIGN.md), [ADR-003](adr/ADR-003-finance-erp.md), [FA-05](FINANCE_A_ACCOUNTS_OPENING.md), [FA-06](FINANCE_A_TRANSACTIONS.md), [FA-07](FINANCE_A_AR_AP.md), [STATUS](STATUS.md), [ARCHITECTURE](ARCHITECTURE.md). Baseline main435cca3. Oxirgi qayd etilgan production: FA-07/PR26,51 migratsiya, bright-api86; bu yangi remote tekshiruvi emas.

## 1. Maqsad, mavjud holat va kamchiliklar

Platforma — asosiy moliyaviy registr; bank ko‘chirmasi — bankdagi harakatni tasdiqlovchi mustaqil dalil. FA-07dagi invoice–payment allocation va FA-08dagi statement–cash match turli bog‘lanishlar: bank bilan moslashtirish qarzni avtomatik yopmaydi, invoice allocation bank tasdig‘i emas.

Hozir: hisob/opening, UZS kirim/chiqim/transfer, reversal va AR/AP/payment linking bor. Source tekshiruvida native Finance bank-import adapter, statement batch/line modeli, approved match/unmatch, overlap/dedup va reconciliation read-model/API/UI topilmadi. Opening uchun `bank_statement` evidence turi va eski SaaS payment reconciliation tenant bank moduli o‘rnini bosmaydi. Code tekshiruvi remote runtime acceptance emas.

Asosiy yetishmayotgan qismlar:

- Haqiqiy bank/format va anonymized fixture, account mapping, statement identity, sana/sign/decimal kontrakti.
- Xavfsiz fayl chegarasi, private dalil saqlash/download ACL va retention qarori.
- Takroriy/overlap import hamda bir xil ko‘ringan ikkita haqiqiy harakatni farqlash.
- Cash effect bilan versionlangan match/unmatch, mustaqil approval, audit va parallel ishlash locklari.
- Mos kelmagan/ikkilangan/reversal/period holatlari navbati; to‘liq va qisman tekshirilgan davrni ajratish.
- FA-06 reversal va opening correction oqimlarining approved reconciliation bilan compatibility guardlari.

## 2. Birinchi bo‘lak uchun tavsiya etilgan scope

- Bitta owner tanlagan bank, bitta tekshirilgan UTF-8 CSV adapter, UZS va tenantga tegishli **bank** hisobi. XLSX, PDF/OCR, API/Open Banking, live credentials va boshqa banklar keyingi scope. RC-D01/02 tasdig‘isiz bank/formati tanlangan deb hisoblanmaydi.
- File-only read/import → preview/validation → independent acceptance → match proposal → independent approval → farqlar review. Import hech qachon avtomatik cash posting qilmaydi.
- Birinchi match: bitta statement line ↔ bitta posted bank-account effect, to‘liq summa va bir xil yo‘nalish. Split/aggregate many-to-many match va tolerance keyingi alohida qaror; FA-07 many-to-many allocation bunga avtomatik ruxsat emas.
- Existing native finance rollar; yangi auditor/manager huquqi yoki platforma JIT scope kengayishi yo‘q. No bank fund transfer, loan/tax recognition, revenue/profit KPI yoki ERP ledger.
- Sana oralig‘i pilot cutover’dan oldin ketmaydi; FX/CBU estimator bank UZS summasi o‘rniga ishlatilmaydi.

## 3. Ma’lumot va lifecycle taklifi

| Obyekt | Minimum | Invariant |
|---|---|---|
| Import draft/batch | Tenant/account, bank+adapter version, statement ID, account identity, UZS, inclusive coverage dates, file digest/size, maker, revision, source | Fayl nomi identity emas; account identity masking, tenantdan tashqari fayl ID yo‘q |
| Normalized line | Bank external ID agar bor, original row ordinal, bank book/value dates, debit/credit, positive amount va normalized signed amount, currency, reference, masked party, source provenance | Raw satr private evidence; sign/date/decimal taxmin qilinmaydi, float yo‘q |
| Coverage evidence | Statement opening/closing, credits/debits, line count, period, account va cutover dalili | Opening+credits−debits=closing; bank balance registrga qayta post qilinmaydi |
| Match proposal/effect | Line ID, posted effect ID/leg, bank ref, amount/direction/date evidence, versions, reason, maker/submitter/checker, sourceVerified | Bitta faol line/effect match; immutable approval, unique/idempotent effect |
| Unmatch request/effect | Original match, reason/evidence, expectedVersion, independent checker | Original o‘chirilmaydi; current match bekor qilinadi, cash/AR/AP o‘zgarmaydi |
| Review item/snapshot | unmatched/ambiguous/duplicate_candidate/invalid/stale/reversed; as_of/coverage/version/source | Empty/partial/missing to‘liq reconciled yoki zero degani emas |

Batch: draft → validated → submitted → accepted yoki rejected; draft bekor qilinishi mumkin. Accepted rows immutable. Match: draft → submitted → approved yoki rejected/withdrawn; approved match faqat yangi approved unmatch bilan yechiladi. Importer, editor, submitter va approver provenance saqlanadi; import/checker o‘zgarishi independent gate’ni chetlab o‘tmaydi.

Accepted — fayl/manba tasdiqlangan, **davr bank bilan to‘liq tekshirilgan degani emas**. Batch importi va har bir match/unmatch approval alohida. Bulk approval birinchi scope’da yo‘q. Kengayish kelajakda har item uchun qat’iy precondition talab qiladi.

## 4. Tenant/rol/egalik ruxsatlari — taklif

Har action serverda active Auth session, active tenant/membership, native role, resource-account scope va joriy version orqali tekshiriladi. UUID yoki browser checkbox huquq bermaydi. Bo‘lim boshlig‘i tenant finance rolisiz bu bo‘limni ko‘rmaydi; bo‘lim yorlig‘i bank fayliga kirish ruxsati emas.

| Amal | accounting / accountant | leader / company_admin | Boshqa rol/platforma/AI |
|---|---|---|---|
| Tenant summary/line/candidate/detail | Ruxsatli bank hisobi doirasida | Shu tenant doirasida | Default deny |
| Upload/preview/own draft edit-submit-withdraw | Ha, faqat o‘z drafti | Ha, faqat o‘z drafti | Yo‘q |
| Batch acceptance yoki match/unmatch approval | Yo‘q | Mustaqil checker, fresh MFA≤300s | Yo‘q |
| Submitted proposal reject | Yo‘q | Mustaqil checker, sabab; non-posting, MFA talab qilinmasligi tavsiya | Yo‘q |
| Private original file download | Birinchi bo‘lakda importerning o‘zi; alohida read audit | Ruxsatli checker; read audit | Public URL va automatic JIT yo‘q |
| Raw export/purge/retention change | Yo‘q | Ushbu scope’da yo‘q | Yo‘q |

Checker import batchni yaratgan/tahrirlagan/yuborgan shaxs bo‘la olmaydi. Match/unmatchni yaratgan/tahrirlagan/yuborgan shaxs ham uni tasdiqlamaydi. Cash transaction yaratuvchisi matche’ni tayyorlashi mumkin, lekin match maker/checker mustaqilligi saqlanadi. Bir odamlik jamoa uchun yashirin bypass yo‘q; boshqa native authorized checker tayinlanmaguncha pending qoladi.

MFA enrollmentning o‘zi yetarli emas: joriy AAL2 va DB/Auth tasdiqlagan oxirgi300 soniya. Batch accept, match approve, unmatch approve’da fresh MFA tavsiya. Read/upload/save/submit/reject uchun step-up talab qilinmasligi tavsiya. Role/session revoke, token expiry va tenant blocked holati pending approval/retry/downloadni ham to‘xtatadi.

## 5. Import, dalil va dedup qoidalari

1. Owner/buxgalter sanitizatsiyalangan real format namunasi bilan adapter mappingini tasdiqlaydi. Sana formati, UZS unit/scale, separator, encoding/BOM, debit/credit sign, timezone, bank account va period aniq bo‘lmasa fail-closed. `01/02` kabi sana taxmin qilinmaydi.
2. Taklif limitlari: file≤5 MiB,≤10 000 data rows, qat’iy ustun/field uzunliklari, bounded parse/timeout; yakuniy raqamlar fixture/performance reviewda tasdiqlanadi. Fayl extension/MIME/content tekshiruvi, checksum, safe parser; executable/macro/archive/formula execution yo‘q. Export keyin qo‘shilsa spreadsheet-formula injection alohida guard.
3. Previewda valid/invalid/duplicate_candidate sonlari va bounded satr xatolari; raw bank ma’lumoti console/log/umumiy auditga chiqmaydi. Invalid satrlarni jim tashlash yo‘q: batch accept bloklanadi. Tuzatilgan source yangi revision, eski provenance saqlanadi.
4. Byte-identical file hash + tenant/account/adapter scope takroriy faylni aniqlaydi; boshqa formatdagi overlapni yolg‘iz hash bilan topib bo‘lmaydi. Bank stable line ID bo‘lsa tenant/account/bank scope’da unique; bir ID bilan boshqa mazmun conflict.
5. Stable ID yo‘q bo‘lsa sana/summa/reference fingerprint faqat duplicate candidate. Bir xil summa/sanali ikkita haqiqiy tranzaksiya avtomatik birlashtirilmaydi. Row ordinal va occurrence provenance saqlanadi; noaniqlik checker reviewigacha bloklanadi. Overlap importdan yangi satrlar ham silent partial accept qilinmaydi.
6. Accepted batch fayl/normalization snapshot immutable. Raw fayl private storage yoki equivalent private evidence store’da; access API orqali authorizatsiya, qisqa muddatli cheklangan access, read audit. Bucket/path/grant hozir yaratilmaydi. Retention/legal hold/duration ochiq, avtomatik purge yo‘q; real bank fayli saqlashdan oldin privacy/retention review shart.

## 6. Moslashtirish qoidalari

- Bir tenant, tanlangan bank hisobi, UZS, accepted statement line, current posted va unreversed cash effect. Draft/rejected/reversed/foreign/cash-account yozuvi candidate emas.
- Positive bank credit → registr income yoki transferning shu hisobga kiruvchi leg’i; debit → expense yoki transferning chiquvchi leg’i. Transfer ikkala bank hisobi uchun alohida statement leg bilan tekshiriladi; uni yangi daromad/xarajat deb yozish yo‘q.
- Summa fixed decimal bo‘yicha **aniq teng**, direction mos; tolerance0. Reference va bank booking date mosligi kuchli candidate, lekin auto-approval emas. Reference erkin matni o‘zi identity dalili emas.
- Bank bookDate, valueDate va registr accountingDate alohida. Birinchi default: same booking/accounting day; boshqa sana bank timing farqi sifatida izoh/evidence bilan manual review, RC-D04da ruxsat etilgan sana siyosati aniqlanadi. Sana oynasi yashirin hardcode qilinmaydi.
- Bitta line ↔ bitta effect; faol matched effect boshqa line uchun sarflanmaydi. Ko‘p candidate topilsa ambiguous; avtomatik tasdiqlash yoki summa yaqinligi bilan tanlash yo‘q.
- FA-07 payment-party binding va allocation saqlanadi: bank match kontragentni jim almashtirmaydi, AR/AP open/available’ni o‘zgartirmaydi. Unallocated bank receipt ham cash sifatida moslashtirilishi mumkin, lekin shu bilan trade classification tasdiqlanmaydi.
- Match/unmatch approval faqat reconciliation effect beradi: opening, registerBalance, cash effects va debt balances o‘zgarmaydi. Commission/FX/net settlement bo‘lsa birinchi1:1 exact model yetarli emas — farqlar navbati, automatic adjustment yo‘q.

## 7. Tasdiqlash, reversal va davr yaxlitligi

- Match approval expectedVersion, sourceVerified, joriy actor/session/MFA, bank/source/account/line/effect versions va duplicate/active-match holatini **atomic** qayta tekshiradi. Independent checker original dalilni ko‘radi; file digest, row va proposed effect bilan bog‘liq tasdiq.
- Effect+receipt+version+metadata audit bir transaction; audit yozilmasa hammasi rollback. Idempotency actor/tenant/action/target/payloadga bog‘liq. Parallel match/unmatch/reversal/role revoke uchun mavjud IAM+tenant finance locking tartibi bilan yagona lock order loyihalanadi.
- Tavsiya: approved match bor cash reversalni bloklash; avval sababli independent-MFA unmatch. Unmatch cashni qaytarmaydi, bank satri yana unmatched bo‘ladi. FA-07 active allocation ham bo‘lsa, allocation unlink alohida saqlanadi; ikkala guarddan biri boshqasini chetlab o‘tmaydi.
- Open pending match ustidagi cash reversal source candidate’ni stale qiladi va approvalni rad etadi; yaxshiroq UXda oldindan konflikt ko‘rsatiladi. Statement match va cash reversal orasidagi race’da biri yutishi, orphan approved match qolmasligi shart.
- Opening/cutover/source/account currency o‘zgarsa reconciliation coverage ishonchliligi qayta tekshiriladi. Statement qamragan boshlang‘ich qoldiqni jim tuzatish yo‘q; yangi source revision va alohida ruxsatli finance correction design talab etiladi.
- FA-06 today-only cash posting saqlanadi. Tarixiy ko‘chirmada yetishmayotgan yozuv chiqsa avtomatik backdate/posting yo‘q; exception navbati va alohida policy qarori. FA-08 period reopen/close vakolatini bermaydi; FA-09ga dependency aniq qayd etiladi.
- Tavsiya: cutover…today tarixiy ko‘chirmani evidence sifatida o‘qish/moslashtirish mumkin, ammo hozirgi recorded approval bilan. Closed period uchun match/unmatchning ruxsat siyosati RC-D06da tasdiqlanmaguncha mutation bloklangan; yopiq davr cash/approved report snapshot jim o‘zgarmaydi.
- “Davr tekshirildi” deyish uchun coverage to‘liq, gap/overlap/dedup hal etilgan, ikki tomondagi barcha tegishli bank lines va posted effects matched yoki tasdiqlangan timing exception, statement opening/closing roll-forward va registr farqi izohlangan bo‘lishi kerak. Bir necha mos line yoki nol farqning o‘zi yetarli emas. Birinchi scope’da timing exception unresolved deb qoladi; to‘liq reconciliation label berilmaydi.

## 8. Operatsion zaxira — sintetik acceptance misoli

Faqat bank turidagi hisob uchun; agar “Operatsion zaxira” kassa bo‘lsa bank reconciliation emas, cash count alohida oqim. Quyidagi summalar misol, joriy production balans emas.

Opening245000, registr kirim100000 va chiqim30000 → closing315000. Ko‘chirmada shu ikki harakat bo‘lsa, independent approved matchesdan keyin ikkala line matched; balans baribir315000. AR/AP allocation bo‘lsa uning holati o‘zgarmaydi.

Bank qo‘shimcha2000 komissiya ko‘rsatsa closing313000: line unmatched, farq−2000. Tizim avtomatik chiqim yaratmaydi. Buxgalter dalilni tekshiradi; ruxsatli joriy-date FA-06 expense alohida maker/checker+MFA bilan posted bo‘lgach, tegishli date policy mos bo‘lsa yangi match taklifi beriladi. Tarixiy komissiya bo‘lsa bugungi yozuv bilan original sanani yashirish yo‘q — RC-D06/FA-09 policy review.

| Holat | Kutiladigan natija |
|---|---|
| Ko‘chirma ikki marta yuklandi | Ikkinchi accepted line/match/cash effect yo‘q |
| Ikkita bir xil100000 haqiqiy bank tushumi | Fingerprint bilan bittaga qisqartirilmaydi; identity/occurrence review |
| Registrda100000, bankda99000 | Exact match rad, komissiya/split review; tolerance orqali yo‘qotilmaydi |
| Ikki checker bir line’ni tasdiqlaydi | Bir approved effect; ikkinchisi409/conflict |
| Tasdiqlangan matchni yechish | Line/effect available qaytadi, cash va qarz o‘zgarmaydi |
| Match bor cashni reversal qilish | Avval independent unmatch; AR/AP allocation bo‘lsa alohida unlink ham talab |

## 9. Ochiq qarorlar — RC-D01…08

Barcha8 band **Open / tavsiya**, oldingi AP-D01…08 yoki TX-D01…08 approvali bunga tatbiq etilmaydi. Owner FA-08 rejasini so‘ragani D-06dagi provider/format qarorini yoki real-data gate’ni avtomatik yopmaydi.

| ID | Sodda savol | Tavsiya etilgan variant | Bog‘liq gate |
|---|---|---|---|
| RC-D01 | Qaysi bank va hisobdan boshlaymiz? | Bitta owner tanlagan bank + UZS bank account, sanitizatsiyalangan haqiqiy fixture; live API yo‘q | FA01-D-05/06, owner+buxgalter |
| RC-D02 | Fayl va import chegarasi qanday? | Bitta UTF-8 CSV adapter;≤5MiB/10000row tavsiya; XLSX/PDF keyin; private raw evidence/retention review | D-16/17/19, security va source review |
| RC-D03 | Takroriy ko‘chirmani qanday ajratamiz? | Scoped file hash+stable bank ID; fallback fingerprint faqat review, no silent dedup/partial accept | D-07/19, overlap fixtures |
| RC-D04 | Nimalar mos deb hisoblanadi? | Same tenant/account/UZS/direction, full amount exact1:1; sana farqi manual evidence, no autoapproval/tolerance/split | D-04/09/19, bank timing fixtures |
| RC-D05 | Kim tekshiradi, MFA qayerda? | Native4 finance roles maker; independent leader/company_admin accepts batch/approves match-unmatch; fresh MFA≤300s, no self approval | D-10/11/16, actual checker |
| RC-D06 | Tarixiy sana va yetishmagan yozuv nima bo‘ladi? | Cutover…today evidence, no cash backdate/auto-adjust; closed-period mutations blocked until specific policy; timing/fee exceptions queue | D-04/07/12 va FA-09 |
| RC-D07 | Xato match va reversal qanday? | Immutable match+independent full unmatch; matched cash reversal blocked; AR/AP guards preserved; shared lock/concurrency | D-12/13/19 |
| RC-D08 | Qachon tekshirildi deymiz? | Coverage/closing/opening/both-side completeness; partial/ambiguous alohida; first scope manual reviewed1:1, no blanket/full acceptance claim | D-05/15/18, professional review |

RC-D01da aniq bank/namuna va RC-D02da real dalil privacy/retention aniqlanmaguncha generic synthetic adapterdan ortiq production import yo‘q. Sakkiz variantni tasdiqlash real pilotning mutaxassis/manba/cutover/checker gate’larini avtomatik yopmaydi.

## 10. Bajarish tartibi va acceptance

| Ish | Natija / acceptance | Oldingi dependency |
|---|---|---|
| FA-08-01 | RC-D01…08, real bank/format, professional/source/privacy/cutover/checker tasdiqlari; scope yozilgan | Owner review, alohida coding ruxsati |
| FA-08-02 | Domain/state/permission va API/DB/storage/audit kontrakti, posted-effect identity va lock order | 01 |
| FA-08-03 | Synthetic+sanitized bank fixtures va adapter; sign/date/decimal/coverage/dedup specification | 01–02 |
| FA-08-04 | Private import/evidence lifecycle, safe upload/preview, bounded parse, forced RLS/minimal grants | 02–03 |
| FA-08-05 | Independent batch acceptance, immutable rows/source, dedup/overlap/replay/fault rollback | 04 |
| FA-08-06 | Candidate engine va manual exact1:1 match, both-side availability/atomic approve/MFA/audit | 05 + FA-06 effect contract |
| FA-08-07 | Full unmatch, cash reversal/opening/ARAP compatibility, race/stale/locked-period guards | 06 + FA-05/06/07 |
| FA-08-08 | Farqlar navbati, coverage/roll-forward/as_of/read models,4 til desktop/mobile UI | 05–07 bilan birga |
| FA-08-09 | Quyidagi acceptance matritsasi, real local Auth/Storage/browser, fresh migration/ACL restore va4-language docs | 03–08 bilan birga |
| FA-08-10 | Alohida owner ruxsati bilan CI/backup/migration/backend/frontend/synthetic production smoke va closeout | 09; bu batchga kirmaydi |

Minimal test matritsasi (hozir faqat reja, testlar bajarilmadi):

- UZS exact amount/sign/debit-credit, parsing/date/timezone, invalid/malformed/oversize/row limit/encoding/formula va account/currency mismatch.
- File replay, stable-ID content conflict, cross-format overlap, repeated identical legitimate occurrences, pagination va total/completeness.
- Har read/write/download uchun ikki tenant; native4 roles, other roles/platform/JIT/AI deny, owner draft edit, independent checker, MFA expiry/revocation/role-session revoke.
- Batch accept ≠ reconciled period, no automatic cash/ARAP effects, transfer both legs, commission/split/future/cutover/closed-period exceptions.
- Match/match, match/reversal, unmatch/reversal, import/accept/role revoke parallel cases; exact once, idempotency, stale expectedVersion, audit-failure full rollback.
- Reversal FA-06 va AR/AP allocation guardlari, immutable source/effects/snapshot/as_of, opening/cutover compatibility; tarixiy matchni yangi cash yoki profit deb ko‘rsatmaslik.
- Private evidence upload/read/download/expired access/cross-tenant path, raw bank details log/realtime/exportga chiqmasligi, no service key in client.
- UZ/EN/RU/JA desktop/mobile/dark/accessibility; source/coverage/partial/status/step/amount/name aniq; offline/reconnect/permission revoke/unknown result receipt bilan fail-closed.
- CI/typecheck/build/security/dependency audit, real local Auth/MFA/Storage/Edge/Chromium, fresh replay va ACL-preserving scratch restore. Production tests faqat alohida ruxsat, synthetic data bilan.

## 11. Joriy handoff

Bu hujjat bilan FA-08 rejalashtirildi, implementatsiya qilinmadi. R-026 partial; FA-07 deployed, bank reconciliation planned. Keyingi aniq ish: RC-D01…08ni sodda tavsiyalar bilan owner/buxgalter/security reviewiga chiqarish, ayniqsa birinchi bank va sanitized formatni tanlash. Shundan keyin aniq tasdiqlangan scope bo‘yicha alohida lokal coding ruxsati. FA-09 budget/period, FA-10 verified reports, FA-11 role UX va FA-12 acceptance keyingi bosqichlar. Tashqi accounting connector yakuniy Finance A gate’da qoladi; file-only birinchi bo‘lak uni yopmaydi.
