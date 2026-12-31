# AI Business Concierge — requirements

## 2026-12-31 JST — Finance tasdiqlovchi ism-familiyasi — lokal tekshiruv

Owner DEMO_2 tuzatishini o‘zi tasdiqladi: hisob active/version10, asl qoldiq200000.00/Sevara DEMO, amaldagi qoldiq245000.00/Jasurbek Abdullayev. UUID ko‘rinishi UI kamchiligi edi. Moliyaviy qiymatlar, tasdiqlash tarixi va maker/checker/MFA qoidalari o‘zgartirilmaydi.

Detail RPC faqat shu hisobda qatnashgan va joriy tenant user_tenants a’zoligida mavjud shaxslarning full_name maydonini actorNames sifatida qaytaradi. Ism joriy a’zolik nomi, tarixiy ism snapshoti emas. Boshqa tenant, Auth yoki HR katalogiga fallback yo‘q; bo‘sh/o‘chirilgan nom uchun “Ism mavjud emas”. UUID immutable auditda qoladi, UIda asl tasdiqlovchi/oxirgi tuzatish tasdiqlovchisi/tayyorlovchi/effect/tarix nom bilan chiqadi. Private v1 commandga service_role to‘g‘ridan-to‘g‘ri kira olmaydi; yangi service-only wrapper eski transaction/locks/session/expiry tekshiruvlarini saqlaydi.

Tekshiruv: frontend45 fayl/280 test; PGlite51/51; fresh49 migratsiya + pgTAP11 fayl/327 test; real local Auth/MFA/Edge/Chromium47/47; frontend typecheck0; build/security12/audit0 high-critical PASS. Backup schema/data himoyalangan lokal papkada; restore rehearsal da’vo qilinmaydi. Linked dry-run faqat20261231124455_finance_actor_display_names.sql, seeds/roles[] ko‘rsatdi. Production hali48 migratsiya/bright-api84; DB/UI release pending, Edge redeploy kerak emas.

O‘zgargan yo‘llar: frontend/src/app/accountsTranslations.ts; frontend/src/features/finance/{api/accountsApi.ts,pages/AccountsWorkspace.tsx,__tests__/accountsApi.test.ts,__tests__/AccountsWorkspace.test.tsx}; scripts/test-finance-accounts.mjs; supabase/{migrations/20261231124455_finance_actor_display_names.sql,tests/database/finance_actor_names.test.sql,tests/integration/finance_accounts.test.mjs}; to‘rt tildagi DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE/FINANCE_A_ACCOUNTS_OPENING. Dalillar /tmp/ai-concierge-finance-names/. Owner15 fayli saqlangan. Keyingi ish CI → bitta DB migratsiyasi → frontend CD → synthetic demo read-only smoke. R-026 partial; real pilot/professional review va FX/transactions/ledger alohida scope.


## 2026-12-28 — Tasdiqlangan target talablar (planned)

50–200 xodimli SMB uchun AI-native Business OS va Digital Workplace. Barcha xodimlar kundalik ishini role-based workspace ichida bajaradi. Telegram bot/kanal/guruh/webhook/API/connector to‘liq targetdan chiqarilgan. Native Messenger, Inbox, bildirishnoma, AI Concierge, Tasks, Approvals, Docs va Reports uning biznes vazifalarini qoplaydi. Boshqa zarur business data connectorlar alohida review bilan qolishi mumkin.

| ID | Capability | Status | Acceptance / scope |
|---|---|---|---|
| R-023 | Role-Based Workspace | Partial — deployed | 5 native rol va alohida platform metadata dashboard productionda, scoped API/ACL; real browser59/59 PASS. To‘liq native workflow qolgan. |
| R-024 | Native collaboration | Planned | Messenger, e’lonlar, Inbox, notification, approval; member-only realtime |
| R-025 | Digital Workplace editors | Planned | Docs version/ACL/review, xavfsiz spreadsheet, export va workflow |
| R-026 | Finance A | Partial — deployed accounts/UZS opening correction/reversal | PR21, production48 migrations/bright-api83, independent fresh-MFA approval, immutable original/effects, audit/idempotency; CI308+273, production57+14 PASS. Local seed22 tables×5 retained locally; separate owner-authorized visible production demo5 per implemented module, native membership and explicit DEMO UI. Compact Finance UI deployed PR22/Netlify6b35ce074dd9d3c0807ffc4e; CI277, production browser20+API9+artifact14 PASS. Browser Finance mutations: CORS hotfix deployed PR23/bright-api84; CI311/277, real local browser46, production transport4+artifact14 PASS. Transactions/FX/ledger remain separate. [Contract](FINANCE_A_ACCOUNTS_OPENING.md), [STATUS](STATUS.md). |
| R-027 | ERP B / Payroll | Planned | Ledger balans, privacy/maker-checker, country validation |
| R-028 | Verified reports & decisions | Partial — operational data-truth guard deployed | Scoped current counts/provenance and unavailable finance/health/trends; production smoke45/45. Finance/report snapshots/decision register remain planned. [Contract](AUDIT_KPI_CONTRACT.md). |
| R-029 | Security & permission design | Partial — G1-01..07 + JIT/MFA/ownership deployed | Production46 migrations, bright-api80, real browser/Auth smoke36/36; UI enrollment/step-up, JIT request/independent approval/revoke va explicit unowned-resource review. Real owner mapping, recovery/removal, retention va umumiy atomic actor/outcome qolgan. |
| R-030 | Landing UX 3.0 | Partial — deployed | 4 tildagi LP va synthetic demo productionda, public4 variant PASS; to‘liq native onboarding va keyingi UX feedback qolgan. |
| R-031 | Telegram sunset | Planned | Public LP/contact CTA olib tashlandi; backend dependency retirement hali bajarilmadi. |

[BUSINESS_OS_DESIGN.md](BUSINESS_OS_DESIGN.md) · [ADR-001](adr/ADR-001-native-workplace.md) · [ADR-002](adr/ADR-002-privileged-access.md) · [ADR-003](adr/ADR-003-finance-erp.md)

> Existing capability rows below are recorded MVP evidence; the planned target does not change their runtime state. R-003 is platform subscription billing. Status rows above distinguish implemented partial/local capabilities from planned scope.

> Yangilandi: 2026-08-22
> Holat qiymatlari: **Done** — ishlaydigan implementatsiya bor; **Partial** — bir qismi yoki operatsion verifikatsiya qolgan; **Skeleton** — scaffold bor, business logic ishlamaydi; **Planned** — boshlanmagan.

## Hozirgi platforma capabilitylari

| Capability | Holat | Izoh |
|---|---|---|
| Supabase Auth | Done | Email/password, reset va setup oqimlari |
| Multi-tenant va RBAC | Done | Tenant membership, role guards va tenant switcher |
| Reports | Partial — source truth guard deployed | Current operational counts/provenance; unavailable finance/health/trends stay unavailable. Immutable report history remains planned. |
| Inbox | Partial | UI/API mavjud; real Resend delivery qayta tasdiqlanishi kerak |
| Tasks | Done | Board/list CRUD, Realtime, assignment notification va acknowledge |
| HR employee management | Done | Employee profile/invite/status oqimlari |
| Docs library | Done | List, search, CRUD va 15 ta 4 tilli template |
| AI Hujjatchi | Production binary + staged AI polish preview | Qoralama va real PDF/DOCX/private Storage productionda; polishing frontend productionda, migration/Edge stagingda. Staging provider secreti va production backend rollout kutilmoqda |
| Integrations | Partial | Existing legacy Telegram: retirement pending R-031; Resend/other approved connectors by actual evidence |
| AI Concierge | Partial | Router, safety, cost log va RAG fundamenti bor; to'liq semantic/citation UX qarzi mavjud |
| Admin platforma | Partial | Asosiy boshqaruv/monitoring sahifalari bor; advanced agent va billing qismlari yo'q |
| Settings va lokalizatsiya | Done | Profil, til, theme; `uz`, `ru`, `en`, `ja` |

## Requirementlar

### Yuqori prioritet

| ID | Talab | Holat | Keyingi aniq ish |
|---|---|---|---|
| R-001 | Real email inbox | Partial | Resend receiving, signature, mapping va real delivery smoke-test |
| R-002 | Supabase Realtime | Done (MVP) / G1-06 deployed | Previous production release44/v78; local G1-07 regression28/28 WS PASS. [STATUS](STATUS.md). |
| R-015 | Task assignment notifications | Done (MVP) / G1-06 deployed | Scoped task/document/HR notification permissions; latest local G1-07 regression PASS; no new production change. |
| R-016 | HR Candidate Analysis | Partial | Provider-independent va mocked-provider boundarylar, typed `AI_UNAVAILABLE`, 30s deadline, quota/accounting va frontend tayyor (backend HR 101/101; frontend 12/12); live smoke, active route va full-flow qolgan |
| R-017 | AI rate limiting | Partial | Polishing daily reservation va HR tenant minute/day/concurrency lease service-role-only PostgreSQLda race-safe; HR lease denial/success/error/cleanup lifecycle'i `finally` bilan testlangan, staging pgTAP 22-case success. Production rollout, qolgan endpointlar uchun yagona quota siyosati va `Retry-After` qolgan |
| R-018 | AI cost tracking | Partial | Log wiring mavjud; usage API, tenant dashboard va plan enforcement |
| R-019 | Vector Search (RAG) | Partial | Embedding/match fundamenti bor; explicit docs tool, citation va cache |
| R-020 | Admin Dashboard | Partial | Billing/MRR/churn va advanced AI agent monitoring |
| R-021 | AI Hujjatchi binary output | Production / authenticated acceptance green | Real PDF/DOCX, embedded Noto Sans JP, O(n) PDF wrap, binary-before-DB publish, private immutable Storage, lease/CAS, restrictive RLS va 60s signed URL productionda. Authenticated DOCX/PDF download green; direct Storage `400`, cross-tenant `404`, delete `200`, authoritative residue 0/0/0 va final fixture 0/0/0/0/0. Smart CDN invalidatsiyasi 60 soniyagacha tarqalishi mumkin |
| R-022 | AI Hujjatchi polishing preview | Partial | Tenant-scoped endpoint, current-draft input, untrusted-data prompt, full-body timeout, atomic quota, stale-draft himoyasi, viewport scroll, scoped cache va 4-locale UX local/CI green; frontend productionda, staging 37/37 va `bright-api` v11. Stagingda `ANTHROPIC_API_KEY` yo'qligi sabab real-provider smoke `503 AI_UNAVAILABLE`; secret o'rnatish va production backend rollout qolgan |
| R-003 | Billing/To'lovlar | Planned | Click/Payme, subscription lifecycle va idempotency |
| R-004 | Audit log | Partial — G1-07 deployed | Metadata-only new writes, canonical application actor, append-only/strict intent-read audit verified production; historical retention and atomic human actor/outcome remain. |
| R-005 | Export/Import | Planned | Reports/Tasks CSV/Excel va bulk import |

### O'rta prioritet

| ID | Talab | Holat | Izoh |
|---|---|---|---|
| R-006 | Push/email bildirishnomalar | Partial | In-app mavjud; browser Web Push va umumiy email notification yo'q |
| R-007 | Mobil/PWA | Partial | Manifest/offline shell bor; chuqur offline sync va push yo'q |
| R-008 | Ko'p tillilik | Done | `uz`, `ru`, `en`, `ja`; yangi featurelar shu kontraktni saqlashi kerak |
| R-009 | Custom branding | Planned | Tenant logo/ranglar |
| R-010 | API rate limiting | Partial | AI DB-backed limit bor; barcha endpointlar uchun unified policy yo'q |

### Past prioritet

| ID | Talab | Holat | Izoh |
|---|---|---|---|
| R-011 | SSO/OAuth | Planned | Google/Microsoft |
| R-012 | MFA / 2FA | Partial — deployed | Partial — deployed TOTP enrollment/step-up UI, haqiqiy AAL2/browser smoke; recovery/removal va kengroq acceptance qolgan. |
| R-013 | Advanced analytics | Partial — provenance guards deployed | ACL-scoped current operational counts; versioned clients reject missing/partial sources instead of fabricated zeros; immutable snapshots/drilldown remain planned. |
| R-014 | Outbound webhooks | Planned | Tashqi tizimlarga event yuborish |

## Talab qo'shish qoidasi

1. Keyingi bo'sh `R-XXX` ID tanlanadi.
2. Muammo, acceptance criteria, modul, prioritet va qaramlik yoziladi.
3. Holat faqat kod va verifikatsiya daliliga ko'ra o'zgartiriladi.
4. Faol ish [PLAN.md](PLAN.md)ga, yakuniy natija [DEVLOG.md](DEVLOG.md)ga yoziladi.
5. Multi-tenant, role, localization, audit va secret boundary talablari har yangi feature uchun majburiy.

## Arxitektura talablari

- Feature-based frontend va typed API qatlam.
- Business data faqat `bright-api` orqali; browser direct Supabase faqat Auth/Realtime.
- Har data operatsiyasi tenant/role/ownership bilan tekshiriladi.
- Private fayllar private Storage + RLS + signed/authenticated access bilan ishlaydi.
- Server secretlari browser yoki `VITE_*` envga chiqmaydi.
