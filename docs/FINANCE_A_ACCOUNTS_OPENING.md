# Finance A — hisoblar va boshlang‘ich qoldiqlar rejasi

## FA-06 deployed / 2027-01-01 JST

PR25 / migrations50 / bright-api85 / Netlify6b3673cd551d856c7a30b1bd; production smoke41+15 PASS. UZS transactions, paired transfer/full reversal and registerBalance are deployed. Posted transaction effects block opening correction/reversal even after transaction reversal; original opening remains immutable. Existing demo/real data preserved. [Transaction contract](FINANCE_A_TRANSACTIONS.md). [STATUS](STATUS.md).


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

Production backend84/Netlify6b364c2419873021a5bf5aaf; CI311+277/local browser46/prod transport4+artifact14 PASS. [STATUS](STATUS.md). Owner fresh MFA bilan DEMO_2ni tasdiqlab natijani ko‘radi. Keyingi scope: real pilot/professional review, FX/transactions/ledger alohida.

## 2026-12-31 JST — Finance tasdiqlash — CORS hotfix lokalda tekshirildi

Owner MFA ulangan bo‘lsa ham “Tasdiqlash”dan so‘ng generic permission/unknown-outcome xatosini ko‘rsatdi. Production OPTIONS javobi aynan tasdiqlandi: origin to‘g‘ri, lekin Access-Control-Allow-Headers ichida Idempotency-Key yo‘q. Browser POSTni API/DBga yubormasdan bloklagan. DEMO_2 frozen/version9, correction submitted245000.00, owner approval receipt0, effect1; user tasdiqlashi bajarilmagan. Bu MFA yoki owner permissionini kengaytirish talabi emas, transport konfiguratsiyasi xatosi.

Server CORS shared businessCors moduliga ajratildi va faqat Idempotency-Key allowlistga qo‘shildi. Mavjud3 origin/method/credentials/expiry va Auth/MFA/native tenant/maker-checker/audit/idempotency talablari o‘zgarmadi; wildcard yoki security bypass yo‘q. Frontend tasdiqlangan server javobi olinmagan holatni ruxsat xatosi deb atamaydi; unknown-outcome uchun aynan bir key bilan explicit retry/receipt saqlanadi, avtomatik mutation retry yo‘q. Oldingi browser sinovlari ko‘proq read flow edi; yangi actual browser-origin correction-approve regressiyasi bu test bo‘shlig‘ini yopadi.

Local real Auth/MFA/Edge/PostgreSQL+Chromium46/46 PASS. Parallel ikki haqiqiy browser POST correction-approve: biri200, biri409, bitta effect. No-MFA/self/cross-tenant/replay/reversal/audit redaction tekshiruvlari saqlangan.3 yangi CORS testi whitelistdagi Auth/tenant/idempotency preflightini, begona origin deny va401 response ko‘rinishini tekshiradi. Backend311/311, frontend277/277, full typechecks0, lint/fmt/build/security12/audit0 high-critical PASS. Production hali v83, deploy PENDING. Ownerning DEMO_2 taklifi va MFA omiliga tegilmadi.

[STATUS](STATUS.md). CI → backend hotfix → frontend → production browser preflight/401 smoke va pending holatini tekshirish. Keyin owner yangi6 xonali MFA kodini tasdiqlab, DEMO_2ni bir marta tasdiqlaydi.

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

### Lokal demo datasetni qayta yaratish

Faqat mavjud izolyatsiyalangan `g1-auth-acceptance-20261229` stack uchun:

```sh
node scripts/seed-local-business.mjs /tmp/ai-concierge-real-auth-20261229 /tmp/ai-concierge-corrections-release/local-demo-credentials.json
```

Ikkinchi argumentdagi credential fayl private0600; uni commit yoki chatga ko‘chirmang. Dataset proof `seed-final.log` va `seed-idempotent.log`. Five-per-table scope22 biznes jadvali; finance audit/version/receipt va Realtime hintlar amallardan tabiiy hosil bo‘ladi, ularga sun’iy5 limit qo‘yilmaydi. HR Candidate501, security scanner/JIT, password-reset/invite tokenlari va provider/email/send oqimlari biznes namunasi bilan faollashtirilmaydi. RAG embedding/chunk va Storage binary namunalari alohida ingest talab qiladi; placeholder bilan muvaffaqiyatli ingest deyilmaydi.

## 2026-12-31 JST — Tuzatish/reversal va barcha lokal biznes modullari uchun synthetic dataset

Owner lokal implement/test/docs va GitHub push/production deploy/smoke’ni tasdiqladi. Baseline main79c01ae; oldin openingni freeze/archive qilish bor, linked correction/reversal yo‘q edi. Endi muzlatilgan UZS hisobga manba reference’i va sabab bilan yangi correction yoki reversal taklifi yuboriladi. Alohida draft bosqichi yo‘q: yuborish submitted yaratadi. Maker qaytarib oladi; boshqa leader/company_admin rad etadi yoki yangi300s TOTP/AAL2 bilan sourceVerified=true tasdiqlaydi. Taklif muallifi ham, asl hisob yaratuvchisi ham o‘z yozuvini tasdiqlamaydi, hatto roli yoki sessioni o‘zgarsa ham.

Yangi private.finance_corrections va immutable finance_balance_effects, RLS+FORCE va to‘g‘ridan-to‘g‘ri browser/service DML taqiqi. Bitta pending taklif/hisob; version CAS, oldingi effect linki, tenant serialization, IAM/session guard, joriy ruxsat va MFA recheck, idempotency hamda metadata audit bir transactionda. Audit xatosi effect/proposal/account/receiptni rollback qiladi. Pending taklifda archive taqiqlangan. Asl opening/initial_balance/cutover o‘zgarmaydi. Correction oldingi amaldagi summani bekor qilganini va yangi summani saqlaydi, hisob active bo‘ladi. Reversal amount=null va status=reversed; hisob frozen qoladi, UI hech qachon buni tasdiqlangan0 deb ko‘rsatmaydi. Reversalni takrorlash taqiqlangan; yangi mustaqil correction orqali haqiqiy0 ham tasdiqlanishi mumkin. UI asl/effective qoldiq va oxirgi100 effectni ajratadi, 4 til va mavjud private-state clearing saqlangan. Bu opening tuzatishi, ledger/transaction reversal yoki joriy bank balansi emas.

Lokal-only scripts/seed-local-business.mjs: alohida local-business-demo-v1,5 synthetic Auth foydalanuvchi/rol va5 kompaniya;22 biznes jadvalining har birida5 yozuv. HR, task, Inbox, document/template/generated, notification, web AI conversation/message/feedback, knowledge, catalog/inert cancelled order, contact CRM, expired subscription/cancelled payment va Finance account/opening/initial/correction/effect. Billing bir tenantga bitta subscription chekloviga muvofiq5 kompaniyaga taqsimlangan; boshqa namunalar asosiy demo tenantda. Finance faqat haqiqiy lokal Auth/API/TOTP bilan, maker-checker/auditni chetlab o‘tmasdan yaratildi:3 correction va2 reversal. Qayta run bir xil id/key bilan dublikat yaratmaydi. API loopback va aniq Docker project labeli majburiy; remote/wrong-project guard2/2 PASS. Credential/MFA sir fayli faqat /tmp/0600, Git/docs/logda sir yo‘q. Seed avtomatik migration/deploy tarkibida bajarilmaydi. Telegram bot/webhook, haqiqiy provider, xavfsizlik/audit/usage telemetry va hali implement qilinmagan modullarga soxta natija yaratilmagan. Generated document namunalarida file yo‘q, download isboti deyilmaydi. Productionga ushbu dataset ko‘chirilmaydi.

[STATUS](STATUS.md). Release CI va production smoke natijalarini qayd etish; keyin owner UI review va haqiqiy pilot sana/manba/checker/professional acceptance. FX opening, transactions/import/ledger/payroll va full Auth/Storage DR alohida.

> Production release / 2026-12-30: Production47 migrations/bright-api82, native tenant/maker-checker/MFA, atomic audit/idempotency/private registr/freeze/archive; PR20/CI305+269, production44 role/Auth/MFA/browser +14 artifact PASS. To‘liq Finance A/transactions/FX/correction hali qolgan. R-026 **Partial — deployed accounts/UZS openings**. Keyingi aniq qadam: owner production Moliya → Hisoblar ekranini va ikki shaxsli approval oqimini review qiladi. Haqiqiy pilot cutover/source/checker shaxsi va professional review, linked correction/reversal alohida qoladi; real pilot qoldig‘i avtomatik kiritilmadi. Foreign opening/history FX/rounding, transactions/import/simulator/ledger/payroll bu releasega kirmaydi. Yangi implementation yoki real-data batch alohida scope bilan. [STATUS](STATUS.md). Earlier local/pending entries are historical; PR20 production evidence supersedes their deployment qualifiers.

> Current local v0.6 / 2026-12-30: Owner qolgan AB-D05…08 tavsiyalarini tasdiqlab, hisoblar va UZS boshlang‘ich qoldiqlarini lokal implement/test/docs bilan bajarishni so‘radi. Baseline main@ae77c35; oldin8 qarordan4 tasi tasdiqlangan va productionda faqat estimator bor edi. Endi AB-D01…08 siyosatlari owner-approved (8/8), lokal coding ruxsati bor; push/deploy yo‘q. Bu FA-01dagi barcha20 qaror, haqiqiy cutover/source/reviewer yoki real-data go-live tasdiqlandi degani emas. R-026 **Partial — local accounts/UZS openings; deployed read-only estimator**. Keyingi birinchi action: owner lokal Hisoblar ekranini va ikki shaxsli approval oqimini ko‘rib chiqadi. Real pilot sanasi/manbalar/checker shaxsi va professional review, linked correction/reversal hamda backup/restore/fresh full replay go-live gate’lari qoladi. Foreign opening/historical CBU/FX rounding, bank import/simulator/transactions/ledger/payroll alohida. Production46 migrations/bright-api81 oldingi qayd bo‘yicha; bu batch remote holatni o‘zgartirmadi va qayta tekshirmadi. Alohida push/deploy ko‘rsatmasisiz lokalda qoladi. [STATUS](STATUS.md). Earlier dated planning/publication records below remain historical.

> 2026-12-30 · Release outcome: GitHub CI52763450798 SUCCESS: backend285/285, frontend42 files/251/251, full backend/frontend typecheck, focused PGlite75/75, deploy-env14/14, build/security gates va production dependency audit PASS. Netlify production attempt6b350bfd4d5cc9d94a19c9fd aynan2ccba47 uchun state=error: “Canceled build due to no content change”, published_at=null. Yangi artifact nashr qilinmadi; muvaffaqiyatli app deploy deb da’vo qilinmaydi. Oldingi production6b3503b2c9e9b9a8faf17266 (775c0c7)/bright-api81 saqlandi. Keraksiz majburiy rebuild yoki backend redeploy bajarilmadi. [STATUS](STATUS.md).

> 2026-12-30 · AB-D04 owner-01 / v0.5: Owner AB-D04ni tasdiqladi: accounting/accountant hisob/openingni tayyorlab yuboradi, boshqa faol leader/company_admin tekshiradi va tasdiqlaydi. Maker o‘z yozuvini, ikki rol yoki boshqa session bilan ham, tasdiqlamaydi. Rahbar draft tayyorlasa boshqa vakolatli shaxs checker bo‘ladi. Xato sabab bilan qaytariladi, maker tuzatib qayta yuboradi; yangi versiya qayta tasdiqlanadi. Qoida summadan qat’i nazar amal qiladi. Mustaqil checker yo‘q bo‘lsa submitted qoladi, account faollashmaydi. AB-D01…04 owner-approved, AB-D05…08 ochiq:4 approved policies+4 open. Aniq cutover/source/professional review va qolgan gate’lar saqlanadi. Owner deploymentni boshlashni so‘radi. Hozir mavjud25 faylli docs-only FA-05 reja/qarorlar release’i GitHub → CI → Netlify production tartibida chiqariladi. Account/opening implementationi hali yo‘q; bu ruxsat yozilmagan modulni deploy qilingan deb ko‘rsatmaydi va yangi coding/SQL/real opening activation ruxsati deb olinmaydi. Backend/schema/env/secrets o‘zgarmaydi. Release natijasi PENDING; yangi dalil keyingi entryda.

> 2026-12-30 · AB-D03 owner-01 / v0.4: Owner AB-D03 tavsiyasini tasdiqladi: UZS/USD/EUR/RUB pul summalari ko‘pi bilan2 kasr raqami, JPY kasrsiz; butun qism ko‘pi bilan12 raqam. Maksimum UZS/USD/EUR/RUB uchun999999999999.99, JPY uchun999999999999. Ortiqcha kasr rad etiladi, avtomatik yaxlitlash yo‘q. Opening0 yoki musbat; negative opening/overdraft hozircha yo‘q. Bu saqlanadigan hisob/opening pul summasi siyosati, CBU kursi aniqligiga tatbiq qilinmaydi; texnik maksimum xarajatni tasdiqlash limiti emas. AB-D01…03 owner-approved, AB-D04…08 ochiq:3 approved policies+5 open. Aniq cutover sana/source/buxgalter review, FX rounding/revaluation va qolgan FA01-D-09 bandlari ochiq; yangi schema yoki implementation tasdiqlanmadi.

> 2026-12-30 · AB-D02 owner-01 / v0.3: Owner boshlang‘ich qoldiq uchun sana siyosatini tasdiqladi: kompaniya/tenant uchun bitta cutover sana; Asia/Tashkent bo‘yicha shu kun boshlanishidan oldingi mavjud pul opening, shu kun boshidan keyingi operatsiyalar alohida hisoblanadi. Oy boshidan boshlash afzal variant; aniq boshlash sanasi keyin pilot kompaniya va buxgalter bilan belgilanadi. Misoldagi1-yanvar haqiqiy tanlangan sana emas. Source dalili va buxgalter review’i kutilmoqda; FA01-D-07 to‘liq yopilmadi. AB-D01 va AB-D02 siyosati owner-approved, AB-D03…08 ochiq:2 tasdiqlangan siyosat +6 ochiq. Kodlash/real activation/push/deploy ruxsati emas.

> 2026-12-30 · AB-D01 owner-01 / v0.2: Owner hisoblarni UZS, USD, EUR, JPY va RUBda yaratish, har hisobni bitta valyutada yuritish va avval UZS hisoblarini faollashtirish variantini aniq tasdiqladi. Foreign hisoblar draft holatda tayyorlanadi; boshlang‘ich qoldig‘ini faollashtirish historical CBU/rounding va boshqa tegishli gate’lar yopilguncha ochilmaydi. AB-D01 owner-approved, AB-D02…08 ochiq:1 tasdiqlangan +7 ochiq. Bu tanlov FA-01dagi20 qarorni yopmaydi, yangi kodlash/real-data/push/deploy ruxsati bermaydi. R-026 Partial — deployed read-only estimator saqlanadi.

Sana: 2026-12-30. Versiya: FA-05 plan v0.6. Holat: **taklif — implementation tasdiqlanmagan**. Owner bu batchda aniq ishlar, ruxsatlar va tartibni tayyorlashni so‘radi. Faqat lokal hujjatlar; kod, SQL, config, push yoki deploy yo‘q. Quyidagi yangi defaultlar tavsiya, owner/buxgalter tasdig‘i emas.

Manbalar: [hisob siyosati](FINANCE_A_POLICY.md), [Business OS §2–6](BUSINESS_OS_DESIGN.md), [ADR-002](adr/ADR-002-privileged-access.md), [ADR-003](adr/ADR-003-finance-erp.md), [audit kontrakti](AUDIT_KPI_CONTRACT.md), [joriy holat](STATUS.md). R-026 **Partial — deployed read-only estimator** bo‘lib qoladi. FA-02 permission, FA-03 model/API va FA-04 transactional integrity bu FA-05 bo‘lagining zarur old shartlari; ularning to‘liq boshqa finance modullarini hozir bajarish taklif qilinmaydi.

## 1. Tekshirilgan asos va kamchiliklar

Lokal baseline `main@4ce28f6`; ushbu batchdagi source review:

| Bor | Keyingi bo‘lak uchun yetishmaydi |
|---|---|
| `services/finance/foundation.ts`: 5 valyuta, decimal-string/BigInt, UZS base, CBU, Asia/Tashkent | Pulning saqlash aniqligi/max qiymati va rounding policy; 128 belgi faqat estimator transport chegarasi |
| `routes/finance.ts`: faqat `POST /finance/estimate`; faol native membership/session, 4 rol, no-store | Hisob/opening saqlash, list/detail/write endpointlari va action-level permission |
| `FinancePage.tsx`: estimator, provenance, 4 til va stale-result himoyasi | Hisoblar ro‘yxati, qoldiq formasi, review/approval va versiya konfliktlari UI |
| Mavjud platform/native ajratilishi, fresh TOTP 300s helperi | Finance yozuvlari uchun alohida MFA/permission va commit-time revoke tekshiruvi |
| `appendAudit`: alohida metadata-only insert; umumiy DB auditda actor ba’zan unattributed | Moliyaviy mutation + tekshirilgan inson + audit + idempotency bitta DB tranzaksiyasida |
| Migrations reviewda finance account/opening jadvallari topilmadi | Tenant-scoped model/FK/unique/DB write boundary, synthetic replay/rollback testi |

Oxirgi qayd etilgan production dalili: PR19, bright-api81, estimator smoke46/46 + artifact14/14 + visual16/16. Bu batch productionni qayta tekshirmaydi; ushbu sonlar yangi hisoblar acceptance’i emas. SaaS `payments/subscriptions`, company profile bank rekviziti va HR salary moliyaviy registr yoki opening manbasi qilib olinmaydi.

## 2. Eng kichik yetkazib beriladigan bo‘lak

**Taklif:** kassa/bank hisob kartasi + bir dona dastlabki qoldiq + mustaqil review + atomik faollashtirish. Bu yerda “hisob” bank/kassa aktividir, ERP chart of accounts emas.

- Har hisob bitta tenant va bitta o‘zgarmas valyutaga tegishli. UZS/USD/EUR/JPY/RUB katalogi saqlanadi; barchasida account draft mumkin. Birinchi faollashtirishni UZSdan boshlash tavsiya etiladi. Foreign opening faollashtirish historical FX/rounding tasdiqlanib, testlanguncha yopiq.
- Minimal karta: nom, tenant ichidagi unique code, cash/bank turi, currency, holat, yaratuvchi/versiya; bank uchun maxfiy to‘liq raqam o‘rniga xavfsiz alias/oxirgi4 belgi. Bank credential, to‘liq rekvizit, fayl upload, export yoki connector bu bo‘lakka kirmaydi.
- Har haqiqiy bank/kassa manbasi uchun owner nazoratidagi barqaror, maxfiy credential bo‘lmagan `source_account_ref` kerak; tenant+turi+source reference+currency unique va archived yozuvlarda ham saqlanadi. Last4 yoki display nom identifikator emas. Checker manba mappingini tekshiradi; yangi code bilan ayni hisobni qayta ochish duplicate openingni oqlamaydi. Bu external bank verification amalga oshirildi degani emas.
- Opening: account reference, cutover date, asl summaning decimal-string qiymati, source type va nazorat qilinadigan reference, private qisqa izoh, policy/version, makerlar va approver. Raw statement fayli yoki real bank ma’lumoti Git/logga kiritilmaydi. Alohida evidence file kerak bo‘lsa private Storage/ACL/retention scope’i avval tasdiqlanadi.
- Nol **aniq kiritilib tasdiqlanadi**; opening yo‘qligi nol deb olinmaydi. Taklif: bu pilotda negative opening/overdraft rad; zarur bo‘lsa alohida policy.
- Foreign valyuta summalari kurs dalilisiz jamlanmaydi. Estimatorning bugungi bahosi stored opening UZS qiymatini almashtirmaydi. Historical valuation kerak bo‘lsa requested/effective date, source, rate, nominal, fetched_at va calculation/policy version immutable snapshot bo‘ladi; provider tarmoq chaqiruvi DB lock ichida bajarilmaydi.
- Hozirgi bo‘lakda operatsiyalar yo‘q: ko‘rsatiladigan qiymat **“tasdiqlangan boshlang‘ich qoldiq, cutover holatiga”**. Uni joriy bank balansi, revenue, cash-flow yoki profit deb atash yo‘q. Umumiy finance KPI unavailable qoladi.
- Dastlab bir hisobga bitta initial opening effect. Faollashgach currency/cutover/amount overwrite yoki delete yo‘q. Xato aniqlansa accountdan keyingi foydalanish to‘xtaydi; linked correction/reversal kontrakti alohida tasdiqlanadi. Archive/recreate bilan tarixiy openingni qayta qo‘shish taqiqlanadi. Archive tarixni saqlaydi; pul yechish yoki hisob davrini yopish degani emas.

## 3. Faollashtirishdan oldingi qarorlar

| ID | Tavsiya etiladigan variant | Tasdiq / nima bloklanadi |
|---|---|---|
| AB-D01 | **Owner tasdiqlagan:** UZS, USD, EUR, JPY, RUBda hisob yaratish; har hisob bitta valyutada, avval UZS hisoblarini faollashtirish | Ownerning joriy suhbatdagi aniq tasdig‘i, 2026-12-30; scope tanlandi. Kodlash/real activation ruxsati emas; boshqa gate’lar ochiq |
| AB-D02 | **Owner sana siyosatini tasdiqlagan:** tenant uchun bitta cutover sana; Asia/Tashkent kun boshlanishidan oldingi qoldiq, operatsiyalar shu kun boshidan. Oy boshi afzal | Ownerning joriy chat tasdig‘i, 2026-12-30. Aniq sana keyin pilot kompaniya+buxgalter bilan; source/review ochiq. Real activation va FA01-D-07 closure tasdiqlanmagan |
| AB-D03 | **Owner tasdiqlagan:** UZS/USD/EUR/RUB ko‘pi bilan2 kasr, JPY0 kasr; butun qism12 raqam. Max999999999999.99 (JPY999999999999); excess fraction reject, silent rounding yo‘q; opening≥0 | Joriy chat tasdig‘i, 2026-12-30. CBU kurs aniqligi alohida; bu texnik chegara, approval limiti emas. DB type/implementation, FX rounding va FA01-D-09 professional review hali ochiq |
| AB-D04 | **Owner tasdiqlagan:** accounting/accountant tayyorlaydi; boshqa faol leader/company_admin tasdiqlaydi; self-approval/ikki rol bypass yo‘q. Rahbar maker bo‘lsa boshqa checker. Xato sabab bilan qaytib, tuzatishdan keyin qayta submit/approve; summadan qat’i nazar | Joriy chat tasdig‘i,2026-12-30. Checker yo‘q bo‘lsa submitted, activation yo‘q. Konkret checker shaxsi pilotda belgilanadi; MFA AB-D05 alohida |
| AB-D05 | **Owner tasdiqlagan:** approve/activation va archive uchun AAL2+so‘nggi300s TOTP; read/draft uchun active session. Freeze regular leader action, activation bermaydi | Owner explicit current-chat confirmation,2026-12-30; local implementation authorized, no push/deploy. |
| AB-D06 | **Owner tasdiqlagan:** manual source type/reference va balans sanasi, private izoh;4 native finance rol tenant read; bank alias/last4, upload/export keyin | Owner explicit current-chat confirmation,2026-12-30; local implementation authorized, no push/deploy. |
| AB-D07 | **Owner tasdiqlagan:** draft edit; posted overwrite/delete yo‘q; xatoda freeze, asl yozuv saqlanadi. Linked independent correction alohida, real-data gate | Owner explicit current-chat confirmation,2026-12-30; local implementation authorized, no push/deploy. |
| AB-D08 | **Owner tasdiqlagan:** UZS activation avval; foreign draft only, keyin historical CBU snapshot/rounding. Latest estimator eski qiymatni almashtirmaydi | Owner explicit current-chat confirmation,2026-12-30; local implementation authorized, no push/deploy. |

AB-D01…08 siyosatlari **owner tasdiqlagan (8/8)**, ushbu hisoblar/UZS opening scope’i uchun lokal coding ruxsati bor. Professional review va aniq pilot cutover/source/checker, real-data correction/go-live gate’lari ochiq. Quyidagi oldingi planning cheklovlari joriy lokal ruxsat doirasida tarixiy; push/deploy alohida.

## 4. Taklif etilgan ruxsatlar

Quyidagi barcha “ha” faol native tenant/session, DBdagi joriy rol va obyektning shu tenantga tegishliligi bilan shartlangan. Role label frontenddan olinmaydi. `accountant`/`accounting` bir xil finance tayyorlovchi sifatida mapping qilinishi taklif; mavjud estimator permission yangi write granti emas.

| Amal | leader / company_admin | accounting / accountant | HR / manager / department_head / employee | super_admin / sub_admin / unknown |
|---|---|---|---|---|
| Account/opening list va detail | Shu tenant read | Shu tenant read | Yo‘q | Yo‘q |
| Account/opening draft yaratish | Ha, maker sifatida | Ha | Yo‘q | Yo‘q |
| Draft edit/cancel, submit, withdraw | Faqat o‘zi yaratgan draft; status/version sharti | Faqat o‘zi yaratgan draft; status/version sharti | Yo‘q | Yo‘q |
| Submitted versiyani reject | Ha, boshqa maker bo‘lsa, sabab bilan | Yo‘q | Yo‘q | Yo‘q |
| Approve + initial effect + activate | Ha, mustaqil checker + fresh MFA | Yo‘q | Yo‘q | Yo‘q |
| Active hisobni archive | Ha + fresh MFA; tarix saqlanadi | Yo‘q | Yo‘q | Yo‘q |
| Posted openingni edit/delete, currency/cutover almashtirish | Yo‘q | Yo‘q | Yo‘q | Yo‘q |
| Finance support JIT, export, role grant, payment | Bu bo‘lakda yo‘q | Bu bo‘lakda yo‘q | Yo‘q | Yo‘q |

Ikki rolga ega bo‘lish self-approvalni ochmaydi. Account/openingni yaratgan, pul/cutover/source maydonlarini tahrirlagan yoki submit qilgan har identity ushbu versiyaning makeridir; boshqa rol/session orqali checker bo‘lolmaydi. Draft egasini almashtirib cheklovni chetlab o‘tish yo‘q. Rahbar boshqa draftni tahrirlash o‘rniga reject qiladi. Department maydoni label bo‘lsa bank read uchun ruxsat bermaydi; department budget view keyin. Joriy JIT faqat document/task/employee_profile doirasida, finance’ga kengaytirilmaydi. Platform assignment + native role aralash identity ham native finance’dan rad. AI uchun autonomous finance maker/checker/payment tool berilmaydi.

## 5. Lifecycle, model va xavfsizlik kontrakti

- Account: `draft → active → archived`. Opening proposal: `draft → submitted → posted`; reject/withdraw eski submitted versiyani yopib, yangi draft versiyasi talab qiladi. Approval qarori, opening effect, account activation, canonical inson aktori va audit **bitta commit**; alohida “approved, lekin effect yo‘q” holat yaratilmaydi. `posted` bu bo‘lakda faqat initial openingni registrga qabul qilish, ERP journal yoki bank payment emas.
- API loyihasi (hali mavjud emas): `GET/POST /finance/accounts`, `GET /finance/accounts/:id`, `PATCH /finance/accounts/:id/draft`, `POST /finance/accounts/:id/opening`, `PATCH /finance/openings/:id/draft`, `POST /finance/openings/:id/{submit,withdraw,reject,approve}`, `POST /finance/accounts/:id/archive`; draft cancel alohida lifecycle action. Mavjud bright-api prefix/router convention saqlanadi, yangi top-level API migratsiyasi yo‘q. Body allowlist: actor/role/tenant/status/approved_by/balance injection rad.
- Mutationlarda `expected_version` va idempotency key; tenant+action+actor doirasida payload fingerprint/reply reference. Bir xil key/mazmun qaytishi ikkinchi effect emas; boshqa mazmun409. Replay javobi ham joriy ruxsatni tekshiradi; eski key revoke’dan keyin ma’lumot chiqarmaydi. Aniq endpoint/error/body hajmi/rate-limitlar FA-05-03da belgilanadi.
- Model loyihasi: Account, OpeningProposal/immutable version, AcceptedOpening effect, MutationReceipt va finance audit record. Account+tenant composite FK, tenant-code unique, bitta initial opening unique, state/version checks. Full SQL va nomlar FA-05-03 review’ida; jadval hozir yaratilmaydi.
- DB chegarasi: finance uchun private/RLS default-deny model; browser `anon/authenticated`ga business table CRUD yoki privileged RPC EXECUTE yo‘q. Trusted serverga faqat zarur service-only read/transition RPC; broad table/default grants yo‘q. SECURITY DEFINER bo‘lsa fixed search_path, minimal owner/execute grant va ichki tenant/session/role tekshiruvi. RLSni chetlovchi service keyning o‘zi user vakolati bo‘lmaydi.
- DB transaction account/proposal va tegishli authorization yozuvlarini mos lock tartibida tekshiradi; active tenant/membership/session, current maker/checker, verified fresh MFA va expected version commit chegarasida qayta baholanadi. Concurrent revoke/block/approve uchun serialization kontrakti testlanadi. Client yuborgan actor/session/MFA flag ishonch manbasi emas; Hono verified context DBga trusted port orqali o‘tadi. Detallangan isbot FA-05-03/04 gate.
- Approved versiya amount/date/sourcega bog‘langan. Bitta accountga parallel ikki approve faqat bir initial effect beradi; revoke oldin linearize bo‘lsa mutation rad, commit oldin bo‘lsa keyingi access rad. Provider call va notification DB lock ichida yo‘q. Notification faqat commitdan keyin, sensitive summalarsiz; bu batch yangi Realtime publication qo‘shmaydi.
- `appendAudit`ni oldin/keyin chaqirishning o‘zi transactional finance auditi emas. Atomic auditda verified actor/action/target/version/outcome/server trace/policy, raw amount/bank detail/private izoh/token yo‘q. Moliyaviy qiymatlar alohida ACL bilan himoyalangan immutable business versiyada saqlanadi. Audit xatosida write rollback; read ham disclosure’dan oldin fail-closed audit. Barcha tarixiy auditni qayta yozish yo‘q.
- UI/API `private,no-store`; read ham server ACL. Tenant/token/rol switch, logout/offline/hidden va deny paytida private state tozalanadi; late javoblar chiqmaydi. Reconnect/reloadda qayta authorized fetch. Mutation avtomatik retry qilinmaydi; timeoutdan keyin idempotency orqali authorized status lookup, yangi request bilan duplicate emas.

## 6. Bajarish tartibi va qabul mezoni

Har qator hozir **Planned**, bajarilgan kod yoki test emas. Keyingi implementation kichik lokal batchlarga ajratiladi.

| Tartib / ID | Aniq ish | Bog‘liqlik va tugallanish dalili |
|---|---|---|
| 1 · FA-05-01 | AB-D01…08ni review; UZS pilot, cutover/source, scale/max va checkerlarni yozma belgilash | Owner/buxgalter/security; tegishli qaror sign-off va synthetic expected qiymatlar; coding approval alohida |
| 2 · FA-05-02 | Har action/field/role uchun FA-02 matritsasini executable policy kontraktiga aylantirish | 01; native/platform/department/maker/MFA deny va role mapping review |
| 3 · FA-05-03 | FA-03/G4 API, DB, lock/revoke, numeric, idempotency, atomic actor/audit va rollback dizayni | 01–02; migration diff loyihasi, compatibility/error contract, grants inventory; implement qilishdan oldin review |
| 4 · FA-05-04 | Minimal lokal migration + transactional read/transition boundary | 03 + coding ruxsati; synthetic fresh replay va upgrade, constraints/grants/audit/revoke pgTAP; buzuvchi reset yo‘q |
| 5 · FA-05-05 | Account draft/list/detail/edit/cancel API va domain qoidalari | 04; tenant/role/version/injection/normalization unit+HTTP testlari |
| 6 · FA-05-06 | UZS opening draft/submit/withdraw/reject + atomic approve/activate | 04–05; duplicate, self-approval, parallel approve, revoked session/MFA, audit outage/rollback haqiqiy DB testlari |
| 7 · FA-05-07 | Native Finance: Hisoblar, karta, opening forma, review va tasdiq tarixi | 05–06; UZ/EN/RU/JA, keyboard/mobile/light/dark, amount as-of label, missing/zero/error/conflict/MFA state; testlari bilan |
| 8 · FA-05-08 | Archive va xato qoldiqni bloklash/recovery yo‘li | 06–07; immutable history, no reopen/delete/currency swap, owner tasdiqlagan correction handoff. Safe recovery hal bo‘lmasa real-data activation yopiq |
| 9 · FA-05-09 | Ikki tenant/9 rol + manager alias bilan real local Auth/PostgREST/DB/browser acceptance | 04–08; quyidagi16 ssenariy dalillari, fixture cleanup, G1/estimator regression |
| 10 · FA-05-10 | FX opening uchun alohida historical CBU/rounding sub-batch | AB-D08 + D-09 va06/09; currency/rate/effective/cutover fixtures. Bu UZS lokal bo‘lagini bloklamaydi, foreign activationni bloklaydi |
| 11 · FA-05-11 | Lokal owner review, 4 til docs va release checkpoint | 09; current capability/limitations va roll-forward/rollback dalili; app/backend typecheck/test/build/security gates |
| 12 · FA-05-12 | Alohida ruxsatdan keyingina GitHub/release/production smoke | 11 + owner push/deploy ruxsati; backup/restore readiness → migration → backend → frontend → synthetic smoke/cleanup. Hozir bajarilmaydi |

Tartib: **qarorlar → permission/API/DB kontrakti → lokal DB → accountlar → UZS opening/approval → UI/recovery → real local acceptance → owner review**. FX alohida qo‘shiladi. Model umumiy income/expense/transfer, AR/AP, payroll, import, period close yoki ERP ledgerga yashirin kengaymaydi. Real openingdan keyingi rollback ma’lumotni drop qilmaydi: writes to‘xtatish, audit/versiyalarni saqlash, mos old frontend/forward fix; backup restore alohida nazoratli qaror.

## 7. Rejalashtirilgan16 acceptance ssenariysi

Bu son testlar bajarildi degani emas; har ssenariy bir nechta assert bo‘lishi mumkin.

| ID | Tekshiruv / kutilgan natija |
|---|---|
| AB-T01 | 2 tenant list/detail/write va foreign FK/ID: boshqa tenant o‘qish/yozish/receipt orqali sizish yo‘q |
| AB-T02 | 9 rol + manager alias; revoked/blocked/unknown/mixed platform-native deny; faqat matritsadagi actionlar |
| AB-T03 | Draft owner/status/version; role/status/tenant/approved_by va bank ma’lumoti injection rad |
| AB-T04 | Self-approval, role/session switch, maker transfer va checker editing orqali bypass yo‘q; checker bo‘lmasa submitted |
| AB-T05 | Haqiqiy Auth AAL2/fresh300s TOTP, expired MFA, logout/session expiry, role revoke/tenant block va parallel revoke/approve |
| AB-T06 | Currency scale/max, malformed/exponent/float, ortiqcha kasr/negative reject; explicit zero posted, missing opening unavailable |
| AB-T07 | Cutover valid sana/Tashkent boundary, source evidence missing deny; keyingi historical import overlap qayta qo‘shilmasligi uchun kontrakt fixture |
| AB-T08 | Same key retry bitta effect; changed body409; timeout authorized status lookup, revoked actor replay deny |
| AB-T09 | Parallel approve/two proposals/submit-edit race: bitta initial opening, stale version409, no partial active account |
| AB-T10 | Audit failure write rollback va read no disclosure; stored business versionda aniq qiymat, audit/logda sensitive payload0 |
| AB-T11 | Browser direct tables/RPC, PostgREST embedding, service direct DML va SECURITY DEFINER grants/search_path bypass yo‘q |
| AB-T12 | Posted edit/delete/currency/cutover change deny; archive tarixni saqlaydi, reactivation yoki duplicate initial balance yo‘q |
| AB-T13 | Foreign draft mumkin, activation gated; historical snapshot/CBU outage/future/date/nominal/rounding/revaluation faqat FX sub-batch fixtures bilan |
| AB-T14 | UI4 til/mobile/light/dark/keyboard; nol/missing/error/409/MFA, double click, tenant switch, late response, hidden/offline/reconnect |
| AB-T15 | Account opening revenue/cash-flow/current-bank KPIga kirmaydi; estimator va SaaS billing izolatsiyasi regressiyasi |
| AB-T16 | Synthetic fresh replay+upgrade, backup/recovery rehearsal, local cleanup va audit retention; mavjud data/owner fayllari saqlanadi |

## 8. Ushbu reja bo‘yicha closeout

Docs-only verifikatsiya [eng yangi DEVLOG](DEVLOG.md)da: yangi4 til hujjati, bir xil AB-D/FA-05/AB-T IDlar va lokal linklar. Application test/build/migration/browser/remote smoke bu batchda bajarilmaydi. [PLAN](PLAN.md) faol tartibni saqlaydi; [STATUS](STATUS.md) runtime o‘zgarmaganini qayd etadi. Birinchi keyingi action — FA-05-01 / AB-D05: finance MFA siyosatini tanlash; keyin AB-D06…08. Hozir hech qanday implementatsiya yoki nashr ruxsati talab qilinmayapti.

## Local implementation — finance-accounts-v1

Local verification: backend **305/305** (20 new), frontend **44 files/269/269** (18 new), full backend/frontend typecheck0, new backend/script lint6 files PASS; DB pgTAP **9 files/275/275** (81 new); focused PGlite finance18/18 + resource75/75 PASS. Real local Auth/Edge/PostgREST/PostgreSQL/TOTP plus read-only mobile browser UZ/EN/RU/JA: **45/45 PASS**, runtime errors0/overflow0. Browser checks read approved snapshots; they do not certify every UI mutation flow. UI mutations also have React/API tests, real mutation integrity uses Auth/HTTP/DB tests. Build Vite6.4.3 PASS: index-CNHy4r-8.js/index-r7zeDr14.css (synthetic environment, not production). Security12 files/deploy-env14/14/production dependency audit0 high-critical PASS. Existing chunk/dynamic-import/Browserslist warnings remain.

Local migration20261230135852_finance_accounts_openings.sql: private7 tables + service-only finance_accounts_command RPC; browser/direct service table DML denied; RLS+FORCE, immutable initial balances/business versions/audit, exact decimal strings and numeric(14,2), UZS-only opening. Statement-level IAM exclusive / finance shared advisory guard, per-tenant finance serialization and session locks serialize platform/membership/tenant changes and approval. No Auth schema triggers, no raw Realtime publication. New HTTP routes use verified Auth/session/expiry and request bounds8KiB/3s; approve/archive require verified recent300s TOTP+AAL2 in both Edge and DB. Metadata audit and write share one transaction; audit failure rolls back, reads fail closed. Idempotency scoped tenant/actor/key with action/payload match, version conflict409 and reauthorization before replay. Read list50/page, detail history latest100; no invented totals. Cache private/no-store.

Account states draft/active/frozen/archived/cancelled; opening draft/submitted/posted/rejected/withdrawn/cancelled. Rejected/withdrawn proposals retained; resubmission uses new proposal/version. Independent leader/company_admin checker, creator cannot self-approve through another role/session. Explicit sourceVerified confirmation required. First approved UZS opening establishes the tenant cutover date supplied by the user, never an invented pilot date; subsequent dates must match. Future cutover cannot activate early. Source type/reference and balance-as-of date are stored; this is not external evidence certification. No separate document issue-date field or file upload. Posted record overwrite/delete/reopen absent; freeze records private reason, archive preserves history. Linked correction/reversal remains a separate implementation before real-data go-live. Amount is an approved initial balance at cutover, not current bank balance/revenue/cash-flow/profit; reporting KPIs unchanged.

UI: Accounts tab beside existing CBU estimator, five-currency account drafts, own draft edit/cancel, UZS opening/source/note/date form, submit/withdraw, independent source-confirmed review/reject/approve, history/freeze/archive and existing MFA panel. Four locales, light/dark/mobile/keyboard. Tenant/token/user/role remount, hidden/offline/deny clearing, abort/generation isolation, reconnect/visible15s refetch (12s HTTP bound, not instant push revocation). No automatic mutation retries; unknown outcome offers explicit authorized receipt lookup or identical-key resend. Currency/cutover/approved amount cannot be overwritten. No finance JIT/export/connector/bank credentials; HR/manager/department/employee/platform and mixed platform/native identities denied. ACCOUNTANT gains no unrelated access.

Cleanup/read-back:40 synthetic Auth users from4 harness runs removed, memberships/notifications/Realtime hints0. Immutable synthetic history deliberately retained in8 blocked local tenants:20 accounts/4 initial balances/86 finance audit rows; no historical audit purge. Original15 owner paths hash-preserved. Existing isolated local DB upgraded/prototyped; final RPC replaced during iteration, local CLI history repaired after verification, schema_migrations47. PGlite verifies fresh finance schema in a minimal fixture; **no fresh full47-migration Supabase replay or backup/restore rehearsal claimed**. Earlier successful46-migration evidence is not relabelled. Advisor ERROR0/WARN1 (existing public vector); no new security finding.

Retained diagnostics: initial HTTP Context overload typing fixed using explicit Hono Context; SQL fixture required Auth factor timestamps/AMR id/membership full_name, and list SQL alias ambiguity was fixed before final275/275. First browser attempts stopped at closed mobile navigation and then duplicate synthetic account names; real hamburger/backdrop plus account-ID selector gave final45/45, no force-click/security bypass. Failure logs/screenshot retained. A source-copy attempt entered ignored node_modules, was stopped; only local copy/runtime touched, no repo dependencies changed. These synthetic failed attempts explain retained fixture counts. No production request/DB/env/secret/provider/push/deploy/commit in this batch.

Evidence/checkpoint: /tmp/ai-concierge-finance-accounts-local-20261230/ — {backend-full,backend-targeted,backend-types,frontend-final,frontend-types,db-verified,pgtap-full,pglite,resource-pglite,live-verified,build-final,security-final,deploy-env,audit,advisors,lint-final}.log; {live,cleanup}-proof.json; accounts-{en,uz,ru,ja}.png; initial failure logs/browser-failure files; CHECKPOINT.md. Source paths: supabase/functions/server/{index.ts,routes/finance-accounts{,.test}.ts,services/finance/accounts{,.test}.ts}; migration20261230135852; tests/database/finance_accounts.test.sql; tests/integration/finance_accounts.test.mjs; scripts/test-finance-accounts.mjs; .github/workflows/ci.yml; frontend/src/{features/finance/{api/accountsApi.ts,pages/{AccountsWorkspace,FinancePage}.tsx,__tests__/{AccountsWorkspace.test.tsx,accountsApi.test.ts}},app/{accountsTranslations,i18n}.ts,styles/workplace.css}; docs/{FINANCE_A_ACCOUNTS_OPENING,FINANCE_A_POLICY,DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE}.md + English/Russian/日本語; docs/README.md. No ROADMAP change: phase/product direction unchanged.

R-026 **Partial — local accounts/UZS openings; deployed read-only estimator**. Keyingi birinchi action: owner lokal Hisoblar ekranini va ikki shaxsli approval oqimini ko‘rib chiqadi. Real pilot sanasi/manbalar/checker shaxsi va professional review, linked correction/reversal hamda backup/restore/fresh full replay go-live gate’lari qoladi. Foreign opening/historical CBU/FX rounding, bank import/simulator/transactions/ledger/payroll alohida. Production46 migrations/bright-api81 oldingi qayd bo‘yicha; bu batch remote holatni o‘zgartirmadi va qayta tekshirmadi. Alohida push/deploy ko‘rsatmasisiz lokalda qoladi.
