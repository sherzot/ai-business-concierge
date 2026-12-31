# FA-01 — scope Finance A и проект учётной политики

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

> 2026-12-30 · FA-05 local v0.6: Владелец утвердил AB-D05…08 и local implementation/test/docs счетов/UZS opening; push/deploy запрещены. Baseline main@ae77c35; раньше4/8 решений и только deployed estimator. Теперь AB-D01…08 owner-approved8/8, local coding разрешён. Все20 FA-01/реальная дата/source/reviewer/go-live этим не утверждены. R-026 **Partial — local accounts/UZS openings; deployed read-only estimator**. Далее owner review local Accounts/двухличного approval. Pilot cutover/source/checker/professional review, linked correction/reversal, backup/restore/fresh full replay — real-data gates. Foreign historical FX/rounding/import/simulator/transactions/ledger/payroll отдельно. Recorded production46 migrations/bright-api81 не менялись/не перепроверялись. До отдельного push/deploy instruction только local. [Contract](FINANCE_A_ACCOUNTS_OPENING.md).

> Current v0.13 / 2026-12-30: CBU/Finance UI опубликованы: bright-api81, PR19; backend285/frontend251; production46 role/Auth/browser +14 artifact +16 visual checks PASS. Только read-only estimator; posting/import/ledger впереди. R-026 **Partial — deployed read-only estimator**. Finance A полностью не завершён. Bank import, simulator, ledger/posting, хранение реальных финансовых записей, historical recognition, rounding и closing требуют отдельного scope. Повторная авторизация через15s не означает мгновенный push revoke. Следующий шаг: review production Finance владельцем; затем acceptance и policy/audit/permission contract для accounts/write/approval. Для текущего релиза дополнительных разрешений не требуется; для следующего write scope требуется. [STATUS](STATUS.md). Owner-authorized production release supersedes earlier local-only publication restrictions for this estimator release; earlier policy entries remain historical.

> Historical v0.12 / 2026-12-30: Finance UI: decimal/five currencies/exact UZS/source/rate/nominal/effective/as-of/fetched; UZS без CBU. UZ/EN/RU/JA/mobile/light/dark, explicit estimate. Reset token/user/tenant/role; input/hidden/offline clear, abort/generation guard. Через15s visible result очищается и reauthorize/recalculate, client timeout12s; error не0. Не immediate push revoke. Независимый local SQL cleanup finance-ui Auth/tenants/memberships/docs/tasks/notifications/hints —0; immutable audit сохранён.15 owner paths hash-preserved. Remote DB/Auth/env/secrets не менялись. Bank import/simulator/ledger/posting/historical recognition/rounding/closing/real financial storage вне scope. R-026 Partial — local integrated estimator. Далее owner review local Finance, acceptance следующего accounts/write/approval scope. Publication требует отдельного разрешения. Earlier no-wiring/no-code records are historical for this authorized local estimator scope.


> Current v0.5 / 2026-12-30: Owner утвердил планирование estimator первым, simulator — позже. Утверждён порядок, не implementation и не Google/CBU provider. UZS base/accounting/report, original currency и UZS/USD/EUR/JPY/RUB сохраняются. FX source/date/review открыты;18 Open +2 Partial/0 closed. Earlier delivery-order statements are historical; this update supersedes them.


> Current update v0.4 / 2026-12-30: Owner утвердил original-currency операции, UZS base/accounting и общий report. UZS/USD/EUR/JPY/RUB сохранены. FX source/rate/date/revaluation/rounding открыты; D-02 partial,18 Open +2 Partial/0 closed. Google estimator и what-if simulator — предложения, не approval implementation/provider. Source/as_of/stale обязательны в предложении, сценарии не меняют posted/approved reports. Google accuracy/usage restrictions требуют review commercial rights/API/currency coverage. Earlier v0.3 base/report-pending statements below are historical; this update supersedes them.


2026-12-30 · FA-01 v0.12 · **Draft — ожидает review/утверждения владельца и бухгалтера**. Это локализованное резюме для review; полный текст — [узбекский оригинал](../FINANCE_A_POLICY.md). 14 решений Open; D-01…D-05 Partially approved, D-06 Deferred, полностью закрытых0. D-01: Узбекистан/service-sector MChJ, framework/reviewer pending. D-02: UZS/USD/EUR/JPY/RUB; base/report и FX правила не выбраны. Прежние принятые target-ограничения сохраняются. Разрешено только документирование; код, реальный импорт, config/secret, push/deploy не разрешены.

## Scope

Finance A: счета кассы/банка и утверждённые начальные остатки; приход/расход/перевод/refund; контрагенты/категории/отделы/private evidence; invoices, AR/AP, частичная оплата/credit/refund/aging; независимое approval, idempotent posting, reversal/correction, period lock; reconciliation и выбранный accounting connector; budget–actual/forecast; отчёты с ACL и responsive UX на4 языках. Счета и контролируемые операции — возможный ранний partial slice; manual/CSV не завершает R-026 и не заменяет connector acceptance.

Вне scope: ERP B GL/chart of accounts/trial balance/statutory statements, payroll/payslips, расчёт/подача налогов страны, реальные банковские переводы и autonomous AI payments. HR salary автоматически не импортируется. SaaS subscriptions/payments не являются tenant revenue. Stack и JIT scope не меняются. R-026 остаётся Planned; документ не создаёт financial data source.

## Policy contract

Один authoritative source на факт с явным origin и без duplicate effect. Currency-aware fixed precision, без binary float; scale/rounding/FX не выбраны. Cash receipt отличается от revenue; loan/capital/transfer не автоматически sales revenue. Раздельные effective/recognition/provider/recorded даты и cutoff. Остаток = opening + posted inflows − outflows; bank balance — evidence для reconciliation, не новый приход. Approval связан с версией и независим, где требуется; не доказывает банковский settlement. Posting/balance effect/verified actor/audit атомарны; запрещены half-transfer и double posting при retry. Posted запись исправляется linked correction/reversal; закрытый период/approved snapshot не меняются молча. AR/AP obligation, allocation и cash разделены. Source/basis/currency/period/version/as_of/completeness/last_sync обязательны; zero/missing/stale/estimated/verified различаются. Attachment/export под ACL, без широких confidential Realtime payload и постоянного platform finance доступа. AI только draft в scope актёра. Retention и finance JIT — отдельные решения; historical purge не разрешён.

## Decisions — 18 Open, 2 Partially approved

| ID | Необходимое решение | Review / утверждение | Status |
|---|---|---|---|
| FA01-D-01 | Узбекистан, один service-sector MChJ для первого pilot; accounting framework и professional reviewer ещё Open | Owner + бухгалтер | Partially approved |
| FA01-D-02 | Выбраны UZS, USD, EUR, JPY (японская иена), RUB (российский рубль); base/report, account mapping, FX source/time/conversion ещё pending | Owner + бухгалтер | Partially approved |
| FA01-D-03 | Accrual + separate cash-flow: owner approved; detailed recognition/classification/accountant review pending | Бухгалтер + owner | Partially approved |
| FA01-D-04 | Calendar year Jan1–Dec31; monthly periods; Asia/Tashkent owner-approved; cutoff/recognition/late-import review pending | Бухгалтер + owner | Partially approved |
| FA01-D-05 | Platform primary financial register; bank statements reconciliation evidence: owner-approved. Object mapping/sync/conflict reviewer pending | Owner + бухгалтер | Partially approved |
| FA01-D-06 | Bank/provider/import integration deferred by owner; no format/provider selected | Owner + бухгалтер; technical feasibility | Deferred |
| FA01-D-07 | Opening cutover/date/evidence, historical overlap и разницы | Бухгалтер + owner | Open |
| FA01-D-08 | Accounts/categories/cost centers/departments, counterparty/evidence minimum, tax/fee classification граница | Бухгалтер + owner | Open |
| FA01-D-09 | Currency scale, стадия rounding, FX precision и residual differences | Бухгалтер; technical review | Open |
| FA01-D-10 | Prepare/approve/post/close/reopen/export права, limits/delegation, independent checker в малой команде | Owner + бухгалтер | Open |
| FA01-D-11 | Fresh MFA actions, session/revoke/recovery и соответствие G1 | Owner + security; бухгалтер review | Open |
| FA01-D-12 | Close/reopen/backdate/adjustment/reversal права, evidence и влияние на период | Бухгалтер + owner | Open |
| FA01-D-13 | AR/AP due dates, aging buckets/as-of, partial/overpayment, credit/refund/currency | Бухгалтер + owner | Open |
| FA01-D-14 | Budget owner/dimensions, actual basis/FX/period и forecast assumptions/version/uncertainty | Owner + бухгалтер | Open |
| FA01-D-15 | Cash/revenue/cost/gross/operating/net определения, snapshot/correction/export status | Бухгалтер + owner | Open |
| FA01-D-16 | Field/attachment/export privacy, department scope, residency/storage и профессиональный review | Owner + бухгалтер; специалист | Open |
| FA01-D-17 | Audit/evidence retention и основания, deletion/legal hold, read/export и actor/outcome | Owner + бухгалтер + security/специалист | Open |
| FA01-D-18 | Нужен ли finance JIT: resource/field/read scope, independent approver, TTL/emergency review | Owner + security; бухгалтер review | Open |
| FA01-D-19 | Import dedup scope, matching/tolerance, ambiguity review/replay/errors | Бухгалтер + owner; technical review | Open |
| FA01-D-20 | Pilot scope/dataset/expected totals, data owner, restore evidence, sign-off и отдельный go-live | Owner + бухгалтер; engineering/security evidence | Open |

## D-01 owner record / v0.2 history

Owner record FA01-D-01/owner-01,2026-12-30, draft v0.2: прямой ответ в чате утвердил Узбекистан и сервисное MChJ, одно юрлицо для первого pilot. Название компании, accounting framework, professional reviewer, tax regime, currency, recognition basis и cutover date не выбраны. Цель — ограниченный pilot с проверяемыми бухгалтером примерами. v0.1:20 Open; v0.2 фиксирует только частичный owner выбор. D-01 не закрыт полностью, implementation/go-live не разрешены. D-02 для review: A base/account/report только UZS; B UZS base/report и явно нужные foreign-currency accounts; C широкий multi-currency. A — лишь предложение, если нет реальных валютных операций. Currency/FX source/time/conversion/rounding не утверждены; FX N/A для UZS-only тоже нужно записать.

## D-02 owner record / v0.3

Record FA01-D-02/owner-01,2026-12-30, draft v0.3: owner выбрал UZS/USD/EUR/JPY/RUB; JPY/RUB — нормализованные названия yen/ruble. Утверждены список поддерживаемых валют и multi-currency требование; реальные accounts/transactions не подтверждены. Base/accounting/report currency, account mapping, FX source/rate type/date/conversion/revaluation, D-09 precision/rounding открыты. Только предложение: UZS base/report с сохранением foreign original amount и отдельным UZS equivalent с rate evidence. Валюты без курса не суммировать. Далее подтверждение owner UZS base/report, затем FX/accountant review. D-02 partial, полностью закрытых0; implementation/import/push/deploy не разрешены.

## Sign-off

На каждый D-ID нужны ответ, rationale/alternative, scope, effective date/version, зависимости/fixture ID и датированные approval references owner и нужного бухгалтера/reviewer. Ниже записан только owner выбор страны/типа компании; реквизиты, framework и professional approval references не заданы. N/A требует причины и утверждения. Молчание/рекомендация не approval. Draft готов к review; policy gate открыт до согласования всех20 решений. Policy/scope approval не разрешает coding/deploy. Изменения политики версионируются, posted history не переписывается.

## Acceptance scenarios

План synthetic accountant acceptance FA01-T-01…T-10: internal transfer; loan/capital; invoice/partial/credit/refund; duplicate origins; opening/import overlap; FX/rounding или explicit unsupported currency; late import/close/reversal; concurrent posting/retry/audit outage; self-approval/foreign tenant/revoked role/platform deny; missing/stale/zero/forecast. Суммы/даты/валюты/expected totals после решений. Выполненные тесты или числовые accounting результаты не заявлены.

## Handoff

Далее D-02 base/report currency и FX rules; D-01 framework/reviewer остаются открытыми, затем D-03…D-20. Далее отдельный scope FA-02 permission/maker-checker, FA-03 model/API, FA-04 atomic posting/audit; FA-05…FA-12 — accounts, transactions, AR/AP, reconciliation/connector, budgets/periods, reports, role UX, acceptance/rollout. UI/tests вместе с каждым slice. G1 recovery/retention/actor-audit зависимости сохраняются. Только docs/link/ID/synchronization checks; app build/tests, remote verification, code/schema/config, push/deploy не выполнялись.

[STATUS](STATUS.md) · [PLAN](PLAN.md) · [REQUIREMENTS](REQUIREMENTS.md) · [ADR-003](../adr/ADR-003-finance-erp.md)

## D-02 owner-02 / v0.4

Owner утвердил original-currency операции, UZS base/accounting и общий report. UZS/USD/EUR/JPY/RUB сохранены. FX source/rate/date/revaluation/rounding открыты; D-02 partial,18 Open +2 Partial/0 closed. Google estimator и what-if simulator — предложения, не approval implementation/provider. Source/as_of/stale обязательны в предложении, сценарии не меняют posted/approved reports. Google accuracy/usage restrictions требуют review commercial rights/API/currency coverage.

Source review: [Google Finance disclaimer](https://www.google.com/googlefinance/disclaimer/), [GOOGLEFINANCE usage restrictions](https://support.google.com/docs/answer/3093281?hl=en). No rates fetched or stored; no integration implemented.

## D-02 owner-03 / v0.5

Owner утвердил планирование estimator первым, simulator — позже. Утверждён порядок, не implementation и не Google/CBU provider. UZS base/accounting/report, original currency и UZS/USD/EUR/JPY/RUB сохраняются. FX source/date/review открыты;18 Open +2 Partial/0 closed.

Предложение для review: официальный CBU API; для booked UZS курс на согласованную бухгалтером effective operation/recognition дату, для estimator последний опубликованный действующий курс. Rate date/nominal/source/fetched_at раздельны. Нет данных — unavailable/stale, без ложного real-time/тихого Google fallback. Реальный банковский курс/комиссия — отдельное evidence. Provider/date ещё не утверждены.

Reference: [CBU official API documentation](https://cbu.uz/uz/arkhiv-kursov-valyut/veb-masteram/). Documentation reviewed; no rate feed integration, historical accounting validation or currency-coverage acceptance executed.

## D-02 owner-04 / v0.6

Owner явно выбрал CBU для accounting и estimator. UZS base/accounting/report, UZS/USD/EUR/JPY/RUB, estimator сначала/simulator позже сохранены. Provider утверждён; effective-date/timezone, missing-day/outage, rate type, revaluation и D-09 rounding открыты. D-02 partial,18 Open +2 Partial/0 closed; R-026 Planned. Google не выбран, auto fallback нет.

Далее date policy: предложение — действующий на operation/recognition дату курс CBU для accounting с review бухгалтера; последний опубликованный сейчас действующий курс для estimator, future-effective не применять раньше. Requested date/CBU Date/fetched_at/Nominal раздельны. Предыдущий курс только при подтверждённом действии; non-publication не равна outage. Непроверенный historical rate блокирует posting, estimator stale/unavailable. Date/failure policy пока не утверждена.

[CBU effective Date and Nominal reference](https://cbu.uz/uz/arkhiv-kursov-valyut/veb-masteram/). Documentation review only; no rates imported, no API integration or accounting-rule certification.

## D-02 owner-05 / v0.7

Owner утвердил: booked UZS по курсу CBU, действующему на applicable accounting дату; estimator по последнему опубликованному сейчас действующему курсу; без новой публикации предыдущий курс только при подтверждённом действии; historical rate не проверен — posting block, estimator stale/unavailable. Posted значения не меняются молча по текущему курсу. CBU Date/requested date/fetched_at/nominal раздельны.

Mapping recognition даты по виду операции требует review бухгалтера; timezone/calendar D-04, revaluation и D-09 precision/rounding открыты. D-02 partial:18 Open +2 Partial/0 closed; D-01 framework/reviewer pending, R-026 Planned. Далее D-03 cash vs accrual. Предложение: accrual income/expense и отдельный cash-flow view, не две конкурирующие basis и пока не approval.

Approval reference: owner explicit current-chat confirmation of the proposed rate-date policy, recorded2026-12-30. This is policy scope approval, not code/import/deploy authorization.

## D-03 owner-01 / v0.8

Owner явно утвердил метод начисления (accrual) с отдельным cash-flow. Одна recognition basis и отдельный отчёт движения денег, без переключения cash/accrual для изменения прибыли. Доход/расход относится к периоду признания; поступления/платежи и AR/AP отдельно.

D-03 Partially approved: классификация advance/fee/refund/loan/capital, service recognition evidence/date и gross/operating/net ожидают бухгалтера. D-01/D-02 follow-up сохранены;17 Open +3 Partial/0 closed, R-026 Planned. D-04 предложение: год1 января–31 декабря, месячные периоды, квартальные/годовые агрегаты, Asia/Tashkent; start inclusive/end exclusive до00:00 следующего месяца. UTC system timestamp и local accounting date отдельно; late import не меняет closed period молча, close/reopen D-12.

Approval: explicit current-chat owner confirmation, recorded2026-12-30. No accounting framework, statutory compliance, detailed tax rule, implementation or publication approval inferred.

## D-04 owner-01 / v0.9

Owner выбрал календарный год1 января–31 декабря, месячные accounting периоды и Asia/Tashkent. Это scope периода/timezone, не утверждение statutory framework или подробных recognition/late-import правил.

D-04 partial: effective/recognition/cutoff mapping, late imports и close/reopen authority остаются на review бухгалтера/D-12. Exclusive boundary следующего месяца00:00 и UTC timestamp/local accounting date — предложения detailed design.16 Open +4 Partial/0 closed, R-026 Planned. Далее D-05 authority для account/transaction/invoice/settlement/balance, sync direction и conflict reviewer. Platform register/bank evidence/external accounting не должны повторно post одно событие.

Approval reference: owner explicit current-chat selection, recorded2026-12-30. No implementation, import, push or deploy authorization.

## D-05 owner-01 / v0.10

Owner утвердил нашу платформу основным финансовым регистром со сверкой банковских выписок. Approved platform записи — register authority; выписка — evidence реального bank movement и reconciliation. Нет тихой подмены регистра или duplicate posting.

D-05 partial: object/field mapping, import/sync direction, opening balances, settlement links и conflict reviewer authority ещё требуют выбора. Review queue/no silent overwrite — design proposal, approver не назначен автоматически.15 Open +5 Partial/0 closed; R-026 Planned. Далее D-06: bank/provider, реальный statement format, minimal read-only import. Предложение: CSV/XLSX upload если банк поддерживает; bank API/accounting connector позже отдельным scope. Format/provider не утверждены, R-026 integration acceptance не завершён.

Approval reference: explicit owner current-chat instruction, recorded2026-12-30. Scope/policy choice only; no code/import/commit/push/deploy authorization.

## Local development batch / v0.11

Owner запросил development по D-01…D-05, отложив сложность D-06 bank/import. Разрешён bounded local foundation coding; прежний no-code для этого scope исторический. Все20 решений не блокируют изолированный модуль, но posting/real-data/go-live требуют соответствующих закрытых вопросов. D-06 Deferred, D-01…D-05 Partial;14 Open+5 Partial+1 Deferred/0 closed. Bank reconciliation target сохранён.

VERIFIED: services/finance/foundation.ts — frozen pilot settings, currency/decimal-string validators, exact BigInt amount×rate/nominal estimate с source/effective-date/fetched_at/nominal и estimated status.128-character bound не rounding policy. Non-terminating decimal требует ROUNDING_POLICY_REQUIRED. Float/exponent, unknown currency, missing/wrong source, future rate, invalid date/rate/nominal отклоняются. Prior rate требует explicit caller applicability, не authorization/live CBU proof.

Нет HTTP/DB/Auth/Storage/Realtime/frontend wiring или CBU feed call; pure estimator на переданном synthetic/validated evidence. Pilot config не grant всем tenant. Posting/snapshot/revenue нет. Live estimator/UI/tenant API/CBU adapter — далее. R-026 Partial — local domain foundation, не acceptance финансового продукта. Recognition/rounding/applicability/freshness/privileged audit contract нужны.

Далее read-only estimator tenant/API permissions и CBU adapter applicability/freshness/error contract, затем Finance UI. Bank import/simulator/posting/real finance требуют отдельного scope. Push/deploy не разрешены.

VERIFIED local Deno2.1.14: targeted finance12/12; full CI backend list263/263; lint/fmt2 files PASS; full server/index.ts + bright-api/index.ts + finance typecheck0. CI workflow now includes finance tests/quality paths. No new remote CI/build/deploy/browser/DB/CBU acceptance; frontend unchanged. Synthetic rates only, not market quotations. Evidence: /tmp/ai-concierge-finance-foundation-20261230/{tests-final,backend-tests,lint-final,fmt-final,types-final}.log. Initial fetch-time review added impossible-date and millisecond regression coverage before final263/263.

## Local integrated estimator / v0.12

Owner разрешил CBU/local Finance UI/tenant-role tests/docs; push/deploy не разрешены. Baseline main@0ed7441, предыдущие FA-01/domain изменения сохранены. Ранее был только pure domain.

POST /finance/estimate проверяет Auth subject/session, native_session_active, active DB tenant/membership и platform exclusion. Leader/company_admin/accounting/accountant разрешены, HR/employee/manager/department_head/platform/unknown запрещены. Tenant header проверяется membership; body только amount/currency1024 bytes/3s. No-store, metadata audit fail-closed с server trace без amount/body. После CBU повторная Auth/session/tenant/role проверка. Alias accountant получает только finance; иных grants/RLS/migration нет.

CBU: fixed HTTPS host/currency/date, redirect:error,8s fetch/body timeout,32KiB bound, JSON/currency/rate/nominal/effective-date validation. Asia/Tashkent date. Date-specific response подтверждает prior effective rate; future deny. Не сертификация historical accounting/revaluation. Public evidence cache60s/max8 без private amount/tenant/result, failed-rate/Google fallback нет. Latest — observed within60s, effective date/fetched_at отдельно.

Finance UI: decimal/five currencies/exact UZS/source/rate/nominal/effective/as-of/fetched; UZS без CBU. UZ/EN/RU/JA/mobile/light/dark, explicit estimate. Reset token/user/tenant/role; input/hidden/offline clear, abort/generation guard. Через15s visible result очищается и reauthorize/recalculate, client timeout12s; error не0. Не immediate push revoke.

VERIFIED local: backend285/285 (263+6 CBU+16 HTTP), frontend42 files/251/251 (29 новых), full backend/frontend typecheck0, lint/fmt6 files. Vite6.4.3 index-DQpWZKqc.js/index-gPo5NzZX.css, security12 PASS, deploy-env14/14, production audit0 high/critical. Real local Auth/Edge/PostgreSQL/Chromium+public CBU:39 native checks/7 identities и6/6 platform checks/2 роли; всего relevant45 check для9 ролей.5 валют leader, foreign tenant deny, live revoke403/15s clear; audit/session unit.5 locale/theme/mobile variants16/16 PASS, errors/overflow0; dark input screenshot просмотрен. Не production smoke.

Независимый local SQL cleanup finance-ui Auth/tenants/memberships/docs/tasks/notifications/hints —0; immutable audit сохранён.15 owner paths hash-preserved. Remote DB/Auth/env/secrets не менялись. Bank import/simulator/ledger/posting/historical recognition/rounding/closing/real financial storage вне scope. R-026 Partial — local integrated estimator. Далее owner review local Finance, acceptance следующего accounts/write/approval scope. Publication требует отдельного разрешения.
