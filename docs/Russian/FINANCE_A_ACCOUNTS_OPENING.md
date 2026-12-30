# Finance A — счета и начальные остатки

> 2026-12-30 · Release outcome: CI52763450798 SUCCESS: backend285/285, frontend42 files/251/251, full backend/frontend typecheck, focused PGlite75/75, deploy-env14/14, build/security/production dependency audit PASS. Netlify attempt6b350bfd4d5cc9d94a19c9fd для2ccba47 state=error: “Canceled build due to no content change”, published_at=null. Нового artifact нет, успешного app deploy не заявляем. Сохранён production6b3503b2c9e9b9a8faf17266 (775c0c7)/bright-api81. Forced rebuild/backend redeploy не выполнялись. [STATUS](STATUS.md).

> 2026-12-30 · AB-D04 owner-01 / v0.5: Владелец утвердил AB-D04: accounting/accountant готовит и отправляет account/opening, другой active leader/company_admin проверяет и утверждает. Maker не self-approve даже с двумя ролями/сессиями. Leader-maker нужен другой checker. Ошибка возвращается с причиной; maker исправляет и отправляет снова, новая версия утверждается заново. При любой сумме. Нет независимого checker — submitted/no activation. AB-D01…04 owner-approved, AB-D05…08 открыты:4 approved policies+4 open. Cutover/source/professional review и остальные gates сохранены. Владелец попросил deployment. Существующий25-файловый docs-only FA-05 release: GitHub → CI → Netlify production. Accounts/openings не реализованы; публикация не означает их deployment или coding/SQL/real activation approval. Backend/schema/env/secrets без изменений. Результат PENDING, evidence в следующей entry.

> 2026-12-30 · AB-D03 owner-01 / v0.4: Владелец утвердил AB-D03: UZS/USD/EUR/RUB максимум2 знака после запятой, JPY без дроби; целая часть максимум12 цифр. Max999999999999.99, для JPY999999999999. Лишняя дробь отклоняется, автоматического округления нет. Opening0 или положительный; negative opening/overdraft отложены. Правило для денежных сумм account/opening, не для точности CBU rate; технический максимум не spending approval limit. AB-D01…03 owner-approved, AB-D04…08 открыты:3 approved policies+5 open. Cutover дата/source/бухгалтер review, FX rounding/revaluation и оставшиеся FA01-D-09 открыты; schema/implementation не разрешены.

> 2026-12-30 · AB-D02 owner-01 / v0.3: Владелец утвердил одну cutover дату компании/tenant: opening — остаток перед началом дня Asia/Tashkent, дальнейшие операции учитываются отдельно с начала этого дня. Начало месяца предпочтительно; конкретную дату позже выберут pilot company и бухгалтер. Пример1 января не выбранная дата. Source evidence/бухгалтер review открыты; FA01-D-07 полностью не закрыт. AB-D01 и AB-D02 policy owner-approved, AB-D03…08 открыты:2 approved policies+6 open. Coding/real activation/push/deploy не разрешены.

> 2026-12-30 · AB-D01 owner-01 / v0.2: Владелец прямо утвердил счета в UZS/USD/EUR/JPY/RUB, одну валюту на счёт и сначала UZS activation. Foreign accounts подготавливаются как draft; opening activation ждёт historical CBU/rounding и остальные relevant gates. AB-D01 owner-approved, AB-D02…08 открыты:1 approved+7 open. Это не закрывает20 решений FA-01 и не разрешает coding/real-data/push/deploy. R-026 Partial — deployed read-only estimator сохранён.

2026-12-30 · FA-05 plan v0.5 · **Предложение; реализация не разрешена**. Владелец запросил только план работ/прав/порядка. Локальная документация; без кода/SQL/config/push/deploy. Новые правила ниже требуют отдельного согласования. [Канонический план](../FINANCE_A_ACCOUNTS_OPENING.md), [политика](FINANCE_A_POLICY.md), [статус](STATUS.md), [аудит](../AUDIT_KPI_CONTRACT.md), [ADR-002](../adr/ADR-002-privileged-access.md), [ADR-003](../adr/ADR-003-finance-erp.md).

## 1. Основа и пробелы

Локально main@4ce28f6: foundation.ts — пять валют/exact decimal estimator; routes/finance.ts — только POST /finance/estimate; FinancePage — estimator. В проверенных migrations таблиц finance accounts/openings не найдено. Нужны persistence/constraints, action permissions, cutover/precision/source policy, независимый checker, atomic actor/audit/idempotency, UI счетов/review и реальные DB tests. appendAudit — отдельный INSERT, не атомарная финансовая запись. Существующий MFA helper проверяет AAL2/TOTP300s; применение к finance write пока предложение.

Последнее записанное production evidence: PR19/bright-api81,46 role/browser +14 artifact +16 visual checks. Новый production smoke здесь не выполняется. R-026 **Partial — deployed read-only estimator**. SaaS payments/subscriptions, HR salary и реквизиты company profile не становятся финансовым регистром/источником opening.

## 2. Минимальный объём

Предлагаются карточка cash/bank account, один initial opening, независимый review и атомарная activation. Счёт — касса/банк, не ERP chart of accounts. Одна неизменяемая валюта на account; draft в UZS/USD/EUR/JPY/RUB, первая activation в UZS. Foreign activation закрыта до historical FX/rounding acceptance.

Карточка: tenant/unique code/name/type/currency/state/creator/version; только безопасный bank alias/last4. Opening: account/cutover/исходная decimal amount/source type и контролируемый reference/private note/policy/version/makers/checker. Полные реквизиты/credentials/upload/export/connector вне объёма; evidence file требует отдельного Storage/ACL/retention scope. Явно подтверждённый0 отличается от отсутствия opening. Рекомендация: nonnegative pilot, overdraft отдельно.

Показывать «подтверждённый начальный остаток на cutover», не текущий банковский баланс/revenue/cash-flow/profit. Операций пока нет, общие finance KPI unavailable. Валюты без FX не суммировать. Latest estimator не заменяет historical stored valuation. Для будущего FX snapshot нужны requested/effective date, CBU/rate/nominal/fetched_at/calculation-policy version; network вне DB lock. Один initial effect/account, posted amount/currency/cutover неизменяемы. При ошибке дальнейшее использование блокируется до согласованной linked correction/reversal. Archive/recreate не обходят уникальность; archive сохраняет историю, не означает снятие денег или закрытие периода.

## 3. Восемь решений — четыре политики утверждены, четыре открыты

Для реального источника нужен стабильный owner-controlled `source_account_ref`, не credential. Tenant/type/reference/currency unique, включая archive. Last4/name — только display. Checker проверяет mapping; новый code не оправдывает повторное opening того же счёта. Это не заявление о выполненной внешней bank verification.

| ID | Рекомендация / согласование и блокировка |
|---|---|
| AB-D01 | **Owner утвердил:** счета в UZS/USD/EUR/JPY/RUB, одна валюта на счёт, сначала UZS activation. | Прямое подтверждение владельца в текущем чате, 2026-12-30. Выбор scope, не разрешение coding/real activation; остальные gates открыты. |
| AB-D02 | **Owner утвердил политику:** одна tenant cutover date, остаток перед началом дня Asia/Tashkent, операции с начала этого дня; начало месяца предпочтительно. | Прямое подтверждение в чате, 2026-12-30. Конкретная дата позже с pilot company/бухгалтером, evidence/review открыты. Real activation/FA01-D-07 closure не утверждены. |
| AB-D03 | **Owner утвердил:** UZS/USD/EUR/RUB до2 дробных знаков, JPY без дроби;12 целых цифр. Max999999999999.99 (JPY999999999999); excess fraction reject, без auto-rounding; opening≥0. | Прямое подтверждение в чате,2026-12-30. CBU precision отдельно, это technical bound, не approval limit. DB representation/implementation и FX rounding/FA01-D-09 professional review открыты. |
| AB-D04 | **Owner утвердил:** accounting/accountant готовит, другой active leader/company_admin утверждает; self/multi-role bypass запрещён. Leader-maker нужен другой checker. Reject с причиной, edit/resubmit/reapprove, при любой сумме. | Прямое chat approval,2026-12-30. Нет checker: submitted/no activation. Конкретный checker в pilot; MFA AB-D05 отдельно. |
| AB-D05 | Approval/activation/archive: verified AAL2+TOTP за300s; read/draft: active session. Owner/security D-11. |
| AB-D06 | Verified manual reference/private note, файлы/export позже;4 native finance роли читают свой tenant. Owner+бухгалтер D-16/D-17; evidence minimum/ACL/real-data retention review, срок не придуман. |
| AB-D07 | Posted opening immutable; draft cancel/archive; correction отдельно. Owner+бухгалтер D-12; safe recovery до real-data activation. |
| AB-D08 | Foreign opening — historical CBU snapshot, не latest estimate. Owner+бухгалтер D-02/D-09; отдельный FX batch, D-06 bank/import deferred. |

AB-D01…04 policy **утверждены владельцем**, AB-D05…08 — **4 открытых предложения**. AB-D02 дата/source/бухгалтер review и real-data gates открыты. FA-01 gates открыты. FA-01 не меняются. Не нужно закрывать все несвязанные решения для каждого local slice: нужны соответствующие blocker sign-off и отдельное coding approval. Real activation требует cutover/precision/checker/MFA/source/integrity/audit/recovery, foreign также AB-D08. Production — отдельное разрешение.

## 4. Предложенные права

В каждом allow: active native session/tenant/membership, текущая DB role, same-tenant object. Estimator permission не даёт write. Alias accounting/accountant требует action-level mapping.

| Действие | leader/company_admin | accounting/accountant | hr/manager/department_head/employee | super_admin/sub_admin/unknown |
|---|---|---|---|---|
| List/detail | Read своего tenant | Read своего tenant | Нет | Нет |
| Create draft | Как maker | Как maker | Нет | Нет |
| Edit/cancel/submit/withdraw | Только собственный draft, state/version | Только собственный draft, state/version | Нет | Нет |
| Reject submitted | Независимый checker, причина | Нет | Нет | Нет |
| Approve+effect+activate | Независимый checker+fresh MFA | Нет | Нет | Нет |
| Archive active | Fresh MFA, история сохраняется | Нет | Нет | Нет |
| Posted edit/delete/currency/date change | Нет | Нет | Нет | Нет |
| Finance JIT/export/role grant/payment | Вне объёма | Вне объёма | Нет | Нет |

Creator, редакторы amount/date/source и submitter — makers этой версии. Role/session switch/owner transfer self-approval не открывают. Leader возвращает чужой draft через reject, не редактирует. Department label не даёт bank read. Mixed platform/native deny; текущий JIT document/task/employee_profile на finance не расширяется. AI не получает автономные finance maker/checker/payment tools.

## 5. Целостность и границы

Account draft → active → archived, opening draft → submitted → posted. Reject/withdraw закрывает submitted version, создаётся новая draft version. Approval+initial effect+activation+verified human audit — один commit без approved-but-not-applied состояния. Posted означает регистрацию opening, не ERP journal/payment.

Предложенные, ещё не существующие routes: GET/POST /finance/accounts, GET /finance/accounts/:id, PATCH /finance/accounts/:id/draft, POST /finance/accounts/:id/opening, PATCH /finance/openings/:id/draft, POST /finance/openings/:id/{submit,withdraw,reject,approve}, POST /finance/accounts/:id/archive; explicit draft cancel. Prefix bright-api сохраняется. Body allowlist запрещает actor/role/tenant/status/approved_by/balance injection. expected_version+idempotency tenant/action/actor, fingerprint/receipt: same key/body один effect, другой body409; replay повторно авторизуется. Exact error/size/rate-limit review в03.

Модель: Account, OpeningProposal/immutable version, AcceptedOpening, MutationReceipt, finance audit. Composite tenant FK, tenant-code unique, initial opening unique, state/version checks. Private/RLS default-deny, browser CRUD/privileged RPC EXECUTE нет. Только необходимые service-only read/transition RPC; без broad/default/table-DML grants. SECDEF: fixed search_path, minimal owner/grants, внутренние tenant/session/role checks.

Transaction lock/check account/proposal и authorization rows в согласованном порядке, повторная проверка active session/membership/tenant, maker/checker/version/trusted MFA у commit. Hono передаёт verified context через trusted boundary, caller identity flags не доверяются. Concurrent revoke/approve требует доказанной serialization: revoke раньше — deny; commit раньше — последующий доступ deny. Parallel approval даёт один effect. Provider/network/notification вне locks, notification после commit с минимумом metadata; новой raw Realtime publication нет.

Atomic audit: actor/action/target/version/outcome/server trace/policy, без amount/bank/private note/token. Точные значения в ACL-protected immutable business versions. Write audit failure — rollback; read audit fail-closed перед disclosure. appendAudit сам по себе недостаточен; historical audit не менять. Private/no-store; clear state при switch/logout/deny/offline/hidden, late response reject, reconnect reauthorize. Automatic mutation retry нет, timeout — authorized idempotency status lookup.

## 6. Порядок — всё Planned

| ID | Работа / зависимость и подтверждение |
|---|---|
| FA-05-01 | Согласовать relevant8 решений, cutover/source/precision/checker, synthetic expected values; coding отдельно. |
| FA-05-02 | Executable action/field/role permission contract; после01, native/platform/maker/MFA negative matrix. |
| FA-05-03 | Review API/DB/numeric/locks/revoke/idempotency/actor-audit/grants/rollback; после01–02. |
| FA-05-04 | Minimal local migration/transactional RPC; после03+coding approval; synthetic replay+upgrade/pgTAP, без destructive reset. |
| FA-05-05 | Account draft/list/detail/edit/cancel API/domain; после04; unit/HTTP tenant/role/version/injection. |
| FA-05-06 | UZS opening draft/submit/withdraw/reject/atomic activate; после04–05; real DB race/retry/self/MFA/revoke/audit rollback. |
| FA-05-07 | Native accounts/card/opening/review/history UI; после05–06;4 языка/mobile/themes/keyboard/missing-zero-error-conflict-MFA. |
| FA-05-08 | Archive/safe error-recovery; после06–07; immutable history/no reopen/delete/currency swap; без recovery real data закрыты. |
| FA-05-09 | Два tenant/9 ролей+manager alias, real local Auth/PostgREST/DB/browser; после04–08;16 сценариев, cleanup/G1/estimator regression. |
| FA-05-10 | Отдельный historical CBU/rounding FX sub-batch; AB-D08/D-09+06/09; foreign блокируется, local UZS нет. |
| FA-05-11 | Local owner review, docs4 языка/checkpoint/typecheck/tests/build/security; после09. |
| FA-05-12 | Только отдельное push/deploy approval: backup/restore readiness → migration → backend → frontend → production smoke/cleanup; после11. |

Решения → permission/API/DB → local DB → accounts → UZS approval → UI/recovery → local acceptance → review. Не расширять на transactions/AR/AP/payroll/import/closing/ERP. Rollback после real opening останавливает writes, сохраняет audit/versions, использует совместимый UI/forward fix; не drop. Restore — отдельное контролируемое решение.

## 7. Шестнадцать планируемых сценариев

| ID | Ожидаемая проверка |
|---|---|
| AB-T01 | Два tenant: list/detail/write/FK/receipt isolation. |
| AB-T02 | 9 ролей+manager; revoked/blocked/unknown/mixed platform deny. |
| AB-T03 | Own draft/state/version, privileged/bank field injection deny. |
| AB-T04 | Нет self-approval через role/session/owner/edit; без checker submitted. |
| AB-T05 | Real AAL2/fresh/expired300s TOTP, logout/expiry, concurrent revoke/block/approve. |
| AB-T06 | Scale/max/decimal/negative/excess precision, explicit zero против missing. |
| AB-T07 | Cutover/Tashkent/source; fixture контракта будущего historical-import overlap. |
| AB-T08 | Retry idempotency/changed payload409/timeout status/revoked replay deny. |
| AB-T09 | Parallel approvals/proposals/submit-edit: один effect, stale409, no partial activation. |
| AB-T10 | Atomic audit-outage rollback/read deny, точные business values/redacted logs. |
| AB-T11 | Browser table/RPC/PostgREST embedding/service-DML/SECDEF grants/search_path. |
| AB-T12 | Posted immutable, archive сохраняет историю/no reopen/duplicate. |
| AB-T13 | Foreign draft/activation gate; historical FX/outage/date/nominal/rounding/revaluation отдельно. |
| AB-T14 |4 языка/mobile/themes/keyboard, error/conflict/MFA/double click/switch/late/offline/reconnect. |
| AB-T15 | Opening не revenue/cash-flow/current-bank KPI; estimator/billing isolation. |
| AB-T16 | Synthetic replay+upgrade/backup-recovery rehearsal/cleanup/audit retention/owner data сохранены. |

Это ID сценариев, не выполненные тесты. Здесь только docs links/ID parity/unchanged-source checks; app tests/build/migration/browser/remote0. [PLAN](PLAN.md), новый [DEVLOG](DEVLOG.md) содержат handoff. Далее FA-05-01 / AB-D05 finance MFA, затем AB-D06…08; сейчас разрешение на реализацию/публикацию не запрашивается.
