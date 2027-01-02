# AI Business Concierge – Требования

## 2027-01-02 JST — FA-10 — финансовые отчёты и KPI в production

Разрешённые push/deploy/smoke завершены. PR29 source f64effb16c85fc26624d3318e496e222ba42ce03 → first main0be9c467e89f9216d484b9e5c8e1768e0ed8776c; PR30 source b7f3ec7fe62d06e777e3f39248a8a12f5413717d → final application mainf20ea1301821f999040ec441b292fca6fbcd125e. Production54 migrations; bright-api89 ACTIVE, verify_jwt=false with verified app Auth, source SHA256 ef5141cd7e754ea2565f288e4c192d4007714cf6b34e02a4ef0ae75c07e5b29b. Netlify6b38ad2518de1ffa85c37b90 production ready/published2027-01-02T07:54:46.108Z,31s; commitf20ea1301821f999040ec441b292fca6fbcd125e.

Первый browser smoke выявил двойной /v1 в report client и404; API/public pass не выдавались за успешный браузер. PR30 исправил relative base /finance/reports и добавил URL regression generate/page/download. Targeted19/typecheck0, PR30/final main CI SUCCESS: frontend338/backend targeted372/PGlite75+51+45+68+45+56+50/deploy-env14/seedguards2/build/security12/audit0high-critical. Прежние local backend384/3ignored/fresh54/16pgTAP519/ACL restore519/Auth36 отдельно; DB/backend в hotfix не менялись.

Итоговый production real Auth/MFA/Edge/Chromium36/36 PASS: native4 own tenant, AAL1 export deny, accounting fresh MFA export/download, foreign tenant/actor/employee deny, source stale409, точные1500000.03 UI/CSV,7 отчётов/invalid scope/current revoke.8 UZ/EN/RU/JA desktop/mobile views names/noUUID/runtime/overflow и реальная UI CSV загрузка без HTTP/Auth/API interception. Public/artifact24/24: health200/anonymous401, production endpoints/CSP/HSTS/no secret/JWT/report-MFA-source-CSS. На run5 synthetic Auth/memberships удалены,2 tenant blocked, immutable history сохранена; failed runs не суммируются. Postflight users0/membership0/active smoke tenants0. Существующие6demo code/status/version unchanged, DEMO_2active/v10 сохранён. Без действий реальных компаний/владельца, bank execution/auto demo seed.

Только migration20270101120000:2 private forced-RLS, service RPCtrue/browserfalse/direct service readfalse. Protected schema/data/backend88 backups0600/root0700; прежние collation/circularFK и3 advisor WARN unchanged, ожидаемые deny-all INFO55→57. Preview использует прежний staging project: production-only CSP assertion к нему неприменим; production24 passed. Pages changed NEUTRAL информационный, required gates passed. Provider/env/Auth-policy/dependency/Telegram без изменений;16 owner artifacts hash-unchanged/excluded, файлы/ветки не удалялись.

R-026 partial/FA-10 deployed; реальные Xalq/source/privacy-retention/professional/cutover, physical report retention/purge, accrual P&L/tax/FX/ERP B и FA-11/12 остаются. Expiry5min не physical deletion, real-bank close blocker сохранён. Далее owner production review, FA-11 scoped UX/source acceptance отдельно. [PR29](https://github.com/sherzot/ai-business-concierge/pull/29), [PR30](https://github.com/sherzot/ai-business-concierge/pull/30), [final main CI](https://github.com/sherzot/ai-business-concierge/actions/runs/53268820681), [production deploy](https://app.netlify.com/projects/ai-business-concierge1/deploys/6b38ad2518de1ffa85c37b90). Evidence /tmp/ai-concierge-fa10-release/: production/local-proof.json,8 screenshots/browser-export.csv, artifact-proof.json, CI logs, protected backups, CHECKPOINT.md.

## 2027-01-02 JST — FA-10 — RP-D01…08 утверждены; финансовые отчёты и KPI локально

Владелец утвердил все8 RP-решений и локальную реализацию/тесты/docs. Раньше был только план. Финансы → Отчёты и KPI: месячные остатки UZS, знаковые денежные движения/переводы/сторно, AR/AP aging и нераспределённые платежи, проверенный платёжный бюджет–факт, покрытие/расхождения банка, утверждённые снимки и текущая очередь. Native4 только своей компании; Auth/session/role/tenant проверяются при каждом read/export/download. Автоматических grants platform/JIT/HR/department/AI нет. Accrual сохраняется; cash не прибыль, CBU estimator не факт регистра; generic g1-07-v1 и unavailable KPI не подменены.

Локальная additive migration20270101120000,54 всего: private forced-RLS immutable report runs/events, service-only finance_reports_command, согласованный finance lock и точный SQL decimal text. Actor/scope/source-bound run5min, общие итоги/страницы50, повторное использование неизменившегося run, stale409/expiry/current ACL и atomic fail-closed audit. CSV≤10000rows/5MiB, свежая Auth/DB MFA≤300s, authenticated actor-bound download и защита formula text; экспорт бухгалтера не даёт права утверждать. Expiry запрещает доступ, но не удаляет физически technical runs: retention/purge остаётся governance gate.

Live current knowledge и исторический approved snapshot разделены. Старый numeric JSON извлекается SQL точно; отсутствующие поля=null/unavailable, без live fill/rewrite. Reopened/expired период не завершён. Trend бюджета только между сопоставимыми полными соседними closed months с одной policy/basis/mode и без фильтров; denominator0 → percent=null, absolute delta сохраняется. Другие недоказанные trends unavailable.4 языка, responsive фильтры/drilldown/source/MFA и разрешённая dashboard balance card; UUID не выводятся.

Итоговые проверки: PGlite50; backend384 passed/3 прежних ignored; frontend55files/337 passed; оба typecheck0. Fresh54 migrations/16pgTAPfiles/519 PASS; full fresh dump с ACL/owners восстановлен в отдельную scratch DB,519 PASS. Первая попытка postgres остановилась на SET ROLE ownership; новая изолированная DB восстановлена existing supabase_admin без снятия ACL/owners. Production restore не заявлен. Real local Auth/MFA/Edge/Chromium36 PASS, actual Finance UI/CSV, native4/AAL1/foreign actor/tenant/revoke/stale;8 screenshots locale/viewport без runtime/overflow.5 synthetic Auth/memberships удалены,2 tenant blocked, immutable synthetic history сохранена; неудачные harness runs не суммируются. Build/security12/audit0high-critical/fmt/lint PASS, прежние chunk/Browserslist warnings. Ошибки fixture/config/type/SQL alias исправлены до финальных проверок.

Реальные Xalq CSV/source/privacy-retention/professional/cutover, accrual P&L/tax/FX/ERP B и FA-11/12 остаются открыты; real-bank close blocker сохранён. R-026 partial: FA-10 локально; последняя recorded production PR28/53/bright-api88 без новой remote-проверки. Main ad40c73, no commit/push/deploy/provider/Auth-policy/dependency/Telegram change.16 owner artifacts hash-unchanged. Доказательства /tmp/ai-concierge-fa10-impl/, final-browser/protected backup/CHECKPOINT.md. Далее локальный review владельца; публикация только отдельно.

Changed: supabase/migrations/20270101120000_finance_reports.sql; server index/routes/finance-reports{,.test}.ts/services/finance/reports{,.test}.ts; frontend FinancePage/ReportsWorkspace/reportsApi/tests/financeReportTranslations/i18n/RoleBasedDashboard/workplace.css; scripts/test-finance-reports.mjs; pgTAP/integration finance_reports; CI; canonical FA-10/README/AUDIT_KPI_CONTRACT and four-language DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE.

## 2027-01-01 JST — FA-10 — локальный план финансовых отчётов и KPI

Владелец запросил работы, пробелы, источники, формулы, права и порядок FA-10; только документация. [Canonical FA-10](../FINANCE_A_REPORTS_KPI.md):10 пакетов работ и8 открытых RP-D01…08. Предложены месячные UZS register/cash flow, AR/AP aging, payment-budget actual, bank source state, closed snapshots и current finance queue. Реализация/экспорт/новые права не утверждены.

Проверены source gaps: generic g1-07-v1 Dashboard/Reports не подключён к native finance; client CSV не является audited financial export. Latest opening/register/bank views не дают arbitrary historical knowledge; effective-date ARAP не равен as-known snapshot. Close revision v1/v2 FA-09 не schema version; недостающие в snapshot метрики нельзя дополнять текущими rows. Нужен exact SQL decimal adapter для numeric JSON. Transfer/reversal lineage исключает double count; accrual policy сохранена, cash не revenue/profit, FX estimator не posted fact. Missing/partial/stale/synthetic/readiness и сопоставимость трендов различаются.

Native finance4/current Auth/tenant/field ACL; автоматических department/HR/platform/JIT/AI grants нет. Ordinary read без нового checker/MFA; proposed CSV native4+fresh read-export MFA/audit,10k rows/5MiB/5min handle — RP-D06 открыт. Нужен отдельный read-export step-up без права accountant утверждать финансовые записи. Consistent run/full-filter totals/drilldown/export, current ACL на старых snapshot, fail-closed audit, без raw CSV/HR/secrets. Real Xalq CSV/privacy/source/professional/cutover/checker gates и real-mode close blocker сохраняются. R-026 partial/FA-09 deployed, FA-10 planned. Далее review8 решений и отдельное разрешение кода.

Baseline mainad40c73; recorded PR28/53/bright-api88 не перепроверялся remote. App/SQL/config/DB/commit/push/deploy без изменений, test/build/migration/smoke не выполнялись. Docs checks: local links,8 decision/10 work IDs,4 языка, whitespace и owner16 hashes. Изменены canonical FA-10/README/AUDIT_KPI_CONTRACT context и4 языка DEVLOG/STATUS/PLAN/REQUIREMENTS. SPEC/policy/ROADMAP/ARCHITECTURE не менялись: только предложение.

## 2027-01-01 JST — FA-09 — бюджеты и учётные периоды в production

Разрешённые owner push/deploy/smoke завершены. [PR28](https://github.com/sherzot/ai-business-concierge/pull/28): source624daec5ea71278032da37b0a6e94deb75e37374 → application main4d792e90534e5a597301839d73779a0041858011. Production53 migrations, bright-api88 ACTIVE, прежний verify_jwt=false с проверкой Auth в приложении; source SHA256 a4f578c629d00bb883f7affd6f52b137d36fda57ce9739a017e96531f6a3a50c. Netlify6b37592b7c85bc50ab515de2 ready, published2027-01-01T07:44:07.140Z,25s, соответствует main.

Production43/43 PASS: synthetic real Auth/MFA/browser approval/replay/receipt, self/role/foreign/revoked deny, pending-close freeze, parallel close200/409, scoped24h reopen с запретом opening mutation, immutable v1/reclose v2 и исторический snapshot. Real-mode bank close блокируется без проверенного адаптера.8 вариантов4 языков desktop/mobile: имена/no UUID/runtime/overflow; реальный maker UI create-submit и independent checker UI approve. Public/artifact21/21: health200/anonymous401, production-only endpoints/CSP/HSTS, no secret/JWT и budget/basis/expiry/asOf shipped.3 synthetic Auth/membership удалены,2 tenant blocked, неизменяемая история сохранена. Postflight users0/memberships0,6 прежних demo code/status/version без изменений, DEMO_2active/v10. Нет действий от имени реального owner/компании, bank execution или автоматического budget seed.

[PR CI53108075968](https://github.com/sherzot/ai-business-concierge/actions/runs/53108075968) и [main CI53108539280](https://github.com/sherzot/ai-business-concierge/actions/runs/53108539280) SUCCESS: backend360/frontend319/types0, PGlite75+51+45+68+45+56, deploy-env14/seedguards2/build/security12/audit0high-critical. Ранние local fresh53/15pgTAP488/ACL restore488/Auth40 не складываются с production. Только migration20270101080000:5 BP forced-RLS, service RPCtrue/browserfalse/direct snapshot writefalse/old4 private cores servicefalse. Защищены public/private schema/data и backend87 source. Первичная коллизия ephemeral CLI login при параллельном backup устранена последовательным retry; прежние collation/circularFK warnings сохранены.3 прежних advisor WARN без изменений, private deny-all INFO ожидаем. Production-data restore rehearsal не заявляется.

Обновлены4 языка DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE, canonical FA-09/policy/README.42 source paths,16 owner hashes сохранены/исключены, файлы/ветки не удалены. Exact committed archive backend и main Git CD frontend; app source после тестов неизменён. Provider/env/Auth-policy/extension/dependency/Telegram без изменений. Evidence /tmp/ai-concierge-fa09-release/.

BP-D01…08 утверждены, UZS payment budget отдельно от сохранённого accrual accounting. Real Xalq CSV/source/privacy-retention/professional/cutover/checker review открыт, synthetic не заменяет real-bank proof. R-026 partial; FA-09 deployed, FA-10 reports/FA-11 scoped UX/FA-12 acceptance/ERP B отдельно. Далее owner review production Бюджеты и периоды; FA-10 planning по новому запросу.

## 2027-01-01 JST — FA-09 — BP-D01…08 утверждены; бюджеты и периоды локально

Владелец утвердил восемь решений и локальную реализацию/тесты/документацию. Ранее существовал только план. Добавлены месячный операционный платёжный бюджет UZS, стабильные ID отделов/категорий, версии проверенной классификации, исходный/текущий бюджет, факт проведённых расходов минус связанных reversal, предупреждение о превышении, закрытие с проверкой источников и ограниченное открытие на24ч. Учёт по начислению сохранён. Native finance4 готовят свои черновики; независимый leader/company_admin утверждает с реальной Auth/DB MFA≤300s, CAS/idempotency/receipt и атомарным аудитом. Права HR/отделов/platform/JIT/AI не расширены.

open → close_requested (запись заморожена) → closed. Обёртки FA-05…08 проверяют исходные/effect/carry-forward/coverage периоды. Повторное открытие содержит разрешённые действия; истечение срока блокирует незавершённый период, retry срок не продлевает, каскадного открытия/backdate нет. Повторное закрытие создаёт v2 с сохранением v1; детали утверждённого закрытия читают сохранённый снимок. Утверждённый открытый/просроченный AP сам по себе не блокирует закрытие и сохраняется в снимке. Partial/missing/zero/negative и -0.01 различаются. UI на4 языках: суммы, отклонения, имена, источник/MFA/preflight/срок/история, явный synthetic banner.

Проверки: PGlite56/56; backend360/360 (+14); frontend53files/319 (+13); полные typecheck0. Fresh53 миграции/15pgTAPfiles/488 PASS; отдельный restore с ACL и488 проверками в итоговых evidence. Real local Auth/MFA/Edge/Chromium40/40: browser approval/replay/receipt, parallel close200/409, freeze/reopen/reclose, реальный maker UI create-submit и независимый checker UI approve,8 языковых/viewport вариантов, без UUID/runtime/overflow. Каждый запуск очищает3 synthetic Auth/membership и блокирует2 tenant, сохраняя неизменяемую историю; пересекающиеся counts не суммируются. Build/security12/audit0high-critical/fmt/lint PASS; прежние chunk/Browserslist warnings сохранены. Первичные ошибки selector/fixture assertions/SQL alias исправлены до финальной проверки.

Ограничения: реальный Xalq CSV/source/privacy-retention/professional/cutover/checker review открыт. Real-mode close с банковскими счетами блокируется; synthetic не доказывает реальную банковскую готовность. Submitted не перезаписывается: withdraw/new. Scoped Department Head read, accrual actual, forecast/FX/ERP B/statutory close отдельно. R-026 partial, FA-09 только локально; записанный production PR27/52/bright-api87 повторно не проверялся. Основная локальная БД не сбрасывалась; fresh replay только в отдельной scratch БД. Реальные/demo данные сохранены.

Изменены migration20270101080000, server budget route/service/tests/index, frontend API/workspace/tests/translations/i18n/FinancePage/presentation/styles, PGlite/pgTAP/local-only integration, CI, canonical FA-09/policy/README и4 языка DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE. Baseline main0a840c8; uncommitted,16 прежних hash без изменений. Evidence /tmp/ai-concierge-fa09-impl/. Commit/push/deploy/provider/Auth-policy/Telegram/dependency изменений нет. Далее owner review локального Finance → Бюджеты и периоды, реальные источники и отдельное разрешение публикации.

## 2027-01-01 JST — FA-09 — локальный план бюджета и учётных периодов

Владелец запросил конкретные работы budget/actual/close/reopen, права и правила; только документация. [Канонический узбекский план](../FINANCE_A_BUDGET_PERIODS.md):10 пакетов работ,8 открытых BP-D01…08, матрица native-role/ownership/MFA, immutable baseline/revisions, deterministic actual/completeness, preflight/close-request freeze/atomic snapshot/lock, latest-period scoped reopen/deadline/reclose. Сохранены accrual+отдельный cash-flow, UZS, месяцы/календарный год/Asia-Tashkent.

Новая рекомендация BP-D02: первый отдельный бюджет операционных выплат — reviewed posted expense минус linked reversals. Это не accrual cost/P&L actual и не смена учётной политики. Accrual actual unavailable до recognition mapping/professional fixtures. Нет двойного счёта transfer/opening/loan-capital/unclassified/ARAP/bank-match; zero/missing/partial/negative net разделены. Basis/name ещё не утверждены владельцем. Предлагаются native4 finance roles, независимый leader/company_admin approve budget/close/reopen и fresh MFA≤300s; department/AI/platform/JIT grants не расширяются автоматически.

Проверены пробелы source: category/department/cost_center free text, stable dimensions/mapping и budget/owner close/reopen/snapshot API/UI отсутствуют. Private finance_locked_periods есть; FA-05 opening/carry-forward и FA-06/07/08 original/effect/coverage periods требуют единого lifecycle guard. Close зависит от draft/submitted conflicts, classification/source/bank readiness/chronology; approved open debt сам по себе не blocker. Предложены24h scoped reopen, expiry locked-incomplete, no auto cascade/backdate, immutable old snapshots. Реальный Xalq CSV/privacy/source gate открыт; synthetic reconciled не доказывает готовность банка. R-026 partial, FA-09 planned; далее review BP-D01…08 и отдельное разрешение на код.

Baseline main0a840c8; PR27/production52/bright-api87 — прежняя запись, не новая remote-проверка. App code/SQL/config/DB/push/deploy без изменений; tests/build/migration/smoke не запускались. Docs checks:9 local links,8 decision IDs,10 work IDs,4 языка, whitespace, original15 owner files/generated deno.lock unchanged. Изменены canonical FA-09/README и4 языка DEVLOG/STATUS/PLAN/REQUIREMENTS. SPEC/ROADMAP/ARCHITECTURE/policy не менялись: design proposal, не runtime/policy approval.

## 2027-01-01 JST — FA-08 — CSV импорт и банковская сверка в production

Разрешённые владельцем push/deploy/smoke выполнены. [PR27](https://github.com/sherzot/ai-business-concierge/pull/27): source0482a713660700e8c38e5b71d2f672f7404b639f → mainb6db8feea6a2a08bc2401b78722b299e4d9bc057. Production52 migrations; bright-api87 ACTIVE, verify_jwt=false, source SHA256 f8fa6da3f726f64d167dd0010ac6c71173c6333920bb23c7fad2899114f3d65f. Netlify6b3745e27306bbda33e9fc8b ready, published2027-01-01T06:21:47.192Z, 23s. Assets /assets/index-sz27yFXK.js / /assets/index-D95i0wpT.css.

Production smoke49/49 PASS: отдельные synthetic tenants, реальные browser CSV upload/independent fresh-MFA accept/match/replay/receipt, private original download/BOM, UI file input-submit и подтверждение другим leader. Coverage/opening/closing, no double cash, unmatch, matched-cash reversal guard, match/match и match/reversal200/409, tenant/employee/revoked-membership deny проверены.4 языка desktop/mobile detail/names/noUUID/runtime/overflow PASS. Public/artifact18/18: health200, anonymous401, production-only endpoints/CSP/HSTS, без secret/JWT, bank contract и ограничение реального формата опубликованы.3 synthetic Auth/memberships удалены,2 tenants blocked; immutable finance/audit история сохранена.6 demo accounts и реальные tenant data сохранены, bank demo автоматически не добавлен. Bank fund execution и действий от имени owner не было; обновлена только реальная MFA synthetic checker перед UI approval.

[PR CI53099632162](https://github.com/sherzot/ai-business-concierge/actions/runs/53099632162) + [main CI53099925332](https://github.com/sherzot/ai-business-concierge/actions/runs/53099925332): SUCCESS — backend346/frontend306/types0; PGlite75+51+45+68+45, deploy-env14/seed guards2, build/security12/audit0high-critical. Прежние local fresh52/pgTAP14files/454, ACL scratch restore454, real Auth/browser48 и Finance84 сохранены. Только migration20270101052714:7 private forced-RLS tables, service RPCtrue/browserfalse/direct original readfalse/old cash-account core servicefalse. Protected public/private schema/data и backend86 source сохранены, production-data restore rehearsal не заявлен. Прежние collation/circular-FK warnings остаются. Advisors: прежние public.vector/outdated index_advisor/disabled leaked-password protection WARN, private deny-all INFO43→50 ожидаемо, новых WARN нет. Provider/env/Auth-policy/extension/Telegram не менялись.

Ограничение сохраняется: synthetic-csv-v1 ещё не проверен на реальном экспорте Xalq banki. Банк/RC-D01…08 утверждены; sanitized mapping/coverage/privacy-retention/professional/source/cutover/checker reviews открыты. Bank API/external accounting/FX/auto cash adjustment/historical-status snapshot API/ledger не включены. R-026 partial: это не полное real-bank/Finance A acceptance.

Обновлены4 языка DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE, canonical FA-08/policy/README. Source44 пути,15 owner files hash-без изменений, generated untracked deno.lock сохранён и исключён. Deploy из exact committed archive, код после тестов не менялся. Доказательства /tmp/ai-concierge-fa08-release/ logs/proofs/8screenshots/protected backups. Далее owner production Finance → Сверка с банком review; реальный обезличенный Xalq CSV/mapping/real-data gates, затем FA-09 scope.

## 2027-01-01 JST — FA-08 — RC-D01…08 утверждены, CSV/сверка Xalq banki локально

Владелец утвердил RC-D01…08, выбрал Xalq banki и разрешил локальную реализацию/tests/docs. [Канонический контракт](../FINANCE_A_RECONCILIATION.md): UTF-8 CSV≤5MiB/10000rows, immutable private source/rows, draft→submit→независимое fresh-MFA принятие, exact1:1 match, full unmatch, duplicate/overlap/coverage/различия. Import/match/unmatch не меняют cash/AR/AP. Сохранены FA-06 reversal/opening и FA-07 allocation guards, tenant/native4 role/session/ownership/platform-deny, atomic audit/receipt. Оригинал CSV хранится как private PostgreSQL evidence; скачать через authenticated/audited API может importer или leader/company_admin, public Storage bucket нет. Checker видит конкретные line/effect/source/date/amount/name. UI на4 языках, понятные сообщения существующих guard.

Проверки локально: PGlite45/45, backend346/346 (новых targeted11), полный frontend51files/306, финальный Finance11files/84, оба typecheck0. Fresh52 migrations/14pgTAPfiles/454 и ACL scratch restore454 PASS. Финальный real local Auth/MFA/Edge/Chromium48/48: browser upload/accept/match/replay, UI file input-submit-независимый checker, BOM/private download, tenant/employee/revoke deny, match/match и match/reversal200/409, no double cash, unmatch,4 языка desktop/mobile/noUUID/runtime/overflow. Предыдущие41/45/45 не суммируются. Build/security12/audit0high-critical PASS, local advisor только прежний public.vector WARN, chunk/Browserslist остаются. Setup/env/SQL alias проблемы устранены до финальных доказательств.

Ограничения: synthetic-csv-v1 ещё не проверен на реальном экспорте Xalq banki. Банк выбран, но sanitized format/source/coverage/privacy-retention/professional/cutover/checker review остаётся. Bank API/external accounting/FX/ledger не активированы. Draft source не перезаписывается: исправление новым upload/withdraw старого pending. Stable-ID duplicates запрещены, no-ID candidate требует distinct по каждой строке/причину/независимое подтверждение. Overlap не даёт full status. Reconciled только для введённого периода/шаблона; asOf — текущее чтение, historical-status snapshot API нет. R-026 partial: FA-08 локально, последняя запись production FA-07/PR26/51/bright-api86 без новой remote-проверки. Commit/push/deploy не выполнялись.

Изменены migration20270101052714, backend reconciliation route/service/tests/index и accounts/transactions errors; frontend API/workspace/tests/translations/FinancePage/i18n/guard messages; PGlite/pgTAP/local-only integration; CI; canonical FA-08/policy/README и4 языка DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE. Baseline main435cca3, прежний план и15 owner files hash-сохранены. Исходная local DB не reset; восстановлены отсутствующие source migrations, применена только52 без history repair. Synthetic Auth/memberships очищены, immutable история blocked tenants сохранена. Доказательства /tmp/ai-concierge-fa08/ logs/proofs/screenshots/protected backup; production restore не заявлен. Далее реальный обезличенный Xalq CSV mapping/privacy/source/pilot review; публикация отдельно.

## 2027-01-01 JST — FA-08 — локальный план сверки с банковскими выписками

Владелец запросил конкретные работы, права, matching и правила подтверждения; только документация. [Канонический узбекский план](../FINANCE_A_RECONCILIATION.md):10 пакетов работ,8 открытых RC-D01…08, матрица tenant/role/ownership/private evidence, безопасный import/dedup/overlap, ручной exact1:1 match, независимый checker/fresh MFA, full unmatch и зависимости FA-06/07 reversal/opening/period. Банковская сверка отделена от debt/payment allocation и не меняет cash/AR/AP.

Рекомендованный первый объём: один выбранный владельцем банк, UZS bank account и один UTF-8 CSV adapter; лимиты5MiB/10000row — предложение. Bank/format/retention пока не утверждены. XLSX/PDF/API, tolerance/split, auto cash adjustment, FX/ledger и внешний accounting connector остаются на потом. Запрос плана не закрывает Deferred FA01-D-06. Native4 finance roles, независимый leader/company_admin; fresh MFA≤300s предложена для batch accept/match/unmatch, self approval запрещён. Closed-period mutation требует отдельной политики; today-only FA-06 не разрешает backdate.

Targeted source search: native Finance statement/import/reconciliation API/UI/model отсутствует. Opening bank_statement и старый SaaS billing reconciliation — другие механизмы. Записаны10 зависимых работ и acceptance parsing/ACL/Storage/dedup/race/audit/as_of/UI/restore. R-026 partial: FA-07 deployed, FA-08 planned; professional/source/cutover/checker/privacy gates открыты. Далее: review RC-D01…08, выбор банка/обезличенного формата, затем отдельное разрешение на локальную реализацию.

Baseline main435cca3; прежняя запись production51/bright-api86/PR26 — не новая remote-проверка. Application code/SQL/config/DB/push/deploy без изменений; tests/build/migration/smoke не запускались. Docs checks: local links,8 decision IDs,10 work IDs,4 языка, whitespace,15 файлов владельца hash-без изменений. Изменены canonical FA-08, README и4 языка DEVLOG/STATUS/PLAN/REQUIREMENTS. SPEC/ROADMAP/ARCHITECTURE/policy не менялись: предложение дизайна, не runtime/provider approval.

## 2027-01-01 JST — FA-07 — AP-D01…08 утверждены, AR/AP реализован локально

Владелец утвердил все8 решений. Ранее был только план; теперь локально реализованы дебиторская/кредиторская задолженность UZS, контрагенты, проверенная привязка проведённых платежей, частичное/полное распределение many-to-many и полное снятие связи. Invoice/allocation не создают повторного движения денег. Сохранены независимое подтверждение leader/company_admin, свежая MFA≤300s, tenant/role/ownership, неизменяемый аудит/idempotency и запрет FA-06 reversal при активных связях. Finance → долги и платежи: AR/AP, доступные платежи, контрагенты, заявки, aging/as-of и детализация связей;4 языка. AP-D01…08 больше не открыты. [Канонический контракт](../FINANCE_A_AR_AP.md).

Проверки: PGlite68/68; backend335/335 (329+6), новых targeted12; полный frontend49 файлов/298 тестов, финальные затронутые9 файлов/76; оба typecheck0. Fresh51 миграция,13 файлов pgTAP/420 PASS. Dump с ACL восстановлен в отдельную локальную scratch DB,420 тестов прошли. Финальный real local Auth/MFA/Edge/Chromium138/138; отдельная гонка allocation/cash reversal88/88; предыдущие147/147 сохранены, пересекающиеся прогоны не суммируются. Build/security12 PASS, audit0 high/critical. Прежние chunk/Browserslist и public.vector WARN остаются. Это не production restore и не подтверждение готовности production.

Ограничения: UZS/manual reference evidence; изменение утверждённого имени/archive поддерживаются, type/reference неизменяемы. Новые и старые posted cash требуют отдельной reviewed binding. Назначение trade проверяет человек; известные категории loan/capital/advance/internal запрещены. Detail: последние100 связей/linksMore, полная история в paged proposals, summary по всем отфильтрованным записям. FX/import/bank execution/tax/ledger и professional pilot/source/cutover/checker остаются открыты. R-026 partial: FA-07 только локально, последняя запись production — FA-06, повторной remote-проверки не было. Commit/push/deploy не выполнялись.

Изменены migration20261231154821; backend finance-arap route/service/tests/index, FA-06 reversal wrapper/route; frontend AR/AP API/workspace/tests/translations/FinancePage; PGlite/pgTAP/real integration; CI; FA-07, README и4 языка DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE. Baseline main163cf3f; исходный план и15 файлов владельца сохранены. Доказательства /tmp/ai-concierge-fa07/ logs/proofs/screenshots/protected backup. Далее: локальный UX/pilot review; публикация только по отдельному разрешению.

## 2027-01-01 JST — FA-07 — локальный план AR/AP и привязки платежей

Владелец запросил только план. [Канонический документ на узбекском](../FINANCE_A_AR_AP.md):10 пакетов работ,8 открытых AP-D01…08, tenant/role/owner permissions, независимый checker+fresh MFA, immutable obligations/allocations, partial/full many-to-many limits, full unlink и FA-06 reversal guard, stable counterparty/legacy cash binding, unallocated переплата, даты/aging/as-of и тестовая матрица. Одобрение invoice/allocation не создаёт повторный cash effect. Новые рекомендации ещё не подтверждены owner/accountant/security, TX-D01…08 не утверждают FA-07.

Проверен gap кода: FA-06 counterparty free text, cash reversal не знает allocation. Stable identity/binding и общие locks/guards обязательны до real linking. FA-07 planned, R-026 partial/deployed FA-06 сохраняется. Далее пакетный review8 решений и отдельное разрешение implementation; professional pilot/source/cutover/reviewer gate открыт.

Baseline main163cf3f; production50/bright-api85/PR25 — прежние доказательства, не новая runtime проверка. Application tests/build/DB/migration/smoke/push/deploy не выполнялись. Проверены6 local links/8 decision IDs/10 work IDs/4-language status-devlog-plan-requirements/whitespace,15 файлов владельца сохранены. Изменены новый canonical план, README index с исправлением старого FA-06 planning label,4-язычные DEVLOG/STATUS/PLAN/REQUIREMENTS. SPEC/ROADMAP/ARCHITECTURE/policy без изменений; новые policy не утверждены.


## 2027-01-01 JST — FA-06 — поступления, списания и переводы в production

[PR25](https://github.com/sherzot/ai-business-concierge/pull/25): source3bdd931186b0953440a9152765386b8020da2829 → main85c60bf0a9f101a23f3d168d24f6d76eb9049e2c. Разрешённые push/deploy/smoke выполнены. Только20261231133601: production50, browser RPCfalse/service RPCtrue/direct service effect writefalse. bright-api85 ACTIVE, verify_jwt=false с verified Auth boundary; source SHA256f0d05e6136b78c5a994e13dee03ab3e90b9737e1e3e97c8468aaa1b320d81cf8. Netlify6b3673cd551d856c7a30b1bd ready, published2026-12-31T15:25:32.442Z,29s. Assets /assets/index-BCLrIWCF.js / /assets/index-cim_7erK.css.

Production smoke41/41 PASS: отдельные synthetic tenants, реальные browser posting/replay3 видов, source/MFA/maker/employee/cross-tenant deny, transfer conservation, reversal race200/409, overdraft rollback, opening guard, имена;4 языка desktop/mobile/detail/runtime/overflow. Public/artifact15/15 PASS: health200/anonymous401/isolation/no secrets/JWT/new UI/API. Без операций от имени владельца/реальной компании и без банковских платежей.3 synthetic Auth/memberships удалены,2 smoke tenants blocked, immutable finance/audit/effects сохранены. Existing demo/real data сохранены; новые операции в visible demo автоматически не добавлялись.

[PR CI52989773240](https://github.com/sherzot/ai-business-concierge/actions/runs/52989773240) и [main CI52990208696](https://github.com/sherzot/ai-business-concierge/actions/runs/52990208696) SUCCESS: backend323/frontend287/types0/PGlite45+51+75/deploy-env14/seed guards2/build/security/audit0 high-critical. Local101/fresh50/pgTAP361/scratch restore361 сохранены. Защищённые public/private backup и v84 source получены; production restore не заявляется. Circular FK/data-only и старый collation warning сохранены без изменения remote constraints/collation/roles. Первая Python archive ошибка вызвала отказ empty-source deploy без изменения active backend; затем exact Git archive успешно развёрнут, owner copies исключены.

4-язычные DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE и canonical FA-06 обновлены. Source release43 пути,15 owner files hash-unchanged. Доказательства /tmp/ai-concierge-finance-tx-release/ logs/proofs/8 screenshots и protected backup. Provider/env/secrets/Telegram/dependencies без изменений. R-026 partial: UZS transactions deployed, FX/import/AR/AP/ledger позже. Далее owner review production Finance → Transactions; real-pilot professional/source/cutover/checker gate и next scope отдельно.


## 2026-12-31 JST — FA-06 — TX-D01…08 утверждены, операции локально

Владелец подтвердил8/8 решений и разрешил локальную реализацию/тесты/docs; push/deploy запрещены. UZS поступления/списания/переводы, независимый checker с MFA≤300s, atomic posting/audit, full reversal, запрет overdraft, только текущая дата Ташкента и period guard реализованы. Source reference уникален в tenant среди posted; split/import позже. Opening immutable, при posted transaction opening correction/reversal запрещены. UI4 языка: отдельные opening/register balance, имена, receipt/retry.

Проверено: PGlite45, backend CI set317 (new targeted12), types0, final frontend47 файлов/287 тестов, включая MFA и границу даты Ташкента. Fresh50 migrations/pgTAP12 файлов/361, real local Auth/MFA/Edge/Chromium101:3 browser posting, overspend race, reversal200/409,4-language desktop/mobile. Build/security12/audit0 high-critical PASS. Первоначальный frontend env исправлен CI placeholders, старый browser selector обновлён. Итоговый SQL проверен fresh replay/PGlite. ACL-preserving fresh dump восстановлен в отдельную scratch DB встроенным supabase_admin:12 файлов/361 pgTAP PASS. Первые clean/schema/restricted-postgres Realtime restore попытки не прошли; корректный bootstrap/admin/grants прошёл. Это не production data restore. Advisors: только старый public.vector WARN.

Baseline main4be7287,15 файлов владельца сохранены. Изменены CI, migration/pgTAP/PGlite, transaction routes/service/tests, real integration, frontend API/UI/tests/translations, accounts register projection и optional MfaPanel helpText, canonical FA-06 и4-язычные DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE. Доказательства /tmp/ai-concierge-finance-tx/ logs/proof/screenshots. Synthetic local Auth/memberships очищены, immutable история в blocked tenants, DB/volumes сохранены. R-026 partial: transactions только локально, production прежний accounts/estimator. Никаких push/deploy/remote DB/provider/env/secrets/Telegram изменений. Далее owner local UX review; professional real-pilot/source/cutover/checker gate открыт, публикация отдельно.


## 2026-12-31 JST — FA-06 — локальный план поступлений, списаний и переводов

Владелец разрешил только планирование. [Канонический план FA-06 на узбекском](../FINANCE_A_TRANSACTIONS.md):10 пакетов работ,8 открытых решений TX-D01…08, tenant/owner/role permissions, свежая MFA/независимый checker, атомарные transfer/approve-post/reversal, инварианты balance/overdraft/date/period/opening и acceptance tests. Новые варианты — рекомендации до подтверждения owner/accountant/security. R-026 partial, transactions planned; bank execution/import/FX/AR/AP/ledger отложены. Далее review8 решений, затем отдельное разрешение на код. Baseline main4be7287; запись49 migrations/bright-api84/PR24 не является новой runtime проверкой. Только docs, без application test/build/DB/smoke/push/deploy. Проверяются docs links/IDs/diff. Новый canonical plan и README/DEVLOG/STATUS/PLAN/REQUIREMENTS на4 языках обновлены,15 файлов владельца сохранены. Architecture/SPEC/ROADMAP/policy без изменений.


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


## 2026-12-28 — Утверждённые целевые требования (planned)

AI-native Business OS и Digital Workplace для SMB с 50–200 сотрудниками. Ежедневная работа — в собственных role-based рабочих пространствах. Telegram: бот, канал, группа, webhook, API и connector полностью исключены из цели; функции заменят внутренние Messenger, Inbox, уведомления, AI Concierge, Tasks, Approvals, Docs и Reports. Другие согласованные data connectors возможны.

| ID | Capability | Status | Acceptance / scope |
|---|---|---|---|
| R-023 | Role-Based Workspace | Partial — deployed | Пять native ролей и отдельный platform metadata dashboard в production, scoped API/ACL, real browser59/59 PASS; полный workflow остаётся. |
| R-024 | Native collaboration | Planned | Внутренние сообщения, объявления, уведомления, согласования; scoped realtime |
| R-025 | Digital Workplace editors | Planned | Версии/ACL/согласование документов, безопасные таблицы, экспорт/workflow |
| R-026 | Finance A | Partial — FA-10 deployed | RP-D01…08 approved; source-backed UZS reports/KPI/CSV-MFA, PR29+30/mainf20ea1301821f999040ec441b292fca6fbcd125e, migration54/bright-api89/Netlify6b38ad2518de1ffa85c37b90; production36+artifact24 PASS. Real Xalq/source/privacy-retention/professional/FA-11…12/accrual P&L/ERP B remain. [FA-10](../FINANCE_A_REPORTS_KPI.md), [STATUS](STATUS.md). |
| R-027 | ERP B / Payroll | Planned | Сбалансированный ledger, закрытый payroll, независимое одобрение, проверка правил страны |
| R-028 | Verified reports & decisions | Partial — operational data-truth guard deployed | Scoped current counts/provenance and unavailable finance/health/trends; production smoke45/45. Finance/report snapshots/decision register remain planned. [Contract](AUDIT_KPI_CONTRACT.md). |
| R-029 | Security & permission design | Partial — G1-01..07 + JIT/MFA/ownership deployed | Production46 migrations, bright-api80, реальный browser/Auth smoke36/36; enrollment/step-up UI, JIT request/independent approval/revoke и explicit unowned-resource review. Реальный owner mapping, recovery/removal, retention и общий atomic actor/outcome остаются. |
| R-030 | Landing UX 3.0 | Partial — deployed | LP на4 языках и synthetic demo в production, public4 variants PASS; полный native onboarding и дальнейший UX feedback остаются. |
| R-031 | Telegram sunset | Planned | Public LP/contact CTA удалены; backend dependency retirement ещё не выполнен. |

[BUSINESS_OS_DESIGN.md](../BUSINESS_OS_DESIGN.md) · [ADR-001](../adr/ADR-001-native-workplace.md) · [ADR-002](../adr/ADR-002-privileged-access.md) · [ADR-003](../adr/ADR-003-finance-erp.md)

> Existing capability rows below are recorded MVP evidence; the planned target does not change their runtime state. R-003 is platform subscription billing. Status rows above distinguish implemented partial/local capabilities from planned scope.

Данный документ определяет требования к проекту и направления развития. Обращайтесь к этому документу при добавлении новых функций.

> Обновлено 2026-08-22. Текущий snapshot: [STATUS.md](STATUS.md). Статусы: Done, Partial, Skeleton, Planned.

---

## 1. Текущий статус (MVP)

### 1.1 Авторизация и роли
- [x] Supabase Auth (email/password)
- [x] Мультитенантность: `tenants`, `user_tenants`
- [x] Роли: super_admin, sub_admin, company_admin, leader, hr, accounting/accountant, department_head/manager, employee
- [x] Ролевой доступ: `canAccess(module)`
- [x] Переключатель тенантов

### 1.2 Модули
- [x] Reports – KPI, health score, daily report
- [x] Inbox – единый inbox (email/telegram)
- [x] Tasks – board/list, CRUD
- [x] HR – кейсы, опросы
- [x] Docs – список, поиск, индекс
- [x] Integrations – исторические основы Email/AmoCRM/legacy Telegram; rollout отменён, R-031 planned
- [x] AI Concierge – чат, инструменты
- [x] Settings – профиль, язык

### 1.3 Технический стек
- Frontend: React + Vite + TypeScript
- Backend: Supabase Edge Function (Hono)
- DB: Supabase Postgres
- Деплой: Netlify + Supabase

---

## 2. Будущие требования (по приоритету)

### 2.1 Высокий приоритет
| ID | Требование | Описание | Модуль |
|----|------------|----------|--------|
| R-001 | Интеграция реального inbox | Email (Resend) webhook – частично ✅ | Inbox |
| R-002 | Supabase Realtime | Done (MVP) / G1-06 deployed | Previous production release44/v78; local G1-07 regression28/28 WS PASS. [STATUS](STATUS.md). |
| R-015 | Task assignment notifications | Done (MVP) / G1-06 deployed | Scoped task/document/HR notification permissions; latest local G1-07 regression PASS; no new production change. |
| R-016 | HR Candidate Analysis | Partial; provider-independent и mocked-provider boundaries, typed `AI_UNAVAILABLE`, 30s deadline, quota/accounting и frontend готовы (backend HR 101/101; frontend 12/12). Остаются live smoke, active route и full flow | HR |
| R-017 | AI rate limiting | Partial; polishing daily reservation и HR tenant minute/day/concurrency lease race-safe в service-role-only PostgreSQL; HR denial/success/error/cleanup lease lifecycle проверен с `finally`, staging HR pgTAP runner 22 cases success. Остаются production rollout, unified policy для остальных endpoints и `Retry-After` | Backend |
| R-018 | AI cost tracking | Partial; logging есть, tenant dashboard/enforcement остаётся | Backend |
| R-019 | Vector Search (RAG) | Partial; vector/embedding основа есть, explicit tool/citations остаются | Docs |
| R-020 | Admin Dashboard | Partial; core pages есть, billing/advanced agents остаются | Admin |
| R-021 | AI Документовед binary output | Production / authenticated acceptance green; real PDF/DOCX, embedded Noto Sans JP, O(n) PDF wrap, binary-before-DB publish, private immutable Storage, lease/CAS, restrictive RLS и 60s signed URL работают. Authenticated DOCX/PDF downloads green; direct Storage `400`, cross-tenant `404`, delete `200`, authoritative residue 0/0/0 и final fixture 0/0/0/0/0. Smart CDN invalidation может занять до 60 секунд | Docs |
| R-022 | Polishing preview AI Документолога | Partial; tenant-scoped endpoint, current-draft input, untrusted-data prompt, full-body timeout, atomic quota, stale-draft protection, viewport scrolling, scoped cache и four-locale UX local/CI green; frontend в production, staging 37/37 и `bright-api` v11. Real-provider smoke возвращает `503 AI_UNAVAILABLE`, потому что в staging нет `ANTHROPIC_API_KEY`; остаются secret setup и production backend rollout | Docs |
| R-003 | Биллинг/Платежи | Подписка, планы, история платежей | Новый |
| R-004 | Audit log | Partial — G1-07 deployed | Metadata-only new writes, canonical application actor, append-only/strict intent-read audit verified production; historical retention and atomic human actor/outcome remain. |
| R-005 | Экспорт/Импорт | Excel, CSV экспорт; массовый импорт | Reports, Tasks |

### 2.2 Средний приоритет
| ID | Требование | Описание | Модуль |
|----|------------|----------|--------|
| R-006 | Push/уведомления | Push-уведомления браузера, email-уведомления | Всё |
| R-007 | Мобильные устройства | Partial PWA shell; deep offline sync/push остаются | Всё |
| R-008 | Расширение многоязычности | Done: uz, ru, en, ja | Settings |
| R-009 | Кастомный брендинг | Логотип, цвета по тенанту | Settings |
| R-010 | Rate limiting API | Partial: AI protection есть; unified API policy остаётся | Backend |

### 2.3 Низкий приоритет
| ID | Требование | Описание | Модуль |
|----|------------|----------|--------|
| R-011 | SSO / OAuth | Вход через Google, Microsoft | Auth |
| R-012 | MFA / 2FA | Partial — deployed TOTP enrollment/step-up UI и реальный AAL2/browser smoke; recovery/removal и broader acceptance остаются. | Auth |
| R-013 | Advanced analytics | Partial — provenance guards deployed | ACL-scoped current operational counts; versioned clients reject missing/partial sources instead of fabricated zeros; immutable snapshots/drilldown remain planned. |
| R-014 | Исходящие вебхуки | Отправка событий во внешние системы | Integrations |

---

## 3. Правила добавления требований

При добавлении нового требования:
1. **ID** – в формате `R-XXX` (следующий номер)
2. **Описание** – краткое, чёткое
3. **Модуль** – к какому модулю относится
4. **Приоритет** – высокий / средний / низкий
5. **Зависимости** – зависимость от других требований

---

## 4. Архитектурные принципы

- **Feature-based** – каждый модуль в собственной папке `features/`
- **API-first** – сначала endpoint'ы бэкенда, затем фронтенд
- **Ролевой доступ** – каждый модуль проверяет `canAccess`
- **Изоляция тенантов** – все данные разделены через `tenant_id`
