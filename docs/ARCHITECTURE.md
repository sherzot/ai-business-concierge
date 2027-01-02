# ARCHITECTURE.md — AI Business Concierge

## 2027-01-02 JST — FA-10 production

PR29 source f64effb16c85fc26624d3318e496e222ba42ce03 → first main0be9c467e89f9216d484b9e5c8e1768e0ed8776c; PR30 source b7f3ec7fe62d06e777e3f39248a8a12f5413717d → final application mainf20ea1301821f999040ec441b292fca6fbcd125e. Production54 migrations; bright-api89 ACTIVE, verify_jwt=false with verified app Auth, source SHA256 ef5141cd7e754ea2565f288e4c192d4007714cf6b34e02a4ef0ae75c07e5b29b. Netlify6b38ad2518de1ffa85c37b90 production ready/published2027-01-02T07:54:46.108Z,31s; commitf20ea1301821f999040ec441b292fca6fbcd125e.

Native4 finance-reports-v1/private forced-RLS/source-bound runs/current ACL/atomic audit/read-export MFA; no monetary writes or extra approval/JIT/AI grants. Client API_BASE_URL owns /v1; relative report path /finance/reports (PR30). Legacy G1/accrual boundaries retained. Physical retention/purge and real-source gates remain.

## 2027-01-02 JST — FA-10 local

FA-10 lokal boundary: private forced-RLS readonly report projections/events; service-only finance_reports_command, trusted IAM→tenant finance lock; monetary writes yo‘q. Actor/tenant/scope/source-bound 5min run +50-row pages/full-filter totals/current ACL/stale409/atomic audit. Native4 read-export step-up MFA approval helperidan alohida. Eski close snapshot adapters SQL exact decimal text/null missing; separate finance-reports-v1, legacy g1-07-v1 saqlanadi. No automatic confidential JIT/department/AI grant. CSV≤10000rows/5MiB, private authenticated actor-bound download; run expiry physical purge emas, retention ownership gate ochiq.

## 2027-01-01 JST — FA-09 — budjet va hisob davrlari productionda

Owner push/deploy/smoke ruxsati bajarildi. [PR28](https://github.com/sherzot/ai-business-concierge/pull/28): source624daec5ea71278032da37b0a6e94deb75e37374 → application main4d792e90534e5a597301839d73779a0041858011. Production53 migrations; bright-api88 ACTIVE, existing verify_jwt=false/verified Auth boundary saqlangan; source SHA256 a4f578c629d00bb883f7affd6f52b137d36fda57ce9739a017e96531f6a3a50c. Netlify6b37592b7c85bc50ab515de2 production ready, published2027-01-01T07:44:07.140Z,25s, application main bilan mos. Assets /assets/index-BRScc7dP.js / /assets/index-AeYLuUCH.css.

Production smoke43/43 PASS: isolated synthetic tenantlarda real Auth/MFA/browser budget approval/replay/receipt, self/role/foreign/revoked membership deny, pending-close freeze, parallel close200/409, scoped24h reopen va opening mutation deny, immutable v1/reclose v2 va historical snapshot o‘z budjetini o‘qishi. Real-mode bank close verified adapter bo‘lmasa bloklanadi.4 til desktop/mobile8 ko‘rinish: ismlar/no UUID/runtime/overflow. Actual maker UI create-submit va mustaqil checker UI approve saqlandi. Public/artifact21/21: health200, anonymous401, production-only endpoints/CSP/HSTS, no secret/JWT va yangi budget/basis/scoped-expiry/asOf kontrakti shipped.3 synthetic Auth/membership tozalandi,2 tenant blocked, immutable history saqlandi. Postflight users0/memberships0; mavjud6 demo hisobning code/status/versioni o‘zgarmagan, DEMO_2active/v10 saqlandi. Real kompaniya yoki owner nomidan moliyaviy amal, bank execution va avtomatik budget demo seed yo‘q.

[PR CI53108075968](https://github.com/sherzot/ai-business-concierge/actions/runs/53108075968) va [main CI53108539280](https://github.com/sherzot/ai-business-concierge/actions/runs/53108539280) SUCCESS: backend360/frontend319/types0, PGlite75+51+45+68+45+56, deploy-env14/seedguards2/build/security12/audit0high-critical. Oldingi lokal fresh53/15pgTAP488/ACL-preserving restore488/Auth40 dalillari saqlangan, production43 bilan qo‘shilmaydi. Faqat20270101080000 migratsiya:5 BP forced-RLS, service RPCtrue/browserfalse/direct snapshot writefalse, old4 private cores servicefalse. Protected public/private schema/data va oldingi backend87 source nusxasi olindi. Parallel backup ephemeral CLI login to‘qnashuvi sequential retry’da tuzatildi; oldingi collation mismatch/circularFK warninglari saqlandi, extension/role/Auth policy o‘zgartirilmadi. Advisor old3 WARN unchanged; private deny-all INFO kutilgan. Production-data restore mashqi da’vosi yo‘q.

4 til DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE, canonical FA-09/policy/README yangilandi. Source42 yo‘l, owner16 fayl hash-o‘zgarmagan va release’dan tashqarida; hech qanday fayl/branch o‘chirilmagan. Exact committed archive backendga, main Git CD frontendga chiqarildi; testdan keyin app source o‘zgarmadi. Provider/env/dependency/Telegram o‘zgarmagan. Dalillar /tmp/ai-concierge-fa09-release/ logs/proofs/8screenshots/protected backups/CHECKPOINT.md.

Chegara: BP-D01…08 tasdiqlangan, alohida UZS payment budget; accrual accounting saqlanadi. Real Xalq CSV/source/privacy-retention/professional/cutover/checker acceptance ochiq, synthetic proof real-bank tayyorgarligi emas. R-026 partial: FA-09 deployed, FA-10 verified reports/FA-11 scoped UX/FA-12 full acceptance va ERP B/statutory close keyingi scope. Keyingi: owner production Moliya → Budjet va hisob davrlari review; FA-10 rejasini alohida so‘rov bilan boshlash.

## 2027-01-01 JST — FA-09 — BP-D01…08 tasdiqlandi, budjet va hisob davrlari lokalda

Browser → apiClient → bright-api → service-only finance_budget_command →5 private forced-RLS tables. Budget/mapping revisions, receipts/events/snapshots immutable; period state private. Common IAM→tenant lock, independent current-native checker/fresh DB MFA, expectedVersion va exactly-once receipts. FA-05…08 public wrappers old private coresga controlled delegatsiya qiladi; legacy locks/pending/expiry/scope va original/effect/carry-forward/coverage enforcement. Actual server SQL UZS operating payment basis; UI exact minor units, no money float. Close preflight/source fingerprints + snapshot/lock/receipt/audit atomic. Reopen actions/deadline; expiry no scheduler/no successful-close fabrication. Live actor names financial fingerprint emas, approved history stored snapshotdan. Private tables Data API/Realtimega publish qilinmaydi; HR/platform/AI/JIT grant kengaymaydi. Real bank format unverified bo‘lsa real-mode close deny. Bu faqat lokal, production boundary o‘zgarmadi.

## 2027-01-01 JST — FA-08 — CSV import va bank ko‘chirmalarini solishtirish productionda

[PR27](https://github.com/sherzot/ai-business-concierge/pull/27): source0482a713660700e8c38e5b71d2f672f7404b639f → mainb6db8feea6a2a08bc2401b78722b299e4d9bc057. Production52 migrations; bright-api87 ACTIVE, verify_jwt=false, source SHA256 f8fa6da3f726f64d167dd0010ac6c71173c6333920bb23c7fad2899114f3d65f. Netlify6b3745e27306bbda33e9fc8b ready, published2027-01-01T06:21:47.192Z, 23s. Assets /assets/index-sz27yFXK.js / /assets/index-D95i0wpT.css.

## 2027-01-01 JST — FA-08 — RC-D01…08 tasdiqlandi, Xalq banki CSV/reconciliation lokalda

FA-08 lokal chegara: browser → apiClient → bright-api → service-only finance_reconciliation_command →7 private forced-RLS jadval. Asl CSV private PostgreSQL evidence; Storage/public URL yangi scope’i yo‘q. Mavjud finance_arap_auth orqali IAM/tenant lock va active session/native role/independent fresh MFA; effect/receipt/audit atomic. Approved source/match/unmatch immutable, old cash/account wrappers private/service-unexecutable, reversal va opening correction guardlari kengaydi. Match/unmatch cash/ARAPga ta’sir qilmaydi. Lokal52; production o‘zgarmadi.

## 2027-01-01 JST — FA-07 — olinadigan/to‘lanadigan qarzlar va bog‘lash productionda

[PR26](https://github.com/sherzot/ai-business-concierge/pull/26): source f995e848dd59a9d76ba95cf2067b45ee1dc7cfae → main c7997633b845a0348edbf06a3938f5a736f2e9c1. Production51 migrations; bright-api86 ACTIVE, verify_jwt=false, source SHA256 2d230058c5f9a2862ff5bc640eb9b4dc0ec666e69af7a8384b49c94810d39920. Netlify 6b3724eb0211cbf468ab7d34 ready, published 2027-01-01T04:01:12.064Z, 27s. Assets /assets/index-Df_a_G9m.js / /assets/index-cim_7erK.css.

## 2027-01-01 JST — FA-07 — AP-D01…08 tasdiqlandi, AR/AP lokalda amalga oshirildi

Lokal FA-07 chegarasi: browser → apiClient → bright-api → faqat service chaqiradigan `public.finance_arap_command` →11 private forced-RLS jadval. Browser va service_role direct CRUD yopiq; fixed search_path, immutable effect va approved snapshot. IAM va tenant finance locklari opening/transactions bilan umumiy. `public.finance_transactions_command` private v1 core’ni o‘rab, faol allocation bor cash reversalni rad etadi va barcha oldingi amallarni rollback qiladi. Approval joriy tenant membership/session/platform exclusion, mustaqil maker/checker hamda DB tasdiqlagan MFA≤300sni qayta tekshiradi; effect/audit/version/idempotent receipt atomic. Invoice/allocation/unlink pulni o‘zgartirmaydi. UUID ichki immutable identity; UI nomlari faqat ruxsatli tenant participantlardan. Provider/dependency/production o‘zgarmadi. [Kontrakt](FINANCE_A_AR_AP.md).

## 2027-01-01 JST — FA-06 — kirim/chiqim/transfer productionda

[PR25](https://github.com/sherzot/ai-business-concierge/pull/25), source3bdd931186b0953440a9152765386b8020da2829 → main85c60bf0a9f101a23f3d168d24f6d76eb9049e2c. Owner push/deploy/smoke ruxsati bajarildi. Faqat20261231133601 migratsiya: production50, browser RPCfalse/service RPCtrue/direct service effect writefalse. bright-api85 ACTIVE, verify_jwt=false verified Auth boundary saqlangan; source SHA256f0d05e6136b78c5a994e13dee03ab3e90b9737e1e3e97c8468aaa1b320d81cf8. Netlify6b3673cd551d856c7a30b1bd ready, published2026-12-31T15:25:32.442Z,29s. Assets /assets/index-BCLrIWCF.js / /assets/index-cim_7erK.css.

Production smoke41/41 PASS: alohida synthetic tenantlarda3 tur haqiqiy browser posting/replay, source/MFA/maker/employee/cross-tenant deny, transfer total, full reversal race200/409, overdraft rollback, opening guard va actor nomlari;4 til desktop/mobile detail/runtime/overflow tekshiruvi. Public/artifact15/15 PASS: health200, anonymous401, production endpoint isolation, secret/JWT yo‘q, yangi transaction UI/API contract shipped. Owner yoki haqiqiy kompaniya nomidan pul amali bajarilmadi; bankka pul yuborish yo‘q.3 synthetic Auth va ularning membershiplari tozalandi,2 smoke tenant blocked; immutable finance/audit/effect tarixi ataylab saqlandi. Mavjud demo va haqiqiy ma’lumotlar saqlangan; yangi operatsiyalar demo tenantga avtomatik seed qilinmadi.

[PR CI52989773240](https://github.com/sherzot/ai-business-concierge/actions/runs/52989773240) va [main CI52990208696](https://github.com/sherzot/ai-business-concierge/actions/runs/52990208696) SUCCESS: backend323/frontend287/types0/PGlite45+51+75/deploy-env14/seed guards2/build/security/audit0 high-critical. Oldingi lokal real Auth/MFA/browser101, fresh50/pgTAP361 va ACL-preserving scratch restore361 dalillari saqlangan. Protected public/private schema/data backup va oldingi v84 backend source olindi; production restore rehearsal da’vosi yo‘q. Data-only circular FK va avvalgi production collation mismatch warninglari logda saqlandi, remote collation/constraint/role o‘zgartirilmadi. Dastlab Python archive mos kelmagani sabab bo‘sh source bilan deploy rad etildi; amaldagi backend o‘zgarmadi, keyin exact Git archive’dan muvaffaqiyatli chiqarildi; untracked owner nusxalari deployga kirmadi.

4 til DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE va canonical FA-06 kontrakt yangilandi. Source release43 yo‘l; owner15 fayli hash-o‘zgarmagan. Dalillar /tmp/ai-concierge-finance-tx-release/{db-deploy,backend-deploy,pr-ci-full,main-ci-full,production-smoke,artifact-smoke}.log, production/artifact proof va8 screenshots; private backup/. Provider/env/secret/Telegram/dependency o‘zgarishi yo‘q. R-026 partial: UZS transactions deployed, full Finance A/FX/import/AR/AP/ledger qolgan. Keyingi: owner production Moliya → Operatsiyalarni review qiladi; professional pilot/source/cutover/checker gate va yangi modul scope’i alohida.


## FA-06 — local transaction boundary / 2026-12-31

Yangi private transaction/effect/receipt/event/version/locked-period jadvallari va service-only RPC; bright-api active native actor/tenant bilan ishlaydi. Existing IAM/shared va tenant finance locklari opening bilan umumiy. Transfer ikki effect bilan atomik; opening immutable, posted transactionli opening adjustment guard; posted yozuv va audit append-only. MFA fresh mustaqil checker, source unique, bugungi sana/period/no overdraft. Browser faqat API;4 finance rol read; platform/JIT write yo‘q. Full ERP ledger yoki bank execution emas. [Kontrakt](FINANCE_A_TRANSACTIONS.md).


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

## 2026-12-31 JST — Tuzatish/reversal va barcha lokal biznes modullari uchun synthetic dataset

Owner lokal implement/test/docs va GitHub push/production deploy/smoke’ni tasdiqladi. Baseline main79c01ae; oldin openingni freeze/archive qilish bor, linked correction/reversal yo‘q edi. Endi muzlatilgan UZS hisobga manba reference’i va sabab bilan yangi correction yoki reversal taklifi yuboriladi. Alohida draft bosqichi yo‘q: yuborish submitted yaratadi. Maker qaytarib oladi; boshqa leader/company_admin rad etadi yoki yangi300s TOTP/AAL2 bilan sourceVerified=true tasdiqlaydi. Taklif muallifi ham, asl hisob yaratuvchisi ham o‘z yozuvini tasdiqlamaydi, hatto roli yoki sessioni o‘zgarsa ham.

Yangi private.finance_corrections va immutable finance_balance_effects, RLS+FORCE va to‘g‘ridan-to‘g‘ri browser/service DML taqiqi. Bitta pending taklif/hisob; version CAS, oldingi effect linki, tenant serialization, IAM/session guard, joriy ruxsat va MFA recheck, idempotency hamda metadata audit bir transactionda. Audit xatosi effect/proposal/account/receiptni rollback qiladi. Pending taklifda archive taqiqlangan. Asl opening/initial_balance/cutover o‘zgarmaydi. Correction oldingi amaldagi summani bekor qilganini va yangi summani saqlaydi, hisob active bo‘ladi. Reversal amount=null va status=reversed; hisob frozen qoladi, UI hech qachon buni tasdiqlangan0 deb ko‘rsatmaydi. Reversalni takrorlash taqiqlangan; yangi mustaqil correction orqali haqiqiy0 ham tasdiqlanishi mumkin. UI asl/effective qoldiq va oxirgi100 effectni ajratadi, 4 til va mavjud private-state clearing saqlangan. Bu opening tuzatishi, ledger/transaction reversal yoki joriy bank balansi emas.

Lokal-only scripts/seed-local-business.mjs: alohida local-business-demo-v1,5 synthetic Auth foydalanuvchi/rol va5 kompaniya;22 biznes jadvalining har birida5 yozuv. HR, task, Inbox, document/template/generated, notification, web AI conversation/message/feedback, knowledge, catalog/inert cancelled order, contact CRM, expired subscription/cancelled payment va Finance account/opening/initial/correction/effect. Billing bir tenantga bitta subscription chekloviga muvofiq5 kompaniyaga taqsimlangan; boshqa namunalar asosiy demo tenantda. Finance faqat haqiqiy lokal Auth/API/TOTP bilan, maker-checker/auditni chetlab o‘tmasdan yaratildi:3 correction va2 reversal. Qayta run bir xil id/key bilan dublikat yaratmaydi. API loopback va aniq Docker project labeli majburiy; remote/wrong-project guard2/2 PASS. Credential/MFA sir fayli faqat /tmp/0600, Git/docs/logda sir yo‘q. Seed avtomatik migration/deploy tarkibida bajarilmaydi. Telegram bot/webhook, haqiqiy provider, xavfsizlik/audit/usage telemetry va hali implement qilinmagan modullarga soxta natija yaratilmagan. Generated document namunalarida file yo‘q, download isboti deyilmaydi. Productionga ushbu dataset ko‘chirilmaydi.

[STATUS](STATUS.md). Release CI va production smoke natijalarini qayd etish; keyin owner UI review va haqiqiy pilot sana/manba/checker/professional acceptance. FX opening, transactions/import/ledger/payroll va full Auth/Storage DR alohida.

> Production release / 2026-12-30: Production47 migrations/bright-api82, native tenant/maker-checker/MFA, atomic audit/idempotency/private registr/freeze/archive; PR20/CI305+269, production44 role/Auth/MFA/browser +14 artifact PASS. To‘liq Finance A/transactions/FX/correction hali qolgan. R-026 **Partial — deployed accounts/UZS openings**. Keyingi aniq qadam: owner production Moliya → Hisoblar ekranini va ikki shaxsli approval oqimini review qiladi. Haqiqiy pilot cutover/source/checker shaxsi va professional review, linked correction/reversal alohida qoladi; real pilot qoldig‘i avtomatik kiritilmadi. Foreign opening/history FX/rounding, transactions/import/simulator/ledger/payroll bu releasega kirmaydi. Yangi implementation yoki real-data batch alohida scope bilan. [STATUS](STATUS.md). Earlier local/pending entries are historical; PR20 production evidence supersedes their deployment qualifiers.

> 2026-12-30 · Local Finance boundary: private finance_accounts/openings/initial_balances/cutovers/events/versions/receipts, FORCE RLS, no direct browser/service table DML; service-only finance_accounts_command via verified Edge. Atomic independent approval/initial effect/actor-audit, session/role/MFA recheck and IAM statement advisory guard. UZS openings only; foreign drafts, no finance JIT/export/ledger. Local47 migrations, production recorded46 unchanged. Local accounts+UZS opening: native tenant/action/maker-checker/MFA, atomic audit/idempotency, private DB, freeze/archive; backend305/frontend269/pgTAP275/live45 PASS. Productionda faqat read-only estimator, yangi rollout yo‘q. [Contract](FINANCE_A_ACCOUNTS_OPENING.md).

## 2026-12-30 — Local Finance estimator boundary

POST /finance/estimate joriy native Auth subject/session, native_session_active va DB membership/active tenant/platform exclusionni tekshiradi. Faqat leader/company_admin/accounting/accountant; HR/employee/department_head/manager/platform/unknown deny. Tenant header faol membership bilan tekshiriladi, user/role/rate/date bodydan olinmaydi. Strict amount/currency JSON body1024 byte/3s; no-store, server trace bilan metadata-only audit fail-closed; auditda amount/body yo‘q. CBU kutishidan keyin Auth/session/tenant/rol yana tekshiriladi. ACCOUNTANT aliasiga faqat finance permission qo‘shildi; boshqa yangi grant yoki RLS/migration yo‘q.

CBU adapter fixed HTTPS host/date/currency path, redirect:error,8s full fetch/body timeout,32KiB response bound, JSON/currency/rate/nominal/effective-date tekshiruvi. Sana server Asia/Tashkent. Date-specific response bilan prior effective rate qabul qilinadi, future rate rad; bu historical accounting/revaluation sertifikatsiyasi emas. Faqat public rate evidence currency/date bo‘yicha60s cache, ko‘pi bilan8 entry; private amount/tenant/result cache yo‘q, failure yoki Google fallback yo‘q. Latest means latest observed within this60s bound; fetched_at/effective date alohida.

Finance ekranida summa/5 valyuta, exact UZS estimate, source/rate/nominal/effective date/as-of/fetched time; UZS identity CBU talab qilmaydi. UZ/EN/RU/JA, mobile/light/dark va visible estimate disclosure. Token/user/tenant/rol almashganda keyed subtree reset; input change/visibility hidden/offline old outputni tozalaydi, abort/sequence kech javobni rad etadi. Visible natija15sdan keyin tozalanib reauthorize+recalculate qilinadi,12s client timeout; error/deny/provider outage natijani0ga aylantirmaydi. Bu instant push revocation kafolati emas.

[STATUS](STATUS.md). Local integration only, no publication.

## 2026-12-30 — LP va rol ish stollari — haqiqiy lokal frontend

Public LP demo faqat synthetic lokal ma’lumot: private Auth/report API yo‘q. Native ish stollari useDashboard/useScopedData orqali mavjud scoped APIlardan foydalanadi; frontend rol/action filtri server ACL o‘rnini bosmaydi. Platform admin faqat metadata API; native dashboard unknown/platform rolga yuklanmaydi. Token/user/tenant/rol cache isolation va error/empty mavjud. Finance va planned KPIlar o‘ylab topilmaydi. Frontend chegarasi productionga chiqarildi; runtime dalili STATUSda.

[STATUS](STATUS.md).

## 2026-12-30 — G1 follow-up — lokal JIT/MFA interfeysi va ownership review

20261230025626_ownership_review.sql va GET/POST /ownership/review: faqat faol native leader/company_admin + fresh MFA. Service-only RPC session liveness, tenant, actor va qabul qiluvchining faol native membershipini tekshiradi. Faqat owner_id NULL, deleted_at NULL document/task/Inbox; bitta resurs, explicit owner va confirmed=true. UUID keyset bo‘yicha 50 yozuv + next sentinel, label/ID/bo‘lim/sana metadata; body yo‘q. Bir vaqtning o‘zida qayta belgilash row lock va 409 bilan yopiq. Existing owner/ACL/bo‘lim o‘zgartirilmaydi; task/document row_version oshadi. Ownership va private metadata-only append-only audit bitta tranzaksiyada; audit outage owner/versionni rollback qiladi. Metadata label, exporter yoki assignee asosida backfill yo‘q.

Token/user/tenant/role almashganda security subtree qayta yaratiladi, so‘rovlar abort qilinadi va private state tozalanadi. JIT projection ko‘pi bilan 15 soniya yoki grant expiry’gacha ko‘rinadi; blur/offline/visibility/hide ham tozalaydi, kech kelgan read/enroll javobi secretni qayta ochmaydi. Har qayta ochish yangi authorize+audit read. Bu remote revoke uchun push/immediate erase kafolati emas; ko‘rsatilgan projection 15 soniyagacha qolishi mumkin. LocalStorage/query persistence yo‘q, HTTP no-store va 5s fetch abort bor.

[STATUS](STATUS.md) · [JIT contract](JIT_SUPPORT_ACCESS.md). Local only; no remote rollout.

> 2026-12-29 G1-07 local contract: DB audit triggerlaridagi to‘liq before/after snapshotlar yangi yozuvlar uchun metadata bilan almashtirildi; audit append-only, service UPDATE/DELETE/TRUNCATE yopiq. Application audit actor faqat tekshirilgan Auth contextdan; DB service change actorini owner maydonidan taxmin qilmaydi: unattributed/database. Request trace server UUID, path route-template; X-User-Id/X-Trace-Id actor yoki trace manbasi emas, raw IP/user-agent saqlanmaydi. Denied request ham tasdiqlangan Auth subjectni saqlaydi, ruxsat olinmagan tenant headeri canonical scope bo‘lmaydi. AI input/output/context/tool content va raw provider error body yangi loglarda yo‘q; structured metadata allowlist ishlaydi. Supabase resolved error ham audit muvaffaqiyatsizligi sifatida tan olinadi. HR/document/task o‘qishlari, document search/polish/export va resource mutation intent auditlari fail-closed. Member mutation attempt, tasdiqlangan role/password intent va MFA’dan o‘tgan platform write auditlanadi; audit outage rol/parol side effectidan oldin 503 beradi. Oddiy request/outcome loglari best-effort: oldin commit bo‘lgan amalni rollback bo‘ldi deb ko‘rsatmaydi. JIT read+auditning mavjud atomic private kontrakti o‘zgarmadi. KPI sources/availability and remaining boundaries: [AUDIT_KPI_CONTRACT](AUDIT_KPI_CONTRACT.md). No remote deployment.

## 2026-12-29 — G1-06 lokal Realtime chegarasi

Raw business tables browserga ham, Realtime publicationga ham ochiq emas. Browser faqat Auth va recipient/session RLS bilan coalesced realtime_invalidations markerlarini oladi; biznes payload API’da qayta authorize qilinadi. Inbox ACL, current task/document/HR notification scope va native session liveness umumiy qoida. Client poll 15s/access timeout 5s, reconnect snapshot, token/tenant/scope cache isolation. Eski source RLS defense-in-depth saqlangan; production rollout hali yo‘q. [Kontrakt](REALTIME_ACCESS.md).


## 2026-12-29 — Faol backend uchun explicit service_role grantlari (lokal)

Quyidagilar koddagi amaldagi operatsiyalar uchun additive grant; default yoki barcha jadval huquqi emas. Browser/private JIT/RLS o‘zgarmaydi; template maintenance migration orqali, lokal test fixture postgres orqali. Legacy Telegram/sales_bots va faqat SECDEF RPC ishlatadigan jadvallarga direct grant yo‘q. Ilgari mavjud service_role huquqlarini revoke qilmaydi.

| Table | Added service_role operations | Code |
|---|---|---|
| doc_templates | SELECT | server/index.ts: doc-templates, docs/generate |
| subscriptions | SELECT | services/usage-tracking.ts, services/hr-candidate/quota.ts |
| usage_tracking | SELECT | services/usage-tracking.ts |
| ai_usage_logs | INSERT | server/index.ts: insertAiUsageLog |
| ai_feedback | INSERT | server/index.ts: ai/feedback |
| contact_requests | SELECT, INSERT, UPDATE | server/index.ts: contact, onboarding, admin contacts/health |
| knowledge_base | SELECT, INSERT, UPDATE, DELETE | server/index.ts: global admin KB; services/knowledge-base.ts |

Migration: `20261229114419_restore_active_backend_service_grants.sql`. PostgreSQL grant regression: `supabase/tests/database/active_backend_service_grants.test.sql` (38 checks). Runtime evidence: [STATUS](STATUS.md).


## 2026-12-29 — G1-04 lokal xavfsizlik chegarasi

Platform membership tenant biznes vakolati emas; faol platform/native aralash identity ham native business API yoki Realtime orqali data olmaydi. Platforma metadata allowlist va admin-only permission ishlatadi. JIT faqat alohida read RPC: bitta tenant/resource/fields, mustaqil tenant owner tasdig‘i, AAL2/recent TOTP, original Auth session, 30 daqiqagacha TTL, revoke/current-role tekshiruvi. Grant row lock ostidagi data projection va audit atomik. Private grant/event jadvallari direct browser/service clientga yopiq. Umumiy admin AI/risk va tenant KB yo‘llari data aylanma yo‘li emas. [Kontrakt va lokal cheklovlar](JIT_SUPPORT_ACCESS.md); runtime/production acceptance hali yo‘q.


## 2026-12-29 — G1-02/G1-03 — HR va resurslar uchun lokal scope

Owner HR profili, hujjatlar va tasklar uchun lokal permission tuzatish/test/docsni tasdiqladi; push/deploy tasdiqlanmadi. Oldin faol tenant a’zosi boshqa xodimning maxfiy profilini, barcha task/documentlarni o‘qishi yoki o‘zgartirishi mumkin edi. Yangi resource-access policy va resource-authorization middleware haqiqiy faol DB membership/rol/bo‘limni ishlatadi; global platform admin context grant emas. HR/leader/company_admin va self profilni o‘qiydi; manager/department_head faqat shu bo‘limning ish maydonlarini oladi, salary/passport/JSHSHIR/contact/notes/emergency maydonlari chiqarilmaydi. Boshqa employee/accounting faqat self. Profil yozish HR/owner uchun, self yoki protected leadership/platform targetiga emas; authorization departmentini faqat leader/company_admin o‘zgartiradi.

Task: owner yoki tenant owner boshqaradi, department manager o‘z bo‘limini boshqaradi; assignee faqat o‘qish/status/acknowledge, boshqa maydon yoki delete yo‘q. Assignee faol shu-tenant membershipdan tekshiriladi; nom/bo‘lim serverdan olinadi. Hujjat: owner/tenant owner boshqaradi; explicit department visibility bo‘lsa department manager boshqarishi mumkin; assigned/shared yoki shu bo‘lim a’zosi faqat read/export. Barcha list/detail/search/export/polish/update/delete, task/document dashboard/analytics queries DB ichida scope oladi. ACL o‘zgarishi owner/tenant ownerga cheklangan; metadata.owner faqat label, binary/owner/ACL metadata injection rad etiladi. Shared recipient grantlari ham delegation bilan tekshiriladi; HR/accountingga avtomatik tenant-wide task/doc permission berilmaydi.

20261229000000_resource_ownership_authorization.sql: tasks owner_id/department/row_version; documents owner_id/department/assignee_id/shared_with/visibility. Legacy ownerlar NULL qoladi: doc_generated.user_id exportda almashgani sabab creation provenance emas. Taxminiy owner backfill yo‘q; legacy documentlar owner reviewgacha oddiy userga yopiq. Task SELECT restrictive RLS owner/assignee/department manager scope bilan, browser HR/doc/chunk/generated direct privileges yopiq, service access saqlangan. Profile department va user_tenants.department trigger orqali bitta tranzaksiyada sinxron. Metadata label hech qachon ACL manbasi emas. Task date transporti due_date/dueDate bilan moslashtirildi; role/status CAS bilan oldingi member-management slice saqlandi.

Qolgan: real local Supabase fresh replay va 21-case pgTAP/real Auth acceptance (Docker daemon ishlamayapti), PostgREST embedded search va browser acceptance; legacy ownershipni owner bilan review qilish. G1-04 JIT, G1-06 qolgan Inbox/reconnect/revoke/payload, G1-07 audit/redaction va real KPI correction alohida. Rolloutdan oldin migration -> backend tartibi, backup va owner tasdig‘i zarur; hozir remote migration/secret/env o‘zgarmadi. Birinchi keyingi action: lokal Supabase imkonini tiklab integration acceptance qilish; bu bo‘lmasa G1-04 design bilan davom etish.


## 2026-12-29 — G1-01/G1-05 lokal permission hardening

Owner faqat G1-01/G1-05 lokal tuzatish, test va hujjatlarni tasdiqladi. Oldin reset target tenant a’zoligini tekshirmasdi, HR esa leader rolini bera olardi. `member-management.ts` endi callerning haqiqiy faol tenant assignmentini DBdan o‘qiydi; global super-admin context vakolat bermaydi. HR faqat employee; leader/company_admin faqat HR/accounting/accountant/department_head/manager/employee rollarini boshqaradi. Self, owner/platform/unknown role va blocked/terminated targetlar rad etiladi. Role update targetning tekshirilgan role/statusiga CAS qo‘llaydi va parallel o‘zgarishda 409 qaytaradi. Xodim yaratish/invite ham shu grant ceiling bilan Auth chaqiruvidan oldin cheklanadi.

Resetning link/set rejimlari targetning shu tenantga a’zoligini va boshqarish vakolatini talab qiladi. Boshqa tenant assignmenti bor akkaunt (hatto blocked assignment) global credential ta’siri sabab rad etiladi. Reset redirect faqat server APP_URLdan olinadi; request Origin ishlatilmaydi. Set rejimida 12+ belgili string talab qilinadi; raw DB/Auth xatolari clientga qaytmaydi. Parol, token yoki email qiymatlari hujjatga yozilmagan.

G1-02/03 maxfiy HR/document/task action va field scope, G1-04 JIT/platform ajratilishi, G1-06 Realtime hamda G1-07 actor/redaction/privileged audit qoladi. Birinchi keyingi ish — G1-02/03 acceptance matritsasini tayyorlash. Real non-production Auth/DB integration, credential o‘zgarishiga parallel membership/grant/revocation uchun transactional policy va rollout alohida qoladi. R-029 faqat lokal hardening slice sifatida Partial; to‘liq permission/JIT capability yakunlanmagan.


## 2026-12-28 — Product direction va design gates

50–200 xodimli SMB uchun AI-native Business OS va Digital Workplace. Barcha xodimlar kundalik ishini role-based workspace ichida bajaradi. Telegram bot/kanal/guruh/webhook/API/connector to‘liq targetdan chiqarilgan. Native Messenger, Inbox, bildirishnoma, AI Concierge, Tasks, Approvals, Docs va Reports uning biznes vazifalarini qoplaydi. Boshqa zarur business data connectorlar alohida review bilan qolishi mumkin.

Super Admin platformani to‘liq boshqaradi, lekin maxfiy tenant ma’lumotlariga faqat tasdiqlangan, auditlangan, vaqt/scope-cheklangan JIT ruxsat va MFA orqali (default read-only). Sub Admin delegatsiya qilingan vakolat; teng emas. Company Owner o‘z kompaniyasi; HR ruxsatli employee/case; Accountant moliya/payroll; Department Head o‘z bo‘limi; Employee self/assigned/shared; optional Sales/Auditor va actor-delegated AI. API/DB/storage/realtime action/object/field policy default-deny.

Finance A: haqiqiy ichki moliya, kirim/chiqim, hisoblar, qarzdorlik, budget/reconciliation, accounting integratsiyasi. Finance B: ERP ledger, payroll va mamlakatga xos soliq. SaaS billing alohida. Moliyaviy KPI faqat ishonchli manbadan; data yo‘q bo‘lsa not_available. AI COO/CFO dalilli taklif beradi; sensitive harakatlar inson tasdig‘i bilan.

[BUSINESS_OS_DESIGN.md](BUSINESS_OS_DESIGN.md) · [ADR-001](adr/ADR-001-native-workplace.md) · [ADR-002](adr/ADR-002-privileged-access.md) · [ADR-003](adr/ADR-003-finance-erp.md)

Current React/Vite + Hono/Deno + Supabase Auth/Postgres/Realtime/private Storage + Netlify remain. Modular monolith. Current architecture and remaining legacy handlers below are inventory, not target authorization or a mandate to activate Telegram. Detailed API/data/event/permissions/test contracts require separate approval. No stack migration.

> Loyiha arxitekturasi, design patternlar va unit testing qoidalari
> Version: 1.3 | Yangilandi: 2026-08-21
>
> Bu hujjat joriy arxitektura chegaralari va target refactoring yo'nalishini birga ko'rsatadi. Runtime holati uchun [STATUS.md](STATUS.md) ustun. `hr-candidate` papkasi partial: GitHub, local PDF/DOCX va private sanitized-text in-memory seam, pure request policy, PostgreSQL quota lease, bounded multipart, tenant/request-scoped server provider/accounting composition, injectable provider-stage orchestration, 30s-deadline application execution, typed `AI_UNAVAILABLE` hamda deterministic merge/scoring/report real; live smoke va full HTTP wiring production-ready emas.

---

## 1. UMUMIY ARXITEKTURA

```
┌─────────────────────────────────────────────────────────────┐
│                     PRESENTATION                            │
│   React Pages + Telegram Handlers + Hono Route handlers     │
├─────────────────────────────────────────────────────────────┤
│                     APPLICATION                             │
│   React Hooks (ViewModel) + Use Cases + Orchestrators       │
├─────────────────────────────────────────────────────────────┤
│                       DOMAIN                                │
│   Entities · Value Objects · Domain Services · Interfaces   │
├─────────────────────────────────────────────────────────────┤
│                   INFRASTRUCTURE                            │
│   API calls · Supabase · External APIs · Cache              │
└─────────────────────────────────────────────────────────────┘
```

**Qoida:** Har qatlam faqat o'zi yoki pastroq qatlamni import qila oladi. Pastroq qatlam yuqorini bilmaydi.

### 1.1 Delivery va environment chegarasi

- Faol hosting zanjiri faqat `GitHub -> Netlify`; Vercel runtime, preview yoki deploy platformasi emas.
- Netlify `production` konteksti faqat production Supabase projectiga ulanadi.
- Netlify `deploy-preview`, `branch-deploy` va `dev` kontekstlari alohida staging Supabase projectiga ulanadi; production project-ref, key, secret yoki real ma'lumot ishlatilmaydi.
- Supabase Free rejasida Branching yo'qligi sabab staging alohida project bo'ladi. Schema faqat versionlangan migrationlar orqali sinxronlanadi, test ma'lumotlari esa synthetic seed bilan yaratiladi.
- `validate:deploy-env` build guardi context/project mos kelmasa fail-closed to'xtaydi. CSP tanlangan project-ref asosida build vaqtida yaratiladi.

### 1.2 AI Hujjatchi private binary chegarasi

- PDF va DOCX faqat `bright-api` ichida yaratiladi; browser binary yaratmaydi va Supabase Storage bilan direct CRUD qilmaydi.
- Binarylar private `generated-documents` bucketida immutable `<tenant>/<user>/documents/<document-id>/document-<storage-version>.<pdf|docx>` yo'lida saqlanadi. `storage_path` CAS parallel export commitlarini serializatsiya qiladi; publish 5 daqiqalik provisional lease oladi va URL sign qilingach `download_expires_at`ni 65 soniyaga pin qiladi. `documents.row_version` edit/export/delete CAS chegarasi bo'lib, faqat committed yangi metadata/documentdan keyin superseded object o'chadi. Legacy unversioned yo'llar o'qiladi; restrictive Storage policy direct browser accessni yopadi.
- `bright-api` active tenant membershipni tekshiradi. Generate binaryni O(n) PDF wrapping bilan oldindan tayyorlab, keyin document DB qatorini publish qiladi. Yuklab olish faqat 60 soniyali signed URL; export editable contentdan qayta generatsiya qiladi, delete/compensation DB-first bo'lib keyin private objectni cleanup qiladi.
- To'rt til uchun pinned va SHA-256 bilan tasdiqlangan `Noto Sans JP` OTF ishlatiladi. Font PDFga to'liq, DOCXga obfuscated `.odttf` sifatida embed qilinadi va private `document-assets` bucketida cache qilinadi.

### 1.3 AI Hujjatchi polishing chegarasi

- Browser current editable draft va foydalanuvchi ko'rsatmasini tenant-scoped `POST /docs/:id/polish` orqali yuboradi; `bright-api` avval document ID ayni active tenantga tegishli ekanini tekshiradi.
- Model javobi DBga avtomatik yozilmaydi. Frontend uni faqat edit textarea previewiga qo'llaydi; mavjud optimistic document update faqat foydalanuvchi **Saqlash**ni bosganda ishlaydi. Request davomida draft revisioni o'zgarsa kech kelgan AI natijasi qo'llanmaydi; modal qisqa viewportda ichki scroll bilan chegaralanadi.
- System prompt document title/contentni untrusted data sifatida ajratadi. Tenant scope, to'liq prompt va effective output-token budjeti SHA-256 cache keyga kiradi; umumiy document chat 2,000 token defaultda, polishing esa explicit 8,000 token bilan chegaralangan.
- Raw hujjat, output va instruction matni observability storage'ga yozilmaydi; interaction log faqat instruction uzunligini saqlaydi. Provider token/costi output validatsiyasidan oldin hisoblanadi. Polishing plan quota'sining authoritative check+incrementi service-role-only `reserve_ai_request` RPCsida bitta atomik PostgreSQL statement sifatida bajariladi; providerga yetib bormagan xatoda reservation qaytariladi. Safety, DB-backed minute rate limit, to'rt tilli standart error envelope va fetch hamda to'liq response body parsingni qamraydigan bounded timeout provider chegarasida qo'llanadi.

---

## 2. FRONTEND ARXITEKTURASI

### 2.1 Feature Slice + Clean Architecture

Har feature ichida 4 qatlam bo'lishi kerak:

```
features/
  {domain}/
    types.ts              # Domain: Entity + Value Object + Interface ta'riflari
    api/                  # Infrastructure: Server bilan muloqot
      {domain}Api.ts      #   — Typed API calls (no 'any')
    hooks/                # Application: ViewModel (React-specific use case)
      use{Domain}.ts      #   — State + business logic + CRUD actions
    components/           # Presentation: Pure, dumb UI blocks
      {Domain}Card.tsx
      {Domain}Form.tsx
    pages/                # Presentation: Thin routing shell
      {Domain}Page.tsx    #   — FAQAT: hook chaqirish + render
    __tests__/            # Tests (har qatlam uchun)
      {domain}Api.test.ts
      use{Domain}.test.ts
      {Domain}Card.test.tsx
```

### 2.2 Qatlam vazifalari

#### `types.ts` — Domain qatlami
```typescript
// ✅ To'g'ri: to'liq entity + value objects
export type TaskStatus = 'todo' | 'in_progress' | 'review' | 'done';
export type TaskPriority = 'high' | 'medium' | 'low';
export type Task = {
  id: string;
  title: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string | null;
  // ...
};
export type CreateTaskInput = Omit<Task, 'id'>;

// ❌ Noto'g'ri: bo'sh placeholder
export type Task = { id: string };
```

#### `api/` — Infrastructure qatlami (Repository pattern)
```typescript
// ✅ To'g'ri: typed, no 'any'
export async function createTask(tenantId: string, input: CreateTaskInput): Promise<Task>

// ❌ Noto'g'ri: any type ishlatish
export async function createTask(tenantId: string, task: any)
```

#### `hooks/` — Application qatlami (ViewModel)
```typescript
// ✅ To'g'ri: barcha state + logika hookda
export function useTasks(tenantId: string) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  // ... async funksiyalar, side-effectlar, CRUD
  return { tasks, loading, error, create, remove, acknowledge };
}

// ❌ Noto'g'ri: bo'sh hook yoki return []
export function useTasks() { return []; }
```

#### `pages/` — Presentation qatlami (Thin Page)
```typescript
// ✅ To'g'ri: faqat hook + render
export function TasksPage({ tenant }: { tenant: TenantAssignment }) {
  const { tasks, loading, error, create, remove } = useTasks(tenant.id);
  if (loading) return <Spinner />;
  if (error) return <ErrorState />;
  return <TaskBoard tasks={tasks} onCreate={create} onDelete={remove} />;
}

// ❌ Noto'g'ri: sahifada useEffect, fetch, state management
export function TasksPage() {
  const [tasks, setTasks] = useState([]);
  useEffect(() => { fetch(...).then(setTasks) }, []); // bu hookga ketishi kerak
  // ...500 qator logika + UI...
}
```

---

## 3. BACKEND ARXITEKTURASI (Hono + Deno)

### 3.1 Papka tuzilishi

```
supabase/functions/server/
  domain/                        # Domain qatlami
    types.ts                     #   — Umumiy entity turlar
  application/
    services/                    # Application use cases
      llm-router.ts              #   ✅ Mavjud
      knowledge-base.ts          #   ✅ Mavjud
      hr-candidate/              #   🚧 PARTIAL — adapters/request/quota/multipart/orchestrator real; semantic LLM stub
        index.ts                 #     Orchestrator
        types.ts                 #     Domain types
        candidate-scorer.ts      #     Domain service
        github-analyzer.ts       #     Infrastructure adapter
        cv-parser.ts             #     Infrastructure adapter
  infrastructure/
    repositories/                # Supabase data access
      task-repository.ts
      inbox-repository.ts
  presentation/
    routes/                      # Thin Hono route handlers
      hr-candidate.ts            #   🚧 Mavjud scaffold; canonical index.ts hali 501 qaytaradi
      tasks.ts                   #   TODO: index.ts dan ajratish
      inbox.ts                   #   TODO: index.ts dan ajratish
    middleware/                  # Auth, tenant, logging
      auth.ts
      tenant.ts
  index.ts                       # FAQAT: Hono setup + middleware + route mounting
```

### 3.2 Route handler — thin principle

```typescript
// ✅ To'g'ri: handler faqat HTTP, logika serviceda
router.post("/tasks", authMiddleware, tenantMiddleware, async (c) => {
  const body = await c.req.json();
  const task = await createTaskUseCase(c.var.tenantId, body);
  return c.json({ data: task });
});

// ❌ Noto'g'ri: barcha logika route handlerdа
router.post("/tasks", async (c) => {
  const { data: { user } } = await supabase.auth.getUser(...);
  if (!user) return c.json({ error: "Unauthorized" }, 401);
  const tenantId = c.req.header("X-Tenant-Id");
  // ...50 qator business logika...
});
```

### 3.3 Target pattern: modular service papkasi

`hr-candidate` papkasi kerakli modular strukturani ko'rsatadi. GitHub REST va local PDF/DOCX adapterlari bounded; pure request/role/tariff policy providerdan oldin ishlaydi; service-role-only PostgreSQL RPC quota lease'ni rezervatsiya qiladi va alohida idempotent RPC provider logi bilan token counterni bitta tranzaksiyada yozadi; prompt/CV/output accounting chegarasidan o'tmaydi. Quota lifecycle reservation denialda operationni boshlamaydi, accepted lease'ni esa success/error oqimida `finally`da release qiladi; cleanup failure asl natijani bosmaydi va 45 soniyalik DB expiry fallback bo'lib qoladi. Trusted system prompt va escaped untrusted JSON data blocklari ajratilgan; provider evidence projectioni identity/prestige/free-text maydonlarini chiqarib tashlaydi va CV/JD/serialized byte limitlarini fail-closed saqlaydi. Injectable provider-stage boundary model/budget/cache scope'ni tanlaydi, completed receiptni parsingdan oldin hisoblaydi va exact JSON validatoridan o'tkazadi; configuration secret/DB client composition rootda qoladi. Deterministik merge overall/grade/recommendation va local conservative flaglarni saqlaydi. Multipart adapter body'ni 5 MiB CV + 64 KiB overhead bilan cheklaydi; orchestrator failure oqimlarini boshqaradi. Real key composition, raw CV in-memory seam va full HTTP route wiring hali partial.

```
services/{domain}/
  types.ts            # Domain types (Zod schema yoki TypeScript)
  index.ts            # Orchestrator (use case): input → validate → parallelize → assemble
  {step-1}.ts         # Infrastructure adapter (external API)
  {step-2}.ts         # Infrastructure adapter (DB, file parsing)
  {step-3}.ts         # Domain service (scoring, classification)
  prompts.ts          # AI prompt strings (ixtiyoriy)
```

---

## 4. DESIGN PATTERNLAR

### 4.1 Repository Pattern — data access abstraktsiyasi

```typescript
// domain/types.ts
export interface ITaskRepository {
  findAll(tenantId: string): Promise<Task[]>;
  create(tenantId: string, input: CreateTaskInput): Promise<Task>;
  update(tenantId: string, id: string, input: UpdateTaskInput): Promise<Task>;
  delete(tenantId: string, id: string): Promise<void>;
}

// infrastructure/repositories/taskApiRepository.ts
export class TaskApiRepository implements ITaskRepository {
  async findAll(tenantId: string): Promise<Task[]> {
    return apiRequest<Task[]>("/tasks", { tenantId });
  }
  // ...
}
```

### 4.2 Strategy Pattern — LLM Router (MAVJUD, etalon)

```typescript
// ✅ Mavjud va to'g'ri (llm-router.ts):
// simple → Haiku, document → Sonnet, analysis → Sonnet
const complexity = classifyComplexity(message); // Strategy
const model = selectModel(complexity);           // Model selection
```

### 4.3 Observer Pattern — Realtime subscriptions (MAVJUD)

```typescript
// ✅ Mavjud (useRealtimeTasks.ts):
supabase.channel('tasks').on('postgres_changes', ...).subscribe();
```

### 4.4 Facade Pattern — apiClient (MAVJUD, etalon)

```typescript
// ✅ Mavjud (shared/lib/apiClient.ts):
// Barcha API chaqiruvlar shu orqali — auth token, tenant header, error handling
apiRequest<Task[]>("/tasks", { tenantId });
```

### 4.5 Use Case Pattern — application logic izolyatsiyasi

```typescript
// application/use-cases/createTask.ts
export async function createTaskUseCase(
  tenantId: string,
  input: CreateTaskInput,
  repository: ITaskRepository,
): Promise<Task> {
  // business rules bu yerda
  if (!input.title.trim()) throw new DomainError("Vazifa nomi bo'sh bo'lishi mumkin emas");
  return repository.create(tenantId, { ...input, status: 'todo' });
}
```

---

## 5. UNIT TESTING

### 5.1 Stack

| Qatlam | Texnologiya |
|---|---|
| Frontend | Vitest + @testing-library/react + @testing-library/jest-dom |
| Backend (Deno) | Deno built-in test runner (`deno test`) |
| API mocking | `vi.fn()` / `vi.mock()` (frontend), `Deno.test` stubs (backend) |

### 5.2 Test fayl joylashuvi

```
features/tasks/__tests__/
  tasksApi.test.ts       # Infrastructure layer: API call shaplar va response mapping
  useTasks.test.ts       # Application layer: hook state transitions
  TaskCard.test.tsx      # Presentation layer: UI render + user interactions
```

### 5.3 Nima test qilish kerak

#### Infrastructure (api/) — input/output
```typescript
it('createTask due_date formatni to'g'ri yuboradi', async () => {
  const spy = vi.fn().mockResolvedValue({ data: mockTask });
  vi.mocked(apiRequest).mockImplementation(spy);
  await createTask('tenant1', { title: 'Test', dueDate: '2026-06-01' });
  expect(spy.mock.calls[0][1].body).toContain('"due_date":"2026-06-01"');
});
```

#### Application (hooks/) — state transitions
```typescript
it('useTasks: loading true boshlaydi, data kelgandan keyin false bo'ladi', async () => {
  vi.mocked(getTasks).mockResolvedValue([mockTask]);
  const { result } = renderHook(() => useTasks('tenant1'));
  expect(result.current.loading).toBe(true);
  await waitFor(() => expect(result.current.loading).toBe(false));
  expect(result.current.tasks).toHaveLength(1);
});
```

#### Domain (types/) — business rules
```typescript
it('overdue: tugash sanasi o'tgan va done emas bo'lsa true', () => {
  const task = { ...mockTask, dueDate: '2020-01-01', status: 'todo' as const };
  expect(isOverdue(task)).toBe(true);
});
it('overdue: done status bo'lsa false', () => {
  const task = { ...mockTask, dueDate: '2020-01-01', status: 'done' as const };
  expect(isOverdue(task)).toBe(false);
});
```

### 5.4 Coverage maqsad

| Qatlam | Target |
|---|---|
| Domain (types + pure functions) | 100% |
| Application (use cases + hooks) | 80%+ |
| Infrastructure (api calls) | 70%+ |
| Presentation (components) | 60%+ |

### 5.5 Nima test QILMASLIK kerak

- **Supabase client ichki logikasi** — bu Supabase javobgarligi
- **CSS/styling** — snapshot testlar qo'shilmagan, faqat interaksiya
- **Third-party lib ichki ishlar** — Radix UI, React Router, etc.
- **Simple getters/setters** — hech qanday logikasi yo'q funksiyalar

---

## 6. QOIDA: YANGI FEATURE QANDAY YOZILADI

### 6.1 Frontend checklist

```
✅ types.ts — to'liq entity (bo'sh emas)
✅ api/*.ts  — typed funksiyalar (no 'any')
✅ hooks/use{Domain}.ts — barcha state + logika
✅ pages/*Page.tsx — faqat hook + render (max 100 qator)
✅ __tests__/*.test.ts — kamida 3 test (infrastructure + application + domain)
```

### 6.2 Backend checklist

```
✅ Murakkab logika → services/{domain}/ papkaga (hr-candidate strukturasi, lekin stub kodini ko'chirmang)
✅ Route handler → max 20 qator (validate + call service + return json)
✅ Auth/tenant tekshiruvi → middleware orqali (inline emas)
✅ Zod schema → har input uchun
✅ Deno test → services uchun kamida 3 test
```

---

## 7. NAMING KONVENSIYASI

| Element | Pattern | Misol |
|---|---|---|
| Feature hook | `use{Domain}` | `useTasks`, `useInbox` |
| Repository class | `{Domain}ApiRepository` | `TaskApiRepository` |
| Use case fn | `{verb}{Domain}UseCase` | `createTaskUseCase` |
| Domain type | PascalCase | `Task`, `TaskStatus` |
| Input type | `{Action}{Domain}Input` | `CreateTaskInput`, `UpdateTaskInput` |
| Test file | `{subject}.test.ts(x)` | `tasksApi.test.ts` |

---

## 8. ANTI-PATTERNLAR (QILMANG)

| Anti-pattern | O'rniga |
|---|---|
| `task: any` parametrlar | `CreateTaskInput` typed interfeys |
| 500+ qatorlik sahifalar | Logikani hookga, UI ni componentga ko'chiring |
| `export type X = { id: string }` placeholder | To'liq domain entity |
| `return []` hooklari | To'liq ViewModel hook |
| Route handlerda 50+ qator business logika | Service / use case |
| Inline `supabase.auth.getUser()` har routeda | `authMiddleware` |
| Test yo'q feature | `__tests__/` papka + kamida 3 test |

---

*ARCHITECTURE.md — AI Business Concierge v1.0*
*Sana: 2026-05-05*
*HR Candidate target modular pattern: bounded adapter/request/quota-lifecycle/multipart/orchestrator/30s-deadline application, private in-memory CV seam, minimized prompt/injectable provider-stage/strict output, server key/accounting composition, typed `AI_UNAVAILABLE` hamda deterministic merge boundary real; live smoke/full HTTP wiring partial scaffold.*
