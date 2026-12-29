# G1-04 — Локальный JIT support API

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
