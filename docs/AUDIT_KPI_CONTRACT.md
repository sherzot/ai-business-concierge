# Audit/KPI kontrakti va topilmalar

> 2027-01-02 JST: native finance-reports-v1 productionda (PR29+30/migration54/bright-api89); current ACL/atomic audit/read-export MFA. Client relative /finance/reports; generic g1-07-v1 va unavailable accrual revenue/profit/health saqlanadi. Production36+artifact24 PASS; real-source/professional/retention gates ochiq. [FA-10](FINANCE_A_REPORTS_KPI.md), [STATUS](STATUS.md).

> 2027-01-02 JST: FA-10 native finance-reports-v1 lokalda: readonly source-backed pack, actor/scope-bound runs/current ACL/atomic audit/CSV read-export MFA. Generic g1-07-v1 revenue/profit/health avtomatik available qilinmagan. RP-D01…08 approved; no push/deploy. [FA-10](FINANCE_A_REPORTS_KPI.md), [STATUS](STATUS.md).

## 2027-01-01 JST — FA-10 planning context

FA-05…09 native finance registrlari endi mavjud (recorded PR28); quyidagi G1 baseline’dagi “finance source absent” matni barcha domenlar uchun joriy umumiy holat emas. Generic `g1-07-v1` Dashboard/Reports hozircha shu registrlarga ulanmagan va monthlyRevenue/health/generic pendingApprovals/trendsni avtomatik available qilmaydi. Cash tushum/reversal/ARAP/bank match accrual revenue/profit emas. [FA-10 source/formula/permission rejasi](FINANCE_A_REPORTS_KPI.md) yangi alohida finance-report kontraktini taklif qiladi; RP-D01…08 hali ochiq. Bu eski G1 runtime, audit semantics yoki grantni o‘zgartirmaydi; kod/DB/push/deploy yo‘q.

> 2026-12-30 — G1-07 va backend typecheck productionga chiqarildi. Production45/bright-api79, smoke45/45 PASS. Tozalash PASS:3 synthetic Auth user,2 tenant, tasks/documents/Inbox/notifications/chunks/memberships va hint qoldig‘i0.36 metadata-only audit row ataylab append-only sifatida saqlandi; historical auditga tegilmadi. Yakuniy haqiqiy business counts preflight bilan teng: tasks3/documents2/Inbox4/notifications15, tenants9 (oldingi JIT audit uchun saqlangan blocked test tenant o‘zgarmadi). [STATUS](STATUS.md).

> 2026-12-29 — Full backend typecheck — 8 ta eski xato yopildi. Entry points server/index.ts + bright-api/index.ts: PASS; backend tests242/242. [STATUS](STATUS.md).

> 2026-12-29 · VERIFIED local only · main baseline612c94e · migration45. [STATUS](STATUS.md).

Owner G1-07 tekshirish, lokal tuzatish, test va docsni tasdiqladi. Baseline main@612c94e; avvalgi G1-01/02/03/04/05/06 production release dalili saqlandi. Ushbu batch commit/push/deploy, remote migration yoki secret o‘zgarishini o‘z ichiga olmaydi.

DB audit triggerlaridagi to‘liq before/after snapshotlar yangi yozuvlar uchun metadata bilan almashtirildi; audit append-only, service UPDATE/DELETE/TRUNCATE yopiq. Application audit actor faqat tekshirilgan Auth contextdan; DB service change actorini owner maydonidan taxmin qilmaydi: unattributed/database. Request trace server UUID, path route-template; X-User-Id/X-Trace-Id actor yoki trace manbasi emas, raw IP/user-agent saqlanmaydi. Denied request ham tasdiqlangan Auth subjectni saqlaydi, ruxsat olinmagan tenant headeri canonical scope bo‘lmaydi. AI input/output/context/tool content va raw provider error body yangi loglarda yo‘q; structured metadata allowlist ishlaydi. Supabase resolved error ham audit muvaffaqiyatsizligi sifatida tan olinadi.

HR/document/task o‘qishlari, document search/polish/export va resource mutation intent auditlari fail-closed. Member mutation attempt, tasdiqlangan role/password intent va MFA’dan o‘tgan platform write auditlanadi; audit outage rol/parol side effectidan oldin 503 beradi. Oddiy request/outcome loglari best-effort: oldin commit bo‘lgan amalni rollback bo‘ldi deb ko‘rsatmaydi. JIT read+auditning mavjud atomic private kontrakti o‘zgarmadi.

Dashboard/Reportsdagi uydirma revenue, health/dept scores, foizli trend, cash/burnout/contract xulosalari va hardcoded role tips olib tashlandi. Missing manba null/unavailable, haqiqiy bo‘sh natija 0, query xatosi 503; countlar ACL va deleted_at bilan sahifalanadi (har manba 10,000 dan oshsa explicit 503, kesilgan total yo‘q). API provenance/source/scope/period/unit/as_of/version beradi. Done task AI bajargan ish emas; created_at completion sanasi emas: completion trend unavailable. Membership counts employee/people yoki hire-date deb berilmaydi; self/department/tenant scope ishlaydi. Platform health exact metadata count/error tekshiruvi; tenant notification countlari chiqarilmaydi; yopiq AI-stats UI’da 0 bilan almashtirilmaydi. Provider-free AI fallback tekshirilmagan raqam yasamaydi va success deb loglanmaydi. Frontend tenant/token almashishi va API xatosida eski KPI cache/export yopiladi; UZ/RU/EN/JA empty-state matnlari qo‘shildi.

| Finding | Previous trigger/path | Final contract / verification |
|---|---|---|
| A1 | fn_audit_log_change persisted to_jsonb(OLD/NEW) | New metadata-only DB events; actor_kind/source explicit; pgTAP23 checks |
| A2 | X-User-Id, X-Trace-Id, raw path/IP/UA logging | Auth context/verified subject + server UUID + templated path; real42-case acceptance |
| A3 | AI input/output excerpts, context, provider errors and raw console errors | New excerpt/context/tools removed; generic error codes; static messages + scalar metadata allowlist |
| A4 | Supabase insert resolved errors ignored | appendAudit detects error objects and throws AUDIT_UNAVAILABLE; strict read/intent boundaries503 |
| K1 | Revenue40000+done*500, health floor60, synthetic trends/risk stories | Finance/health/trends/approvals null; unavailable UI/CSV/AI context |
| K2 | Default API page mistaken for total; query error returned zero | ACL/deleted_at pages <=10,000/source; errors/overflow503; real1001-task fixture |
| K3 | Completion day inferred from created_at; done task labelled AI work | Creation cohort only; completion trend and AI execution count unavailable |
| K4 | Tenant-wide employee aggregate; blocked treated pending | Membership scope self/department/tenant; password_pending/password_set pending; no hire-date claim |
| K5 | Platform health ignored errors; missing AI stats rendered0 | Exact metadata/error checks; notification totals unavailable; gated AI stats stay gated |
| K7 | Old backend response or partial AI-stat payload during rollout | Client requires g1-07-v1 reporting provenance and valid counts; unsupported v1 metrics stay null, never legacy fallbacks |
| K6 | Fixed role tips and provider-free fake expense/task claims | Neutral authorized-scope text; four-locale unavailable fallback; fallback success_flag=false |

| Metric | Source / rule | Scope | Period / units / availability |
|---|---|---|---|
| tasksOverdue | tasks.status != done AND due_date < as_of AND deleted_at IS NULL | resource ACL | current / count / available after full successful read |
| activeTasks / completedTasks | tasks current status, non-deleted | resource ACL | current / count / available |
| inbox / unreadInbox | inbox_items non-deleted; unread is is_read=false | resource ACL | current / count / available |
| docsReview | documents.metadata.status=review, non-deleted | resource ACL | current / count / manual status label, not workflow approval |
| taskTrend.created | Current visible non-deleted task creation cohort by created_at | resource ACL | last7 UTC calendar dates / count; not historical event volume |
| taskTrend.done | Completion-event timestamp source absent | resource ACL | unavailable/null; chart series omitted |
| inboxCategories | inbox_items.timestamp, non-deleted | resource ACL | rolling30 days to as_of / count |
| employeeStats | user_tenants status rows; recent_joins=membership created_at | leader/company_admin/HR tenant; department head/manager nonempty department; otherwise self | current + rolling7 days / count; not distinct Auth users or employment date |
| platform health | tenants, user_tenants, contact_requests count exact | authorized platform metadata | current / count; users means membership rows; status means metadata queries succeeded |
| db_latency_ms | elapsed parallel metadata query wall time | platform metadata | milliseconds; not a DB ping, API percentile or external uptime |
| healthScore/deptScores | No approved model/dimension sources | — | unavailable/null |
| monthlyRevenue | No tenant finance ledger, currency, recognition basis or accounting period | — | unavailable/null; SaaS subscriptions are not tenant revenue |
| pendingApprovals | No authoritative approval workflow state | — | unavailable/null; tags/categories are insufficient |
| percentage trends / health chart | No comparable immutable historical snapshots | — | unavailable/null/empty series |
| aiHandledCount | No task-to-AI execution provenance | — | unavailable/null; done status is insufficient |

API: calculation_version=g1-07-v1; as_of/generatedAt; source/scope/period/unit and missing-source reason. A successful zero means an empty verified query result, not a missing source. REPORTING_UNAVAILABLE503 covers query errors, invalid platform counts and resource collections over10,000; there is no silent partial total. Dashboard/report counts are live reads and can change during pagination. They are not immutable financial statements or transactionally consistent point-in-time snapshots.

Audit semantics: source=application + actor_kind=user requires a verified Auth UUID. Database trigger records source=database + actor_kind=unattributed, without inventing a user from owner_id. Application authorized intent, attempted action and post-handler outcome are separate facts; trace links application/request events. Database row change metadata is atomic with that row change, but human attribution is not atomically propagated into every DB transaction. Privileged read audit gates access before handler disclosure; it does not assert bytes were delivered. Existing private JIT row lock/projection/read-audit transaction remains authoritative for JIT.

Rollout (completed2026-12-30; future releases need their own authorization): finalize retention/actor audit decisions; backup and prior-schema check -> publish frontend version/availability guards (old backend shows unavailable) -> apply migration20261229165113 -> deploy backend -> authenticated smoke and refresh old client tabs. Older cached frontend tabs may contain old fallbacks; explicit refresh/update acceptance is required. A version tag is compatibility metadata, not independent certification of financial facts. Fix forward; never restore raw audit payloads, broad grants or fabricated financial metrics. Historical logs are preserved; no purge/redaction job or retention period was invented.

Chegaralar: historical audit/AI/request loglar qayta yozilmadi yoki o‘chirilmadi; retention/redaction owner siyosati alohida kerak. Public DB mutation auditida inson/session attribution yo‘q bo‘lsa unattributed; application intent/outcome bilan bog‘lanadi, barcha CRUD uchun bitta atomic human-actor transaction/outbox da’vo qilinmaydi. HTTP read audit — authorized intent, muvaffaqiyatli delivery yoki download tugashi dalili emas. KPI bir nechta paginated live read’dan, immutable/transactional report snapshot emas; parallel yozuvlar collection davomida o‘zgarishi mumkin. Finance ledger/currency/basis, approved health modeli, approval state, completion history va AI execution provenance hali mavjud emas. JIT/MFA UI, full browser E2E/visual acceptance va legacy ownership review qolgan. G1 to‘liq yakunlandi deyilmaydi.

VERIFIED local: 44 -> 45 migrations (upgrade; no fresh 45-migration reset/replay claim), pgTAP 7 files/159/159 PASS (23 new), PGlite64/64 PASS. Real Auth/Edge/PostgreSQL audit+KPI42/42 PASS; JIT40/40, Realtime WS28/28 and Storage6/6 scenarios PASS. Deno CI list242/242 PASS (31 G1-07 +14 typecheck regressions); targeted fmt/check/lint PASS. Frontend Node22.18.0 typecheck PASS, 35 files/164/164 PASS (21 added), deploy-env14/14, production audit0 high/critical, Vite6.4.3 build/security10 files PASS: index-B0LH8t1i.js, index-D89KpE6v.css. This is a local build, not a deployment. Full server/index.ts + bright-api/index.ts check PASS; the8 diagnostics recorded in the initial G1-07 run are resolved, and CI now explicitly checks both entrypoints. Browser visual/full UI E2E and live provider calls NOT RUN.

Retained failures: initial audit HTTP test stubs lacked row_version/native manager scope; reporting fixture nullability and admin effect placement type errors were corrected before final checks. Versioned client guards rejected old admin fixtures; fixtures were updated to the new provenance contract, and missing AI stats now reject instead of normalize to zero. First WS run timed out waiting for a hint; unchanged retry28/28 passed. Harness now additionally waits for PostgreSQL system readiness rather than only channel SUBSCRIBED; final28/28 PASS with a bounded15s window. Timeout root cause was not independently established. Local-only synthetic fixtures remain for review; audit INSERT grant temporarily revoked during outage checks was restored in finally. No real user/email/provider/remote changes.

Birinchi keyingi ish: JIT/MFA UI va legacy Inbox/document ownership uchun acceptance rejasini ko‘rib chiqish; historical log retention hamda transactional actor/outcome audit modelini tasdiqlash. G1-07 rollout uchun keyingi alohida owner ruxsati zarur; hozir push/deploy yo‘q.
