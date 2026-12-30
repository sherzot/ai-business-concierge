# G1-04 — Локальный JIT support API

## 2026-12-30 — JIT/MFA UI и ownership развёрнуты в production

Production46 migrations, bright-api80 ACTIVE, verify_jwt=false сохранён. Применена только20261230025626_ownership_review.sql; без seed/role/provider/env/secret и deploy других functions. Catalog read-back: service-only RPC, browser/anon EXECUTE=false, service private-audit SELECT/DELETE/TRUNCATE=false, RLS+FORCE/append-only trigger. Порядок backup→migration→backend→main/Netlify. Netlify ready/published2026-12-30T03:23:37.484Z, commit3b61e3b; предыдущий ready deploy6b347252df9f21e07fd7ac05/5e5637d. /,/app,/admin/security HTTP200; live index-C_pWeKEK.js содержит UI/ownership path/точный production ref, CSP/HSTS, secret-shaped key отсутствует. Последующие docs-only commits не меняют app artifact.

PR/main CI SUCCESS: PGlite75/75, Deno251/251, frontend37 files/183/183, full backend/frontend typecheck0, fmt/check/lint, deploy-env14/14, production dependency audit0 high/critical, build/security10 files PASS. Предыдущие неизменённые local pgTAP194/194 и browser23/23 повторно использованы. Реальный production Chromium/Auth/Edge smoke36/36 PASS: fresh MFA deny/UI message, TOTP/AAL2 двух ролей, document/task/Inbox ownership,409 повтор, foreign tenant/recipient deny, platform ownership403 при AAL2, pending/no read, self-approval deny, независимое approve руководителем, только approved content, browser read/15s auto-hide, mobile390×844 overflow0, revoke/403/UI reload, employee own-MFA-only, assigned owner read200, все browser Supabase requests в production. Screenshot проверен. Full legacy E2E/live AI/provider/audit-outage injection не заявляются.

SQL независимо подтверждает0 synthetic Auth users/memberships/documents/tasks/Inbox/notifications/hints. Final run4 users/2 tenants, оба предыдущих harness run по4 user тоже очищены (всего12). Один blocked synthetic tenant сохранён для JIT FK/audit, grant revoked. Ownership listed2/assigned3 с точным actor/recipient, JIT reads2, public metadata audit36 сохранены. Historical audit purge нет. Business counts равны preflight: tasks3/docs2/Inbox4/notifications18; tenants9→10 только из-за blocked fixture. Реальные legacy owners не менялись.

Production advisor ERROR0/WARN3/INFO1; прежние public vector/extension versions/leaked-password protection. Автоматических paid-plan/extension/grant изменений нет. Остаются реальный legacy owner mapping с владельцем, factor recovery/removal, broader browser regression, historical retention и общий CRUD atomic human actor/outcome. Finance/models/snapshots отдельно. G1/R-029 Partial. Далее review acceptance/scope оставшихся работ, новое coding требует отдельного разрешения.

[PR17](https://github.com/sherzot/ai-business-concierge/pull/17); [PR CI52669973985](https://github.com/sherzot/ai-business-concierge/actions/runs/52669973985); [main CI52670485590](https://github.com/sherzot/ai-business-concierge/actions/runs/52670485590); [Netlify production6b34791b237126f3a5ea6f6a](https://app.netlify.com/projects/ai-business-concierge1/deploys/6b34791b237126f3a5ea6f6a).

## 2026-12-30 — G1 follow-up — локальный JIT/MFA интерфейс и проверка ownership

Экран Безопасность и доступ в навигации /app и /admin/security. Все роли подключают свой TOTP или подтверждают существующий фактор через SDK enroll/challengeAndVerify. Код/QR/ключ хранятся только временно. Сервер проверяет MFA за последние5 минут. Super Admin запрашивает один ресурс, явные поля/причину/TTL; активный native leader/company_admin независимо подтверждает/отклоняет/отзывает. Sub Admin и сотрудникам доступна только собственная MFA. Автоматического повтора записи нет; после step-up список загружается явно. Локали UZ/EN/RU/JA синхронизированы.

20261230025626_ownership_review.sql и GET/POST /ownership/review: активный native leader/company_admin и свежая MFA. Service-only RPC проверяет живую сессию, компанию, автора и активного native получателя. Только document/task/Inbox с owner_id NULL и deleted_at NULL; один ресурс, явный владелец и confirmed=true. UUID keyset:50 записей плюс next sentinel; label/ID/отдел/дата без body. Row lock и409 защищают от повторной передачи. Существующий owner/ACL/отдел не меняется; row_version документа/задачи растёт. Назначение и private metadata-only append-only аудит атомарны; сбой аудита откатывает owner/version. Нет догадок по metadata/exporter/assignee.

Смена token/user/tenant/role пересоздаёт security UI, отменяет запросы и очищает private state. JIT projection видна максимум15 секунд или до expiry; blur/offline/visibility/hide также очищают её, поздний read/enrollment не возвращает секрет. Каждое открытие заново проверяется и аудируется. Это не мгновенное push-удаление после удалённого revoke: уже показанный результат может оставаться до15 секунд. Нет localStorage/query persistence; HTTP no-store и5s fetch abort.

VERIFIED local: frontend typecheck PASS;37 файлов/183/183 теста (19 новых). Full server/index.ts+bright-api typecheck0; Deno CI251/251 (9 новых HTTP), targeted ownership/platform36/36; fmt/check/lint PASS. PGlite75/75 (11 новых); local upgrade45→46 migrations, pgTAP8 файлов/194/194 (35 новых). Реальный Chromium/Auth/Edge/PostgreSQL browser acceptance23/23: TOTP/AAL2 двух ролей, ownership/atomic audit,409 replay, foreign tenant deny, pending/no read→независимое approve→audited read→hide→revoke/403, UI границы employee/platform. Desktop1440×1000/mobile390×844, horizontal overflow0; synthetic screenshots просмотрены. Это не full browser regression всех функций.

Остаётся явно определить настоящих владельцев legacy записей с владельцем проекта; догадки не применяются. Factor recovery/removal, broader browser regression, historical retention и общий atomic human actor/outcome для CRUD — отдельная работа. Далее review local diff/evidence; rollout только после нового разрешения push/deploy: backup→migration46→backend→frontend→smoke. G1/R-029 Partial, production этой работой не изменён.

Ownership API (prefix-relative):
- GET /ownership/review?kind=document|task|inbox&after=<optional UUID>, X-Tenant-Id; response {items:[{id,label,department,created_at}],members:[{user_id,role,department}]}. UI displays50 of at most51 items; item50 is the next cursor, item51 a sentinel.
- POST /ownership/review, X-Tenant-Id; body {kind,id,owner_id,confirmed:true}. Unknown fields denied, body ≤2048 bytes.409 OWNERSHIP_CONFLICT,403 OWNERSHIP_DENIED,422 OWNERSHIP_INVALID_REQUEST,503 OWNERSHIP_UNAVAILABLE; no raw DB details.
- Both endpoints require verified Auth plus recent TOTP; database RPC is executable only by service_role. Browser direct business/private table grants remain closed. Ownership review is an explicit resource grant, never platform impersonation or bulk backfill.

Browser acceptance: start Vite with loopback Supabase Auth/API and a modern local publishable key, then run `node supabase/tests/integration/jit_ownership_ui.test.mjs <isolated-workdir> <playwright-module-path> [evidence-dir]`. The harness enforces the g1-auth-acceptance-20261229 Docker label and loopback URLs; optional PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH selects an installed local Chromium. It creates synthetic data, retains immutable JIT/audit evidence, and never accepts production credentials. Factor recovery/removal is outside this interface; existing verified factors are never automatically deleted.


> 2026-12-29 — G1 выпущен в production. Одобренные владельцем G1-01/02/03/04/05/06 и минимальные service_role grants развёрнуты. Прежние local-only/pending записи исторические; текущая запись приоритетна. PR #15 объединён с main: 607178fd671a06520e7f02206e5eb719898e1679. Production functional18/18 PASS; Далее: G1-07 — actor/audit redaction и матрица проверки реальных источников KPI. Остаются JIT/MFA UI, полная браузерная проверка и review владельцев старых Inbox/document. Новый код требует отдельного одобрения. R-029 Partial; весь G1 не завершён. [STATUS](STATUS.md).

> 2026-12-29 последнее: minimal service_role grant migration локально; Storage blocker закрыт (6/6 scenarios), pgTAP 105/105 и real JIT 40/40 PASS. [Последний STATUS](STATUS.md) заменяет старые blocker/pending примечания ниже. Browser/local signed URL acceptance и rollout отдельно.


> 2026-12-29 VERIFIED: Docker восстановлен; real replay 42/42, pgTAP 67/67, Edge 8/8, Auth/MFA/JIT 40/40 PASS. [Последний STATUS](STATUS.md) заменяет старые acceptance-pending примечания ниже для этого scope. Storage блокирован doc_templates service_role grant 42501; UI/browser и production rollout не выполнены. Повтор: `node supabase/tests/integration/jit_support_access.test.mjs /tmp/ai-concierge-real-auth-20261229` (repo root, Node 22, CLI/Docker; проверка isolated project label).


VERIFIED: только локальный backend/migration контракт; production и real Auth acceptance не выполнены. [STATUS](STATUS.md), [ADR-002](../adr/ADR-002-privileged-access.md).


| Method | Path (API prefix-relative) | Action |
|---|---|---|
| POST | /admin/support-access/requests | request |
| GET | /admin/support-access/requests | requester list |
| GET | /support-access/requests?tenant_id=… | tenant owner list |
| POST | /support-access/requests/:id/decision | approve / reject |
| POST | /support-access/requests/:id/revoke | revoke |
| GET | /admin/support-access/requests/:id/resource | read |

Каждый action сначала проверяет Authorization: Bearer через Auth. JWT metadata и заголовки вроде x-mfa не дают полномочий. Требуются AAL2 и TOTP не старше 300 секунд; повторный step-up возможен при ещё действующем grant. Проверяются session_id/sub/exp JWT и существование auth.sessions с actor user_id. Grant работает только в исходной сессии.

Запрашивает Super Admin, не Sub Admin. Решает только независимый активный leader/company_admin целевого tenant без любой platform роли. Self-approval запрещён. JIT ID не открывает native tenant API. Read выдаёт только одобренные поля; role/password, finance, AI, write и binary/download URL не разрешены. Запись platform требует Super Admin и step-up; Sub Admin только GET companies/health.

Request JSON: tenant_id, resource_kind, resource_id, fields, reason, необязательный ttl_seconds. Виды document/task/employee_profile; для профиля resource_id = employee_profiles.user_id, не ID строки профиля. Причина 10–500 символов, TTL 60–1800 секунд (default 900), body до 8192 bytes, 1–16 fields. TTL от одобрения; pending истекает через час; пять запросов/минуту. Actor/session/expiry/status/approver не задаются клиентом; неизвестные поля запрещены.

Decision body: decision approve или reject; ID берётся из URL. Чужие tenant list/approval запрещены. Причину видят только requester и уполномоченный tenant owner; не включать секретные данные. Отзыв — requester или текущий owner. Role/tenant/session перепроверяются при read/action. Нет продления или изменения scope grant; нужен новый запрос.

Read/revoke сериализуются grant row lock. SQL выбирает точный tenant/resource; projection и read audit атомарны. Сбой audit не выдаёт данные. private.support_access_events хранит идентификаторы request/approve/reject/revoke/read/denied, без reason/content/token. Audit UI/export нет; DB evidence под контролем backend operator проверяется в real acceptance.

MFA enrollment/JIT UI не добавлены. Тесты synthetic Auth и focused PGlite; real MFA/logout/full migrations/PostgREST/concurrent read-revoke ждут Docker. Проверить SECDEF owner/private/auth.sessions privileges на реальном Supabase. Rollout: backup/replay, 20261229000000, 20261229010000, backend, acceptance; push/deploy только с отдельным разрешением. При ошибке JIT закрыт, старые неконтролируемые grants не восстанавливать.

| resource_kind | Allowed fields |
|---|---|
| document | title, content |
| task | title, description, status, priority, due_date, assignee, department |
| employee_profile | first_name, last_name, position, department, hire_date, work_type, work_schedule, salary, salary_currency, passport_number, jshshir, birth_date, address, phone, email |

Errors: 401 UNAUTHORIZED; 403 MFA_STEP_UP_REQUIRED / SUPPORT_ACCESS_DENIED / PLATFORM_SCOPE_DENIED; 409 SUPPORT_STATE_CONFLICT; 422 SUPPORT_INVALID_REQUEST; 429 SUPPORT_RATE_LIMITED; 503 AUTH_UNAVAILABLE / ACCESS_UNAVAILABLE / SUPPORT_ACCESS_UNAVAILABLE.

API prefix: /make-server-6c2837d6/v1 (existing gateway/legacy aliases also registered). Response: {data: …} / {error: {code, message}}.

Sources: [Supabase MFA](https://supabase.com/docs/guides/auth/auth-mfa), [JWT fields](https://supabase.com/docs/guides/auth/jwt-fields), [Auth sessions](https://supabase.com/docs/guides/auth/sessions). Current code and verified tests take precedence over this contract.
