# G1-04 — Lokal JIT support API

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
