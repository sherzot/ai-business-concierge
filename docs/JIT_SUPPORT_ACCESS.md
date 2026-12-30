# G1-04 — Lokal JIT support API

## 2026-12-30 — JIT/MFA interfeysi va ownership productionga chiqarildi

Production46 migrations, bright-api80 ACTIVE, verify_jwt=false saqlandi. Faqat20261230025626_ownership_review.sql qo‘llandi, seed/role/provider/env/secret yoki boshqa function deploy yo‘q. Service-only ownership RPC, browser/anon EXECUTE=false, private audit SELECT/DELETE/TRUNCATE service uchun=false, RLS+FORCE va append-only trigger read-back bilan tasdiqlandi. Backup→migration→backend→main/Netlify tartibi. Netlify production ready/published2026-12-30T03:23:37.484Z, commit3b61e3b; oldingi ready deploy6b347252df9f21e07fd7ac05/commit5e5637d edi. /,/app,/admin/security HTTP200; live index-C_pWeKEK.js’da security UI, ownership path, aniq production ref, CSP/HSTS va secret-shaped key yo‘qligi tasdiqlandi. Keyingi docs-only commitlar application artifactni o‘zgartirmaydi.

GitHub PR va main CI SUCCESS: PGlite75/75, Deno251/251, frontend37 files/183/183, full backend va frontend typecheck0, fmt/check/lint, deploy-env14/14, production dependency audit0 high/critical, build/security10 files PASS. Local pgTAP194/194 va browser23/23 oldingi dalillar qayta ishlatildi; bu batchda ularni o‘zgarmagan holda takrorlash shart bo‘lmadi. Production haqiqiy Chromium/Auth/Edge smoke36/36 PASS: fresh MFA denial va UI xabari, ikki rolning real TOTP/AAL2, explicit document/task/Inbox ownership, existing owner409, foreign tenant/recipient deny, platform AAL2 bo‘lsa ham tenant ownership403, JIT pending/no read, self-approval deny, native rahbar mustaqil approve, faqat approved content projection, browser read va15s auto-hide, mobile390×844 overflow0, revoke/403 va UI reload, employee own-MFA-only, assigned native owner read200, barcha browser Supabase requestlari production refda. Mobile screenshot ko‘rildi. Barcha eski featurelar bo‘yicha full E2E, live AI provider yoki production audit-outage injection da’vo qilinmaydi.

Cleanup SQL bilan mustaqil tasdiqlandi: synthetic Auth user/membership/document/task/Inbox/notification/hint qoldig‘i0. Yakuniy run4 user va2 tenant ishlatdi; oldingi ikkita harness urinishidagi4 tadan user ham tozalandi (jami12 user). JIT FK/audit uchun bitta blocked synthetic tenant ataylab saqlandi, grant revoked. Private ownership listed2/assigned3 (aniq verified actor va tanlangan recipient), JIT read2, public metadata-only audit36 row saqlandi; private body yoki historical audit purge yo‘q. Business counts preflight bilan teng: tasks3/docs2/Inbox4/notifications18. Tenant count9→10 — faqat saqlangan blocked test tenant. Haqiqiy legacy ownerlar o‘zgartirilmadi.

Production advisor ERROR0/WARN3/INFO1; uchta warning oldingi public vector/extension version/leaked-password protection bo‘yicha. Paid-plan/extension yoki grantlarni avtomatik o‘zgartirish yo‘q. Qolgan: owner bilan haqiqiy legacy mapping/review, factor recovery/removal, kengroq browser regression, historical retention va barcha CRUD uchun atomic human actor/outcome modeli. Finance/model/snapshot scope alohida. G1/R-029 Partial. Birinchi keyingi action — shu qolgan bandlarning aniq acceptance/scope’ini review qilish; yangi implementation alohida tasdiq bilan.

[PR17](https://github.com/sherzot/ai-business-concierge/pull/17); [PR CI52669973985](https://github.com/sherzot/ai-business-concierge/actions/runs/52669973985); [main CI52670485590](https://github.com/sherzot/ai-business-concierge/actions/runs/52670485590); [Netlify production6b34791b237126f3a5ea6f6a](https://app.netlify.com/projects/ai-business-concierge1/deploys/6b34791b237126f3a5ea6f6a).

## 2026-12-30 — G1 follow-up — lokal JIT/MFA interfeysi va ownership review

Yangi Xavfsizlik va kirish ekrani: native /app navigatsiyasi va /admin/security. Barcha rollar o‘z TOTP faktorini ulaydi yoki mavjud tasdiqlangan faktor bilan step-up qiladi; SDK enroll/challengeAndVerify, kod/QR/manual key faqat transient state. Serverning 5 daqiqalik MFA qoidasi vakolat manbai bo‘lib qoladi. Super Admin bitta resurs/explicit fields/reason/TTL bilan JIT so‘raydi; faol tenant leader/company_admin mustaqil approve/reject/revoke qiladi. Sub Admin va oddiy xodimga faqat own MFA. Write avtomatik retry qilinmaydi; MFA xatosidan keyin explicit reload kerak. UZ/EN/RU/JA matnlari bor.

20261230025626_ownership_review.sql va GET/POST /ownership/review: faqat faol native leader/company_admin + fresh MFA. Service-only RPC session liveness, tenant, actor va qabul qiluvchining faol native membershipini tekshiradi. Faqat owner_id NULL, deleted_at NULL document/task/Inbox; bitta resurs, explicit owner va confirmed=true. UUID keyset bo‘yicha 50 yozuv + next sentinel, label/ID/bo‘lim/sana metadata; body yo‘q. Bir vaqtning o‘zida qayta belgilash row lock va 409 bilan yopiq. Existing owner/ACL/bo‘lim o‘zgartirilmaydi; task/document row_version oshadi. Ownership va private metadata-only append-only audit bitta tranzaksiyada; audit outage owner/versionni rollback qiladi. Metadata label, exporter yoki assignee asosida backfill yo‘q.

Token/user/tenant/role almashganda security subtree qayta yaratiladi, so‘rovlar abort qilinadi va private state tozalanadi. JIT projection ko‘pi bilan 15 soniya yoki grant expiry’gacha ko‘rinadi; blur/offline/visibility/hide ham tozalaydi, kech kelgan read/enroll javobi secretni qayta ochmaydi. Har qayta ochish yangi authorize+audit read. Bu remote revoke uchun push/immediate erase kafolati emas; ko‘rsatilgan projection 15 soniyagacha qolishi mumkin. LocalStorage/query persistence yo‘q, HTTP no-store va 5s fetch abort bor.

VERIFIED local: frontend typecheck PASS; 37 files/183/183 test (19 yangi); full server/index.ts + bright-api typecheck 0; full CI Deno list 251/251 (9 yangi ownership HTTP test), targeted ownership/platform 36/36; CI fmt/check/lint PASS. Focused PGlite 75/75 (11 yangi); local upgrade 45→46 migration, pgTAP 8 files/194/194 (35 yangi). Real Chromium/Auth/Edge/PostgreSQL browser acceptance 23/23: ikki rolning real TOTP/AAL2, explicit ownership va atomic audit, 409 replay, foreign tenant deny, JIT pending/no read → mustaqil approve → audited scoped read → hide → revoke/403, employee/platform UI chegaralari. Desktop 1440×1000 va mobile 390×844; mobile horizontal overflow 0; synthetic screenshots ko‘rildi. Bu boshqa barcha featurelarning full browser regression testi emas.

Qolgan: haqiqiy legacy yozuvlarning egalari owner tomonidan alohida aniqlanishi kerak; bu batch ularni taxminan belgilamaydi. Factor recovery/removal, kengroq browser regression, historical retention va barcha CRUD uchun atomic human actor/outcome modeli alohida. Birinchi keyingi action — lokal diff va acceptance dalillarini review qilish; rollout faqat yangi owner push/deploy ruxsati bilan: backup →46-migration → backend → frontend → smoke. G1/R-029 Partial; production holati bu batch bilan o‘zgarmadi.

Ownership API (prefix-relative):
- GET /ownership/review?kind=document|task|inbox&after=<optional UUID>, X-Tenant-Id; response {items:[{id,label,department,created_at}],members:[{user_id,role,department}]}. UI displays50 of at most51 items; item50 is the next cursor, item51 a sentinel.
- POST /ownership/review, X-Tenant-Id; body {kind,id,owner_id,confirmed:true}. Unknown fields denied, body ≤2048 bytes.409 OWNERSHIP_CONFLICT,403 OWNERSHIP_DENIED,422 OWNERSHIP_INVALID_REQUEST,503 OWNERSHIP_UNAVAILABLE; no raw DB details.
- Both endpoints require verified Auth plus recent TOTP; database RPC is executable only by service_role. Browser direct business/private table grants remain closed. Ownership review is an explicit resource grant, never platform impersonation or bulk backfill.

Browser acceptance: start Vite with loopback Supabase Auth/API and a modern local publishable key, then run `node supabase/tests/integration/jit_ownership_ui.test.mjs <isolated-workdir> <playwright-module-path> [evidence-dir]`. The harness enforces the g1-auth-acceptance-20261229 Docker label and loopback URLs; optional PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH selects an installed local Chromium. It creates synthetic data, retains immutable JIT/audit evidence, and never accepts production credentials. Factor recovery/removal is outside this interface; existing verified factors are never automatically deleted.


> 2026-12-29 — G1 production release yakunlandi. Owner tasdiqlagan G1-01/02/03/04/05/06 va minimal service_role grantlari productionga chiqarildi. Oldingi local-only/pending rollout qaydlari tarixiy; ushbu entry joriy holat. PR #15 main’ga 607178fd671a06520e7f02206e5eb719898e1679 bilan merge qilindi. Production functional18/18 PASS; Keyingi ish: G1-07 actor/audit redaction va haqiqiy KPI manbalari uchun acceptance matritsasi. JIT/MFA UI, full browser acceptance va legacy Inbox/document ownership review qolgan; yangi coding alohida tasdiq bilan. R-029 Partial; butun G1 yakunlandi deyilmaydi. [STATUS](STATUS.md).

> 2026-12-29 yangi tekshiruv: minimal service_role grant migration lokalda qo‘llandi; Storage bloki yopildi (6/6 ssenariy), pgTAP 105/105 va real JIT 40/40 PASS. Quyidagi eski blocker/pending qaydlaridan [eng yangi STATUS](STATUS.md) ustun. Browser/local signed URL acceptance va rollout alohida.


> 2026-12-29 VERIFIED: Docker tiklandi; real fresh replay 42/42, pgTAP 67/67, Edge 8/8 va Auth/MFA/JIT 40/40 PASS. [Eng yangi STATUS](STATUS.md) haqiqiy runtime dalili; quyidagi oldingi acceptance-pending qaydlari ushbu scope uchun eskirgan. Storage acceptance doc_templates service_role grantida 42501 bilan bloklangan; UI/browser va production rollout bajarilmagan. Qayta sinash: `node supabase/tests/integration/jit_support_access.test.mjs /tmp/ai-concierge-real-auth-20261229` (repo root, Node 22, Supabase CLI va Docker; isolated project label majburiy).


VERIFIED: faqat lokal backend/migration kontrakti; production va haqiqiy Auth sinovi tasdiqlanmagan. [STATUS](STATUS.md), [ADR-002](adr/ADR-002-privileged-access.md).


| Method | Path (API prefix-relative) | Action |
|---|---|---|
| POST | /admin/support-access/requests | request |
| GET | /admin/support-access/requests | requester list |
| GET | /support-access/requests?tenant_id=… | tenant owner list |
| POST | /support-access/requests/:id/decision | approve / reject |
| POST | /support-access/requests/:id/revoke | revoke |
| GET | /admin/support-access/requests/:id/resource | read |

Har so‘rov Authorization: Bearer orqali haqiqiy Auth tekshiruvidan o‘tadi. JWT metadata yoki x-mfa header ruxsat emas. AAL2 va 300 soniyadan eski bo‘lmagan TOTP kerak; grant hali faol bo‘lsa ham MFA qayta tasdiqlanishi mumkin. JWT session_id/sub/exp tekshiriladi; SQL auth.sessions sessiyaning shu foydalanuvchiga tegishli va mavjudligini tekshiradi. Request original sessionga bog‘langan; boshqa session bilan grant ishlamaydi.

Super Admin so‘raydi; Sub Admin so‘ray olmaydi. Faqat shu tenantning faol, platform operator bo‘lmagan leader/company_admin’i qaror qiladi. Self-approval yo‘q. Oddiy tenant endpointiga JIT id yuborish vakolat bermaydi. Read-only resurs natijasi faqat tasdiqlangan fieldsni qaytaradi; role/password, moliya operatsiyasi, AI, write yoki binary/download URL yo‘q. Platform yozuvlari Super Admin + step-up; Sub Admin faqat companies/health GET.

Request JSON: tenant_id, resource_kind, resource_id, fields, reason, optional ttl_seconds. resource_kind document/task/employee_profile; profile uchun resource_id — employee_profiles.user_id, profil satrining idsi emas. Reason 10–500 belgi, TTL 60–1800 soniya (default 900), body 8192 bytegacha, fields 1–16. Approve vaqtidan TTL boshlanadi; pending 1 soatda eskiradi; 5 request/daqiqa. Actor/session/expiry/status/approverni client belgilamaydi; noma’lum request maydonlari rad etiladi.

Decision body faqat decision: approve yoki reject; URL id canonical. Boshqa tenant list/approval rad etiladi. List va response reasonni faqat requester yoki vakolatli tenant ownerga beradi; reason ichiga maxfiy ma’lumot yozilmasin. Revoke requester yoki joriy owner tomonidan; current role/tenant/session holati har read/actionda qayta tekshiriladi. Tasdiqlangan grantni uzaytirish/maydonini o‘zgartirish endpointi yo‘q; yangi tasdiq kerak.

Read/revoke grant row lock bilan seriallashadi. Resurs tenant/id bo‘yicha SQLda tanlanadi; data projection va read audit bir tranzaksiya. Audit ishlamasa natija chiqmaydi. private.support_access_events request/approve/reject/revoke/read/denied identifikatorlarini saqlaydi; reason/content/token log emas. Audit uchun alohida UI/export endpoint yo‘q; backend operatori nazoratidagi DB evidence real acceptance’da tekshiriladi.

MFA/JIT ekranlari va enrollment qo‘shilmagan. Lokal testlar synthetic Auth adapter + focused PGlite; haqiqiy MFA, logout, full migrations, PostgREST va concurrent read/revoke acceptance Docker tiklangach bajariladi. SECDEF owner private/auth.sessionsga kerakli huquqlar bilan ishlashi real Supabase’da tekshirilishi shart. Rollout: backup/replay, 20261229000000, 20261229010000, backend, acceptance; push/deploy alohida owner ruxsati bilan. Nosozlikda JITni yopiq tutish; oldingi platform confidential-data grantlarini qayta ochmaslik.

| resource_kind | Allowed fields |
|---|---|
| document | title, content |
| task | title, description, status, priority, due_date, assignee, department |
| employee_profile | first_name, last_name, position, department, hire_date, work_type, work_schedule, salary, salary_currency, passport_number, jshshir, birth_date, address, phone, email |

Errors: 401 UNAUTHORIZED; 403 MFA_STEP_UP_REQUIRED / SUPPORT_ACCESS_DENIED / PLATFORM_SCOPE_DENIED; 409 SUPPORT_STATE_CONFLICT; 422 SUPPORT_INVALID_REQUEST; 429 SUPPORT_RATE_LIMITED; 503 AUTH_UNAVAILABLE / ACCESS_UNAVAILABLE / SUPPORT_ACCESS_UNAVAILABLE.

API prefix: /make-server-6c2837d6/v1 (existing gateway/legacy aliases also registered). Response: {data: …} / {error: {code, message}}.

Sources: [Supabase MFA](https://supabase.com/docs/guides/auth/auth-mfa), [JWT fields](https://supabase.com/docs/guides/auth/jwt-fields), [Auth sessions](https://supabase.com/docs/guides/auth/sessions). Current code and verified tests take precedence over this contract.
