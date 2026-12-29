# AI Business Concierge — текущее состояние






## 2026-12-29 — G1 release: разрешение owner на push/deploy

Владелец разрешил GitHub/production публикацию G1-01/02/03/04/05/06, active service_role grants, tests/docs этой сессии. Прежний local-only запрет снят для этого release. Backup/preflight -> восемь pending migrations (четыре backend prerequisites + четыре G1) -> bright-api -> main/Netlify -> smoke. Сначала release-branch CI; raw browser grants/bypass не возвращать. * 2.*, старые visual artifacts и supabase/.branches остаются локально. G1-07/new finance/Telegram activation вне scope.

VERIFIED preflight: main 36eb487, production ACTIVE_HEALTHY/36 migrations, старый Netlify deploy 6b3167261f56acca0061e7bc ready. Локальные fresh44/pgTAP136/WS28/Deno197/frontend143/build/security в предыдущей записи. Известны прежние 15 full-index errors. Production rollout/new CI PENDING; результаты новой записью после исполнения.

Files: existing approved G1 source/tests/migrations/docs; branch release/g1-security-20261229.

## 2026-12-29 — G1-06 локальные Realtime scope, reconnect и revoke

VERIFIED: владелец разрешил локальные Inbox/task/notification Realtime, reconnect/revoke, тесты и docs без push/deploy. Раньше публиковались полные business rows, logout сохранял Realtime auth, reconnect не получал snapshot, старые/error ответы могли сохранять private cache. Из-за отсутствия надёжных DELETE row-filter/RLS raw tasks/inbox_items/notifications удалены из publication, browser grants закрыты. Migration 20261229115358_realtime_invalidation_authorization.sql хранит один coalesced realtime_invalidations marker на tenant/recipient/resource: только id, tenant_id, user_id, resource, created_at, без business text/source resource ID/old-row payload. RLS на delivery проверяет текущие native membership/tenant, отсутствие platform role, реальные auth.sessions/JWT expiry/not_after и recipient. Triggers уведомляют old/new разрешённых читателей, включая revoke/delete; browser/service API не пишет markers. Это ограниченные markers, не растущий event log.

Inbox API/source RLS учитывают owner/assignee/shared/department visibility; legacy owner NULL до review. Ingest задаёт owner/department из проверенного caller, empty Inbox без mock; dashboard/analytics Inbox counts scoped. Notifications читаются/mark-read через service-only scoped_notifications с own/current task/document ACL. Новый document_id, legacy doc/task без связи закрыты; HR setup history скрывается при потере роли. Native API проверяет Auth subject/session/expiry и DB session без MFA, отдельная JIT MFA защита сохранена. [Контракт](REALTIME_ACCESS.md).

Frontend hook подписывается после scope validation и перезагружает API snapshot, не merges payload. SUBSCRIBED/reconnect/online/visibility resync; logout/tenant/user/token, channel error/access failure очищают cache. Poll 15s + access HTTP timeout 5s: silent revoke в активной вкладке примерно до 20s, не обещание немедленного client push-revoke. Старые requests/mutations не заполняют новый tenant/session/scope. Hint должен совпасть с user/tenant/resource, notification updates тоже синхронизируются.

VERIFIED: final fresh replay 44/44 в отдельной DB-only scratch; шесть файлов pgTAP 136/136 PASS (31 новый G1-06 check). Real local WebSocket/Auth/Edge/PostgreSQL 28/28 PASS: минимальный payload, foreign recipient/private Inbox deny, ACL revoke/DELETE/reconnect/refresh/department, live membership/tenant/platform revoke/logout. Edge 8/8, JIT 40/40, Storage 6/6 named scenarios PASS. Deno backend 197/197 и targeted CI fmt/check/lint PASS. Frontend typecheck, 31 файл/143/143 теста PASS (16 новых hook/cache/AuthSync). Vite 6.4.3 build с synthetic valid 20-character project ref и bundle security PASS: index-BlWByami.js, index-D89KpE6v.css, без deployment. Full index check всё ещё FAILED: прежние 15 logging/risk ошибок, diagnostic headers совпадают. Advisors 104 WARN (103 performance, один public-vector security), ERROR нет, triage отдельно. Browser visual/full UI E2E NOT RUN; hooks и real transport проверены раздельно.

Сохранены failures: SQL fixtures дополнены auth.users/category/priority/content; WS harness без SDK Auth setSession не получал hints, исправлен реальной session. Build security отклонил synthetic project ref неверной длины; valid 20-character placeholder прошёл. Reset только новой пустой scratch DB, full-stack synthetic среда и исходная user/linked DB сохранены (дубли test markers объединены). Нет secrets/provider/email/production операций или commit/push/deploy. Следующий шаг G1-07 actor/audit redaction и verified KPI sources. JIT/MFA UI, browser acceptance, legacy Inbox/document ownership review и rollout approval остаются. R-029 Partial — local only, G1/production-ready не заявлен.

Scratch DB остановлена после тестов для экономии ресурсов, volume сохранён, основной local full stack работает.

Files: supabase/migrations/20261229115358_realtime_invalidation_authorization.sql; supabase/functions/server/{index.ts,middleware/resource-authorization.ts,services/platform-access{,.test}.ts}; supabase/tests/database/{realtime_invalidation_contract,realtime_tenant_isolation}.test.sql; supabase/tests/integration/{realtime_authorization,jit_support_access}.test.mjs; frontend/src/shared/hooks/{useRealtimeResource,useScopedData}{,.test}.tsx/ts; frontend auth context/RealtimeAuthSync{,.test}, Inbox/Tasks hooks, notifications hooks/page/dropdown; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE,REALTIME_ACCESS}.md + English/Russian/日本語.
Main@36eb487; previous dirty changes preserved. Evidence: /tmp/ai-concierge-real-auth-20261229/realtime-*; /tmp/ai-concierge-realtime-replay-20261229/{replay-verified,pgtap-verified}.log.


## 2026-12-29 — Service_role grants активного backend и Storage acceptance

VERIFIED: владелец разрешил минимальную локальную migration для doc_templates/active tables, Storage retest и docs без push/deploy. Раньше doc_templates fixture INSERT падал с 42501. CLI создал 20261229114419_restore_active_backend_service_grants.sql: 12 нужных операций на семи active bright-api tables. SELECT doc_templates/subscriptions/usage_tracking; INSERT ai_usage_logs/ai_feedback; SELECT/INSERT/UPDATE contact_requests; SELECT/INSERT/UPDATE/DELETE knowledge_base. Проверены services/usage-tracking.ts, services/hr-candidate/quota.ts, services/knowledge-base.ts и server/index.ts. Usage/rate-limit writes остаются в существующих SECDEF RPC. Нет новых grants для Telegram/legacy/unused ai_conversations, ai_messages, catalogs, employee_invites, job_logs, orders, payments, rate_limit_logs, sales_bots. ALL TABLES/default/browser/sequence/Storage/RLS/private JIT не изменены; прежние service_role права не отозваны. [Матрица](ARCHITECTURE.md).

DECISION/VERIFIED: migration добавляет только SELECT doc_templates; в fresh local Data API CRUD нет INSERT/UPDATE/DELETE. Другие прежние service_role grants сохранены. Fixture create/delete не расширяет права приложения. Опциональный SUPABASE_TEST_DB_CONTAINER разрешает postgres provision/cleanup synthetic template лишь после loopback API и Docker-label g1-auth-acceptance-20261229 проверок. Реальные read/generation/metadata/signed token/download/lease/delete идут через Edge/PostgREST/Storage. Только local harness переводит CLI http://kong:8000 origin на published localhost, сохраняя tenant bucket path/token; raw browser URL acceptance не заявлен. Export assertions учитывают meta.errors[0].code и старый error.code. Application TypeScript/frontend behavior не изменён.

VERIFIED: migration применена только в isolated local DB через --local; schema_migrations 43 (прежний fresh 42 + одна, новый full reset не делали). Новые pgTAP grants 38/38 PASS: 12 server operations, 24 browser deny, два private JIT bypass deny. Полный local pgTAP: пять файлов, 105/105 PASS. Real Auth/MFA/JIT regression 40/40 PASS. Итог Storage exit 0, 6/6 named scenarios PASS: DOCX create/download 3,894,449 bytes; direct browser Storage 400; cross-tenant export 404; edited PDF regenerate/download 3,961,630 bytes; active download lease блокирует повторный export через 409; удаление document/generated metadata/private object. Browser/JIT защита сохранена. Node syntax, Deno fmt/lint, git diff --check PASS. Прежние Deno 196/196/frontend build не повторялись для SQL/test-only batch; 15 прежних full-index logging/risk ошибок отдельно.

Сохранённые failures: download после grant падал ENOTFOUND kong; после local bridge старый body.error.code assert дал TypeError на текущем envelope. Исправлены harness transport/assert adapters, финальный полный run PASS. Логи storage-grants.log, storage-grants-final.log, итог storage-grants-verified.log сохранены. Лишних grants ради fixture нет. Тестовая среда и прежняя работа сохранены; исходный linked project/remote DB/env/secrets не изменены. Нет commit/push/deploy/new production build/live smoke.

Осталось: grant/Storage blocker закрыт. JIT/MFA UI, real-browser local download URL acceptance, legacy ownership review, G1-06 realtime и G1-07 общий audit/redaction/verified KPI. Следующее действие — G1-06 acceptance matrix; rollout только после отдельного разрешения. R-029 Partial — local only, полная G1/production readiness не заявлена. Прежние 104 advisor warnings не разбирались в этом batch.

Files: supabase/migrations/20261229114419_restore_active_backend_service_grants.sql; supabase/tests/database/active_backend_service_grants.test.sql; supabase/tests/integration/document_binary_storage.test.mjs; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE,JIT_SUPPORT_ACCESS}.md + English/Russian/日本語.
Branch main@36eb487; existing dirty work preserved. Evidence: /tmp/ai-concierge-real-auth-20261229/{grants-migration,pgtap-grants,jit-grants,storage-grants-verified}.log; no credentials included.


## 2026-12-29 — Реальная Supabase/Auth приёмка после запуска Docker

VERIFIED: владелец попросил выполнить ранее блокированные локальные тесты. Docker 29.10.2 доступен. В /tmp/ai-concierge-real-auth-20261229 создан отдельный проект g1-auth-acceptance-20261229 с копией source/config/tests и synthetic fixtures без production secrets; исходные DB/volumes сохранены. Supabase CLI 2.112.0 fresh start применил 42/42 миграции, число подтверждено schema_migrations. PostgreSQL 17.6, GoTrue v2.195.0, PostgREST v14.16, Edge Runtime v1.74.3. Контейнеры и fixtures оставлены для review, исходный linked project/config не изменён.

VERIFIED: supabase test db --local --workdir /tmp/ai-concierge-real-auth-20261229: четыре файла, 67/67 pgTAP PASS, включая 21 Realtime test. Существующая real Auth Edge tenant acceptance 8/8 PASS, cleanup двух tenants/пяти synthetic users PASS. Новый node supabase/tests/integration/jit_support_access.test.mjs /tmp/ai-concierge-real-auth-20261229: 40/40 PASS. Реальные Auth create/login/TOTP enrollment/challenge/verify/AAL2; независимое MFA approval, отказ pending/self/foreign-owner; точные resource/fields; session binding/expiry/approver revocation/revoke; concurrent read/audit lock задерживает revoke; audit outage 503 без data; реальный logout закрывает старый token через 401/403. Browser RPC spoof/direct tables и mixed platform/native Realtime SELECT запрещены. Embedded PostgREST search не выдаёт чужие документы своего tenant; закрытые doc detail/HR profile возвращают 404. SECDEF support_access реально принадлежит postgres с BYPASSRLS и SELECT auth.sessions. Тест проверяет loopback URL/Docker project label, не принимает remote credentials и не печатает password/token/TOTP. Node syntax, Deno fmt/lint, git diff --check PASS. Application code не изменён, прежние backend 196/196 не повторялись.

Исправлены первоначальные ошибки harness: разные ключи bulk tenant fixture вызвали PGRST102/400; Auth после logout вернул 401 вместо ожидаемого 403; policy закрытого HR profile возвращает 404. Ожидания согласованы с fail-closed контрактом. Восемь Deno lint Node-global/require-await замечаний закрыты импортами node:process/node:buffer и удалением лишнего async; final fmt/lint/syntax PASS. Изменён только новый harness, не application code.

BLOCKER/FAILED: дополнительный document_binary_storage остановился при doc_templates fixture insert с 42501 permission denied; PDF/DOCX/Storage не проверен. В fresh DB service_role не имеет SELECT на 16 public tables: ai_conversations, ai_feedback, ai_messages, ai_usage_logs, catalogs, contact_requests, doc_templates, employee_invites, job_logs, knowledge_base, orders, payments, rate_limit_logs, sales_bots, subscriptions, usage_tracking. Grant patch не внесён, PUBLIC/browser доступ не восстановлен. Legacy sales_bots исключён из цели, его активация не предлагается. Следующий шаг: инвентаризация операций active backend tables, согласование минимальной service_role grant migration, повтор Storage acceptance. Local CLI db advisors: 104 WARN (103 PERFORMANCE, один SECURITY vector extension в public), ERROR нет; нужен отдельный triage, security gate не объявлен закрытым.

VERIFIED read-only remote: GitHub main 36eb487654f0bac2ba2d96f904e113c7188d9fb1, CI 52159930432 success. Netlify production deploy 6b3167261f56acca0061e7bc ready на том же commit, HTTP 200/CSP. Supabase production ACTIVE_HEALTHY, bright-api v77 ACTIVE, 36 remote migrations; staging INACTIVE, не запускали. Public Edge health 200, /tasks без token 401. Local 42 и remote 36 различаются: G1 и четыре предыдущие backend migration не опубликованы. Remote Auth/MFA/business-data тесты не выполнялись. Нет commit/push/deploy/remote migration/env/secret изменений.

Осталось: service_role grant/Storage blocker, JIT/MFA UI/browser, G1-06 realtime, G1-07 общий audit/redaction/verified KPI, legacy ownership review. R-029 Partial — local only; production G1 readiness не заявлена. Docker/fresh replay/real Auth/JIT/PostgREST/concurrency блоки закрыты в проверенном scope. Rollout требует разрешения владельца.

Files: supabase/tests/integration/jit_support_access.test.mjs; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,JIT_SUPPORT_ACCESS}.md + English/Russian/日本語. Baseline main@36eb487; previous local changes preserved. Evidence: /tmp/ai-concierge-real-auth-20261229/{start,pgtap,edge,jit-final,storage,advisors}.log (credentials omitted).


## 2026-12-29 — G1-04 — Разделение platform/tenant и локальный JIT API

VERIFIED: владелец разрешил только локальные G1-04 код/тесты/документацию. Ранее getTenantContext давал Super Admin доступ к чужим tenant без членства, /auth/me создавал синтетические назначения, admin API выдавал конфиденциальные поля. nativeTenantRole исключает любую активную platform identity из бизнес-API, даже при employee-членстве в другом tenant. /auth/me возвращает только реальные platform assignments с permission admin. Companies ограничен метаданными; users без HR PII; audit без payload; admin KB только tenant_id IS NULL. Старые admin AI/risk/statistics с tenant data закрыты. Sub Admin доступен только GET companies/health; запись Super Admin требует MFA step-up. Контакты platform onboarding остаются данными platform control.

DECISION/VERIFIED: отдельный read-only JIT API. Активный Super Admin указывает причину, один активный tenant, один UUID document/task/employee_profile и явные поля. Независимый активный leader/company_admin tenant одобряет/отклоняет; self и любой platform operator не могут одобрить. TTL 60–1800 секунд, default 900; pending истекает через час; лимит пять запросов/минуту. Каждый JIT action требует проверенный Auth aal2, TOTP не старше 300 секунд, проверенные sub/session/exp. Grant привязан к исходной сессии; БД проверяет auth.sessions и текущие полномочия requester/approver/tenant. Read/revoke блокируют строку grant; projection и read audit атомарны, при сбое audit данные не выдаются. Нет повышения native роли, записи, role/password, finance, AI или binary export/download. Audit хранит идентификаторы request/approve/reject/revoke/read/denied без content/reason/token. Прямой доступ к private таблицам закрыт browser и service client; RPC только service_role. Browser grants public tables/views закрыты кроме scoped tasks/inbox/notifications; restrictive Realtime policy исключает смешанные platform/native identity. [API контракт](JIT_SUPPORT_ACCESS.md).

VERIFIED: Deno 2.1.14 новые policy/HTTP тесты 26/26 PASS; полный CI backend 196/196 PASS; CI fmt/check/lint PASS. Node 22.18.0 + PGlite 0.3.14/PostgreSQL 17 focused migrations/RLS/JIT 64/64 PASS (18 прежних + 46 новых). Проверены MFA/подмена identity, независимое одобрение, projection, session/role/tenant/expiry/revoke, сбой audit, browser/RPC bypass и rate limit. Full index check: прежние 15 logging/risk ошибок, заголовки диагностики совпадают с предыдущим snapshot. Docker info FAILED: daemon socket отсутствует. Full Supabase replay/pgTAP/PostgREST/real Auth MFA/logout/concurrency/browser acceptance NOT RUN. Frontend MFA enrollment/JIT approval UI не добавлен; закрытые admin actions возвращают 403/MFA error. Нет build/deploy версии/live smoke, commit/push/deploy или изменений remote DB/Auth/env/secrets.

Осталось/BLOCKER: запустить Docker и fresh Supabase replay, текущие pgTAP/Edge acceptance и реальные MFA/JIT lifecycle/concurrency тесты, проверить SECDEF owner/auth.sessions privileges. JIT/MFA UI и legacy ownership review — последующий разрешённый scope. G1-06 realtime и G1-07 общий audit/redaction/KPI отдельно. R-029 остаётся Partial — local only, G1 gate/production readiness не заявлены. Rollout требует отдельного разрешения: backup/replay -> ownership migration -> JIT migration -> backend -> smoke. Rollback не должен открывать прежние grants. Следующее действие: восстановить local Docker/Supabase для integration acceptance. Main@36eb487; прежние локальные изменения сохранены.

Files: supabase/functions/server/{index.ts,services/platform-access{,.test}.ts,routes/support-access.ts}; supabase/migrations/20261229010000_platform_jit_support_access.sql; scripts/test-resource-authorization.mjs; supabase/tests/integration/edge_tenant_authorization.test.mjs; .github/workflows/ci.yml; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE,JIT_SUPPORT_ACCESS}.md + English/Russian/日本語.


## 2026-12-29 — G1-02/G1-03 — локальные права HR и ресурсов

Разрешены только локальные исправления, тесты и документация; push/deploy не разрешены. Ранее tenant membership открывал чужие конфиденциальные профили и все ресурсы tenant. Новые resource-access policy и resource-authorization middleware проверяют реальные active DB membership/role/department; глобальный platform context не даёт прав. HR/leader/company_admin и сам сотрудник читают полный профиль; руководитель отдела получает только рабочие поля своего отдела без salary/passport/IDs/contact/notes/emergency. Остальные employee/accounting видят только себя. Запись профиля — HR/owner, без self и protected leadership/platform targets; department меняет только leader/company_admin.

Task: owner/tenant owner управляют, department manager — своим отделом; assignee только read/status/acknowledge. Проверяются active same-tenant assignee и серверные имя/отдел. Document: owner/tenant owner управляют; department manager управляет только явно department-visible документом; assigned/shared/department reader — read/export. List/detail/search/export/polish/update/delete и task/document dashboard/analytics фильтруются внутри DB query. ACL меняет owner/tenant owner; metadata.owner — только label. Подмена owner/ACL/binary metadata запрещена; recipient grants ограничены delegation. HR/accounting не получают tenant-wide task/doc доступ автоматически.

Миграция 20261229000000_resource_ownership_authorization.sql добавляет task owner_id/department/row_version и document owner_id/department/assignee_id/shared_with/visibility. Legacy owner остаётся NULL: doc_generated.user_id меняется при export и не доказывает автора. Нет guessed backfill; legacy документы требуют owner review. Restrictive task SELECT RLS проверяет owner/assignee/department manager; browser HR/doc/chunk/generated grants закрыты, service access сохранён. Trigger атомарно синхронизирует profile department и canonical membership. Task due_date/dueDate согласованы; прежний member-management slice сохранён.

Verification: Deno 2.1.14 new policy/HTTP tests 34/34 PASS; full CI backend list 170/170 PASS; targeted CI fmt/check/lint PASS. Node 22.18.0 + pinned temporary PGlite 0.3.14/PostgreSQL 17.5: focused schema/migration/RLS 18/18 PASS (pgcrypto extension declaration omitted only in fixture; built-in UUID used). Full index deno check FAILED: 15 pre-existing logging/risk errors remain; pre-change snapshot had 21, diagnostic comparison found no new error groups. Docker info failed (daemon socket unavailable); full Supabase replay/pgTAP/PostgREST/browser/live checks NOT RUN. No real user/Auth/email/provider operations; no commit/push/deploy.

Остаются real Supabase replay, 21-case pgTAP/Auth acceptance (Docker daemon недоступен), PostgREST embedded search/browser acceptance и legacy owner review. G1-04 JIT, оставшиеся G1-06 Inbox/reconnect/revoke/payload, G1-07 audit/redaction и real KPI — отдельно. Rollout: migration до backend, backup и разрешение владельца; remote schema/secrets/env не изменены. Далее восстановить local Supabase и integration acceptance, иначе G1-04 design.

Files: supabase/functions/server/{index.ts,middleware/resource-authorization.ts,services/resource-access{,.test}.ts}; supabase/migrations/20261229000000_resource_ownership_authorization.sql; supabase/tests/database/realtime_tenant_isolation.test.sql; scripts/test-resource-authorization.mjs; .github/workflows/ci.yml; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE}.md and EN/RU/JA equivalents. Branch main@36eb487; existing local changes preserved. No frontend/product phase/production capability change claimed.


## 2026-12-29 — G1-01/G1-05: локальное усиление прав

Владелец разрешил только локальные исправления G1-01/G1-05, тесты и документацию. Ранее reset не проверял tenant целевого пользователя, HR мог назначить leader. member-management.ts проверяет реальное активное назначение вызывающего в tenant; глобальный super-admin context прав не даёт. HR управляет только employee; leader/company_admin — HR/accounting/accountant/department_head/manager/employee. Self, owner/platform/unknown роли и blocked/terminated цели запрещены. Role update использует CAS проверенных role/status, конфликт возвращает 409. Создание/invite ограничены той же матрицей до вызова Auth.

Оба reset режима link/set требуют membership и права управления целью. Любое назначение в другом tenant, даже blocked, запрещает изменение глобальных credentials. Redirect берётся из server APP_URL, не Origin запроса. Set требует строку минимум 12 символов; raw DB/Auth ошибки скрыты. Секреты и личные данные не записаны.

Verification (local, Deno 2.1.14): member-management 25/25 PASS; complete CI backend list 136/136 PASS; CI backend fmt/check/lint PASS; server/index.ts TypeScript syntax PASS; git diff --check PASS. Adapters were synthetic/in-memory: no real Auth/DB/email operation. Initial conflict test failed due to shared fixture references; corrected snapshot-copy fixture and final targeted/full runs passed. No frontend/dependency/schema migration changes; frontend build/browser/live smoke not run. No commit, push, remote CI or deployment.

Остаются G1-02/03 HR/document/task object/field scope, G1-04 JIT/platform, G1-06 Realtime и G1-07 actor/redaction/privileged audit. Далее — acceptance матрица G1-02/03. Реальная non-production Auth/DB integration, transactional policy для параллельных membership/grant/revocation и credential операций, rollout — отдельные работы. R-029 Partial только для локального slice; JIT/permission capability не завершена.

Files: supabase/functions/server/index.ts; supabase/functions/server/services/member-management{,.test}.ts; .github/workflows/ci.yml; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE}.md and English/Russian/日本語 equivalents. Branch main, baseline 36eb487; pre-existing local changes retained.


## 2026-12-29 — Синхронизация локального репозитория и GitHub

Локальная `main` обновлена fast-forward с `e166f8f` до GitHub `36eb487`: 3 коммита, 49 файлов (PR #13 зависимости, #12 README, #14 Business OS). Разница коммитов 0/0. Восемь прежних изменений документации сохранены во внешней резервной копии и объединены; 15 untracked путей сохранены. Сентябрьская диаграмма описывает прежний код, а не новую целевую архитектуру.

Node 22.18.0: typecheck PASS; frontend 28/28 files, 127/127 tests PASS with CI synthetic environment. Initial run without VITE variables: 12 suites blocked, 63 tests passed; CI placeholders resolved this. DocEditModal ref warning remains. npm ci --ignore-scripts: 704 packages; installer used Node 21.4.0 and warned about engines; verification explicitly used Node 22. Full install audit: 26 (1 low/11 moderate/10 high/4 critical); separate production-only audit: 0 total. Dev dependency triage remains separate scope. Exact remote HEAD CI 52159930432 success. No new build/deploy/live smoke or DB changes.

Далее G1: read-only инвентаризация endpoint/role/object/field/RLS/Storage/Realtime/AI permissions и источников KPI, threat model и negative-test plan. Затем G2 проектирование Finance A/ERP B со специалистом; G3 role workspace/native workflow/editor/landing; G4 API/DB/events/rollback и разрешение на код. Реализация: security/data truth → Finance A → native workplace → verified reports/decisions/landing → ERP B. Telegram не активировать; вывод после проверки native replacement и отдельного разрешения.


## 2026-12-28 — Направление продукта и design gates

Целевое решение владельца не меняет runtime. Telegram rollout/secret setup и sales bot отменены; внутренняя замена и вывод запланированы (R-031). Finance, payroll, workspaces, JIT и UX 3.0 — Planned. Ниже историческая доказательная база MVP. PR #13 и #12 слиты; CI 47384709017 (D2 merge) success, CI 47385010795 (финальный PR #12) success. Base efa8c28d197b2628f0035a0efdda47f7d88ae136. Новых build/deploy/live smoke нет; provider и HR 501 не перепроверены. Далее G1 permission/data-truth design; код P0 только после отдельного одобрения.

[BUSINESS_OS_DESIGN.md](../BUSINESS_OS_DESIGN.md) · [ADR-001](../adr/ADR-001-native-workplace.md) · [ADR-002](../adr/ADR-002-privileged-access.md) · [ADR-003](../adr/ADR-003-finance-erp.md) · [PLAN](PLAN.md).

> Historical baseline below is evidence, not active rollout instructions.


> Последний подтверждённый snapshot кода/platform: **2026-08-22**
> 2026-09-07: для revision `e166f8f` создан interactive architecture HTML, привязанный к code/config evidence; Archify showcase 9/9, browser containment/readability и light/dark perceptual review green. Runtime/deployment не изменён.
> Документация упорядочена: **2026-08-07**
> Local runtime, production health/auth и remote GitHub Actions baseline повторно проверены 2026-08-07. P0 commits отправлены, новый CI run завершён полностью green.
> 2026-08-08: commit publishable key отправлен и прошёл CI/Netlify deploy, но production bundle пока использует legacy fallback. Прямой browser Data API доступ к risk scanner tables закрыт в production.
> 2026-08-08: Realtime tenant isolation усилен в production; проверки active membership/tenant и service-role Edge authorization централизованы.
> 2026-08-08: fresh local replay прошёл 32/32 migrations, pgTAP 21/21, real local Auth-token Edge acceptance 8/8.
> 2026-08-08: production migration history выровнена с local; local Storage/Auth pin drift закрыт и enabled full-stack health подтверждён.
> 2026-08-08: Supabase CLI обновлён до `v2.112.0`; fresh replay и все acceptance/regression gates прошли с новым local key/grant contract.
> 2026-08-08: Portfolio-inspired frontend redesign прошёл browser acceptance, commits `83bc7e0`/`509bc2d` отправлены, PR #2 открыт, CI green.
> 2026-08-10: PR #3 merged в `main` как `79be466`; Codex review hotfix `aee6692` также pushed в `main`. Netlify production deploy `6a79d69c9aa5a6bcf326e83c` ready, `bright-api` v75 ACTIVE; остаются authenticated smoke-tests двух ролей.
> 2026-08-10: User подтвердил успешные authenticated production checks Leader Company Profile и Super Admin dashboard. Landing Why Us fix из PR #4 и Company Dashboard fix из PR #5 merged в `main` и shipped в Netlify production deploy `6a79e664a453161423131204`; остаётся authenticated dashboard visual recheck.
> 2026-08-11: Netlify production переведён на modern `sb_publishable_...` key, smoke tests Auth `200` и Realtime `OPEN` прошли, legacy frontend env удалён. Source fallback removal подготовлен в `agent/remove-legacy-supabase-anon-fallback`, GitHub CLI auth подтверждён через keyring.
> 2026-08-11: No-fallback source merged в `main` через PR #6 как `2b71a49`; GitHub CI green и final Netlify deploy `6a7ab5474835d660f21249cd` ready. Production bundle/Auth/Realtime rechecks прошли; publishable-key handoff завершён.
> 2026-08-11: User открыл authenticated production session Leader; Company Dashboard Business Status panel полностью проверен в dark mode через computed contrast и visual screenshot. Текст виден, overlap/overflow/browser errors нет; acceptance завершён.
> 2026-08-11: Raw npm production audit вернул 0 vulnerabilities; временное metadata exception GHSA-qwww удалено, а production audit gate без исключений успешно пройден.
> 2026-08-11: GHSA exception removal напрямую push в `main` как `1fb6c0c`; GitHub CI run `31466592524` завершён green со всеми security-gate steps.
> 2026-08-11: Единственной активной delivery platform выбраны Netlify + Supabase; Vercel Git integration отключён. Staging Supabase project `$0/month` создан после двухэтапного user confirmation; 32/32 migrations, `bright-api` v1, Auth hardening и Netlify context isolation green 4/4.
> 2026-08-11: Isolation PR #7 merged в `main` как `3fb1592`; PR и main CI green. Netlify preview/production smoke tests подтвердили соответствующие staging/production refs, Auth/health `200`, Realtime `OPEN`, CSP и preview noindex/no-store; Vercel не создал новый deployment.
> 2026-08-11: Codex `.env`/CSP hotfix PR #7 shipped через PR #8 как `e2b3e78` в main/production; CI `31479695709`/`31479985070` и preview/production smoke green. Codex mode/STATUS follow-ups PR #8 active в `agent/fix-security-check-build-mode`.
> 2026-08-11: Codex endpoint-drift P2 finding PR #9 исправлен до merge; security gate сравнивает generated CSP ref со всеми bundled Supabase HTTPS/WSS endpoint refs. Deployment/security environment tests 14/14, mismatched fixture ожидаемо blocked.
> 2026-08-11: PR #9 merged как `c00362a` в main/production; PR/main CI green. Preview/production CSP/bundle isolation, Auth/health и production Realtime smoke tests прошли.
> 2026-08-11: Staging переведён на modern Edge key overrides, legacy anon/service-role keys отключены. Real synthetic authenticated Edge acceptance прошёл 8/8 с обязательным cleanup двух tenants/пяти Auth users и final fixture count 0/0.
> 2026-08-11: Acceptance changes push как `cc31fe7` в draft PR #10; GitHub CI run `31485875838` и Netlify deploy-preview `6a7b047d3150bc00088fc18d` green.
> 2026-08-11: Real PDF/DOCX AI Документолога, embedded Noto Sans JP и private Storage contract завершены в staging; pgTAP 12/12 и binary/frontend gates green, `bright-api` v5 ACTIVE. Production намеренно не изменён.
> 2026-08-12: CI PR #11 green на `7837778`; P2 Codex re-review по signed-URL compensation и concurrent export исправлены DB-first cleanup, compare-and-swap и 120-second retained-version grace. Staging 35/35 migrations, `bright-api` v7, health `200`.
> 2026-08-12: P2 Codex после green `35fa078` заменили retained cleanup на 65-second export lease и `documents.row_version` CAS. Staging 36/36 migrations, `bright-api` v8, health `200`.
> 2026-08-12: P2 Codex для `0532a74` закрыты post-signing final lease pin и delete/export row-version CAS. Staging `bright-api` v9 ACTIVE, health `200`.
> 2026-08-12: P2 Codex для `661401a` закрыты binary-before-DB publish и O(n) PDF wrapping. Staging `bright-api` v10 ACTIVE, health `200`, Deno 7/7.
> 2026-08-12: Final head PR #11 `6db478d` прошёл CI/Netlify gates и Codex re-review без major issues, затем merged в `main` как `8f179da`. В production выпущены 36/36 migrations, `bright-api` v76 и Netlify deploy `6a7bad961b16200007cfd88e`; public/protected smoke tests green. Authenticated synthetic acceptance заблокирован Cloudflare `403` до создания fixture, финальный residue 0/0/0/0/0/0.
> 2026-08-21: Tenant-scoped polishing preview AI Документолога локально готов. Backend 9/9, frontend 24/24 files и 111/111 tests, type-check/build/security/deploy-env/audit gates green; staging/production deploy и real-provider smoke остаются.
> 2026-08-21: Overlap landing hero TEAM/08 card и caption локально исправлен; frontend 25/25 files и 112/112 tests, type-check green. Browser acceptance 2048×1080: gap 12.73px, overlap/overflow/console errors 0.
> 2026-08-21: Локально закрыты 3 P2 и 1 P3 findings AI polishing: chat/polish token budgets разделены, unusable outputs учитываются в usage/cost, raw instructions удалены из logs, four-locale error envelope стандартизирован. Backend 14/14, frontend 26/26 files и 115/115 tests green.
> 2026-08-21: Локально закрыты оставшиеся 5 findings AI polishing: восстановлен Telegram cache scope, provider timeout покрывает полный body lifecycle, polishing quota atomically резервируется в PostgreSQL, stale AI output не перезаписывает user draft, modal scroll остаётся внутри короткого viewport. Backend 18/18, Telegram check, frontend 26/26 files и 117/117 tests, type-check/build, canonical fresh migration replay 37/37 и local database pgTAP 45/45 green.
> 2026-08-21: `4b51fec` pushed в main; CI `32461091448` и Netlify production deploy `6a88056075359300089b9fa5` green. Staging переведён на 37/37 migrations и `bright-api` v11; authenticated smoke заблокирован `503 AI_UNAVAILABLE`, потому что в staging нет `ANTHROPIC_API_KEY`, residue fixture 0/0/0/0.
> 2026-08-21: Production authenticated binary acceptance green: DOCX/PDF signed downloads, direct Storage deny `400`, cross-tenant deny `404`, delete `200`; authoritative residue document/generated/object 0/0/0 и final fixture 0/0/0/0/0. Smart CDN cached URL может оставаться `200` до 60 секунд после удаления.
> 2026-08-21: Telegram webhook v14 принимал invalid POST с `200` без secret. После pure guard и tests 4/4 production v15: health `200`, invalid POST fail-closed `503`, PUT `405`. `67ac675` в main и CI `32485618740` green; остаются secret setup и Telegram `setWebhook`.
> 2026-08-21: HR Candidate получил real public GitHub adapter с bounded REST/pagination/response, timeout, repository-tree aggregation и 10-minute cache; Deno 10/10 и live `octocat` smoke complete. `8496aae` в main, CI `32487503062` green. Route остаётся `501`; Supabase Free блокирует Pro+ Leaked Password Protection.
> 2026-08-21: Для HR Candidate реализован secret-free PDF/DOCX parser с лимитами 5 MiB/file magic/PDF 50 pages/text, защитой DOCX ZIP-bomb и EN/UZ/RU/JA date/section signals. `2526d72` в main, CI `32489478394` green с Deno 22/22; Haiku semantic structuring и route `501` остаются gated до provider key.
> 2026-08-21: HR request boundary/orchestrator усилен fail-closed: pre-provider validation, tenant role guard, plan policy, failed-CV hard stop, timer cleanup, canonical ULID и schema exclusivity. `2656e6a` в main, CI `32491296828` green с Deno 34/34; остаются persistent quota/LLM/route wiring.
> 2026-08-22: HR tenant quota и multipart boundary завершены без provider secret: PostgreSQL minute/day/concurrency lease, DB plan mapping, bounded streaming 5 MiB + 64 KiB и safe drain disabled route. В staging 39 migrations, remote pgTAP runner 22 cases success; Deno 47/47 и frontend 117/117 green. Production DB/Edge не менялся; local fresh replay blocked из-за Docker socket.
> 2026-08-22: Frontend boundary upload/state/result HR Candidate доведён до production-grade: bounded client validation, tenant/session-first multipart, timeout/cancellation, защита stale response, runtime result validation и accessible responsive UX. Frontend 28/28 файлов, 127/127 tests и все build/security gates green; desktop/mobile browser acceptance без horizontal overflow. Backend route намеренно остаётся `501`.
> 2026-08-22: `f77dd9a` в main, GitHub CI `32545770532` green, Netlify production deploy `6a89065505b5600008dd0385` ready. `/` и `/dashboard/hr/candidates` возвращают `200`; CSP и production-only bundle green. Provider route остаётся `501`.
> 2026-08-22: HR provider usage/cost accounting atomic/idempotent; staging 40 migrations, remote transactional acceptance и Deno 51/51 green. Prompt/CV/output не сохраняются; production и `501` без изменений.
> 2026-08-22: Завершены deterministic six-category HR scoring и UZ/JA/EN evidence-linked report fallback. Scoring `5395da1` CI `32547412956` и final `b222cf9` CI `32547588906` green: Deno 60/60 и все quality/frontend/security gates прошли. Semantic provider refinement, accounting call-sites и production `501` без изменений.
> 2026-08-22: Готовы strict HR provider JSON/bounds и fail-closed account-before-validation boundary; raw output исключён из accounting type boundary, low-evidence report schema edge case исправлен. Final `550ca8b` CI `32552046675` green: Deno 69/69 и все quality/frontend/security gates прошли; live provider/route, staging/production runtime и `501` не изменились.
> 2026-08-22: Завершён HR quota reserve/execute/finally-release lifecycle для denial, success, provider failure и cleanup failure. `8b11515` CI `32552288887` green: Deno 74/74 и все gates прошли; active route и production `501` без изменений.
> 2026-08-22: Trusted-system/untrusted-data HR prompt contracts теперь обеспечивают exact output, injection escaping, bias/privacy guards и minimized evidence. `d07577f` CI `32552683005` green: Deno 80/80 и все gates прошли; live provider и production `501` без изменений.
> 2026-08-22: Injectable HR provider-stage pipeline теперь фиксирует model/budget/cache policy, metadata-only accounting, strict validation и deterministic merge. `deadcdc` CI `32553032864` green: Deno 88/88 и все gates прошли; live key/composition-root wiring и `501` остаются.
> 2026-08-22: Завершены 16k-bounded sanitized raw-CV in-memory seam и injectable provider-stage orchestration; private text не попадает в result/log/persistence и отсутствует при failed parse. `116c833` CI `32553502762` green: Deno 92/92 и все gates прошли; server composition, live smoke и `501` остаются.
> 2026-08-22: HR server composition factory связывает server-only key и canonical tenant/user/request context с tenant+request+stage cache и atomic accounting; invalid config fail-closed до provider. `2e4db5c` CI `32553827974` green: Deno 95/95 и все gates прошли; application execution/live smoke и `501` остаются.
> 2026-08-22: HR application boundary объединяет role/input precheck, один request ULID, provider composition и quota reserve/execute/finally-release с typed HTTP mapping. `eac2a3d` CI `32554187835` green: Deno 102/102 и все gates прошли; global 30s deadline, live smoke и `501` остаются.
> 2026-08-22: HR application execution теперь enforce maximum 30s global deadline и typed `504 TIMEOUT`; background provider accounting и quota cleanup завершаются после deadline. `11ab6af` CI `32554430334` green: Deno 103/103 и все gates прошли; typed provider-unavailable, live smoke и `501` остаются.
> 2026-08-22: Provider/config/accounting failure теперь map в localized `AI_UNAVAILABLE` и HTTP `503`; backend schema и four-locale frontend copy синхронны. `f184434` CI `32554684769` green: Deno 105/105 и все gates прошли; live smoke и `501` остаются.
> 2026-08-22: Для Telegram secret + `setWebhook` готов secret-safe transactional rollout helper: exact-target preflight, запрет accidental rotation, temporary env-file, pre-commit rollback, subprocess env isolation, strict Telegram result, redaction и post-commit `getWebhookInfo`/health/401 verification. Final `67381df` CI `32555376998` green: Deno 111/111 и все gates прошли. Token/secret не читались и не устанавливались; production остаётся fail-closed `503` до secure local access к `TELEGRAM_BOT_TOKEN`.
> 2026-08-22: `36b9553` в main, GitHub CI `32546561166` green за 1m12s; Netlify skipped, поскольку frontend runtime не менялся.

## Текущая стратегия delivery

- Только дизайн G0–G4; Telegram Phase 1 — история, R-031 Planned, не активировать.
- Foundation/company management/document binary — прежние доказательства; polishing partial, HR Candidate 501/provider verification по записи.
- Finance A/ERP B, workspaces, решения, Landing UX 3.0 Planned.

## Последний подтверждённый технический snapshot

| Проверка | Состояние |
|---|---|
| Git | Live GitHub `main` и local `main` синхронизированы этим closeout; остаются только три user-owned untracked copies |
| Runtime | Node.js `22.18.0`; `.nvmrc` и package engine `22.x` |
| Supabase CLI | Official Homebrew tap `v2.112.0`; подтверждён на fresh local volume |
| Backend | Production Supabase Edge Function `bright-api` v76, `ACTIVE`, `verify_jwt=false`; SHA совпадает со staging v10 |
| Health | `200` |
| Staging Supabase | `piqsyfwrjtormrlenjix`, `ap-southeast-1`, `$0/month`, `ACTIVE_HEALTHY`; 40 migrations, `bright-api` v11 ACTIVE, health `200`, unauth docs/polish `401 TENANT_REQUIRED` |
| Staging Auth/API keys | Netlify preview wildcard + local Vite redirect allow-list; email confirmation ON, 8-digit/1-minute OTP, TOTP ON; Auth settings HTTP `200`, autoconfirm false. Edge использует modern overrides `SB_ANON_KEY`/`SB_SERVICE_ROLE_KEY`; legacy anon/service-role API keys disabled |
| Type-check | Успешно в clean temporary frontend install |
| Unit tests | Frontend 28/28 files, 127/127 tests; HR backend 101/101, Telegram guard 4/4 и Telegram rollout helper 6/6; targeted Deno 111/111 |
| Deployment environment guard | 14/14 Node tests: 10 isolation-contract checks + 2 Vite `.env` fallback/runtime-precedence + 2 bundled-endpoint extraction regressions |
| Production build/security check | Build прошёл с synthetic non-production ref; CSP создан из этого ref; проверено 10 build/Netlify файлов |
| Production dependency audit | Raw audit: всего 0 vulnerabilities; scoped gate без исключений: high/critical 0 |
| Frontend design system | Portfolio-inspired warm/ink/Sher-blue; landing, public/auth, product core и admin shell redesign завершён локально |
| Visual browser acceptance | Landing Why Us 6/6 inverse text green. Landing hero TEAM/caption: gap 12.73px на 2048×1080, overlap/overflow/console errors `0`. Authenticated Company Dashboard dark mode: title/percentage contrast `16.73:1`, muted text `7.5:1`, success signal `10.66:1`, 12/12 text nodes внутри panel |
| Delivery platform | Только Netlify. В repository нет Vercel config/dependency; внешний Vercel project сохранён, `gitRepositoryConnected=false` подтверждён |
| Environment isolation | Authoritative Netlify CLI read-back 4/4: `production` -> production Supabase; `deploy-preview`/`branch-deploy`/`dev` -> staging. Optional URL envs отсутствуют; на Personal только browser-public `VITE_*` используют `All` scope |
| Staging security advisor | Errors `0`; известный `vector` public-schema warning `1`; server-only RLS/no-policy infos `11` |
| Remote GitHub Actions | Final code commit `67381df` main run `32555376998` success за 53s: Deno 111/111 и все backend/frontend/build/security gates green |
| Netlify preview | Новый deploy preview не создан, потому что slice pushed напрямую в `main`; Netlify использовал production context |
| Production frontend | Deploy `6a89065505b5600008dd0385` ready, build `6a89065505b5600008dd0383`, commit `f77dd9a`, 29s, plugin success, 0 secret matches в 87,145 files; `/` и `/dashboard/hr/candidates` `200`, CSP и production-only `index-DipHAHEa.js` green |
| Frontend Supabase key contract | Code и production принимают только modern publishable key; bundle: modern key 1, JWT-like keys 0, legacy env name отсутствует, format guard есть; Auth settings `200`, Realtime `OPEN`; legacy frontend env Netlify удалён |
| DB/Edge security acceptance | Fresh migration replay 32/32; local pgTAP 21/21; local real Auth-token Edge tests 8/8; staging modern-key remote Edge 8/8, cleanup двух tenants/пяти Auth users и final fixture 0/0; Realtime tables SELECT-only и требуют active membership/tenant |
| Document binary/Storage acceptance | Real PDF/DOCX lifecycle Deno 7/7. Production authenticated DOCX/PDF signed downloads green; direct Storage `400`, cross-tenant export `404`, delete `200`, residue document/generated/object 0/0/0 и final fixture 0/0/0/0/0. Invalidation cached signed URL в Smart CDN может занять до 60 секунд |
| Migration history | Предыдущий canonical local fresh replay 37/37 и full database pgTAP 45/45 green. В staging 39 migrations; новый HR quota remote pgTAP runner 22 cases success, read-back RLS+FORCE 2/2 private tables и RPC grants green. Production 36/36 и не изменён. User-owned duplicate migration copy не изменена |
| Local Supabase services | Docker socket не отвечал, поэтому fresh local 39-migration replay BLOCKED. Новый SQL проверен в staging PostgreSQL 17.6 через dry-run/pgTAP; предыдущий local baseline 37/37 и pgTAP 45/45 green |

## Состояние возможностей

| Область | Статус | Примечание |
|---|---|---|
| Auth, multi-tenant, RBAC и основные web-модули | Done | Основной фундамент работает |
| Realtime и task notifications | Done | Inbox, Tasks, Notifications, acknowledge |
| Admin platform | Partial | Основное управление/monitoring есть; tenant-profile/AI-stats authenticated smoke tests и Company Dashboard dark-contrast visual acceptance подтверждены в user session |
| Telegram legacy | Partial / retirement planned | Старый rollout отменён, R-031 |
| Resend inbox | Partial | Код есть; receiving/delivery E2E не подтверждён |
| AI Concierge/RAG и cost tracking | Partial | Основа есть; polishing request quota race-safe через PostgreSQL atomic reservation/release, provider usage учитывается до output validation. Остаются rollout migration, citation UX, billing dashboard, unified endpoint enforcement и smoke tests |
| AI Документолог | Production binary + staged AI polish preview / provider blocked | 15 templates, 4 языка и real PDF/DOCX/private Storage работают. Polishing frontend в production, migration и `bright-api` v11 в staging; Auth/tenant/document boundaries и cleanup green, но real-provider smoke возвращает `503 AI_UNAVAILABLE`, потому что в staging нет `ANTHROPIC_API_KEY`. Production backend/migration rollout намеренно ожидает |
| HR Candidate Analysis | Partial / provider blocked | Bounded adapters, local PDF/DOCX и sanitized raw-CV in-memory seam, request/role, PostgreSQL quota/finally-release, multipart, atomic usage/cost persistence, minimized prompts, injectable Haiku/Sonnet stages, strict output/account-before-validation, server composition, deterministic merge/scorer/report, provider-stage orchestrator, 30s-deadline application execution, typed `AI_UNAVAILABLE` и frontend boundary tested; остаются live smoke и active route; production `501` |
| Billing / Click / Payme и AI Sales Bot | Planned | Phase 3 |

## Ближайший порядок

1. Review docs PR/G0 владельцем.
2. G1 read-only инвентаризация permissions/KPI и тест-план, затем G2/G3/G4.
3. Прежние provider/HR/email задачи отложены в PLAN, без кода/deploy/Telegram activation без согласования.

[PLAN](PLAN.md).

