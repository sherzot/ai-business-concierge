# Finance A — счета и начальные остатки

## FA-06 deployed / 2027-01-01 JST

PR25 / migrations50 / bright-api85 / Netlify6b3673cd551d856c7a30b1bd; production smoke41+15 PASS. UZS transactions, paired transfer/full reversal and registerBalance are deployed. Posted transaction effects block opening correction/reversal even after transaction reversal; original opening remains immutable. Existing demo/real data preserved. [Transaction contract](../FINANCE_A_TRANSACTIONS.md). [STATUS](STATUS.md).


## 2026-12-31 JST — Имена утверждающих в production

[PR24](https://github.com/sherzot/ai-business-concierge/pull/24): source3be76f43e100c6651e85cc6f922b24dc94045671 → main64fc7c12c50d6dfd0843537b3c5707a821e33d88. Применена только20261231124455: production49, service wrappertrue/browserfalse/private core servicefalse. bright-api84 без изменений. Netlify6b3652a66354052ecc6704a7 ready, published2026-12-31T13:04:08.342Z,32s. Имена только из текущего tenant для участников разрешённого detail; неизменяемый UUID аудит сохранён.

Read-only synthetic accounting API +4 языка desktop/mobile30/30 PASS:5 DEMO_1…5 и дополнительный шестой счёт владельца сохранены; DEMO_2 active/version10, исходные200000.00/Sevara DEMO, действующие245000.00/Jasurbek Abdullayev, подготовил Adham DEMO. UUID не отображаются, runtime/overflow0. Auth-issued magic-link только для управляемого @example.test fixture, без отправки email, входа владельца/MFA или финансовых изменений. Имена текущие, не исторический snapshot; локализованный fallback при отсутствии имени/членства.

[PR CI52969234857](https://github.com/sherzot/ai-business-concierge/actions/runs/52969234857) и [main CI52969572672](https://github.com/sherzot/ai-business-concierge/actions/runs/52969572672) SUCCESS: backend311/frontend280/types0/PGlite51+75/deploy-env14/seed guards2/build/security/audit0 high-critical. Local fresh49 migrations/pgTAP327, real Auth/MFA/Edge/Chromium47/47 PASS. Public/artifact14/14 PASS; assets /assets/index-DRtIqDSg.js / /assets/index-cim_7erK.css, secret/JWT отсутствуют, production endpoint isolation сохранена. Изменена только проекция имён/UI/RPC; суммы/approval/MFA/roles/provider/env/Telegram прежние. Schema/data backup защищены; restore rehearsal не заявляется.

DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE/FINANCE_A_ACCOUNTS_OPENING синхронизированы на4 языках. Доказательства /tmp/ai-concierge-finance-names/{production-names,artifact-smoke,pr-ci-full,main-ci-full,db-deploy,live,pgtap,pglite,frontend}.log и proof JSON/screenshots. Source release33 пути,15 файлов владельца hash-unchanged. Далее владелец обновляет страницу и проверяет имена; R-026 partial, реальный пилот/professional review и FX/transactions/ledger отдельно.


## 2026-12-31 JST — Имена утверждающих Finance — локально проверено

Владелец самостоятельно подтвердил DEMO_2: active/version10; исходные200000.00 — Sevara DEMO, действующие245000.00 — Jasurbek Abdullayev. UUID вместо имени был дефектом интерфейса. Суммы, неизменяемая история и правила maker/checker/MFA сохраняются.

Detail RPC добавляет actorNames только из full_name текущего tenant user_tenants для участников уже разрешённого detail счёта. Это текущее имя участника, не исторический снимок. Нет поиска в чужом tenant/Auth/HR; отсутствующее имя отображается как «Имя недоступно». UUID остаются в аудите; исходный/последний утверждающий, подготовивший, effects и история показывают имена. Private v1 command недоступен service_role напрямую; service-only wrapper сохраняет транзакционные блокировки и проверки сессии/срока.

Проверено: frontend45 файлов/280 тестов; PGlite51/51; fresh49 миграций + pgTAP11 файлов/327 тестов; реальный local Auth/MFA/Edge/Chromium47/47; frontend typecheck0; build/security12/audit0 high-critical PASS. Защищённые schema/data backup сохранены локально; restore rehearsal не заявляется. Linked dry-run содержит только20261231124455_finance_actor_display_names.sql, seeds/roles[]. Production пока48 миграций/bright-api84; DB/UI release pending, Edge redeploy не требуется.

Изменённые пути: frontend/src/app/accountsTranslations.ts; frontend/src/features/finance/{api/accountsApi.ts,pages/AccountsWorkspace.tsx,__tests__/accountsApi.test.ts,__tests__/AccountsWorkspace.test.tsx}; scripts/test-finance-accounts.mjs; supabase/{migrations/20261231124455_finance_actor_display_names.sql,tests/database/finance_actor_names.test.sql,tests/integration/finance_accounts.test.mjs}; DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE/FINANCE_A_ACCOUNTS_OPENING на4 языках. Доказательства /tmp/ai-concierge-finance-names/.15 файлов владельца сохранены. Далее CI → одна DB миграция → frontend CD → synthetic demo read-only smoke. R-026 partial; реальный пилот/профессиональный review и FX/transactions/ledger отдельно.


## 2026-12-31 JST — CORS hotfix browser Finance approval в production

Ошибка owner исправлена: [PR23](https://github.com/sherzot/ai-business-concierge/pull/23), source9c897860aad6d7b9331f00f20c393ed8a64d56ef → maincc6a76e8eeaca92516c33bc5c43a9f1bb198f7da. Сначала backend, затем frontend. CORS разрешает Idempotency-Key, сохраняя3 origin и Auth/MFA/native tenant/independent checker/idempotency/audit. Нет повторного enrolment или расширения прав.

Production backend84/Netlify6b364c2419873021a5bf5aaf; CI311+277/local browser46/prod transport4+artifact14 PASS. [STATUS](STATUS.md). Owner подтверждает DEMO_2 со свежей MFA и проверяет результат. Real pilot/professional review, FX/transactions/ledger отдельно.

## 2026-12-31 JST — Утверждение Finance — CORS hotfix проверен локально

Owner сообщил generic permission/unknown-outcome при подключённой MFA. Production OPTIONS: origin верен, Idempotency-Key отсутствует в Access-Control-Allow-Headers. Browser блокировал POST до API/DB. DEMO_2 frozen/version9, submitted245000.00, owner receipts0/effects1; утверждение не выполнено. Ошибка transport, не недостаток MFA/owner прав.

CORS выделен в businessCors; добавлен только Idempotency-Key. Три origin/methods/credentials/expiry и Auth/MFA/native tenant/maker-checker/audit/idempotency сохранены, wildcard/bypass нет. UI отличает отсутствие подтверждённого ответа от permission error; explicit same-key retry/receipt без auto mutation retry. Прежний browser coverage был преимущественно read; реальный browser-origin correction-approve закрывает пробел.

Local Auth/MFA/Edge/PostgreSQL+Chromium46/46 PASS. Два browser POST correction-approve параллельно:200/409, один effect. No-MFA/self/cross-tenant/replay/reversal/redaction сохранены. Три CORS теста: preflight Auth/tenant/idempotency, отказ чужому origin, доступный401 response. Backend311/frontend277/types0/lint/fmt/build/security12/audit0 high-critical PASS. Production v83, rollout PENDING. Owner DEMO_2/MFA factor не изменены.

[STATUS](STATUS.md). CI → backend hotfix → frontend → production browser preflight/401/pending. Затем owner подтверждает свежий6-значный MFA код и утверждает DEMO_2 один раз.

## 2026-12-31 JST — Демо и понятный Finance опубликованы

[PR22](https://github.com/sherzot/ai-business-concierge/pull/22), source e9c40ef7a040daf34747abe4e1189132e0908d38 → main3fa4f0aed6d4784a2eceead71b2d8f4bfacfe900. Запрос владельца на видимые данные/UI/push/deploy выполнен; прежний rollout PENDING заменён этими доказательствами. Обновить страницу с текущим leader аккаунтом и выбрать “DEMO — Biznes namunalari” в меню компании или кнопкой Finance. Отдельный demo login не требуется.

Production CI277+308/browser20+API9+artifact14 PASS; backend83/migrations48 unchanged. [STATUS](STATUS.md). Owner проверяет live demo и формулирует следующий UX feedback, затем professional real-pilot acceptance. Не переносить demo записи в настоящий tenant.

## 2026-12-31 JST — Доступная демо-компания и понятный экран Finance

Владелец указал, что примеры не видны, а Finance непонятен, и разрешил5 видимых примеров, упрощение UI, тесты/push/deploy. Ранее dataset был только local-business-demo-v1. Создан отдельный production demo-business-visible-v1 / “DEMO — Biznes namunalari”. Проверено единственное активное leader назначение Acme на снимке; только существующему аккаунту добавлен demo leader. Исходные tenant/роли/данные сохранены, public access и обхода прав нет. Это отдельно разрешённый synthetic production batch, не перенос всех локальных seed данных.

По5 счетов, employee profiles, задач, Inbox, документов и owner notifications; дополнительно5 web AI conversations/messages. Пять synthetic Auth пользователей только demo, включая независимых maker/checker. Finance5 initials/5 effects/6 proposals,1 pending через реальный Auth/API/fresh TOTP/MFA, без обхода immutable/audit. Имена/темы помечены DEMO. Нет production примеров global templates, Telegram, billing/provider, salary/KPI или нереализованных модулей. Документы текстовые, не имитация PDF/Storage/ingest. Другой demo leader не читает owner notifications. Provisioning audit database/unattributed, не неподтверждённый human actor.

Finance открывает счета, estimator вторичен. Компактные заголовки, счётчики показанных/pending/active/reversed, точные суммы, строки счёт/сумма/статус/следующее действие. Детали показывают4 этапа: создан → сумма/источник → отправлен → другой руководитель утвердил. Reversal отличается от0; unknown/error/loading счётчики “—”. Banner во всех demo модулях; быстрый переход Finance только при существующем demo membership. Native tenant switch, token/tenant/role remount/clearing, API/MFA/idempotency/CAS сохранены.

[STATUS](STATUS.md). Обновить страницу, выбрать “DEMO — Biznes namunalari” в меню компании или кнопкой Finance. Далее реальная pilot acceptance; FX/transactions/ledger отдельно.

## 2026-12-31 JST — Исправление/сторно в production; локальные данные готовы

Разрешённый release завершён: [PR21](https://github.com/sherzot/ai-business-concierge/pull/21), source155b950893540610ed6ffa33b48dd205ae391c2c → main d0539c04eb527b63e2f0448f29dc4ff107b28f81. Исправление/сторно теперь в production. Эти данные заменяют прежние PENDING/local-only отметки rollout; synthetic dataset по5 записей/таблицу остаётся только локально.

Production48 migrations/bright-api83/Netlify6b358f1fb27f4bbfb790a901. PR21, CI308+273, production57+14 PASS. [STATUS](STATUS.md).

Owner review production Accounts → freeze → correction/reversal → независимая MFA проверка. Далее реальные pilot дата/источник/checker/professional acceptance. FX/transactions/import/ledger/payroll/full Auth+Storage DR отдельно.

## 2026-12-31 JST — Исправление/сторно начальных остатков и локальные тестовые данные

Владелец разрешил реализацию, тесты, документацию, push и production deploy со smoke. Baseline main79c01ae поддерживал freeze/archive, но не связанное исправление. Для замороженного UZS счёта создаётся заявка correction/reversal с источником и причиной, сразу submitted, без отдельного draft. Автор может отозвать; другой leader/company_admin отклоняет либо подтверждает с sourceVerified=true и свежей300s TOTP/AAL2. Автор заявки и создатель исходного счёта не могут утвердить её даже после смены роли/session.

Новые private.finance_corrections и неизменяемые finance_balance_effects: FORCE RLS, прямой browser/service DML запрещён. Одна pending заявка/счёт, version CAS, связь с предыдущим effect, сериализация tenant, IAM/session guard, повторная проверка текущих прав/MFA, idempotency и metadata audit выполняются атомарно. Сбой аудита откатывает proposal/effect/account/receipt. Pending запрещает archive. Исходный opening/initial balance/cutover не меняется. Correction сохраняет отменённую прежнюю сумму и замену, активирует счёт. Reversal имеет amount=null/status=reversed, счёт frozen; UI не показывает это как утверждённый0. Повторное сторно запрещено; новое независимое исправление может установить реальный0. UI4 языков разделяет исходный/действующий остаток и последние100 effects, сохраняет очистку приватного состояния. Это корректировка начального остатка, не ledger/transaction или текущий банковский баланс.

Локальный scripts/seed-local-business.mjs: отдельный local-business-demo-v1,5 synthetic Auth пользователей/ролей,5 компаний, по5 записей в22 бизнес-таблицах. HR, задачи, Inbox, документы/шаблоны/generated, уведомления, web AI conversations/messages/feedback, knowledge, каталог/неактивные отменённые заказы, contact CRM, expired подписки/cancelled платежи, Finance accounts/openings/initials/corrections/effects. Billing распределён по5 компаниям из-за уникальной подписки/tenant; остальные примеры в основном demo tenant. Finance создан через настоящий локальный Auth/API/TOTP с независимым утверждением/аудитом:3 correction и2 reversal. Повторный запуск со стабильными id/key не создаёт дублей. Обязательны loopback API и точный Docker project label; guards remote/wrong-project2/2 PASS. Секреты только в0600 /tmp файле, не в Git/docs/logs. Seed не запускается миграцией/deploy. Telegram/provider не активированы, security/audit/usage telemetry и результаты нереализованных модулей не подделываются. Generated документы без файлов не подтверждают download. Dataset остаётся локально.

[STATUS](STATUS.md). Записать CI/production smoke, затем owner review UI и реальные pilot дата/источники/checker/professional acceptance. FX openings, transactions/import/ledger/payroll и full Auth/Storage DR отдельно.

> Production release / 2026-12-30: Production47 migrations/bright-api82, native tenant/maker-checker/MFA/atomic audit-idempotency/private register/freeze/archive. PR20/CI305+269; production44 Auth/role/MFA/browser +14 artifact PASS. Полный Finance A/transactions/FX/correction ещё впереди. R-026 **Partial — deployed accounts/UZS openings**. Далее owner review production Finance → Accounts/двухличного approval. Реальные pilot cutover/source/checker/professional review/linked correction-reversal отдельно, реальные остатки автоматически не вводились. Foreign opening/historical FX/rounding/transactions/import/simulator/ledger/payroll вне release. Новый implementation/real-data batch отдельным scope. [STATUS](STATUS.md). Earlier local/pending entries are historical; PR20 production evidence supersedes their deployment qualifiers.

> Current local v0.6 / 2026-12-30: Владелец утвердил AB-D05…08 и local implementation/test/docs счетов/UZS opening; push/deploy запрещены. Baseline main@ae77c35; раньше4/8 решений и только deployed estimator. Теперь AB-D01…08 owner-approved8/8, local coding разрешён. Все20 FA-01/реальная дата/source/reviewer/go-live этим не утверждены. R-026 **Partial — local accounts/UZS openings; deployed read-only estimator**. Далее owner review local Accounts/двухличного approval. Pilot cutover/source/checker/professional review, linked correction/reversal, backup/restore/fresh full replay — real-data gates. Foreign historical FX/rounding/import/simulator/transactions/ledger/payroll отдельно. Recorded production46 migrations/bright-api81 не менялись/не перепроверялись. До отдельного push/deploy instruction только local. [STATUS](STATUS.md). Earlier dated planning/publication records below remain historical.

> 2026-12-30 · Release outcome: CI52763450798 SUCCESS: backend285/285, frontend42 files/251/251, full backend/frontend typecheck, focused PGlite75/75, deploy-env14/14, build/security/production dependency audit PASS. Netlify attempt6b350bfd4d5cc9d94a19c9fd для2ccba47 state=error: “Canceled build due to no content change”, published_at=null. Нового artifact нет, успешного app deploy не заявляем. Сохранён production6b3503b2c9e9b9a8faf17266 (775c0c7)/bright-api81. Forced rebuild/backend redeploy не выполнялись. [STATUS](STATUS.md).

> 2026-12-30 · AB-D04 owner-01 / v0.5: Владелец утвердил AB-D04: accounting/accountant готовит и отправляет account/opening, другой active leader/company_admin проверяет и утверждает. Maker не self-approve даже с двумя ролями/сессиями. Leader-maker нужен другой checker. Ошибка возвращается с причиной; maker исправляет и отправляет снова, новая версия утверждается заново. При любой сумме. Нет независимого checker — submitted/no activation. AB-D01…04 owner-approved, AB-D05…08 открыты:4 approved policies+4 open. Cutover/source/professional review и остальные gates сохранены. Владелец попросил deployment. Существующий25-файловый docs-only FA-05 release: GitHub → CI → Netlify production. Accounts/openings не реализованы; публикация не означает их deployment или coding/SQL/real activation approval. Backend/schema/env/secrets без изменений. Результат PENDING, evidence в следующей entry.

> 2026-12-30 · AB-D03 owner-01 / v0.4: Владелец утвердил AB-D03: UZS/USD/EUR/RUB максимум2 знака после запятой, JPY без дроби; целая часть максимум12 цифр. Max999999999999.99, для JPY999999999999. Лишняя дробь отклоняется, автоматического округления нет. Opening0 или положительный; negative opening/overdraft отложены. Правило для денежных сумм account/opening, не для точности CBU rate; технический максимум не spending approval limit. AB-D01…03 owner-approved, AB-D04…08 открыты:3 approved policies+5 open. Cutover дата/source/бухгалтер review, FX rounding/revaluation и оставшиеся FA01-D-09 открыты; schema/implementation не разрешены.

> 2026-12-30 · AB-D02 owner-01 / v0.3: Владелец утвердил одну cutover дату компании/tenant: opening — остаток перед началом дня Asia/Tashkent, дальнейшие операции учитываются отдельно с начала этого дня. Начало месяца предпочтительно; конкретную дату позже выберут pilot company и бухгалтер. Пример1 января не выбранная дата. Source evidence/бухгалтер review открыты; FA01-D-07 полностью не закрыт. AB-D01 и AB-D02 policy owner-approved, AB-D03…08 открыты:2 approved policies+6 open. Coding/real activation/push/deploy не разрешены.

> 2026-12-30 · AB-D01 owner-01 / v0.2: Владелец прямо утвердил счета в UZS/USD/EUR/JPY/RUB, одну валюту на счёт и сначала UZS activation. Foreign accounts подготавливаются как draft; opening activation ждёт historical CBU/rounding и остальные relevant gates. AB-D01 owner-approved, AB-D02…08 открыты:1 approved+7 open. Это не закрывает20 решений FA-01 и не разрешает coding/real-data/push/deploy. R-026 Partial — deployed read-only estimator сохранён.

2026-12-30 · FA-05 plan v0.6 · **Предложение; реализация не разрешена**. Владелец запросил только план работ/прав/порядка. Локальная документация; без кода/SQL/config/push/deploy. Новые правила ниже требуют отдельного согласования. [Канонический план](../FINANCE_A_ACCOUNTS_OPENING.md), [политика](FINANCE_A_POLICY.md), [статус](STATUS.md), [аудит](../AUDIT_KPI_CONTRACT.md), [ADR-002](../adr/ADR-002-privileged-access.md), [ADR-003](../adr/ADR-003-finance-erp.md).

## 1. Основа и пробелы

Локально main@4ce28f6: foundation.ts — пять валют/exact decimal estimator; routes/finance.ts — только POST /finance/estimate; FinancePage — estimator. В проверенных migrations таблиц finance accounts/openings не найдено. Нужны persistence/constraints, action permissions, cutover/precision/source policy, независимый checker, atomic actor/audit/idempotency, UI счетов/review и реальные DB tests. appendAudit — отдельный INSERT, не атомарная финансовая запись. Существующий MFA helper проверяет AAL2/TOTP300s; применение к finance write пока предложение.

Последнее записанное production evidence: PR19/bright-api81,46 role/browser +14 artifact +16 visual checks. Новый production smoke здесь не выполняется. R-026 **Partial — deployed read-only estimator**. SaaS payments/subscriptions, HR salary и реквизиты company profile не становятся финансовым регистром/источником opening.

## 2. Минимальный объём

Предлагаются карточка cash/bank account, один initial opening, независимый review и атомарная activation. Счёт — касса/банк, не ERP chart of accounts. Одна неизменяемая валюта на account; draft в UZS/USD/EUR/JPY/RUB, первая activation в UZS. Foreign activation закрыта до historical FX/rounding acceptance.

Карточка: tenant/unique code/name/type/currency/state/creator/version; только безопасный bank alias/last4. Opening: account/cutover/исходная decimal amount/source type и контролируемый reference/private note/policy/version/makers/checker. Полные реквизиты/credentials/upload/export/connector вне объёма; evidence file требует отдельного Storage/ACL/retention scope. Явно подтверждённый0 отличается от отсутствия opening. Рекомендация: nonnegative pilot, overdraft отдельно.

Показывать «подтверждённый начальный остаток на cutover», не текущий банковский баланс/revenue/cash-flow/profit. Операций пока нет, общие finance KPI unavailable. Валюты без FX не суммировать. Latest estimator не заменяет historical stored valuation. Для будущего FX snapshot нужны requested/effective date, CBU/rate/nominal/fetched_at/calculation-policy version; network вне DB lock. Один initial effect/account, posted amount/currency/cutover неизменяемы. При ошибке дальнейшее использование блокируется до согласованной linked correction/reversal. Archive/recreate не обходят уникальность; archive сохраняет историю, не означает снятие денег или закрытие периода.

## 3. Восемь решений — восемь политик утверждены; local slice реализован

Для реального источника нужен стабильный owner-controlled `source_account_ref`, не credential. Tenant/type/reference/currency unique, включая archive. Last4/name — только display. Checker проверяет mapping; новый code не оправдывает повторное opening того же счёта. Это не заявление о выполненной внешней bank verification.

| ID | Рекомендация / согласование и блокировка |
|---|---|
| AB-D01 | **Owner утвердил:** счета в UZS/USD/EUR/JPY/RUB, одна валюта на счёт, сначала UZS activation. | Прямое подтверждение владельца в текущем чате, 2026-12-30. Выбор scope, не разрешение coding/real activation; остальные gates открыты. |
| AB-D02 | **Owner утвердил политику:** одна tenant cutover date, остаток перед началом дня Asia/Tashkent, операции с начала этого дня; начало месяца предпочтительно. | Прямое подтверждение в чате, 2026-12-30. Конкретная дата позже с pilot company/бухгалтером, evidence/review открыты. Real activation/FA01-D-07 closure не утверждены. |
| AB-D03 | **Owner утвердил:** UZS/USD/EUR/RUB до2 дробных знаков, JPY без дроби;12 целых цифр. Max999999999999.99 (JPY999999999999); excess fraction reject, без auto-rounding; opening≥0. | Прямое подтверждение в чате,2026-12-30. CBU precision отдельно, это technical bound, не approval limit. DB representation/implementation и FX rounding/FA01-D-09 professional review открыты. |
| AB-D04 | **Owner утвердил:** accounting/accountant готовит, другой active leader/company_admin утверждает; self/multi-role bypass запрещён. Leader-maker нужен другой checker. Reject с причиной, edit/resubmit/reapprove, при любой сумме. | Прямое chat approval,2026-12-30. Нет checker: submitted/no activation. Конкретный checker в pilot; MFA AB-D05 отдельно. |
| AB-D05 | **Owner утвердил:** approve/activation/archive AAL2+TOTP300s, read/draft active session; freeze regular leader, не activation | Owner explicit current-chat confirmation,2026-12-30; local implementation authorized, no push/deploy. |
| AB-D06 | **Owner утвердил:** manual source type/reference/balance date/private note;4 native finance роли tenant read; alias/last4, upload/export позже | Owner explicit current-chat confirmation,2026-12-30; local implementation authorized, no push/deploy. |
| AB-D07 | **Owner утвердил:** draft edit, posted overwrite/delete нет; freeze при ошибке, original сохранён. Linked independent correction отдельно до real-data go-live | Owner explicit current-chat confirmation,2026-12-30; local implementation authorized, no push/deploy. |
| AB-D08 | **Owner утвердил:** UZS activation сначала; foreign draft до historical CBU snapshot/rounding. Latest estimator не заменяет старую оценку | Owner explicit current-chat confirmation,2026-12-30; local implementation authorized, no push/deploy. |

AB-D01…08 **owner-approved8/8**, local coding для accounts/UZS opening разрешён. Professional review/реальные pilot cutover/source/checker/correction/go-live ещё gates. Прежние planning ограничения ниже исторические для local scope, publication отдельно.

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

## Local implementation — finance-accounts-v1

Local verification: backend **305/305** (20 new), frontend **44 files/269/269** (18 new), full backend/frontend typecheck0, new backend/script lint6 files PASS; DB pgTAP **9 files/275/275** (81 new); focused PGlite finance18/18 + resource75/75 PASS. Real local Auth/Edge/PostgREST/PostgreSQL/TOTP plus read-only mobile browser UZ/EN/RU/JA: **45/45 PASS**, runtime errors0/overflow0. Browser checks read approved snapshots; they do not certify every UI mutation flow. UI mutations also have React/API tests, real mutation integrity uses Auth/HTTP/DB tests. Build Vite6.4.3 PASS: index-CNHy4r-8.js/index-r7zeDr14.css (synthetic environment, not production). Security12 files/deploy-env14/14/production dependency audit0 high-critical PASS. Existing chunk/dynamic-import/Browserslist warnings remain.

Local migration20261230135852_finance_accounts_openings.sql: private7 tables + service-only finance_accounts_command RPC; browser/direct service table DML denied; RLS+FORCE, immutable initial balances/business versions/audit, exact decimal strings and numeric(14,2), UZS-only opening. Statement-level IAM exclusive / finance shared advisory guard, per-tenant finance serialization and session locks serialize platform/membership/tenant changes and approval. No Auth schema triggers, no raw Realtime publication. New HTTP routes use verified Auth/session/expiry and request bounds8KiB/3s; approve/archive require verified recent300s TOTP+AAL2 in both Edge and DB. Metadata audit and write share one transaction; audit failure rolls back, reads fail closed. Idempotency scoped tenant/actor/key with action/payload match, version conflict409 and reauthorization before replay. Read list50/page, detail history latest100; no invented totals. Cache private/no-store.

Account states draft/active/frozen/archived/cancelled; opening draft/submitted/posted/rejected/withdrawn/cancelled. Rejected/withdrawn proposals retained; resubmission uses new proposal/version. Independent leader/company_admin checker, creator cannot self-approve through another role/session. Explicit sourceVerified confirmation required. First approved UZS opening establishes the tenant cutover date supplied by the user, never an invented pilot date; subsequent dates must match. Future cutover cannot activate early. Source type/reference and balance-as-of date are stored; this is not external evidence certification. No separate document issue-date field or file upload. Posted record overwrite/delete/reopen absent; freeze records private reason, archive preserves history. Linked correction/reversal remains a separate implementation before real-data go-live. Amount is an approved initial balance at cutover, not current bank balance/revenue/cash-flow/profit; reporting KPIs unchanged.

UI: Accounts tab beside existing CBU estimator, five-currency account drafts, own draft edit/cancel, UZS opening/source/note/date form, submit/withdraw, independent source-confirmed review/reject/approve, history/freeze/archive and existing MFA panel. Four locales, light/dark/mobile/keyboard. Tenant/token/user/role remount, hidden/offline/deny clearing, abort/generation isolation, reconnect/visible15s refetch (12s HTTP bound, not instant push revocation). No automatic mutation retries; unknown outcome offers explicit authorized receipt lookup or identical-key resend. Currency/cutover/approved amount cannot be overwritten. No finance JIT/export/connector/bank credentials; HR/manager/department/employee/platform and mixed platform/native identities denied. ACCOUNTANT gains no unrelated access.

Cleanup/read-back:40 synthetic Auth users from4 harness runs removed, memberships/notifications/Realtime hints0. Immutable synthetic history deliberately retained in8 blocked local tenants:20 accounts/4 initial balances/86 finance audit rows; no historical audit purge. Original15 owner paths hash-preserved. Existing isolated local DB upgraded/prototyped; final RPC replaced during iteration, local CLI history repaired after verification, schema_migrations47. PGlite verifies fresh finance schema in a minimal fixture; **no fresh full47-migration Supabase replay or backup/restore rehearsal claimed**. Earlier successful46-migration evidence is not relabelled. Advisor ERROR0/WARN1 (existing public vector); no new security finding.

Retained diagnostics: initial HTTP Context overload typing fixed using explicit Hono Context; SQL fixture required Auth factor timestamps/AMR id/membership full_name, and list SQL alias ambiguity was fixed before final275/275. First browser attempts stopped at closed mobile navigation and then duplicate synthetic account names; real hamburger/backdrop plus account-ID selector gave final45/45, no force-click/security bypass. Failure logs/screenshot retained. A source-copy attempt entered ignored node_modules, was stopped; only local copy/runtime touched, no repo dependencies changed. These synthetic failed attempts explain retained fixture counts. No production request/DB/env/secret/provider/push/deploy/commit in this batch.

Evidence/checkpoint: /tmp/ai-concierge-finance-accounts-local-20261230/ — {backend-full,backend-targeted,backend-types,frontend-final,frontend-types,db-verified,pgtap-full,pglite,resource-pglite,live-verified,build-final,security-final,deploy-env,audit,advisors,lint-final}.log; {live,cleanup}-proof.json; accounts-{en,uz,ru,ja}.png; initial failure logs/browser-failure files; CHECKPOINT.md. Source paths: supabase/functions/server/{index.ts,routes/finance-accounts{,.test}.ts,services/finance/accounts{,.test}.ts}; migration20261230135852; tests/database/finance_accounts.test.sql; tests/integration/finance_accounts.test.mjs; scripts/test-finance-accounts.mjs; .github/workflows/ci.yml; frontend/src/{features/finance/{api/accountsApi.ts,pages/{AccountsWorkspace,FinancePage}.tsx,__tests__/{AccountsWorkspace.test.tsx,accountsApi.test.ts}},app/{accountsTranslations,i18n}.ts,styles/workplace.css}; docs/{FINANCE_A_ACCOUNTS_OPENING,FINANCE_A_POLICY,DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE}.md + English/Russian/日本語; docs/README.md. No ROADMAP change: phase/product direction unchanged.

R-026 **Partial — local accounts/UZS openings; deployed read-only estimator**. Далее owner review local Accounts/двухличного approval. Pilot cutover/source/checker/professional review, linked correction/reversal, backup/restore/fresh full replay — real-data gates. Foreign historical FX/rounding/import/simulator/transactions/ledger/payroll отдельно. Recorded production46 migrations/bright-api81 не менялись/не перепроверялись. До отдельного push/deploy instruction только local.
