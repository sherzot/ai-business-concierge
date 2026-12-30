# Контракт audit/KPI и выявленные проблемы

> 2026-12-30 — G1-07 и backend typecheck выпущены в production. Production45/bright-api79, smoke45/45 PASS. Cleanup PASS:3 synthetic Auth users,2 tenants; fixture tasks/documents/Inbox/notifications/chunks/memberships/hints0.36 metadata-only audit rows сохранены append-only, historical audit не изменён. Реальные counts равны preflight: tasks3/documents2/Inbox4/notifications15, tenants9 (старый blocked JIT-audit test tenant без изменений). [STATUS](STATUS.md).

> 2026-12-29 — Full backend typecheck — исправлены 8 старых ошибок. Entry points server/index.ts + bright-api/index.ts: PASS; backend tests242/242. [STATUS](STATUS.md).

> 2026-12-29 · VERIFIED local only · main baseline612c94e · migration45. [STATUS](STATUS.md).

Владелец одобрил проверку G1-07, локальные исправления, тесты и документацию. Baseline main@612c94e; сохранены прежние production evidence G1-01/02/03/04/05/06. В этом batch нет commit/push/deploy, удалённых миграций или изменений секретов.

Новые DB audit содержат metadata вместо полных before/after snapshot; аудит append-only, service UPDATE/DELETE/TRUNCATE отозваны. Application actor берётся только из проверенного Auth context. Для DB service change человек не выводится из owner: unattributed/database. Trace — серверный UUID, path — шаблон маршрута; X-User-Id/X-Trace-Id не являются источником actor/trace, raw IP/user-agent не сохраняются. Отказанный запрос сохраняет проверенный Auth subject, но не неразрешённый tenant header как canonical scope. Новые AI logs не содержат input/output/context/tool content или raw provider errors; metadata ограничены allowlist. Resolved Supabase errors считаются ошибками записи аудита.

HR/document/task reads, document search/polish/export и resource mutation intent audit работают fail-closed. Записываются member mutation attempt, разрешённые role/password intent и MFA-authorized platform write; при audit outage возвращается 503 до role/password side effect. Обычные request/outcome logs best-effort и не заявляют rollback уже завершённой операции. Существующий atomic private JIT read+audit сохранён.

Удалены выдуманные revenue, health/dept scores, процентные trends, cash/burnout/contract утверждения и готовые role tips. Отсутствующий источник — null/unavailable, пустой успешный результат — 0, ошибка запроса — 503. ACL/deleted_at counts читаются по страницам до конца, свыше 10,000 строк на источник — явный 503. Provenance содержит source/scope/period/unit/as_of/version. Done task не доказывает AI execution, created_at не является датой завершения, completion trend недоступен. Membership counts не означают число людей или дату трудоустройства; scope self/department/tenant. Platform health проверяет exact metadata count/errors и исключает tenant notification counts. Недоступные AI-stats не заменяются нулём. Fallback без провайдера не выдумывает цифры и не считается успешным AI execution. При смене tenant/token и API error старый KPI/export state очищается; четыре языка синхронизированы.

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

Ограничения: исторические audit/AI/request records не переписаны и не удалены; для retention/redaction нужна политика владельца. DB mutation без human attribution остаётся unattributed и связывается с application intent/outcome; atomic human actor/outbox для всех CRUD не заявлен. Read audit означает разрешённое намерение, не завершённую доставку/download. KPI — paginated live reads, не immutable/transactional snapshots; параллельные записи могут менять выборку. Finance ledger/currency/basis, утверждённая health модель, approval state, completion history и AI execution provenance отсутствуют. Остаются JIT/MFA UI, полный browser E2E/visual acceptance и review старых owner. Весь G1 не завершён.

VERIFIED local: 44 -> 45 migrations (upgrade; no fresh 45-migration reset/replay claim), pgTAP 7 files/159/159 PASS (23 new), PGlite64/64 PASS. Real Auth/Edge/PostgreSQL audit+KPI42/42 PASS; JIT40/40, Realtime WS28/28 and Storage6/6 scenarios PASS. Deno CI list242/242 PASS (31 G1-07 +14 typecheck regressions); targeted fmt/check/lint PASS. Frontend Node22.18.0 typecheck PASS, 35 files/164/164 PASS (21 added), deploy-env14/14, production audit0 high/critical, Vite6.4.3 build/security10 files PASS: index-B0LH8t1i.js, index-D89KpE6v.css. This is a local build, not a deployment. Full server/index.ts + bright-api/index.ts check PASS; the8 diagnostics recorded in the initial G1-07 run are resolved, and CI now explicitly checks both entrypoints. Browser visual/full UI E2E and live provider calls NOT RUN.

Retained failures: initial audit HTTP test stubs lacked row_version/native manager scope; reporting fixture nullability and admin effect placement type errors were corrected before final checks. Versioned client guards rejected old admin fixtures; fixtures were updated to the new provenance contract, and missing AI stats now reject instead of normalize to zero. First WS run timed out waiting for a hint; unchanged retry28/28 passed. Harness now additionally waits for PostgreSQL system readiness rather than only channel SUBSCRIBED; final28/28 PASS with a bounded15s window. Timeout root cause was not independently established. Local-only synthetic fixtures remain for review; audit INSERT grant temporarily revoked during outage checks was restored in finally. No real user/email/provider/remote changes.

Далее: review acceptance для JIT/MFA UI и старых Inbox/document owner; решения по historical retention и transactional actor/outcome audit. Для G1-07 rollout нужно отдельное последующее одобрение; сейчас push/deploy запрещены.
