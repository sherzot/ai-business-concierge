# ARCHITECTURE.md — AI Business Concierge

## 2027-01-02 JST — FA-10 production

PR29 source f64effb16c85fc26624d3318e496e222ba42ce03 → first main0be9c467e89f9216d484b9e5c8e1768e0ed8776c; PR30 source b7f3ec7fe62d06e777e3f39248a8a12f5413717d → final application mainf20ea1301821f999040ec441b292fca6fbcd125e. Production54 migrations; bright-api89 ACTIVE, verify_jwt=false with verified app Auth, source SHA256 ef5141cd7e754ea2565f288e4c192d4007714cf6b34e02a4ef0ae75c07e5b29b. Netlify6b38ad2518de1ffa85c37b90 production ready/published2027-01-02T07:54:46.108Z,31s; commitf20ea1301821f999040ec441b292fca6fbcd125e.

Native4 finance-reports-v1/private forced-RLS/source-bound runs/current ACL/atomic audit/read-export MFA; no monetary writes or extra approval/JIT/AI grants. Client API_BASE_URL owns /v1; relative report path /finance/reports (PR30). Legacy G1/accrual boundaries retained. Physical retention/purge and real-source gates remain.

## 2027-01-02 JST — FA-10 local

FA-10 локальная граница: private forced-RLS readonly projections/events, service-only finance_reports_command, IAM→tenant finance lock, без денежных writes. Actor/tenant/scope/source-bound5min runs, общие итоги/pages50/current ACL/stale409/atomic audit. Native4 read-export MFA отдельно от approval. SQL exact decimal legacy snapshots/missing=null; finance-reports-v1 отдельно от g1-07-v1. Без автоматических JIT/department/AI grants. CSV≤10000rows/5MiB, authenticated actor-bound download; expiry не physical purge, retention gate открыт.

## 2027-01-01 JST — FA-09 — бюджеты и учётные периоды в production

Разрешённые owner push/deploy/smoke завершены. [PR28](https://github.com/sherzot/ai-business-concierge/pull/28): source624daec5ea71278032da37b0a6e94deb75e37374 → application main4d792e90534e5a597301839d73779a0041858011. Production53 migrations, bright-api88 ACTIVE, прежний verify_jwt=false с проверкой Auth в приложении; source SHA256 a4f578c629d00bb883f7affd6f52b137d36fda57ce9739a017e96531f6a3a50c. Netlify6b37592b7c85bc50ab515de2 ready, published2027-01-01T07:44:07.140Z,25s, соответствует main.

Production43/43 PASS: synthetic real Auth/MFA/browser approval/replay/receipt, self/role/foreign/revoked deny, pending-close freeze, parallel close200/409, scoped24h reopen с запретом opening mutation, immutable v1/reclose v2 и исторический snapshot. Real-mode bank close блокируется без проверенного адаптера.8 вариантов4 языков desktop/mobile: имена/no UUID/runtime/overflow; реальный maker UI create-submit и independent checker UI approve. Public/artifact21/21: health200/anonymous401, production-only endpoints/CSP/HSTS, no secret/JWT и budget/basis/expiry/asOf shipped.3 synthetic Auth/membership удалены,2 tenant blocked, неизменяемая история сохранена. Postflight users0/memberships0,6 прежних demo code/status/version без изменений, DEMO_2active/v10. Нет действий от имени реального owner/компании, bank execution или автоматического budget seed.

[PR CI53108075968](https://github.com/sherzot/ai-business-concierge/actions/runs/53108075968) и [main CI53108539280](https://github.com/sherzot/ai-business-concierge/actions/runs/53108539280) SUCCESS: backend360/frontend319/types0, PGlite75+51+45+68+45+56, deploy-env14/seedguards2/build/security12/audit0high-critical. Ранние local fresh53/15pgTAP488/ACL restore488/Auth40 не складываются с production. Только migration20270101080000:5 BP forced-RLS, service RPCtrue/browserfalse/direct snapshot writefalse/old4 private cores servicefalse. Защищены public/private schema/data и backend87 source. Первичная коллизия ephemeral CLI login при параллельном backup устранена последовательным retry; прежние collation/circularFK warnings сохранены.3 прежних advisor WARN без изменений, private deny-all INFO ожидаем. Production-data restore rehearsal не заявляется.

Обновлены4 языка DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE, canonical FA-09/policy/README.42 source paths,16 owner hashes сохранены/исключены, файлы/ветки не удалены. Exact committed archive backend и main Git CD frontend; app source после тестов неизменён. Provider/env/Auth-policy/extension/dependency/Telegram без изменений. Evidence /tmp/ai-concierge-fa09-release/.

BP-D01…08 утверждены, UZS payment budget отдельно от сохранённого accrual accounting. Real Xalq CSV/source/privacy-retention/professional/cutover/checker review открыт, synthetic не заменяет real-bank proof. R-026 partial; FA-09 deployed, FA-10 reports/FA-11 scoped UX/FA-12 acceptance/ERP B отдельно. Далее owner review production Бюджеты и периоды; FA-10 planning по новому запросу.

## 2027-01-01 JST — FA-09 — BP-D01…08 утверждены; бюджеты и периоды локально

Browser → apiClient → bright-api → service-only finance_budget_command →5 private forced-RLS таблиц. Неизменяемые версии бюджетов/классификации, receipts/events/snapshots; приватный lifecycle периода. Общий IAM→tenant lock, независимый native checker/fresh DB MFA, expectedVersion/idempotency. FA-05…08 wrappers проверяют legacy/pending/expiry/action-scope и original/effect/carry-forward/coverage; private cores недоступны service_role. SQL UZS payment actual, точные minor units в UI. Close snapshot/lock/receipt/audit атомарны с preflight/fingerprints.24ч scoped reopen; expiry без scheduler не создаёт успешное закрытие. Имена не меняют финансовый fingerprint, история читается из снимка. Нет новых Data API/Realtime/HR/platform/AI/JIT grants. Real-bank close запрещён до проверки формата. Только локально.

## 2027-01-01 JST — FA-08 — CSV импорт и банковская сверка в production

[PR27](https://github.com/sherzot/ai-business-concierge/pull/27): source0482a713660700e8c38e5b71d2f672f7404b639f → mainb6db8feea6a2a08bc2401b78722b299e4d9bc057. Production52 migrations; bright-api87 ACTIVE, verify_jwt=false, source SHA256 f8fa6da3f726f64d167dd0010ac6c71173c6333920bb23c7fad2899114f3d65f. Netlify6b3745e27306bbda33e9fc8b ready, published2027-01-01T06:21:47.192Z, 23s. Assets /assets/index-sz27yFXK.js / /assets/index-D95i0wpT.css.

## 2027-01-01 JST — FA-08 — RC-D01…08 утверждены, CSV/сверка Xalq banki локально

Граница FA-08 локально: browser → apiClient → bright-api → service-only finance_reconciliation_command →7 private forced-RLS tables. CSV — private PostgreSQL evidence, нового Storage/public URL нет. Finance_arap_auth: IAM/tenant locks, active session/native role/independent fresh MFA; effect/receipt/audit atomic. Approved source/match/unmatch immutable, старые cash/account wrappers private/service-unexecutable, reversal/opening guards расширены. Cash/ARAP не меняется. Local52, production без изменений.

## 2027-01-01 JST — FA-07 — дебиторская/кредиторская задолженность и связи платежей в production

[PR26](https://github.com/sherzot/ai-business-concierge/pull/26): source f995e848dd59a9d76ba95cf2067b45ee1dc7cfae → main c7997633b845a0348edbf06a3938f5a736f2e9c1. Production51 migrations; bright-api86 ACTIVE, verify_jwt=false, source SHA256 2d230058c5f9a2862ff5bc640eb9b4dc0ec666e69af7a8384b49c94810d39920. Netlify 6b3724eb0211cbf468ab7d34 ready, published 2027-01-01T04:01:12.064Z, 27s. Assets /assets/index-Df_a_G9m.js / /assets/index-cim_7erK.css.

## 2027-01-01 JST — FA-07 — AP-D01…08 утверждены, AR/AP реализован локально

Локальная граница FA-07: browser → apiClient → bright-api → public.finance_arap_command (только service) →11 private forced-RLS таблиц. Прямой CRUD browser/service_role запрещён, search_path фиксирован, effects/approved snapshots неизменяемы. Общие IAM/tenant finance locks с opening/transactions. Public finance_transactions_command оборачивает private v1 core: при active allocation cash reversal запрещён, предшествующие действия откатываются. Approval повторно проверяет текущие membership/session/запрет platform, независимость maker/checker и DB MFA≤300s. Effect/audit/version/receipt атомарны, replay требует текущих прав. Invoice/allocation/unlink не меняют cash. UUID — внутренняя identity, имена доступны только для разрешённых tenant participants. Provider/dependency/production не менялись. [Контракт](../FINANCE_A_AR_AP.md).

## 2027-01-01 JST — FA-06 — поступления, списания и переводы в production

[PR25](https://github.com/sherzot/ai-business-concierge/pull/25): source3bdd931186b0953440a9152765386b8020da2829 → main85c60bf0a9f101a23f3d168d24f6d76eb9049e2c. Разрешённые push/deploy/smoke выполнены. Только20261231133601: production50, browser RPCfalse/service RPCtrue/direct service effect writefalse. bright-api85 ACTIVE, verify_jwt=false с verified Auth boundary; source SHA256f0d05e6136b78c5a994e13dee03ab3e90b9737e1e3e97c8468aaa1b320d81cf8. Netlify6b3673cd551d856c7a30b1bd ready, published2026-12-31T15:25:32.442Z,29s. Assets /assets/index-BCLrIWCF.js / /assets/index-cim_7erK.css.

Production smoke41/41 PASS: отдельные synthetic tenants, реальные browser posting/replay3 видов, source/MFA/maker/employee/cross-tenant deny, transfer conservation, reversal race200/409, overdraft rollback, opening guard, имена;4 языка desktop/mobile/detail/runtime/overflow. Public/artifact15/15 PASS: health200/anonymous401/isolation/no secrets/JWT/new UI/API. Без операций от имени владельца/реальной компании и без банковских платежей.3 synthetic Auth/memberships удалены,2 smoke tenants blocked, immutable finance/audit/effects сохранены. Existing demo/real data сохранены; новые операции в visible demo автоматически не добавлялись.

[PR CI52989773240](https://github.com/sherzot/ai-business-concierge/actions/runs/52989773240) и [main CI52990208696](https://github.com/sherzot/ai-business-concierge/actions/runs/52990208696) SUCCESS: backend323/frontend287/types0/PGlite45+51+75/deploy-env14/seed guards2/build/security/audit0 high-critical. Local101/fresh50/pgTAP361/scratch restore361 сохранены. Защищённые public/private backup и v84 source получены; production restore не заявляется. Circular FK/data-only и старый collation warning сохранены без изменения remote constraints/collation/roles. Первая Python archive ошибка вызвала отказ empty-source deploy без изменения active backend; затем exact Git archive успешно развёрнут, owner copies исключены.

4-язычные DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE и canonical FA-06 обновлены. Source release43 пути,15 owner files hash-unchanged. Доказательства /tmp/ai-concierge-finance-tx-release/ logs/proofs/8 screenshots и protected backup. Provider/env/secrets/Telegram/dependencies без изменений. R-026 partial: UZS transactions deployed, FX/import/AR/AP/ledger позже. Далее owner review production Finance → Transactions; real-pilot professional/source/cutover/checker gate и next scope отдельно.


## FA-06 — local transaction boundary / 2026-12-31

Local private transaction/effect/receipt/event/version/locked-period tables; service-only RPC behind bright-api verified native actor/tenant. Shared IAM/tenant finance locks cover opening and posting. Paired transfer effects, immutable posted records/audit, opening-adjustment guard, independent fresh-MFA checker, unique source reference, today-only/period/no-overdraft checks. Browser business access via API only;4 native finance roles; no platform/JIT write. No bank execution or ERP ledger. [Canonical contract](../FINANCE_A_TRANSACTIONS.md).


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

> 2026-12-30 · Local Finance boundary: private finance_accounts/openings/initial_balances/cutovers/events/versions/receipts, FORCE RLS, no direct browser/service table DML; service-only finance_accounts_command via verified Edge. Atomic independent approval/initial effect/actor-audit, session/role/MFA recheck and IAM statement advisory guard. UZS openings only; foreign drafts, no finance JIT/export/ledger. Local47 migrations, production recorded46 unchanged. Local accounts/UZS opening: native tenant/action/maker-checker/MFA, atomic audit/idempotency/private DB/freeze/archive; backend305/frontend269/pgTAP275/live45 PASS. Production только read-only estimator, rollout нет. [Contract](FINANCE_A_ACCOUNTS_OPENING.md).

## 2026-12-30 — Local Finance estimator boundary

POST /finance/estimate проверяет Auth subject/session, native_session_active, active DB tenant/membership и platform exclusion. Leader/company_admin/accounting/accountant разрешены, HR/employee/manager/department_head/platform/unknown запрещены. Tenant header проверяется membership; body только amount/currency1024 bytes/3s. No-store, metadata audit fail-closed с server trace без amount/body. После CBU повторная Auth/session/tenant/role проверка. Alias accountant получает только finance; иных grants/RLS/migration нет.

CBU: fixed HTTPS host/currency/date, redirect:error,8s fetch/body timeout,32KiB bound, JSON/currency/rate/nominal/effective-date validation. Asia/Tashkent date. Date-specific response подтверждает prior effective rate; future deny. Не сертификация historical accounting/revaluation. Public evidence cache60s/max8 без private amount/tenant/result, failed-rate/Google fallback нет. Latest — observed within60s, effective date/fetched_at отдельно.

Finance UI: decimal/five currencies/exact UZS/source/rate/nominal/effective/as-of/fetched; UZS без CBU. UZ/EN/RU/JA/mobile/light/dark, explicit estimate. Reset token/user/tenant/role; input/hidden/offline clear, abort/generation guard. Через15s visible result очищается и reauthorize/recalculate, client timeout12s; error не0. Не immediate push revoke.

[STATUS](STATUS.md). Local integration only, no publication.

## 2026-12-30 — LP и ролевые рабочие столы — реальный локальный frontend

Public LP demo использует только synthetic local data без private Auth/report API. Native рабочие столы используют существующие scoped API через useDashboard/useScopedData; фильтр frontend не заменяет server ACL. Platform admin использует metadata API; unknown/platform role не загружает native dashboard. Изоляция token/user/tenant/role и error/empty сохранены. Finance/planned KPI не выдумываются. Frontend граница выпущена; runtime evidence в STATUS.

[STATUS](STATUS.md).

## 2026-12-30 — G1 follow-up — локальный JIT/MFA интерфейс и проверка ownership

20261230025626_ownership_review.sql и GET/POST /ownership/review: активный native leader/company_admin и свежая MFA. Service-only RPC проверяет живую сессию, компанию, автора и активного native получателя. Только document/task/Inbox с owner_id NULL и deleted_at NULL; один ресурс, явный владелец и confirmed=true. UUID keyset:50 записей плюс next sentinel; label/ID/отдел/дата без body. Row lock и409 защищают от повторной передачи. Существующий owner/ACL/отдел не меняется; row_version документа/задачи растёт. Назначение и private metadata-only append-only аудит атомарны; сбой аудита откатывает owner/version. Нет догадок по metadata/exporter/assignee.

Смена token/user/tenant/role пересоздаёт security UI, отменяет запросы и очищает private state. JIT projection видна максимум15 секунд или до expiry; blur/offline/visibility/hide также очищают её, поздний read/enrollment не возвращает секрет. Каждое открытие заново проверяется и аудируется. Это не мгновенное push-удаление после удалённого revoke: уже показанный результат может оставаться до15 секунд. Нет localStorage/query persistence; HTTP no-store и5s fetch abort.

[STATUS](STATUS.md) · [JIT contract](JIT_SUPPORT_ACCESS.md). Local only; no remote rollout.

> 2026-12-29 G1-07 local contract: Новые DB audit содержат metadata вместо полных before/after snapshot; аудит append-only, service UPDATE/DELETE/TRUNCATE отозваны. Application actor берётся только из проверенного Auth context. Для DB service change человек не выводится из owner: unattributed/database. Trace — серверный UUID, path — шаблон маршрута; X-User-Id/X-Trace-Id не являются источником actor/trace, raw IP/user-agent не сохраняются. Отказанный запрос сохраняет проверенный Auth subject, но не неразрешённый tenant header как canonical scope. Новые AI logs не содержат input/output/context/tool content или raw provider errors; metadata ограничены allowlist. Resolved Supabase errors считаются ошибками записи аудита. HR/document/task reads, document search/polish/export и resource mutation intent audit работают fail-closed. Записываются member mutation attempt, разрешённые role/password intent и MFA-authorized platform write; при audit outage возвращается 503 до role/password side effect. Обычные request/outcome logs best-effort и не заявляют rollback уже завершённой операции. Существующий atomic private JIT read+audit сохранён. KPI sources/availability and remaining boundaries: [AUDIT_KPI_CONTRACT](AUDIT_KPI_CONTRACT.md). No remote deployment.

## 2026-12-29 — G1-06 local Realtime boundary

Raw business tables закрыты browser/publication. Browser получает только Auth и coalesced realtime_invalidations с recipient/session RLS; business payload переавторизуется API snapshot. Inbox ACL/current task/document/HR notification scope/native session обязательны. Poll 15s/access timeout 5s/reconnect snapshot/token-tenant-scope cache isolation. Source RLS сохранён, production rollout не выполнен. [Контракт](REALTIME_ACCESS.md).


## 2026-12-29 — Explicit service_role grants active backend (local)

Добавочные grants только для операций текущего кода, не default/all-table права. Browser/private JIT/RLS не изменены; templates управляются migration, local fixtures через postgres. Legacy Telegram/sales_bots и RPC-only tables не получают direct grants. Прежние service_role права не отозваны.

| Table | Added service_role operations | Code |
|---|---|---|
| doc_templates | SELECT | server/index.ts: doc-templates, docs/generate |
| subscriptions | SELECT | services/usage-tracking.ts, services/hr-candidate/quota.ts |
| usage_tracking | SELECT | services/usage-tracking.ts |
| ai_usage_logs | INSERT | server/index.ts: insertAiUsageLog |
| ai_feedback | INSERT | server/index.ts: ai/feedback |
| contact_requests | SELECT, INSERT, UPDATE | server/index.ts: contact, onboarding, admin contacts/health |
| knowledge_base | SELECT, INSERT, UPDATE, DELETE | server/index.ts: global admin KB; services/knowledge-base.ts |

Migration: `20261229114419_restore_active_backend_service_grants.sql`. PostgreSQL grant regression: `supabase/tests/database/active_backend_service_grants.test.sql` (38 checks). Runtime evidence: [STATUS](STATUS.md).


## 2026-12-29 — G1-04 локальная граница безопасности

Platform membership не даёт tenant business authority; смешанные active platform/native identity исключены из business API и Realtime data. Platform использует metadata allowlist и permission admin. JIT — отдельный read RPC: один tenant/resource/fields, независимое одобрение tenant owner, AAL2/recent TOTP, исходная Auth session, TTL до 30 минут, revoke/current-role проверки. Projection и audit атомарны под grant row lock. Private grant/event таблицы закрыты прямым browser/service clients. Admin AI/risk и tenant KB не обходят разделение. [Контракт и локальные ограничения](JIT_SUPPORT_ACCESS.md); runtime/production acceptance ещё не выполнен.


## 2026-12-29 — G1-02/G1-03 — локальные права HR и ресурсов

Разрешены только локальные исправления, тесты и документация; push/deploy не разрешены. Ранее tenant membership открывал чужие конфиденциальные профили и все ресурсы tenant. Новые resource-access policy и resource-authorization middleware проверяют реальные active DB membership/role/department; глобальный platform context не даёт прав. HR/leader/company_admin и сам сотрудник читают полный профиль; руководитель отдела получает только рабочие поля своего отдела без salary/passport/IDs/contact/notes/emergency. Остальные employee/accounting видят только себя. Запись профиля — HR/owner, без self и protected leadership/platform targets; department меняет только leader/company_admin.

Task: owner/tenant owner управляют, department manager — своим отделом; assignee только read/status/acknowledge. Проверяются active same-tenant assignee и серверные имя/отдел. Document: owner/tenant owner управляют; department manager управляет только явно department-visible документом; assigned/shared/department reader — read/export. List/detail/search/export/polish/update/delete и task/document dashboard/analytics фильтруются внутри DB query. ACL меняет owner/tenant owner; metadata.owner — только label. Подмена owner/ACL/binary metadata запрещена; recipient grants ограничены delegation. HR/accounting не получают tenant-wide task/doc доступ автоматически.

Миграция 20261229000000_resource_ownership_authorization.sql добавляет task owner_id/department/row_version и document owner_id/department/assignee_id/shared_with/visibility. Legacy owner остаётся NULL: doc_generated.user_id меняется при export и не доказывает автора. Нет guessed backfill; legacy документы требуют owner review. Restrictive task SELECT RLS проверяет owner/assignee/department manager; browser HR/doc/chunk/generated grants закрыты, service access сохранён. Trigger атомарно синхронизирует profile department и canonical membership. Task due_date/dueDate согласованы; прежний member-management slice сохранён.

Остаются real Supabase replay, 21-case pgTAP/Auth acceptance (Docker daemon недоступен), PostgREST embedded search/browser acceptance и legacy owner review. G1-04 JIT, оставшиеся G1-06 Inbox/reconnect/revoke/payload, G1-07 audit/redaction и real KPI — отдельно. Rollout: migration до backend, backup и разрешение владельца; remote schema/secrets/env не изменены. Далее восстановить local Supabase и integration acceptance, иначе G1-04 design.


## 2026-12-29 — G1-01/G1-05: локальное усиление прав

Владелец разрешил только локальные исправления G1-01/G1-05, тесты и документацию. Ранее reset не проверял tenant целевого пользователя, HR мог назначить leader. member-management.ts проверяет реальное активное назначение вызывающего в tenant; глобальный super-admin context прав не даёт. HR управляет только employee; leader/company_admin — HR/accounting/accountant/department_head/manager/employee. Self, owner/platform/unknown роли и blocked/terminated цели запрещены. Role update использует CAS проверенных role/status, конфликт возвращает 409. Создание/invite ограничены той же матрицей до вызова Auth.

Оба reset режима link/set требуют membership и права управления целью. Любое назначение в другом tenant, даже blocked, запрещает изменение глобальных credentials. Redirect берётся из server APP_URL, не Origin запроса. Set требует строку минимум 12 символов; raw DB/Auth ошибки скрыты. Секреты и личные данные не записаны.

Остаются G1-02/03 HR/document/task object/field scope, G1-04 JIT/platform, G1-06 Realtime и G1-07 actor/redaction/privileged audit. Далее — acceptance матрица G1-02/03. Реальная non-production Auth/DB integration, transactional policy для параллельных membership/grant/revocation и credential операций, rollout — отдельные работы. R-029 Partial только для локального slice; JIT/permission capability не завершена.


## 2026-12-28 — Направление продукта и design gates

AI-native Business OS и Digital Workplace для SMB с 50–200 сотрудниками. Ежедневная работа — в собственных role-based рабочих пространствах. Telegram: бот, канал, группа, webhook, API и connector полностью исключены из цели; функции заменят внутренние Messenger, Inbox, уведомления, AI Concierge, Tasks, Approvals, Docs и Reports. Другие согласованные data connectors возможны.

Super Admin полностью управляет платформой; конфиденциальные данные арендатора доступны только по одобренному, аудируемому, ограниченному по времени и области JIT grant с MFA (по умолчанию read-only). Sub Admin имеет делегированные, не равные права. Owner — своя компания; HR — разрешённые employee/case; Accountant — финансы/payroll; Head — своё подразделение; Employee — свои/назначенные/доступные записи; опционально Sales/Auditor и AI с правами актора. Default-deny на уровне action/object/field/tenant в API/DB/storage/realtime.

Finance A: проверенные внутренние финансы, поступления/расходы, счета, дебиторка/кредиторка, бюджет, сверка и интеграция с бухгалтерией. Finance B: ERP ledger, payroll, налоги по юрисдикции. SaaS billing отдельно. Только проверенные KPI; неизвестное — not_available. AI COO/CFO предлагают действия по доказательствам; чувствительные действия — с одобрением человека.

[BUSINESS_OS_DESIGN.md](../BUSINESS_OS_DESIGN.md) · [ADR-001](../adr/ADR-001-native-workplace.md) · [ADR-002](../adr/ADR-002-privileged-access.md) · [ADR-003](../adr/ADR-003-finance-erp.md)

Current React/Vite + Hono/Deno + Supabase Auth/Postgres/Realtime/private Storage + Netlify remain. Modular monolith. Current architecture and remaining legacy handlers below are inventory, not target authorization or a mandate to activate Telegram. Detailed API/data/event/permissions/test contracts require separate approval. No stack migration.

> Архитектура проекта, паттерны проектирования и правила unit-тестирования
> Версия: 1.3 | Обновлено: 2026-08-21
>
> Текущий runtime-статус находится в [STATUS.md](STATUS.md). `hr-candidate` partial: bounded adapters, local PDF/DOCX и private sanitized-text in-memory seam, request policy, PostgreSQL quota/finally-release, multipart, tenant/request-scoped server provider/accounting composition, injectable provider-stage orchestration, 30s-deadline application execution, typed `AI_UNAVAILABLE` и deterministic merge/scoring/report real. Live smoke и full HTTP wiring не production-ready.

---

## 1. ОБЩАЯ АРХИТЕКТУРА

```
┌─────────────────────────────────────────────────────────────┐
│                     PRESENTATION                            │
│   React Pages + Telegram Handlers + Hono Route handlers     │
├─────────────────────────────────────────────────────────────┤
│                     APPLICATION                             │
│   React Hooks (ViewModel) + Use Cases + Orchestrators       │
├─────────────────────────────────────────────────────────────┤
│                       DOMAIN                                │
│   Entities · Value Objects · Domain Services · Interfaces   │
├─────────────────────────────────────────────────────────────┤
│                   INFRASTRUCTURE                            │
│   API calls · Supabase · External APIs · Cache              │
└─────────────────────────────────────────────────────────────┘
```

**Правило:** Каждый слой может импортировать только себя или нижестоящий слой. Нижний слой не знает о верхнем.

### 1.1 Граница delivery и environments

- Активный hosting path — только `GitHub -> Netlify`; Vercel не используется как runtime, preview или deployment platform.
- Контекст Netlify `production` подключается только к production-проекту Supabase.
- Контексты `deploy-preview`, `branch-deploy` и `dev` подключаются к отдельному staging-проекту Supabase; production project ref, keys, secrets и реальные данные запрещены.
- В Supabase Free нет Branching, поэтому staging — отдельный project. Схема синхронизируется только versioned migrations, а тестовые данные создаются synthetic seed.
- Build guard `validate:deploy-env` fail-closed останавливает сборку при несовпадении context/project. CSP генерируется во время build из выбранного project ref.

### 1.2 Private binary boundary AI Документолога

- PDF/DOCX генерируются только внутри `bright-api`; browser не создаёт binary и не выполняет direct Supabase Storage CRUD.
- Binary хранятся в private `generated-documents` по immutable path `<tenant>/<user>/documents/<document-id>/document-<storage-version>.<pdf|docx>`. `storage_path` CAS сериализует parallel exports; publish получает 5-minute provisional lease и pin `download_expires_at` на 65 секунд после URL signing. `documents.row_version` — CAS boundary для edit/export/delete; прежний object удаляется только после commit новой metadata/document. Legacy paths читаются, restrictive policy блокирует direct browser access.
- `bright-api` проверяет active tenant membership. Generate готовит binary с O(n) PDF wrapping до публикации document DB row. Download выдаётся через 60-second signed URL; export регенерирует editable content, delete и compensation выполняются DB-first и затем cleanup private object.
- Pinned Noto Sans JP OTF проверяется SHA-256, покрывает 4 языка, полностью embedded в PDF, как obfuscated `.odttf` в DOCX и cached в private `document-assets`.

### 1.3 Граница polishing AI Документолога

- Browser отправляет current editable draft и инструкцию user через tenant-scoped `POST /docs/:id/polish`; `bright-api` сначала проверяет принадлежность document активному tenant.
- Model output автоматически в DB не сохраняется. Frontend применяет его только как preview edit textarea, а существующий optimistic document update выполняется лишь после нажатия **Сохранить**. Если draft revision изменился во время request, поздний AI result не применяется; modal ограничен коротким viewport и использует internal scroll.
- System prompt отделяет document title/content как untrusted data. Tenant scope, полный prompt и effective output-token budget входят в SHA-256 cache key; общий document chat использует 2,000-token default, а polishing явно запрашивает 8,000.
- Raw document, output и instruction text не пишутся в observability storage; interaction log хранит только длину instruction. Provider tokens/cost учитываются до output validation. Authoritative polishing plan-quota check+increment выполняется одним atomic PostgreSQL statement в service-role-only `reserve_ai_request`; reservation возвращается, если provider call не завершился. Safety, DB-backed minute rate limit, four-locale standard error envelope и bounded timeout, покрывающий fetch и полный response-body parsing, применяются на provider boundary.

---

## 2. АРХИТЕКТУРА ФРОНТЕНДА

### 2.1 Feature Slice + Clean Architecture

В каждой фиче должно быть 4 слоя:

```
features/
  {domain}/
    types.ts              # Domain: Entity + Value Object + Interface
    api/                  # Infrastructure: Общение с сервером
      {domain}Api.ts
    hooks/                # Application: ViewModel
      use{Domain}.ts
    components/           # Presentation: Чистые UI-блоки
      {Domain}Card.tsx
      {Domain}Form.tsx
    pages/                # Presentation: Thin routing shell
      {Domain}Page.tsx
    __tests__/
      {domain}Api.test.ts
      use{Domain}.test.ts
      {Domain}Card.test.tsx
```

### 2.2 Ответственности слоёв

#### `types.ts` — Domain-слой
```typescript
// ✅ Правильно: полная сущность + value objects
export type TaskStatus = 'todo' | 'in_progress' | 'review' | 'done';
export type Task = {
  id: string;
  title: string;
  status: TaskStatus;
  dueDate: string | null;
};
export type CreateTaskInput = Omit<Task, 'id'>;

// ❌ Неправильно: пустой placeholder
export type Task = { id: string };
```

#### `api/` — Infrastructure-слой
```typescript
// ✅ Правильно: типизировано, no 'any'
export async function createTask(tenantId: string, input: CreateTaskInput): Promise<Task>

// ❌ Неправильно: использование any
export async function createTask(tenantId: string, task: any)
```

#### `hooks/` — Application-слой
```typescript
// ✅ Правильно: всё состояние + логика в хуке
export function useTasks(tenantId: string) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  return { tasks, loading, error, create, remove };
}
```

#### `pages/` — Presentation-слой
```typescript
// ✅ Правильно: только hook + render
export function TasksPage({ tenant }: { tenant: TenantAssignment }) {
  const { tasks, loading, error, create } = useTasks(tenant.id);
  if (loading) return <Spinner />;
  return <TaskBoard tasks={tasks} onCreate={create} />;
}
```

---

## 3. АРХИТЕКТУРА БЭКЕНДА (Hono + Deno)

### 3.1 Структура папок

```
supabase/functions/server/
  domain/types.ts
  application/
    services/
      llm-router.ts
      knowledge-base.ts
      hr-candidate/        ← PARTIAL; adapters/request/quota/multipart/orchestrator real, semantic LLM stub
        index.ts
        types.ts
        candidate-scorer.ts
        github-analyzer.ts
        cv-parser.ts
  infrastructure/
    repositories/
      task-repository.ts
  presentation/
    routes/
      hr-candidate.ts
      tasks.ts
    middleware/
      auth.ts
      tenant.ts
  index.ts
```

### 3.2 Route Handler — принцип тонкого слоя

```typescript
// ✅ Правильно: handler только HTTP, логика в сервисе
router.post("/tasks", authMiddleware, tenantMiddleware, async (c) => {
  const body = await c.req.json();
  const task = await createTaskUseCase(c.var.tenantId, body);
  return c.json({ data: task });
});
```

---

## 4. ПАТТЕРНЫ ПРОЕКТИРОВАНИЯ

### 4.1 Repository Pattern
```typescript
export interface ITaskRepository {
  findAll(tenantId: string): Promise<Task[]>;
  create(tenantId: string, input: CreateTaskInput): Promise<Task>;
}
```

### 4.2 Strategy Pattern — LLM Router
```typescript
// simple → Haiku, document → Sonnet, analysis → Sonnet
const complexity = classifyComplexity(message);
const model = selectModel(complexity);
```

### 4.3 Observer Pattern — Realtime
```typescript
supabase.channel('tasks').on('postgres_changes', ...).subscribe();
```

### 4.4 Facade Pattern — apiClient
```typescript
apiRequest<Task[]>("/tasks", { tenantId });
```

---

## 5. UNIT-ТЕСТИРОВАНИЕ

### 5.1 Стек
| Слой | Технология |
|---|---|
| Frontend | Vitest + @testing-library/react + @testing-library/jest-dom |
| Backend (Deno) | Встроенный test runner Deno |

### 5.2 Расположение тестовых файлов
```
features/tasks/__tests__/
  tasksApi.test.ts
  useTasks.test.ts
  TaskCard.test.tsx
```

### 5.3 Цели покрытия
| Слой | Цель |
|---|---|
| Domain | 100% |
| Application | 80%+ |
| Infrastructure | 70%+ |
| Presentation | 60%+ |

### 5.4 Что НЕ тестировать
- **Внутренняя логика Supabase client** — ответственность Supabase
- **CSS/стили** — только интерактивность
- **Внутренние компоненты сторонних библиотек** — Radix UI, React Router

---

## 6. СОГЛАШЕНИЯ ОБ ИМЕНОВАНИИ

| Элемент | Паттерн | Пример |
|---|---|---|
| Feature hook | `use{Domain}` | `useTasks` |
| Repository class | `{Domain}ApiRepository` | `TaskApiRepository` |
| Use case fn | `{verb}{Domain}UseCase` | `createTaskUseCase` |
| Domain type | PascalCase | `Task`, `TaskStatus` |
| Test file | `{subject}.test.ts(x)` | `tasksApi.test.ts` |

---

## 7. АНТИ-ПАТТЕРНЫ (НЕ ДЕЛАЙТЕ)

| Анти-паттерн | Вместо |
|---|---|
| Параметры `task: any` | Типизированный интерфейс `CreateTaskInput` |
| Страницы с 500+ строками | Перенести логику в хуки, UI в компоненты |
| 50+ строк бизнес-логики в route handler | Service / use case |
| Фича без тестов | Папка `__tests__/` + минимум 3 теста |

---

*ARCHITECTURE.md — AI Business Concierge v1.0 · 2026-05-05*
*HR Candidate — target modular pattern: bounded adapter/request/quota-lifecycle/multipart/orchestrator/30s-deadline application, private in-memory CV seam, minimized prompt/injectable provider-stage/strict output, server key/accounting composition, typed `AI_UNAVAILABLE` и deterministic merge boundaries real; live smoke/full HTTP wiring остаётся partial scaffold.*
