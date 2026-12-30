# AI Business Concierge — текущее состояние

## 2026-12-31 JST — Исправление/сторно начальных остатков и локальные тестовые данные

Владелец разрешил реализацию, тесты, документацию, push и production deploy со smoke. Baseline main79c01ae поддерживал freeze/archive, но не связанное исправление. Для замороженного UZS счёта создаётся заявка correction/reversal с источником и причиной, сразу submitted, без отдельного draft. Автор может отозвать; другой leader/company_admin отклоняет либо подтверждает с sourceVerified=true и свежей300s TOTP/AAL2. Автор заявки и создатель исходного счёта не могут утвердить её даже после смены роли/session.

Новые private.finance_corrections и неизменяемые finance_balance_effects: FORCE RLS, прямой browser/service DML запрещён. Одна pending заявка/счёт, version CAS, связь с предыдущим effect, сериализация tenant, IAM/session guard, повторная проверка текущих прав/MFA, idempotency и metadata audit выполняются атомарно. Сбой аудита откатывает proposal/effect/account/receipt. Pending запрещает archive. Исходный opening/initial balance/cutover не меняется. Correction сохраняет отменённую прежнюю сумму и замену, активирует счёт. Reversal имеет amount=null/status=reversed, счёт frozen; UI не показывает это как утверждённый0. Повторное сторно запрещено; новое независимое исправление может установить реальный0. UI4 языков разделяет исходный/действующий остаток и последние100 effects, сохраняет очистку приватного состояния. Это корректировка начального остатка, не ledger/transaction или текущий банковский баланс.

Локальный scripts/seed-local-business.mjs: отдельный local-business-demo-v1,5 synthetic Auth пользователей/ролей,5 компаний, по5 записей в22 бизнес-таблицах. HR, задачи, Inbox, документы/шаблоны/generated, уведомления, web AI conversations/messages/feedback, knowledge, каталог/неактивные отменённые заказы, contact CRM, expired подписки/cancelled платежи, Finance accounts/openings/initials/corrections/effects. Billing распределён по5 компаниям из-за уникальной подписки/tenant; остальные примеры в основном demo tenant. Finance создан через настоящий локальный Auth/API/TOTP с независимым утверждением/аудитом:3 correction и2 reversal. Повторный запуск со стабильными id/key не создаёт дублей. Обязательны loopback API и точный Docker project label; guards remote/wrong-project2/2 PASS. Секреты только в0600 /tmp файле, не в Git/docs/logs. Seed не запускается миграцией/deploy. Telegram/provider не активированы, security/audit/usage telemetry и результаты нереализованных модулей не подделываются. Generated документы без файлов не подтверждают download. Dataset остаётся локально.

Verification: backend308/308 (3 new), frontend44 files/273/273 (4 new), full backend/frontend typechecks0; PGlite47/47 (29 new), fresh48 migrations +10 files/310/310 pgTAP (35 new), real local Auth/API/TOTP+mobile UZ/EN/RU/JA58/58, overflow/runtime errors0. Seed22 tables×5,5 Auth/companies, repeated-run no duplicates; isolation guards2/2. Build/security12 files/deploy-env14/14 PASS. ws8.23.0→8.23.4 lock-only compatible patch after audit found2 high advisories; final production audit0 high/critical. Existing chunk/dynamic-import/Browserslist warnings retained. Protected current public/private schema/data backup199244/5191126 bytes and v82 backend source retained. Scoped business restore in isolated scratch48 PASS,8 Auth UUID placeholders + legacy KV DDL; not Auth credential/Storage binary/full DR certification. Production preflight47 migrations/v82, tasks3/docs2/Inbox4/notifications18/tenants12; dry-run only20261230224758, seeds/roles empty. Production deployment/smoke PENDING, no claimed new runtime yet.

Записать CI/production smoke, затем owner review UI и реальные pilot дата/источники/checker/professional acceptance. FX openings, transactions/import/ledger/payroll и full Auth/Storage DR отдельно.

Changed paths: supabase/migrations/20261230224758_opening_corrections_reversals.sql; supabase/functions/server/{routes/finance-accounts{,.test}.ts,services/finance/accounts{,.test}.ts}; supabase/tests/{database/finance_corrections.test.sql,integration/finance_accounts.test.mjs}; scripts/{test-finance-accounts,seed-local-business,seed-local-business.test}.mjs; frontend/{package-lock.json,src/features/finance/{api/accountsApi.ts,pages/AccountsWorkspace.tsx,__tests__/{AccountsWorkspace.test.tsx,accountsApi.test.ts}},src/app/accountsTranslations.ts}; .github/workflows/ci.yml; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,FINANCE_A_ACCOUNTS_OPENING,FINANCE_A_POLICY,ARCHITECTURE}.md + English/Russian/日本語. ROADMAP unchanged. Evidence: /tmp/ai-concierge-corrections-release/{backend-full,frontend-final,backend-types,frontend-types-final,pglite,pgtap-final,live-browser,seed-final,seed-idempotent,seed-guards-final,build-final,security-final,audit-final,restore-summary,migration-dry-run}.log, protected backup/previous-backend and screenshots. Original15 owner paths preserved.

## 2026-12-30 — Accounts и UZS opening balances опубликованы в production

Разрешённые owner push/deploy/smoke завершены. Раньше accounts/openings только local, production estimator/v81/46 migrations. Теперь private register/native ACL/independent fresh-MFA approval/atomic audit-idempotency/UI4 языка deployed. Старые local-only/pending записи исторические; ниже новые доказательства.

Release: [PR20](https://github.com/sherzot/ai-business-concierge/pull/20), source a72a1100947739ca538ab6d98df2915478322af5 → main1bb93c817a7497d9edae095cc8a003687bd16271. [PR CI52852124956](https://github.com/sherzot/ai-business-concierge/actions/runs/52852124956) and [main CI52852549130](https://github.com/sherzot/ai-business-concierge/actions/runs/52852549130) SUCCESS: backend305/305, frontend44 files/269/269, full typechecks0, PGlite18+75, deploy-env14/14, production audit0 high/critical, build/security12 files PASS. Existing chunk/dynamic-import/Browserslist warnings retained.

Production migration history **46→47**, only20261230135852_finance_accounts_openings applied (no seeds/roles/provider/env changes). Private7 tables RLS+FORCE; browser RPC execute=false, service RPC execute=true, direct service table DML=false; postgres MFA tables SELECT=true. bright-api **v82 ACTIVE**, verify_jwt=false preserved for own verified Auth boundary; source SHA25696ce6de85ac78ebb851964cb8af8debb183d2dcdad5c396397565fef1b130f51. Migration → backend → main/frontend order. Netlify **6b3584a60e69354beae56671 ready**, commit1bb93c8, published2026-12-30T22:25:10.293Z,29s, secrets matches0; production assets **index-Bwo4pcxG.js / index-CN--z_ox.css**. Previous ready6b350d24b021e7a42bb3fc50/ae77c35; branch retained, no file/branch deletion.

Production **44/44 Auth/API/MFA/browser checks PASS**:10 roles including manager alias, allowed4/denied6, foreign tenant/anonymous/direct browser RPC deny, five-currency drafts with UZS-only opening, exact2500.50 snapshot, idempotent create/submit and changed-payload409, missing opening not zero, excess fraction/negative reject, no-MFA deny and real TOTP/AAL2, parallel two-checker approval one success/one409, self-approval denied with MFA, posted edit denied, freeze/archive/history, current role revoke deny. Real login-form mobile browser UZ/EN/RU/JA4 variants verified approved snapshot; overflow0/runtime errors0, all Supabase browser hosts exact production ref. No complete browser mutation/legacy-module/provider regression claim. Artifact/public/headers/endpoint-isolation/health/anonymous smoke **14/14 PASS**. Connected DB postflight:2 initial balances, duplicate accounts0/wrong amount0, forbidden amount/note/body audit payload0.

Cleanup: both production attempts'20 synthetic Auth users removed; memberships/notifications/Realtime hints0. Two secondary test tenants deleted; immutable Finance records require **2 blocked synthetic primary tenants retained**,10 accounts/2 initial balances/46 metadata audit rows. Public business tasks3/documents2/Inbox4/notifications18 unchanged; tenant total10→12 solely retained blocked fixtures. No real pilot balance inserted, no immutable/historical audit purge. First production browser harness incorrectly imported a local Vite module path; after Auth cleanup, changed harness to the actual login form and final44/44 passed. App source unchanged after tested release; first failure log/proof retained, no gate bypass.

Fresh prerequisite47/47 canonical migrations and275/275 pgTAP PASS in new isolated scratch. Protected public/private schema/data backup (164406/4594790 bytes), v81 source30 files and hashes retained. Business restore rehearsal PASS with8 Auth UUID placeholders and one legacy kv_store table DDL from schema backup; restored business counts match preflight. This certifies scoped business restore, not Auth credential/Storage binary/secret/full DR restoration. Legacy KV is not activated. Production security advisor ERROR0/WARN3/INFO24;7 new private finance no-policy INFO entries are intentional default-deny/service-RPC architecture. Existing warnings: [public vector](https://supabase.com/docs/guides/database/database-linter?lint=0014_extension_in_public), [extension versions](https://supabase.com/docs/guides/database/database-linter?lint=0022_extension_versions_outdated), [leaked-password protection](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection). No automatic extension/paid-plan/grant changes.

Evidence: /tmp/ai-concierge-accounts-release-20261231/{pr-ci,main-ci,fresh-start,fresh-pgtap,production-migration,production-backend,production-smoke-final,artifact-smoke}.log; {restore,backend,deploy,artifact,cleanup,live}-proof.json; four locale screenshots; previous-backend/manifest and protected backup/0600 inside0700 directory. Secrets/payloads excluded from Git. Original15 owner paths hash-preserved. Changed files: approved47-file PR20; closeout docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,FINANCE_A_POLICY,FINANCE_A_ACCOUNTS_OPENING,ARCHITECTURE}.md + English/Russian/日本語 (28 docs). ROADMAP unchanged: Finance A remains partial.

R-026 **Partial — deployed accounts/UZS openings**. Далее owner review production Finance → Accounts/двухличного approval. Реальные pilot cutover/source/checker/professional review/linked correction-reversal отдельно, реальные остатки автоматически не вводились. Foreign opening/historical FX/rounding/transactions/import/simulator/ledger/payroll вне release. Новый implementation/real-data batch отдельным scope.

## 2026-12-30 — Accounts/UZS release — разрешение owner и preflight

Owner разрешил push/deploy/последующий smoke. Прежнее local-only ограничение снято для этого release.

Owner-authorized accounts/UZS opening release: prior local-only restriction lifted for this approved batch; no unrelated provider/env/secret/Telegram changes. Baseline main@ae77c35, production preflight46 migrations/bright-api81, Netlify6b350d24b021e7a42bb3fc50 ready (ae77c35). Business tasks3/docs2/Inbox4/notifications18/tenants10; finance tables absent. GitHub PR/CI → backup/preflight → migration → bright-api → main/Netlify → authenticated synthetic production smoke and cleanup. Existing owner15 paths retained. No actual pilot balances inserted.

Pre-release gates now verified: fresh isolated DB **47/47 migrations**, **9 files/275/275 pgTAP PASS**. Protected public/private business schema/data backup plus previous v81 backend source retained privately; restore rehearsal in that new scratch PASS, restored tasks3/docs2/Inbox4/notifications18/tenants10. Production has legacy public.kv_store_6c2837d6 outside canonical migrations; only its table DDL from schema backup was added to scratch before data restore. Restore uses8 Auth UUID placeholders for FK only, not restored Auth credentials, Storage binaries, secrets or full disaster-recovery certification. Initial scratch seed/partial-restore guards and legacy-table mismatch were resolved only in this disposable scratch; no original DB reset. Backup files0600, directory0700. Schema/data hashes and scope in restore-proof.json. Earlier “no full47 replay/business restore” statements are historical; linked correction/professional pilot acceptance remains separate real-data scope.

Local implementation evidence305 backend/269 frontend/types0/PGlite18+75/live45/build/security retained; PR CI and production deployment/smoke results PENDING. Evidence: /tmp/ai-concierge-accounts-release-20261231/{fresh-start,fresh-pgtap,backup-schema,backup-data,backup-backend}.log; restore-proof.json; protected backup/, previous-backend/. No backup payload or credentials in Git. Changed paths: approved accounts/UZS source/migration/tests/UI/CI and four-language documentation; see previous local implementation entry.

## 2026-12-30 — Finance A — AB-D05…08 утверждены, local accounts/UZS openings реализованы

Владелец утвердил AB-D05…08 и local implementation/test/docs счетов/UZS opening; push/deploy запрещены. Baseline main@ae77c35; раньше4/8 решений и только deployed estimator. Теперь AB-D01…08 owner-approved8/8, local coding разрешён. Все20 FA-01/реальная дата/source/reviewer/go-live этим не утверждены.

Local verification: backend **305/305** (20 new), frontend **44 files/269/269** (18 new), full backend/frontend typecheck0, new backend/script lint6 files PASS; DB pgTAP **9 files/275/275** (81 new); focused PGlite finance18/18 + resource75/75 PASS. Real local Auth/Edge/PostgREST/PostgreSQL/TOTP plus read-only mobile browser UZ/EN/RU/JA: **45/45 PASS**, runtime errors0/overflow0. Browser checks read approved snapshots; they do not certify every UI mutation flow. UI mutations also have React/API tests, real mutation integrity uses Auth/HTTP/DB tests. Build Vite6.4.3 PASS: index-CNHy4r-8.js/index-r7zeDr14.css (synthetic environment, not production). Security12 files/deploy-env14/14/production dependency audit0 high-critical PASS. Existing chunk/dynamic-import/Browserslist warnings remain.

Local migration20261230135852_finance_accounts_openings.sql: private7 tables + service-only finance_accounts_command RPC; browser/direct service table DML denied; RLS+FORCE, immutable initial balances/business versions/audit, exact decimal strings and numeric(14,2), UZS-only opening. Statement-level IAM exclusive / finance shared advisory guard, per-tenant finance serialization and session locks serialize platform/membership/tenant changes and approval. No Auth schema triggers, no raw Realtime publication. New HTTP routes use verified Auth/session/expiry and request bounds8KiB/3s; approve/archive require verified recent300s TOTP+AAL2 in both Edge and DB. Metadata audit and write share one transaction; audit failure rolls back, reads fail closed. Idempotency scoped tenant/actor/key with action/payload match, version conflict409 and reauthorization before replay. Read list50/page, detail history latest100; no invented totals. Cache private/no-store.

Account states draft/active/frozen/archived/cancelled; opening draft/submitted/posted/rejected/withdrawn/cancelled. Rejected/withdrawn proposals retained; resubmission uses new proposal/version. Independent leader/company_admin checker, creator cannot self-approve through another role/session. Explicit sourceVerified confirmation required. First approved UZS opening establishes the tenant cutover date supplied by the user, never an invented pilot date; subsequent dates must match. Future cutover cannot activate early. Source type/reference and balance-as-of date are stored; this is not external evidence certification. No separate document issue-date field or file upload. Posted record overwrite/delete/reopen absent; freeze records private reason, archive preserves history. Linked correction/reversal remains a separate implementation before real-data go-live. Amount is an approved initial balance at cutover, not current bank balance/revenue/cash-flow/profit; reporting KPIs unchanged.

UI: Accounts tab beside existing CBU estimator, five-currency account drafts, own draft edit/cancel, UZS opening/source/note/date form, submit/withdraw, independent source-confirmed review/reject/approve, history/freeze/archive and existing MFA panel. Four locales, light/dark/mobile/keyboard. Tenant/token/user/role remount, hidden/offline/deny clearing, abort/generation isolation, reconnect/visible15s refetch (12s HTTP bound, not instant push revocation). No automatic mutation retries; unknown outcome offers explicit authorized receipt lookup or identical-key resend. Currency/cutover/approved amount cannot be overwritten. No finance JIT/export/connector/bank credentials; HR/manager/department/employee/platform and mixed platform/native identities denied. ACCOUNTANT gains no unrelated access.

Cleanup/read-back:40 synthetic Auth users from4 harness runs removed, memberships/notifications/Realtime hints0. Immutable synthetic history deliberately retained in8 blocked local tenants:20 accounts/4 initial balances/86 finance audit rows; no historical audit purge. Original15 owner paths hash-preserved. Existing isolated local DB upgraded/prototyped; final RPC replaced during iteration, local CLI history repaired after verification, schema_migrations47. PGlite verifies fresh finance schema in a minimal fixture; **no fresh full47-migration Supabase replay or backup/restore rehearsal claimed**. Earlier successful46-migration evidence is not relabelled. Advisor ERROR0/WARN1 (existing public vector); no new security finding.

Retained diagnostics: initial HTTP Context overload typing fixed using explicit Hono Context; SQL fixture required Auth factor timestamps/AMR id/membership full_name, and list SQL alias ambiguity was fixed before final275/275. First browser attempts stopped at closed mobile navigation and then duplicate synthetic account names; real hamburger/backdrop plus account-ID selector gave final45/45, no force-click/security bypass. Failure logs/screenshot retained. A source-copy attempt entered ignored node_modules, was stopped; only local copy/runtime touched, no repo dependencies changed. These synthetic failed attempts explain retained fixture counts. No production request/DB/env/secret/provider/push/deploy/commit in this batch.

Evidence/checkpoint: /tmp/ai-concierge-finance-accounts-local-20261230/ — {backend-full,backend-targeted,backend-types,frontend-final,frontend-types,db-verified,pgtap-full,pglite,resource-pglite,live-verified,build-final,security-final,deploy-env,audit,advisors,lint-final}.log; {live,cleanup}-proof.json; accounts-{en,uz,ru,ja}.png; initial failure logs/browser-failure files; CHECKPOINT.md. Source paths: supabase/functions/server/{index.ts,routes/finance-accounts{,.test}.ts,services/finance/accounts{,.test}.ts}; migration20261230135852; tests/database/finance_accounts.test.sql; tests/integration/finance_accounts.test.mjs; scripts/test-finance-accounts.mjs; .github/workflows/ci.yml; frontend/src/{features/finance/{api/accountsApi.ts,pages/{AccountsWorkspace,FinancePage}.tsx,__tests__/{AccountsWorkspace.test.tsx,accountsApi.test.ts}},app/{accountsTranslations,i18n}.ts,styles/workplace.css}; docs/{FINANCE_A_ACCOUNTS_OPENING,FINANCE_A_POLICY,DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE}.md + English/Russian/日本語; docs/README.md. No ROADMAP change: phase/product direction unchanged.

R-026 **Partial — local accounts/UZS openings; deployed read-only estimator**. Далее owner review local Accounts/двухличного approval. Pilot cutover/source/checker/professional review, linked correction/reversal, backup/restore/fresh full replay — real-data gates. Foreign historical FX/rounding/import/simulator/transactions/ledger/payroll отдельно. Recorded production46 migrations/bright-api81 не менялись/не перепроверялись. До отдельного push/deploy instruction только local.

## 2026-12-30 — FA-05 docs опубликованы в GitHub; Netlify отменил deploy без изменения контента

План FA-05/AB-D01…04 опубликован25 документами, main2ccba47bca5639261e84d992ce853544b93088cb. AB-D01…04 owner-approved, AB-D05…08 открыты. Только docs: accounts/openings не реализованы и не deployed. Independent-checker policy записана; real finance writes/SQL/MFA/role/env/secrets не менялись.

CI52763450798 SUCCESS: backend285/285, frontend42 files/251/251, full backend/frontend typecheck, focused PGlite75/75, deploy-env14/14, build/security/production dependency audit PASS. Netlify attempt6b350bfd4d5cc9d94a19c9fd для2ccba47 state=error: “Canceled build due to no content change”, published_at=null. Нового artifact нет, успешного app deploy не заявляем. Сохранён production6b3503b2c9e9b9a8faf17266 (775c0c7)/bright-api81. Forced rebuild/backend redeploy не выполнялись.

Production public/artifact smoke14/14 PASS:5 SPA routes200/CSP/HSTS/Finance bundle/styles/production-only endpoint/no secret-JWT/health200/anonymous Finance401. Live index-C1TQwpyr.js/index-BKTV8r7i.css прежние. Новых authenticated/mutation/role-browser tests/fixtures нет; прежние46/16 не повторялись.15 owner paths hash-preserved. Далее AB-D05 MFA, затем AB-D06…08; coding отдельно после relevant blockers. R-026 deployed read-only estimator без изменений.

Evidence: /tmp/ai-concierge-finance-ab-d04-release-20261230/{release-ci.log,release-ci-watch.log,deploy-attempt.json,artifact-smoke.log,artifact-proof.json,baseline.json,CHECKPOINT.md}. Files: initial25 docs; closeout updates docs/{DEVLOG,STATUS,FINANCE_A_ACCOUNTS_OPENING}.md + English/Russian/日本語 (12 files). Architecture/roadmap unchanged. [CI](https://github.com/sherzot/ai-business-concierge/actions/runs/52763450798) · [Production](https://ai-business-concierge1.netlify.app).

## 2026-12-30 — FA-05-01 / AB-D04 — независимое утверждение согласовано; docs release начат

Владелец утвердил AB-D04: accounting/accountant готовит и отправляет account/opening, другой active leader/company_admin проверяет и утверждает. Maker не self-approve даже с двумя ролями/сессиями. Leader-maker нужен другой checker. Ошибка возвращается с причиной; maker исправляет и отправляет снова, новая версия утверждается заново. При любой сумме. Нет независимого checker — submitted/no activation. AB-D01…04 owner-approved, AB-D05…08 открыты:4 approved policies+4 open. Cutover/source/professional review и остальные gates сохранены.

Владелец попросил deployment. Существующий25-файловый docs-only FA-05 release: GitHub → CI → Netlify production. Accounts/openings не реализованы; публикация не означает их deployment или coding/SQL/real activation approval. Backend/schema/env/secrets без изменений. Результат PENDING, evidence в следующей entry.

Docs verification:4 locales,4 approved policies+4 open;8 AB-D/12 FA-05/16 AB-T IDs per locale; local links and git diff --check PASS. Existing source/owner files/history preserved. Application/config/schema changes0. Application tests/build/deploy results recorded after CI/release. Files: approved25 docs paths (FINANCE_A_ACCOUNTS_OPENING,FINANCE_A_POLICY,PLAN,REQUIREMENTS,STATUS,DEVLOG in4 locales + docs/README); baseline main@4ce28f6. Evidence: /tmp/ai-concierge-finance-ab-d04-release-20261230/.

## 2026-12-30 — FA-05-01 / AB-D03 — точность суммы и технический максимум утверждены

Владелец утвердил AB-D03: UZS/USD/EUR/RUB максимум2 знака после запятой, JPY без дроби; целая часть максимум12 цифр. Max999999999999.99, для JPY999999999999. Лишняя дробь отклоняется, автоматического округления нет. Opening0 или положительный; negative opening/overdraft отложены. Правило для денежных сумм account/opening, не для точности CBU rate; технический максимум не spending approval limit. AB-D01…03 owner-approved, AB-D04…08 открыты:3 approved policies+5 open. Cutover дата/source/бухгалтер review, FX rounding/revaluation и оставшиеся FA01-D-09 открыты; schema/implementation не разрешены.

Далее AB-D04: maker/independent checker, self-approval и маленькая команда. Пока предложение: accounting/accountant готовит, другой active leader/company_admin утверждает; без checker submitted. Нового approval нет.

Docs-only:4 языка,3 approved policies+5 open, AB-D03 scale/max/nonnegative/rounding/CBU согласованы;8 AB-D/12 FA-05/16 AB-T ID, local links/git diff --check PASS. DEVLOG/прочие файлы сохранены. App/config/schema changes0, tests/build/migration/remote smoke0, commit/push/deploy нет. R-026 Partial — deployed read-only estimator/runtime сохранён.

Files: docs/{FINANCE_A_ACCOUNTS_OPENING,FINANCE_A_POLICY,PLAN,STATUS,DEVLOG}.md + English/Russian/日本語 (20 docs). Baseline main@4ce28f6; prior local/owner changes retained. REQUIREMENTS/ARCHITECTURE/ROADMAP unchanged. Evidence/checkpoint: /tmp/ai-concierge-finance-ab-d03-20261230/{verification.json,CHECKPOINT.md}.

## 2026-12-30 — FA-05-01 / AB-D02 — политика даты начального остатка утверждена

Владелец утвердил одну cutover дату компании/tenant: opening — остаток перед началом дня Asia/Tashkent, дальнейшие операции учитываются отдельно с начала этого дня. Начало месяца предпочтительно; конкретную дату позже выберут pilot company и бухгалтер. Пример1 января не выбранная дата. Source evidence/бухгалтер review открыты; FA01-D-07 полностью не закрыт. AB-D01 и AB-D02 policy owner-approved, AB-D03…08 открыты:2 approved policies+6 open. Coding/real activation/push/deploy не разрешены.

Далее AB-D03: currency scale/max, excess precision/rounding и negative opening. Это ещё предложение, numeric defaults/schema не утверждены.

Docs-only:4 языка согласованы по AB-D02 approval/date pending,2 approved policies+6 open;8 AB-D/12 FA-05/16 AB-T ID в каждом, local links/git diff --check PASS. DEVLOG/прочие файлы сохранены. App/config/schema changes0, tests/build/migration/remote smoke0, commit/push/deploy нет. R-026 Partial — deployed read-only estimator/runtime без изменений.

Files: docs/{FINANCE_A_ACCOUNTS_OPENING,FINANCE_A_POLICY,PLAN,STATUS,DEVLOG}.md + English/Russian/日本語 (20 docs). Baseline main@4ce28f6; prior local/owner changes preserved. REQUIREMENTS/ARCHITECTURE/ROADMAP unchanged. Evidence/checkpoint: /tmp/ai-concierge-finance-ab-d02-20261230/{verification.json,CHECKPOINT.md}.

## 2026-12-30 — FA-05-01 / AB-D01 — пять валют и UZS activation сначала утверждены

Владелец прямо утвердил счета в UZS/USD/EUR/JPY/RUB, одну валюту на счёт и сначала UZS activation. Foreign accounts подготавливаются как draft; opening activation ждёт historical CBU/rounding и остальные relevant gates. AB-D01 owner-approved, AB-D02…08 открыты:1 approved+7 open. Это не закрывает20 решений FA-01 и не разрешает coding/real-data/push/deploy. R-026 Partial — deployed read-only estimator сохранён.

Следующее решение AB-D02 — cutover date/boundary. Предложение: одна дата tenant, остаток непосредственно перед началом дня Asia/Tashkent, будущие операции с начала этого дня. Ни правило, ни конкретная дата ещё не утверждены; source evidence/бухгалтер review открыты.

Docs-only:4 языка, matching AB-D01/approval reference и1 approved+7 open;8 AB-D/12 FA-05/16 AB-T ID сохранены, local links/git diff --check PASS. История DEVLOG/owner files сохранены. App/config/schema changes0; app tests/build/migration/remote smoke0, commit/push/deploy нет, runtime не перепроверялся.

Files: docs/{FINANCE_A_ACCOUNTS_OPENING,FINANCE_A_POLICY,PLAN,STATUS,DEVLOG}.md + English/Russian/日本語 (20 docs). REQUIREMENTS/ARCHITECTURE/ROADMAP unchanged: no new capability/boundary/phase. Baseline main@4ce28f6; prior uncommitted plan/owner changes retained. Evidence/checkpoint: /tmp/ai-concierge-finance-ab-d01-20261230/{verification.json,CHECKPOINT.md}.

## 2026-12-30 — Finance A — локальный план счетов и начальных остатков

Владелец запросил конкретные работы/права/порядок; только локальные docs, без code/push/deploy. Baseline main@4ce28f6. Ранее опубликован только read-only CBU estimator. Source/migration review подтверждает отсутствие account/opening persistence/write API; appendAudit — отдельный insert, доступ к estimator не даёт write.

FINANCE_A_ACCOUNTS_OPENING.md v0.1:12 работ FA-05 с prerequisites FA-02/03/04, action/role matrix,8 открытых AB-D предложений и16 планируемых AB-T сценариев. Рекомендация: drafts5 валют, сначала UZS activation; cutover/precision/source/checker/MFA gates, independent approval+initial effect+activation+verified actor/audit/idempotency одной транзакцией. Private DB/least-privilege RPC, self-approval/platform finance JIT запрещены; posted immutable, recovery/UI scope clearing. Historical CBU/rounding FX отдельно; bank import/simulator/transactions/payroll/ERP вне объёма. Новых утверждений0; FA-01 и R-026 Partial — deployed read-only estimator без изменений.

VERIFIED docs-only:4 новых локализованных плана, каждый8 AB-D +12 FA-05 +16 AB-T table rows; ID parity/local links/git diff --check/owner-file hashes PASS. Tracked app/config/schema diff0, application tests/build/migration/browser/remote smoke0, для docs-only не запускались. PR19/bright-api81/smoke46+14+16 — прежнее evidence, не новая runtime verification. Code/commit/push/deploy/real import/remote changes нет.

Следующее точное действие FA-05-01: review AB-D01…08 и relevant UZS scope/cutover/scale-max/source/checker/MFA/recovery sign-off; затем FA-05-02/03 detailed contract и отдельное local coding approval. G1 legacy mapping/recovery/retention сохранены. Production отдельно. Готовность плана не означает policy/coding approval.

Files: docs/FINANCE_A_ACCOUNTS_OPENING.md + English/Russian/日本語; docs/README.md; docs/{FINANCE_A_POLICY,PLAN,REQUIREMENTS,STATUS,DEVLOG}.md + English/Russian/日本語 (25 files). ROADMAP/ARCHITECTURE unchanged: phase/product direction/implemented boundaries unchanged. Evidence/checkpoint: /tmp/ai-concierge-finance-accounts-plan-20261230/{baseline,verification}.json; CHECKPOINT.md.

## 2026-12-30 — CBU/Finance — production-релиз завершён

Ранее estimator/Finance UI были проверены локально, production работал на v80. По разрешению владельца выполнены push/deploy/smoke: PR19 объединён, backend/frontend опубликованы в production. Ниже приведены новые проверенные результаты.

Release: [PR #19](https://github.com/sherzot/ai-business-concierge/pull/19), release commit `2ed55b0c9eda91bbeb9e22740f8f88cc4885f96f`, main merge `775c0c737ff350ff5aaf7b7f22a93078d4e8b9dd`. [Production](https://ai-business-concierge1.netlify.app): Netlify `6b3503b2c9e9b9a8faf17266`, ready/published 2026-12-30T13:14:55.914Z; `index-C1TQwpyr.js` / `index-BKTV8r7i.css`. Supabase bright-api **v81 ACTIVE**, verify_jwt=false (existing application Auth preserved); source SHA256 `7735899564831ec90b199bac403f3378566c1a7138372c2a47eb7394ea709d12`. No migration/env/secret change; migrations46.

CI: [PR run52757082587](https://github.com/sherzot/ai-business-concierge/actions/runs/52757082587) + [main run52757523825](https://github.com/sherzot/ai-business-concierge/actions/runs/52757523825) SUCCESS. Backend285/285, frontend42 files/251/251, focused PGlite75/75, full backend/frontend typecheck0, fmt/lint/build/security12 files PASS, deploy-env14/14, production dependency audit0 high/critical. Existing chunk/dynamic-import/Browserslist warnings remain.

Production smoke: **46/46** Auth/tenant/role/CBU/browser checks, **14/14** artifact/header/health/anonymous checks, **16/16** visual checks across5 mobile variants (UZ light/dark, EN/RU/JA dark). Nine roles; leader/company_admin/accounting/accountant allowed, HR/employee/department_head/super_admin/sub_admin denied. Leader all5 currencies, foreign tenant403, synthetic role revocation403 plus UI output clearing, production-only Supabase browser requests; runtime errors0/overflow0. Visual harness retained its old “Local” log label; actual URL/project and proof are production. No application regression failure in this production run.

Cleanup:10 synthetic Auth users/4 tenants removed; independent SQL confirmed synthetic users/tenants/memberships/tasks/documents/notifications/Realtime hints all0. Business counts remain tenants10/tasks3/documents2/Inbox4/notifications18. Immutable finance audit24 rows retained, verified actor/source true, forbidden amount/rate/body payload rows0. No historical audit deletion.

Evidence/checkpoint: `/tmp/ai-concierge-finance-release-20261230/` — `{pr-ci,main-ci,backend-deploy,production-smoke,production-visual,artifact-smoke}.log`, `{backend,deploy,browser,artifact,cleanup}-proof.json`, `visual/browser-visual-proof.json`, screenshots, previous backend source/manifest and preserved-file hashes; credentials excluded from Git. Changed paths: approved41-file Finance release (see previous entry/PR19); closeout updates `docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,FINANCE_A_POLICY}.md` + `English/`, `Russian/`, `日本語/` equivalents. Application source unchanged by closeout.

R-026 **Partial — deployed read-only estimator**. Finance A полностью не завершён. Bank import, simulator, ledger/posting, хранение реальных финансовых записей, historical recognition, rounding и closing требуют отдельного scope. Повторная авторизация через15s не означает мгновенный push revoke. Следующий шаг: review production Finance владельцем; затем acceptance и policy/audit/permission contract для accounts/write/approval. Для текущего релиза дополнительных разрешений не требуется; для следующего write scope требуется.

## 2026-12-30 — CBU/Finance release — разрешение owner на push/deploy

Owner разрешил GitHub push, production deploy и smoke CBU estimator/Finance UI. Local-only снят для41-file release. Baseline main@0ed7441; PR CI → bright-api backend → main/Netlify frontend → real production Auth/CBU/browser smoke → synthetic cleanup. Preflight46 migrations/bright-api80, Netlify6b34bffa35b4504167b9aa63 ready; tasks3/docs2/Inbox4/notifications18/tenants10. SQL/env/provider-secret без изменений. Локальные285 backend/251 frontend/45 role checks/5 visual variants сохранены; release PENDING.

Files: approved41-file Finance release; four-language documentation. Evidence: /tmp/ai-concierge-finance-release-20261230/. Previous backend source kept privately; no credentials in Git.


## 2026-12-30 — Finance A — локальный live CBU estimator и Finance UI

Owner разрешил CBU/local Finance UI/tenant-role tests/docs; push/deploy не разрешены. Baseline main@0ed7441, предыдущие FA-01/domain изменения сохранены. Ранее был только pure domain.

POST /finance/estimate проверяет Auth subject/session, native_session_active, active DB tenant/membership и platform exclusion. Leader/company_admin/accounting/accountant разрешены, HR/employee/manager/department_head/platform/unknown запрещены. Tenant header проверяется membership; body только amount/currency1024 bytes/3s. No-store, metadata audit fail-closed с server trace без amount/body. После CBU повторная Auth/session/tenant/role проверка. Alias accountant получает только finance; иных grants/RLS/migration нет.

CBU: fixed HTTPS host/currency/date, redirect:error,8s fetch/body timeout,32KiB bound, JSON/currency/rate/nominal/effective-date validation. Asia/Tashkent date. Date-specific response подтверждает prior effective rate; future deny. Не сертификация historical accounting/revaluation. Public evidence cache60s/max8 без private amount/tenant/result, failed-rate/Google fallback нет. Latest — observed within60s, effective date/fetched_at отдельно.

Finance UI: decimal/five currencies/exact UZS/source/rate/nominal/effective/as-of/fetched; UZS без CBU. UZ/EN/RU/JA/mobile/light/dark, explicit estimate. Reset token/user/tenant/role; input/hidden/offline clear, abort/generation guard. Через15s visible result очищается и reauthorize/recalculate, client timeout12s; error не0. Не immediate push revoke.

VERIFIED local: backend285/285 (263+6 CBU+16 HTTP), frontend42 files/251/251 (29 новых), full backend/frontend typecheck0, lint/fmt6 files. Vite6.4.3 index-DQpWZKqc.js/index-gPo5NzZX.css, security12 PASS, deploy-env14/14, production audit0 high/critical. Real local Auth/Edge/PostgreSQL/Chromium+public CBU:39 native checks/7 identities и6/6 platform checks/2 роли; всего relevant45 check для9 ролей.5 валют leader, foreign tenant deny, live revoke403/15s clear; audit/session unit.5 locale/theme/mobile variants16/16 PASS, errors/overflow0; dark input screenshot просмотрен. Не production smoke.

Диагностика сохранена: mock fetch signal type и lint inner declaration исправлены; h1/h2/admin aside selectors уточнены; select accessibility и dark input color исправлены. Причина одного repeated company_admin cross-currency UI timeout независимо не доказана; scope пересмотрен: leader all-currency плюс USD permission/UI каждой роли. Native harness прошёл39 check и остановился на admin selector, отдельный platform6/6 PASS; split записан в acceptance-summary.json. Для mobile visual использован настоящий hamburger/backdrop flow, final16/16 PASS. Нет force-click/gate bypass. Старые chunk/dynamic-import/Browserslist warnings остаются.

Независимый local SQL cleanup finance-ui Auth/tenants/memberships/docs/tasks/notifications/hints —0; immutable audit сохранён.15 owner paths hash-preserved. Remote DB/Auth/env/secrets не менялись. Bank import/simulator/ledger/posting/historical recognition/rounding/closing/real financial storage вне scope. R-026 Partial — local integrated estimator. Далее owner review local Finance, acceptance следующего accounts/write/approval scope. Publication требует отдельного разрешения.

Files: .github/workflows/ci.yml; supabase/functions/server/{index.ts,routes/finance{,.test}.ts,services/finance/cbu{,.test}.ts}; frontend/src/{App.tsx,app/{i18n,financeTranslations}.ts,features/finance/{api/financeApi.ts,pages/FinancePage.tsx,__tests__/{FinancePage.test.tsx,financeApi.test.ts}},styles/workplace.css}; docs/{FINANCE_A_POLICY,DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE}.md + English/Russian/日本語. Existing finance foundation source/tests and all prior work preserved.

Evidence: /tmp/ai-concierge-finance-live-20261230/{backend-verified,backend-types-verified,lint-verified,frontend-verified,frontend-types-verified,build-delivery,security-delivery,deploy-env,audit,browser-native,browser-admin,browser-visual-final}.log; {acceptance-summary,cleanup-proof,browser-native-proof,browser-admin-proof,browser-visual-proof}.json; actual local screenshots. Failed harness attempts retained. Credentials remain outside Git.


## 2026-12-30 — Finance A — локальная разработка начата, bank integration отложена

Owner запросил development по D-01…D-05, отложив сложность D-06 bank/import. Разрешён bounded local foundation coding; прежний no-code для этого scope исторический. Все20 решений не блокируют изолированный модуль, но posting/real-data/go-live требуют соответствующих закрытых вопросов. D-06 Deferred, D-01…D-05 Partial;14 Open+5 Partial+1 Deferred/0 closed. Bank reconciliation target сохранён.

VERIFIED: services/finance/foundation.ts — frozen pilot settings, currency/decimal-string validators, exact BigInt amount×rate/nominal estimate с source/effective-date/fetched_at/nominal и estimated status.128-character bound не rounding policy. Non-terminating decimal требует ROUNDING_POLICY_REQUIRED. Float/exponent, unknown currency, missing/wrong source, future rate, invalid date/rate/nominal отклоняются. Prior rate требует explicit caller applicability, не authorization/live CBU proof.

Нет HTTP/DB/Auth/Storage/Realtime/frontend wiring или CBU feed call; pure estimator на переданном synthetic/validated evidence. Pilot config не grant всем tenant. Posting/snapshot/revenue нет. Live estimator/UI/tenant API/CBU adapter — далее. R-026 Partial — local domain foundation, не acceptance финансового продукта. Recognition/rounding/applicability/freshness/privileged audit contract нужны.

VERIFIED local Deno2.1.14: targeted finance12/12; full CI backend list263/263; lint/fmt2 files PASS; full server/index.ts + bright-api/index.ts + finance typecheck0. CI workflow now includes finance tests/quality paths. No new remote CI/build/deploy/browser/DB/CBU acceptance; frontend unchanged. Synthetic rates only, not market quotations. Evidence: /tmp/ai-concierge-finance-foundation-20261230/{tests-final,backend-tests,lint-final,fmt-final,types-final}.log. Initial fetch-time review added impossible-date and millisecond regression coverage before final263/263.

Далее read-only estimator tenant/API permissions и CBU adapter applicability/freshness/error contract, затем Finance UI. Bank import/simulator/posting/real finance требуют отдельного scope. Push/deploy не разрешены.

Files: supabase/functions/server/services/finance/{foundation,foundation.test}.ts; .github/workflows/ci.yml; docs/{FINANCE_A_POLICY,DEVLOG,STATUS,PLAN,REQUIREMENTS}.md + English/Russian/日本語. Baseline main@0ed7441, prior FA-01 work preserved, no commit/push/deploy. Checkpoint: /tmp/ai-concierge-finance-foundation-20261230/.


## 2026-12-30 — D-05 — платформа выбрана основным финансовым регистром

Owner утвердил нашу платформу основным финансовым регистром со сверкой банковских выписок. Approved platform записи — register authority; выписка — evidence реального bank movement и reconciliation. Нет тихой подмены регистра или duplicate posting.

D-05 partial: object/field mapping, import/sync direction, opening balances, settlement links и conflict reviewer authority ещё требуют выбора. Review queue/no silent overwrite — design proposal, approver не назначен автоматически.15 Open +5 Partial/0 closed; R-026 Planned. Далее D-06: bank/provider, реальный statement format, minimal read-only import. Предложение: CSV/XLSX upload если банк поддерживает; bank API/accounting connector позже отдельным scope. Format/provider не утверждены, R-026 integration acceptance не завершён.

Docs-only verification:4 locales/20 decision IDs each,15 Open+5 Partial/0 closed; historical DEVLOG preserved; local links/git diff --check PASS. App code/config/schema changes0, app tests/build0. No commit/push/deploy; baseline main@0ed7441. Files: docs/{FINANCE_A_POLICY,DEVLOG,STATUS,PLAN,REQUIREMENTS}.md + English/Russian/日本語. Checkpoint: /tmp/ai-concierge-fa01-d05-20261230/. Next: D-06 bank/provider and statement format review.


## 2026-12-30 — D-04 — календарный год, месяцы и Ташкент выбраны

Owner выбрал календарный год1 января–31 декабря, месячные accounting периоды и Asia/Tashkent. Это scope периода/timezone, не утверждение statutory framework или подробных recognition/late-import правил.

D-04 partial: effective/recognition/cutoff mapping, late imports и close/reopen authority остаются на review бухгалтера/D-12. Exclusive boundary следующего месяца00:00 и UTC timestamp/local accounting date — предложения detailed design.16 Open +4 Partial/0 closed, R-026 Planned. Далее D-05 authority для account/transaction/invoice/settlement/balance, sync direction и conflict reviewer. Platform register/bank evidence/external accounting не должны повторно post одно событие.

Docs-only verification:4 locales/20 decision IDs each,16 Open+4 Partial/0 closed, historical DEVLOG preserved, local links/git diff --check PASS. Application changes/tests/build0. Baseline main@0ed7441; no commit/push/deploy. Files: docs/{FINANCE_A_POLICY,DEVLOG,STATUS,PLAN,REQUIREMENTS}.md + English/Russian/日本語. Checkpoint: /tmp/ai-concierge-fa01-d04-20261230/. Next: owner D-05 source-authority review; earlier professional reviews remain pending.


## 2026-12-30 — D-03 — выбран accrual и отдельный cash-flow

Owner явно утвердил метод начисления (accrual) с отдельным cash-flow. Одна recognition basis и отдельный отчёт движения денег, без переключения cash/accrual для изменения прибыли. Доход/расход относится к периоду признания; поступления/платежи и AR/AP отдельно.

D-03 Partially approved: классификация advance/fee/refund/loan/capital, service recognition evidence/date и gross/operating/net ожидают бухгалтера. D-01/D-02 follow-up сохранены;17 Open +3 Partial/0 closed, R-026 Planned. D-04 предложение: год1 января–31 декабря, месячные периоды, квартальные/годовые агрегаты, Asia/Tashkent; start inclusive/end exclusive до00:00 следующего месяца. UTC system timestamp и local accounting date отдельно; late import не меняет closed period молча, close/reopen D-12.

Docs verification:4 locales,20 decision IDs each; D-03 partial/D-04 Open; local links and git diff --check PASS. Historical DEVLOG preserved. Application code/config/schema changes0, app tests/build0. No commit/push/deploy. Baseline main@0ed7441. Files: docs/{FINANCE_A_POLICY,DEVLOG,STATUS,PLAN,REQUIREMENTS}.md + English/Russian/日本語. Checkpoint: /tmp/ai-concierge-fa01-d03-20261230/. Next: owner D-04 period/timezone selection.


## 2026-12-30 — D-02 — owner утвердил политику даты курса

Owner утвердил: booked UZS по курсу CBU, действующему на applicable accounting дату; estimator по последнему опубликованному сейчас действующему курсу; без новой публикации предыдущий курс только при подтверждённом действии; historical rate не проверен — posting block, estimator stale/unavailable. Posted значения не меняются молча по текущему курсу. CBU Date/requested date/fetched_at/nominal раздельны.

Mapping recognition даты по виду операции требует review бухгалтера; timezone/calendar D-04, revaluation и D-09 precision/rounding открыты. D-02 partial:18 Open +2 Partial/0 closed; D-01 framework/reviewer pending, R-026 Planned. Далее D-03 cash vs accrual. Предложение: accrual income/expense и отдельный cash-flow view, не две конкурирующие basis и пока не approval.

Docs-only:4 locales/20 decision IDs each, historical DEVLOG preserved; local links/git diff --check PASS. App code/config/schema changes0; app tests/build0. No commit/push/deploy. Baseline main@0ed7441. Files: docs/{FINANCE_A_POLICY,DEVLOG,STATUS,PLAN,REQUIREMENTS}.md + English/Russian/日本語. Checkpoint: /tmp/ai-concierge-fa01-date-20261230/.


## 2026-12-30 — D-02 — CBU утверждён как источник курса

Owner явно выбрал CBU для accounting и estimator. UZS base/accounting/report, UZS/USD/EUR/JPY/RUB, estimator сначала/simulator позже сохранены. Provider утверждён; effective-date/timezone, missing-day/outage, rate type, revaluation и D-09 rounding открыты. D-02 partial,18 Open +2 Partial/0 closed; R-026 Planned. Google не выбран, auto fallback нет.

Далее date policy: предложение — действующий на operation/recognition дату курс CBU для accounting с review бухгалтера; последний опубликованный сейчас действующий курс для estimator, future-effective не применять раньше. Requested date/CBU Date/fetched_at/Nominal раздельны. Предыдущий курс только при подтверждённом действии; non-publication не равна outage. Непроверенный historical rate блокирует posting, estimator stale/unavailable. Date/failure policy пока не утверждена.

Docs-only: policy/DEVLOG/STATUS/PLAN synchronized in4 locales;20 IDs per policy; local links/git diff --check PASS; app changes/tests/build0. No commit/push/deploy. Baseline main@0ed7441. Files: docs/{FINANCE_A_POLICY,DEVLOG,STATUS,PLAN}.md + English/Russian/日本語. Checkpoint: /tmp/ai-concierge-fa01-cbu-20261230/. D-01 framework/reviewer remains pending.


## 2026-12-30 — D-02 — сначала estimator, simulator позже

Owner утвердил планирование estimator первым, simulator — позже. Утверждён порядок, не implementation и не Google/CBU provider. UZS base/accounting/report, original currency и UZS/USD/EUR/JPY/RUB сохраняются. FX source/date/review открыты;18 Open +2 Partial/0 closed.

Предложение для review: официальный CBU API; для booked UZS курс на согласованную бухгалтером effective operation/recognition дату, для estimator последний опубликованный действующий курс. Rate date/nominal/source/fetched_at раздельны. Нет данных — unavailable/stale, без ложного real-time/тихого Google fallback. Реальный банковский курс/комиссия — отдельное evidence. Provider/date ещё не утверждены.

Docs-only: four policy summaries, STATUS/DEVLOG/PLAN synchronized;20 decision IDs per locale, local links and git diff --check PASS. Code/schema/config changes0; app tests/build0; no commit/push/deploy. D-01 framework/reviewer pending, R-026 Planned. Files: docs/{FINANCE_A_POLICY,STATUS,DEVLOG,PLAN}.md + English/Russian/日本語. Checkpoint: /tmp/ai-concierge-fa01-estimator-20261230/. Next: owner selects FX provider/date proposal; accountant recognition/rounding review remains.


## 2026-12-30 — D-02 — UZS base/accounting и общий report утверждены

Owner утвердил original-currency операции, UZS base/accounting и общий report. UZS/USD/EUR/JPY/RUB сохранены. FX source/rate/date/revaluation/rounding открыты; D-02 partial,18 Open +2 Partial/0 closed. Google estimator и what-if simulator — предложения, не approval implementation/provider. Source/as_of/stale обязательны в предложении, сценарии не меняют posted/approved reports. Google accuracy/usage restrictions требуют review commercial rights/API/currency coverage.

Docs-only: policy/STATUS/DEVLOG/PLAN synchronized UZ/EN/RU/JA; local links and git diff --check PASS. App tests/build0; no code/config/schema/import/commit/push/deploy. Next: FX source/date and estimator/simulator scope review; D-01 framework/reviewer pending. Files: docs/{FINANCE_A_POLICY,STATUS,DEVLOG,PLAN}.md + translations.


## 2026-12-30 — FA-01 D-02 — выбраны UZS/USD/EUR/JPY/RUB

Owner выбрал UZS/USD/EUR/JPY/RUB. Policy v0.3, D-02 owner-01:18 Open +2 Partial (D-01/D-02),0 closed. Base/report currency, account mapping, FX source/type/date/conversion/revaluation и rounding не выбраны. UZS base/report только предложение; список не подтверждает реальные accounts/transactions. D-01 framework/reviewer pending, R-026 Planned.

Далее owner подтверждает UZS base/report или другой вариант, затем FX/accountant review. Code/import/push/deploy не разрешены.

Docs checks:4 locales ×20 IDs;18 Open/2 Partial/0 closed,26 policy link targets, prior DEVLOG preserved,15 owner paths preserved, git diff --check PASS. Application code/config/schema changes0; app tests/build0 (docs-only). Baseline main@0ed7441; no commit/push/deploy. Files: docs/FINANCE_A_POLICY.md + English/Russian/日本語; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS}.md + translations. Evidence: /tmp/ai-concierge-fa01-d02-20261230/.

## 2026-12-30 — FA-01 D-01 — выбран pilot сервисного MChJ в Узбекистане

Owner явно утвердил сервисное MChJ в Узбекистане для первого pilot. Policy v0.2: вместо20 Open в v0.1 теперь19 Open +1 Partially approved, полностью закрытых0. D-01 owner-01 содержит chat approval/rationale. Реальная компания/реквизиты, accounting framework, professional reviewer/approval, tax regime, currency/basis/cutover не выбраны. D-02 UZS-only/UZS+нужные foreign accounts/multi-currency — предложения без currency/FX approval. R-026 Planned.

Далее D-02: реальные валютные операции и выбор owner base/account/report currency; FX source/time/precision review при необходимости. D-01 framework/reviewer остаётся открытым. Code/schema/config/remote test/push/deploy нет; прежние owner файлы сохранены.

Docs verification:4 locales/20 decision IDs each,26 policy local link targets,19 Open +1 Partial in each policy, historical DEVLOG suffix preserved,15 user paths preserved; git diff --check PASS. Application tests/build0: docs-only. Baseline main@0ed7441 remains unchanged; no commit.

Files: docs/FINANCE_A_POLICY.md + English/Russian/日本語; docs/README.md; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS}.md + English/Russian/日本語. Evidence/checkpoint: /tmp/ai-concierge-fa01-d01-20261230/.

## 2026-12-30 — FA-01 — локально оформлен проект учётной политики и scope

Owner разрешил документирование FA-01 политики, scope Finance A и решений для утверждения; code/push/deploy не разрешены. Baseline main@0ed7441fb4686616d199e4e9fef4e43a4741aa03. Ранее были target design и порядок работ в чате, без отдельного policy/decision register.

Создан FINANCE_A_POLICY.md v0.1 Draft: полный scope Finance A и early partial slice, вне scope ERP B/payroll/tax/funds,12 target principles,20/20 Open решений с reviewers, sign-off,10 плановых synthetic acceptance сценариев, зависимости FA-02…FA-12. Новых policy-choice approvals0; jurisdiction/currency/basis/provider/rounding/retention/approvers не выбраны. Drafting завершён, policy approval открыт. R-026 Planned.

VERIFIED docs-only:4 policy/review документа, одинаковые20 decision ID в каждом языке (80 rows),10 canonical scenarios и26 local link targets PASS;15 прежних user-owned path сохранены. App code/config/schema diff0; app test/build/DB/remote smoke0 (не требуются для этого batch). Прежний production snapshot — история, не новый live check. README index, PLAN/REQUIREMENTS и UZ/EN/RU/JA DEVLOG/STATUS синхронизированы. ROADMAP/ARCHITECTURE не менялись, направление/границы прежние. No commit/push/deploy.

Далее owner/бухгалтер отвечают и утверждают FA01-D-01…D-07 context/source/cutover, затем D-08…D-20 controls/acceptance. N/A требует причины/approval. Для следующих FA-02/G4 implementation или real import нужен отдельный scope/разрешение.

Files: docs/FINANCE_A_POLICY.md + English/Russian/日本語 review summaries; docs/README.md; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS}.md + English/Russian/日本語. Evidence: /tmp/ai-concierge-fa01-20261230/{verification,preserved-files}.json.

## 2026-12-30 — LP и ролевые dashboard выпущены в production

Разрешённые владельцем push/deploy/smoke выполнены. Ранее новый LP и native/platform dashboard были только локально. Release6311e192d56630d95c3e03b44be17e32bafaf016 (45 файлов) через [PR18](https://github.com/sherzot/ai-business-concierge/pull/18) merge в main dd84ec62085358b1fc9e56bfa6469c76d8c05ea5. Release branch сохранена; старые owner diagrams, * 2.* и supabase/.branches не изменены. Прежние local-only/pending записи исторические.

В production доступны LP UZ/EN/RU/JA, явно synthetic public demo, native contact/login, пять native рабочих столов на реальных task/Inbox/HR API и отдельные Super/Sub Admin metadata dashboard. Server ACL — источник полномочий; Finance/Payroll/Messenger/editor остаются в планах. Public Telegram CTA удалены, backend retirement не выполнен. У OFL убран один trailing whitespace без изменения условий. Backend/schema/env/secret/provider и Telegram activation не менялись:46 migrations, bright-api80 ACTIVE/verify_jwt=false подтверждены.

[PR CI52709863134](https://github.com/sherzot/ai-business-concierge/actions/runs/52709863134) и [main CI52710342261](https://github.com/sherzot/ai-business-concierge/actions/runs/52710342261) SUCCESS: frontend40 files/222/222, Deno251/251, focused PGlite75/75, full frontend/backend typecheck0, fmt/check/lint, deploy-env14/14, production audit0 high/critical, build/security12 files PASS. Локальные51 role checks и прежний pgTAP использованы повторно; новый full DB replay не заявлен.

[Netlify production6b34be2a17f35e9e3212f10e](https://app.netlify.com/projects/ai-business-concierge1/deploys/6b34be2a17f35e9e3212f10e) ready/published2026-12-30T08:18:15.657Z, commitdd84ec6, Git CD/manual_deploy=false,27s; secrets scan87612 files/matches0. Прежний deploy6b34791b237126f3a5ea6f6a. Live index-BUgLf660.js / index-Duik9eNc.css. Последующие docs-only commit не меняют application artifact.

Production smoke16/16 route/asset/CSP/HSTS/endpoint-isolation/no-secret/health PASS. Public LP4 locale/theme/viewport variants PASS, private API calls0, Inter загружен, runtime errors0/overflow0. Реальные Chromium/Supabase Auth/Edge/PostgreSQL:7 ролей59/59 PASS — заголовки ролей,3 метрики равны scoped API, authorized task, employee private-task isolation, HR directory, foreign-tenant/native-platform deny, metadata-only admin endpoints и Sub menu limits; desktop1440×1000/mobile390×844, employee dark EN/RU/JA и native task navigation. Production mobile screenshot просмотрен. Это не полный E2E всех legacy module/JIT/provider/mutation; company-status UI guard проверен unit тестами.

Диагностика сохранена: preview addInitScript вызвал localStorage в sandbox iframe Netlify; helper ограничен top frame, после чего4 variants PASS. Первый artifact smoke ошибочно нашёл synthetic ref в alphabet substring; существующий endpoint extractor дал16/16 PASS. Первый role run ожидал403 для /dashboard deny, тогда как requireTenant возвращает401; после согласования контракта59/59 PASS. Это изменения harness, без post-release application patch. Старые chunk/dynamic-import/Browserslist warnings остаются.

Независимый SQL cleanup: удалены14 synthetic Auth users и4 tenant за две попытки; matching memberships/employee_profiles/tasks/docs/chunks/Inbox/notifications/Realtime hints —0. Immutable audit сохранён. Business counts равны preflight: tasks3/docs2/Inbox4/notifications18/tenants10. Credentials/private payload в документах нет.

R-023/R-030 Partial — deployed; полный native onboarding/workflow, Messenger/editors/Finance/Payroll остаются. R-031 Planned, выпущено только удаление public CTA. Следующий шаг: owner review production LP/ролей и acceptance по feedback; остаток G1 recovery/legacy mapping/retention и G2/G3/G4 в [PLAN](PLAN.md). Новый scope требует отдельного разрешения.

Files: approved45-file frontend/docs release in PR18; closeout docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE}.md + English/Russian/日本語.

Evidence: /tmp/ai-concierge-ux3-release-20261230/{pr-ci,main-ci,preview-public-final,production-public,production-workdesks-final,artifact-verified}.log; {deploy-proof,artifact-proof,public-proof,workdesk-final-proof,cleanup-proof,committed-manifest,preserved-files}.json; production screenshots. Failed harness logs/proofs retained; no credentials in Git.

## 2026-12-30 — LP/workdesk release — разрешение владельца на push/deploy

Владелец разрешил GitHub push, production deploy и smoke после deploy для нового LP и dashboard. Прежнее local-only ограничение снято для этого45-файлового frontend/docs release. Baseline main@3af9e2f; release branch/PR CI → main/Netlify Git CD → настоящий production public и7-role browser/Auth/API smoke → synthetic cleanup. Backend/schema/env/secret/provider и Telegram activation не меняются. Production preflight46 migrations, прежний bright-api80, Netlify6b34791b237126f3a5ea6f6a; tasks3/docs2/Inbox4/notifications18/tenants10. Локальные222 tests/51 role checks/4 public variants PASS используются повторно; новые CI/deploy/smoke PENDING. Посторонние копии/диаграммы сохранены.

Files: approved45-file release; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE}.md + English/Russian/日本語. Evidence: /tmp/ai-concierge-ux3-release-20261230/.

## 2026-12-30 — LP и ролевые рабочие столы — реальный локальный frontend

Владелец разрешил реализовать настоящий frontend локально вместо отдельных макетов и удалить ненужные макеты. Baseline main@3af9e2fb4158512374e4dbae8d3801bce2fa4946. Commit/push/deploy и удалённые изменения БД не выполнялись. Production46 migrations/bright-api80 и Netlify6b34791b237126f3a5ea6f6a относятся к предыдущему релизу.

LP поддерживает UZ/EN/RU/JA, клавиатурное demo пяти ролей с явной пометкой synthetic, честные статусы доступно/частично/в планах, native contact/login CTA, Digital Office preview и security. Public demo не вызывает private API. Telegram CTA удалены из LP/contact; backend sunset не выполнен. Добавлены локальный Inter WOFF2 и лицензия OFL.

Пять native рабочих столов: руководитель, HR, бухгалтер, начальник отдела, сотрудник и прежние alias ролей. Данные поступают из существующих dashboard/Inbox/tasks/HR API. canAccess фильтрует действия; серверный ACL остаётся источником полномочий. Метрики: activeTasks, tasksOverdue и документы metadata.status=review, а не все документы. Preview — часть разрешённого списка. Scoped state изолирован при смене token/user/tenant/role; есть loading/error/empty/reload. Удалены вымышленные revenue/AI task counts/health и итоги участников из длины списка. Finance/Payroll/Messenger/editor остаются в планах или недоступны; backend этих функций не добавлен.

Super/Sub Admin разделены с native tenant content и используют platform metadata. Sub Admin видит ограниченную навигацию и свой MFA; изменение статуса компании в UI/handler доступно только Super Admin. Серверная авторизация сохранена. Super Admin имеет переходы JIT/audit/security без постоянного доступа к tenant content. Исправлено сжатие mobile header; проверены reduced motion, dark и языки.

По разрешению владельца удалён ровно21 design-only файл этого batch:17 SVG, review HTML, manifest, TTF и копия OFL. Runtime WOFF2/OFL сохранены. Старые диаграммы владельца, * 2.* копии, supabase/.branches и исторический audit не изменены. /tmp screenshots — доказательства проверки.

VERIFIED локально: frontend40 files/222 tests PASS, typecheck0; Vite6.4.3 build PASS, security12 files PASS, deploy-env14/14, production dependency audit0 high/critical. Настоящие локальные Supabase Auth/Edge/PostgreSQL и Chromium:7 ролей51/51 PASS — scoped metric/API, native/platform границы, HR, task action сотрудника, desktop/mobile, dark и EN/RU/JA. Public LP4 языковых/экранных варианта PASS, private API calls0, Inter загружен, overflow0. Это не full E2E всех старых модулей. Первому итоговому unit запуску не передали synthetic Vite env:13 suite остановились при import; исправленный запуск40/222 PASS. Ранняя ошибка locale-init browser harness исправлена, логи сохранены. Прежние chunk-size/dynamic-import и Browserslist warnings остаются.

Независимый SQL read-back cleanup: UX3 synthetic Auth users/tenants/memberships/tasks/docs/Inbox/Realtime hints — везде0. Immutable audit сохранён, credentials/private payload в документах нет.

Далее: владелец смотрит локальный LP и7 ролей; первое действие — оформить feedback в acceptance criteria. R-023/R-030 Partial — local; R-031 Planned, удалены лишь public CTA. Полный onboarding, editors/Messenger/Finance/Payroll и Telegram retirement — отдельный scope. Push/deploy требуют нового разрешения владельца.

Files: frontend/src/{App.tsx,app/{i18n,workplaceTranslations}.ts,features/{landing,workplace,reports,admin,auth},styles/{fonts,globals,workplace}.css}; frontend/public/fonts/{inter-variable.woff2,Inter-OFL.txt}; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE}.md + English/Russian/日本語.

Evidence: /tmp/ai-concierge-ux3-20261230/{tests-final,types-delivery,build-delivery,security-delivery,deploy-env,audit,workdesk-delivery,public-review}.log; {workdesk-final-proof,public-proof,cleanup-readback,deleted-mockups}.json; runtime screenshots. Private local evidence, not committed. Build: Node22.18.0 / Vite6.4.3; index-B_MAJHUJ.js, index-B4Blfi2Q.css. Checkpoint: main@3af9e2f, local working tree only; no commit/push/deploy authorization for this batch.

## 2026-12-30 — JIT/MFA UI и ownership развёрнуты в production

Разрешённые owner push/deploy/smoke выполнены. Ранее45 migrations/bright-api79, UI/ownership только локально. Release5a9f2ea32b983bd064c0ca96cd3a9ab6b1fc649a через PR17 объединён в main3b61e3bce2467f862819bb04e8902b0fdb7112f2; release branch сохранена. Старые local-only/pending записи исторические, эта запись актуальна.

[PR17](https://github.com/sherzot/ai-business-concierge/pull/17); [PR CI52669973985](https://github.com/sherzot/ai-business-concierge/actions/runs/52669973985); [main CI52670485590](https://github.com/sherzot/ai-business-concierge/actions/runs/52670485590); [Netlify production6b34791b237126f3a5ea6f6a](https://app.netlify.com/projects/ai-business-concierge1/deploys/6b34791b237126f3a5ea6f6a).

Production46 migrations, bright-api80 ACTIVE, verify_jwt=false сохранён. Применена только20261230025626_ownership_review.sql; без seed/role/provider/env/secret и deploy других functions. Catalog read-back: service-only RPC, browser/anon EXECUTE=false, service private-audit SELECT/DELETE/TRUNCATE=false, RLS+FORCE/append-only trigger. Порядок backup→migration→backend→main/Netlify. Netlify ready/published2026-12-30T03:23:37.484Z, commit3b61e3b; предыдущий ready deploy6b347252df9f21e07fd7ac05/5e5637d. /,/app,/admin/security HTTP200; live index-C_pWeKEK.js содержит UI/ownership path/точный production ref, CSP/HSTS, secret-shaped key отсутствует. Последующие docs-only commits не меняют app artifact.

PR/main CI SUCCESS: PGlite75/75, Deno251/251, frontend37 files/183/183, full backend/frontend typecheck0, fmt/check/lint, deploy-env14/14, production dependency audit0 high/critical, build/security10 files PASS. Предыдущие неизменённые local pgTAP194/194 и browser23/23 повторно использованы. Реальный production Chromium/Auth/Edge smoke36/36 PASS: fresh MFA deny/UI message, TOTP/AAL2 двух ролей, document/task/Inbox ownership,409 повтор, foreign tenant/recipient deny, platform ownership403 при AAL2, pending/no read, self-approval deny, независимое approve руководителем, только approved content, browser read/15s auto-hide, mobile390×844 overflow0, revoke/403/UI reload, employee own-MFA-only, assigned owner read200, все browser Supabase requests в production. Screenshot проверен. Full legacy E2E/live AI/provider/audit-outage injection не заявляются.

SQL независимо подтверждает0 synthetic Auth users/memberships/documents/tasks/Inbox/notifications/hints. Final run4 users/2 tenants, оба предыдущих harness run по4 user тоже очищены (всего12). Один blocked synthetic tenant сохранён для JIT FK/audit, grant revoked. Ownership listed2/assigned3 с точным actor/recipient, JIT reads2, public metadata audit36 сохранены. Historical audit purge нет. Business counts равны preflight: tasks3/docs2/Inbox4/notifications18; tenants9→10 только из-за blocked fixture. Реальные legacy owners не менялись.

Private backup: schema203191 bytes/data4817531 bytes и v79 source, /tmp/ai-concierge-jit-release-20261230; файлы0600/directory0700/SHA256 manifest. Первый параллельный data dump получил temporary CLI login authentication error; последующий dump exit0/полный файл подтверждён. Старые collation153.120/153.121 и circular-FK data-only warnings сохранены; restore rehearsal нет. Footer check адаптирован к CLI no-comments. Первый scanner остановился на Japanese Git quotePath; NUL-delimited48/48 PASS. Два первых browser run остановились на factor-list loading и слишком точном nested-label selector после MFA; scoped combobox wait дал36/36. Это исправления harness, application source после deploy не менялся. Логи/proofs сохранены.

Production advisor ERROR0/WARN3/INFO1; прежние public vector/extension versions/leaked-password protection. Автоматических paid-plan/extension/grant изменений нет. Остаются реальный legacy owner mapping с владельцем, factor recovery/removal, broader browser regression, historical retention и общий CRUD atomic human actor/outcome. Finance/models/snapshots отдельно. G1/R-029 Partial. Далее review acceptance/scope оставшихся работ, новое coding требует отдельного разрешения. [public extension](https://supabase.com/docs/guides/database/database-linter?lint=0014_extension_in_public), [extension versions](https://supabase.com/docs/guides/database/database-linter?lint=0022_extension_versions_outdated), [leaked-password protection](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection).

Files: approved48-file release in PR17; supabase/migrations/20261230025626_ownership_review.sql; server ownership routes and frontend security feature; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,JIT_SUPPORT_ACCESS}.md + English/Russian/日本語 closeout.

Evidence: /tmp/ai-concierge-jit-release-20261230/{backup-manifest,frontend-smoke,smoke-proof,cleanup-proof,advisor-summary}.json; {pr-ci,main-ci,production-migration,production-backend,production-smoke-final}.log; production-jit-mobile.png; both failed harness logs/proofs retained. Private schema/data and previous backend source are outside Git. No credentials or private business payload in documentation.


## 2026-12-30 — JIT/MFA + ownership release — owner authorization

Владелец разрешил push JIT/MFA UI и ownership в GitHub, production deploy и последующий smoke. Прежнее ограничение local-only отменено для этого release. Baseline main@5e5637d; local frontend183/backend251/pgTAP194/PGlite75/browser23 PASS, full backend typecheck0. Production preflight45 migrations/bright-api79; tasks3/documents2/Inbox4/notifications18/tenants9. GitHub CI/preview →private backup →migration46 →bright-api →main/Netlify →synthetic MFA/JIT/ownership smoke и cleanup. Результаты PENDING, итоговая запись будет добавлена. Реальный owner mapping и audit purge вне scope.

Files: approved JIT/MFA/ownership source, migration, tests and four-language documentation. Existing duplicate files/diagrams and supabase/.branches preserved.


## 2026-12-30 — G1 follow-up — локальный JIT/MFA интерфейс и проверка ownership

Владелец разрешил локальные JIT/MFA UI, ownership, тесты и документацию; push/deploy запрещены. База main@5e5637df7a5af3a89e1c25cc24b8293084ccf0d0. Ранее production JIT API существовал без UI и механизма проверки старых владельцев. Пользовательские копии и диаграммы сохранены.

Экран Безопасность и доступ в навигации /app и /admin/security. Все роли подключают свой TOTP или подтверждают существующий фактор через SDK enroll/challengeAndVerify. Код/QR/ключ хранятся только временно. Сервер проверяет MFA за последние5 минут. Super Admin запрашивает один ресурс, явные поля/причину/TTL; активный native leader/company_admin независимо подтверждает/отклоняет/отзывает. Sub Admin и сотрудникам доступна только собственная MFA. Автоматического повтора записи нет; после step-up список загружается явно. Локали UZ/EN/RU/JA синхронизированы.

20261230025626_ownership_review.sql и GET/POST /ownership/review: активный native leader/company_admin и свежая MFA. Service-only RPC проверяет живую сессию, компанию, автора и активного native получателя. Только document/task/Inbox с owner_id NULL и deleted_at NULL; один ресурс, явный владелец и confirmed=true. UUID keyset:50 записей плюс next sentinel; label/ID/отдел/дата без body. Row lock и409 защищают от повторной передачи. Существующий owner/ACL/отдел не меняется; row_version документа/задачи растёт. Назначение и private metadata-only append-only аудит атомарны; сбой аудита откатывает owner/version. Нет догадок по metadata/exporter/assignee.

Смена token/user/tenant/role пересоздаёт security UI, отменяет запросы и очищает private state. JIT projection видна максимум15 секунд или до expiry; blur/offline/visibility/hide также очищают её, поздний read/enrollment не возвращает секрет. Каждое открытие заново проверяется и аудируется. Это не мгновенное push-удаление после удалённого revoke: уже показанный результат может оставаться до15 секунд. Нет localStorage/query persistence; HTTP no-store и5s fetch abort.

VERIFIED local: frontend typecheck PASS;37 файлов/183/183 теста (19 новых). Full server/index.ts+bright-api typecheck0; Deno CI251/251 (9 новых HTTP), targeted ownership/platform36/36; fmt/check/lint PASS. PGlite75/75 (11 новых); local upgrade45→46 migrations, pgTAP8 файлов/194/194 (35 новых). Реальный Chromium/Auth/Edge/PostgreSQL browser acceptance23/23: TOTP/AAL2 двух ролей, ownership/atomic audit,409 replay, foreign tenant deny, pending/no read→независимое approve→audited read→hide→revoke/403, UI границы employee/platform. Desktop1440×1000/mobile390×844, horizontal overflow0; synthetic screenshots просмотрены. Это не full browser regression всех функций.

Node22.18.0/Deno2.1.14/Vite6.4.3 local synthetic-ref build: index-CyLbdUHm.js/index-DePv20cJ.css; security10 файлов PASS, deploy-env14/14, production dependency audit0 high/critical. Существующие chunk-size/Browserslist warnings сохранены. Local advisor ERROR0/WARN104 (103 performance,1 public vector), число и типы прежние. Новых remote CI/deploy/production smoke нет.

Диагностика сохранена: первоначально Hono route не имел typed Context, что вызвало одну ошибку c.set; final full check PASS. Первый browser launch не нашёл ожидаемый Playwright binary и остановился до fixtures; установленный локальный Chromium дал23/23. Metadata label projection новой SQL-функции уточнена локально и проверена SQL/browser/CI fixtures; linked DB не менялась.

Final local read-back:46 migrations, synthetic UI Auth users0/business documents0. Очищены4 пользователя и business/membership fixtures двух компаний; одна blocked компания оставлена для JIT FK/immutable audit, ownership listed2/assigned1 и JIT audit сохранены. Прежние local fixtures не изменены. Нет audit purge, реального owner mapping, remote Auth/secrets/env, commit/push/deploy.

Остаётся явно определить настоящих владельцев legacy записей с владельцем проекта; догадки не применяются. Factor recovery/removal, broader browser regression, historical retention и общий atomic human actor/outcome для CRUD — отдельная работа. Далее review local diff/evidence; rollout только после нового разрешения push/deploy: backup→migration46→backend→frontend→smoke. G1/R-029 Partial, production этой работой не изменён.

Дополнительный script lint выявил2 старых process-global diagnostic; explicit node:process import исправил их. Final lint и PGlite75/75 PASS.

Files: frontend/src/features/security/{api/securityApi.ts,components/{MfaPanel.tsx,SupportAccessPanel.tsx,OwnershipPanel.tsx,useSecurityPanel.ts},pages/SecurityPage.tsx,__tests__/{security.test.tsx,apiErrorCode.test.ts}}; frontend/src/{App.tsx,app/{router.tsx,i18n.ts,securityTranslations.ts},features/admin/components/AdminLayout.tsx,shared/lib/apiClient.ts,styles/globals.css}; supabase/functions/server/{index.ts,routes/{ownership{,.test}.ts,support-access.ts}}; supabase/migrations/20261230025626_ownership_review.sql; supabase/tests/{database/ownership_review.test.sql,integration/jit_ownership_ui.test.mjs}; scripts/test-resource-authorization.mjs; .github/workflows/ci.yml; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE,JIT_SUPPORT_ACCESS}.md + English/Russian/日本語.

Evidence: /tmp/ai-concierge-jit-ui-20261230/{frontend-verified,backend-full,backend-check-final,pgtap-verified,pglite,browser-final,build-verified,security-build-verified,deploy-env,audit}.log; jit-{desktop,mobile}.png; advisors.json. No secrets recorded.


## 2026-12-30 — G1-07 и backend typecheck выпущены в production

Одобренный владельцем push/deploy/smoke завершён. Ранее production44 migrations/bright-api78, G1-07/typecheck локально. PR #16 объединён:3e7dfd996c0f84e080a226deaa01ccc0ea8d97ec. Сначала frontend provenance guards, затем migration20261229165113 и backend. Сейчас45 migrations, bright-api79 ACTIVE; старые local-only/pending записи исторические.

GitHub: [PR16](https://github.com/sherzot/ai-business-concierge/pull/16), source c79e5d5 + Hono pin c03b7bd, main release3e7dfd9. PR CI [52662876839](https://github.com/sherzot/ai-business-concierge/actions/runs/52662876839) and main CI [52663235099](https://github.com/sherzot/ai-business-concierge/actions/runs/52663235099) SUCCESS: full backend typecheck0, Deno242/242, frontend164/164, quality/deploy-env/audit/build/security gates. No gate bypass. Initial CI52576593044 failed119 JSON type diagnostics because unversioned npm:hono selected Hono5.0.6 rather than locally tested4.13.3; all tracked imports now pin4.13.3, green fresh CI verifies the exact source.

Netlify production [6b346c948caa54d63e8475da](https://app.netlify.com/projects/ai-business-concierge1/deploys/6b346c948caa54d63e8475da) ready/published2026-12-30T02:30:11Z, commit3e7dfd9, build29s, secrets scan87593 files/no matches. Live /, /dashboard, /dashboard/reports, /dashboard/analytics and /assets/index-3pxxUwtH.js HTTP200; production ref, g1-07-v1 guard, CSP/HSTS and no secret key in bundle verified. Later documentation-only commits do not change the application artifact.

Backup: private schema/data snapshots and previous v78 source in /tmp/ai-concierge-g1-07-release-20261229; pre-deploy files refreshed before mutation, manifest hashes retained. Dump emitted existing collation-version and data-only circular-FK restore warnings; schema and data were both retained, no restore rehearsal claimed. Function download first lacked a workdir; directory created and download completed before release. Schema history exact44 ->45, no seed/role/provider/Telegram changes. Supabase verify_jwt=false preserved for bright-api’s own auth boundary.

Production security advisor: ERROR0, WARN3, INFO16. Follow-up references: [public extension](https://supabase.com/docs/guides/database/database-linter?lint=0014_extension_in_public), [outdated extension versions](https://supabase.com/docs/guides/database/database-linter?lint=0022_extension_versions_outdated), [leaked password protection](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection). No automatic extension/paid-plan or policy changes. INFO no-policy entries include deliberately server-only private/audit tables; browser audit SELECT/INSERT and service audit UPDATE/DELETE/TRUNCATE read-back are false.

Production authenticated smoke45/45 PASS: native/foreign/platform scope, resource ACL, task/Inbox/document counts, unavailable finance/health/approval/trends, membership scope, проверенный actor/server trace независимо от spoof header, stored payload redaction, path/IP/UA minimization, запрет service audit UPDATE, metadata audit viewer, закрытый risk-scan, real WebSocket с5 metadata полями, real TOTP/AAL2 и KB create HTTP201/delete. Health200, unauthenticated tasks/realtime/admin401. Это не full browser visual/E2E или live AI provider acceptance.

Cleanup PASS:3 synthetic Auth users,2 tenants; fixture tasks/documents/Inbox/notifications/chunks/memberships/hints0.36 metadata-only audit rows сохранены append-only, historical audit не изменён. Реальные counts равны preflight: tasks3/documents2/Inbox4/notifications15, tenants9 (старый blocked JIT-audit test tenant без изменений).

Остаются JIT/MFA UI/full browser acceptance, legacy ownership, historical retention и atomic human actor/outcome design; finance sources/models/ledger и immutable snapshots отсутствуют. Весь G1 gate не закрыт. Далее review UI/ownership/audit acceptance, новый implementation scope требует отдельного одобрения.

Files: approved69-file release in PR16 +11 Hono import pins and four-language closeout; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,AUDIT_KPI_CONTRACT}.md and English/Russian/日本語. Evidence: /tmp/ai-concierge-g1-07-release-20261229/{production-migration,production-backend,production-smoke}.log; frontend-smoke.json, smoke-proof.json, backup manifests; metadata/cleanup SQL read-back verified separately. Original duplicate files, diagrams and supabase/.branches preserved.


## 2026-12-29 — Release CI — исправлен Hono major drift

CI52576593044 остановился с119 JSON-body diagnostic: npm:hono без версии получил Hono5.0.6 вместо локально проверенного4.13.3. Все tracked Hono imports закреплены на npm:hono@4.13.3. Локально full check0, Deno242/242 и quality47 PASS. Это фиксация проверенного runtime, не миграция на Hono5. Production44/v78, schema/data и v78 source backups готовы; deploy ждёт green CI.

Files: Hono imports in server/index.ts, middleware/{auth,tenant,resource-authorization}.ts, routes/{hr-candidate,risk-scan,support-access}.ts, services/{api-response{,.test},audit.test,resource-access.test}.ts; four-language DEVLOG/STATUS. Previous user duplicates are preserved.

## 2026-12-29 — G1-07 release — push/deploy одобрены

Владелец одобрил push G1-07 audit/redaction/KPI и backend typecheck fixes в GitHub, production deploy и smoke-tests. Прежнее local-only ограничение снято для этого release. CI/preview -> private schema/data backup -> main/Netlify frontend guards -> одна audit migration -> bright-api -> authenticated smoke и fixture cleanup. Локальные evidence: full check0,Deno242,frontend164,pgTAP159,Auth42/WS28/JIT40/Storage6. Production preflight ACTIVE_HEALTHY,44 migrations,bright-api78; business counts3 tasks/2 documents/4 Inbox/15 notifications. Rollout PENDING; итог будет в новой записи.

Scope: approved G1-07/typecheck files only; existing duplicate files/diagrams and supabase/.branches preserved. No Telegram activation, provider setup, JIT UI or historical log purge.

## 2026-12-29 — Full backend typecheck — исправлены 8 старых ошибок

Владелец одобрил локальные исправления full backend typecheck, тесты и документацию. Baseline main@612c94e плюс предыдущие uncommitted G1-07 changes сохранены. Повторная проверка воспроизвела ровно8 diagnostic.

KB create передавал201 как metadata. Helper apiSuccess разделяет HTTP status и metadata: остальные ответы сохраняют200 и прежний envelope/trace/meta, создание KB возвращает запланированный201. Четыре PostgREST PromiseLike query выполняются через await в riskQueryData; reject, builder exception и resolved error дают no-data fallback. riskProbeResult поддерживает синхронные и async boolean checks. SDK SupabaseClient заменил generic factory ReturnType, unknown pg_extension response проверяется runtime object/field guard. Platform deny rules не изменены, risk-scan routes не открыты, Telegram probe не запускался.

VERIFIED local (Deno2.1.14 / Node22.18.0): `npm exec --yes --package=deno@2.1.14 -- deno check supabase/functions/server/index.ts supabase/functions/bright-api/index.ts` exit0, diagnostics0. New regression tests14/14; targeted set including existing platform-scope tests41/41 PASS; full CI backend list242/242 PASS (previous228 +14). CI fmt/check/lint47 files PASS; git diff --check PASS. New explicit CI step `Full backend type check` covers both entrypoints, alongside the new tests/quality paths. These are local commands; no new remote CI, build/deploy version or production smoke.

После первого исправления оставался один extnamespace/never inference diagnostic; runtime narrowing unknown data устранил его. Проверены typecheck и адаптеры; authenticated KB/MFA flow, DB/Storage/Realtime/provider/browser acceptance в этом batch не повторялись. Schema/dependency/frontend не менялись, нового frontend build нет.

Блокер full typecheck закрыт. Далее: JIT/MFA UI, browser acceptance, legacy ownership и решения по historical retention/atomic actor-outcome; [PLAN](PLAN.md). Сейчас push/deploy не разрешены. Весь G1 остаётся partial.

Files: .github/workflows/ci.yml; supabase/functions/server/index.ts; supabase/functions/server/routes/risk-scan.ts; supabase/functions/server/services/{api-response,risk-probe}{,.test}.ts; docs/{DEVLOG,STATUS,PLAN,AUDIT_KPI_CONTRACT}.md + English/Russian/日本語. Evidence: /tmp/ai-concierge-backend-types-20261229/{before,after,targeted,ci-tests,ci-quality,full-check-verified}.log. Baseline patch retained privately. Existing user duplicates/diagrams, local fixtures and uncommitted G1-07 work preserved; no commit/push/deploy or remote DB/Auth/env/secret changes.


## 2026-12-29 — G1-07 — локальный audit/redaction и источники KPI

Владелец одобрил проверку G1-07, локальные исправления, тесты и документацию. Baseline main@612c94e; сохранены прежние production evidence G1-01/02/03/04/05/06. В этом batch нет commit/push/deploy, удалённых миграций или изменений секретов.

Новые DB audit содержат metadata вместо полных before/after snapshot; аудит append-only, service UPDATE/DELETE/TRUNCATE отозваны. Application actor берётся только из проверенного Auth context. Для DB service change человек не выводится из owner: unattributed/database. Trace — серверный UUID, path — шаблон маршрута; X-User-Id/X-Trace-Id не являются источником actor/trace, raw IP/user-agent не сохраняются. Отказанный запрос сохраняет проверенный Auth subject, но не неразрешённый tenant header как canonical scope. Новые AI logs не содержат input/output/context/tool content или raw provider errors; metadata ограничены allowlist. Resolved Supabase errors считаются ошибками записи аудита.

HR/document/task reads, document search/polish/export и resource mutation intent audit работают fail-closed. Записываются member mutation attempt, разрешённые role/password intent и MFA-authorized platform write; при audit outage возвращается 503 до role/password side effect. Обычные request/outcome logs best-effort и не заявляют rollback уже завершённой операции. Существующий atomic private JIT read+audit сохранён.

Удалены выдуманные revenue, health/dept scores, процентные trends, cash/burnout/contract утверждения и готовые role tips. Отсутствующий источник — null/unavailable, пустой успешный результат — 0, ошибка запроса — 503. ACL/deleted_at counts читаются по страницам до конца, свыше 10,000 строк на источник — явный 503. Provenance содержит source/scope/period/unit/as_of/version. Done task не доказывает AI execution, created_at не является датой завершения, completion trend недоступен. Membership counts не означают число людей или дату трудоустройства; scope self/department/tenant. Platform health проверяет exact metadata count/errors и исключает tenant notification counts. Недоступные AI-stats не заменяются нулём. Fallback без провайдера не выдумывает цифры и не считается успешным AI execution. При смене tenant/token и API error старый KPI/export state очищается; четыре языка синхронизированы.

VERIFIED local: 44 -> 45 migrations (upgrade; no fresh 45-migration reset/replay claim), pgTAP 7 files/159/159 PASS (23 new), PGlite64/64 PASS. Real Auth/Edge/PostgreSQL audit+KPI42/42 PASS; JIT40/40, Realtime WS28/28 and Storage6/6 scenarios PASS. Deno CI list228/228 PASS (31 added); targeted fmt/check/lint PASS. Frontend Node22.18.0 typecheck PASS, 35 files/164/164 PASS (21 added), deploy-env14/14, production audit0 high/critical, Vite6.4.3 build/security10 files PASS: index-B0LH8t1i.js, index-D89KpE6v.css. This is a local build, not a deployment. Full server/index.ts check still FAILS with8 pre-existing diagnostics (previous15 minus7 logging diagnostics resolved); targeted CI does not check the full entrypoint. Browser visual/full UI E2E and live provider calls NOT RUN.

Retained failures: initial audit HTTP test stubs lacked row_version/native manager scope; reporting fixture nullability and admin effect placement type errors were corrected before final checks. New wire-validation tests first rejected legacy admin mocks; their fixtures now include the required versioned provenance, and the partial AI-stats regression expects rejection instead of fabricated zeros. First WS run timed out waiting for a hint; unchanged retry28/28 passed. Harness now additionally waits for PostgreSQL system readiness rather than only channel SUBSCRIBED; final28/28 PASS with a bounded15s window. Timeout root cause was not independently established. Local-only synthetic fixtures remain for review; audit INSERT grant temporarily revoked during outage checks was restored in finally. No real user/email/provider/remote changes.

Ограничения: исторические audit/AI/request records не переписаны и не удалены; для retention/redaction нужна политика владельца. DB mutation без human attribution остаётся unattributed и связывается с application intent/outcome; atomic human actor/outbox для всех CRUD не заявлен. Read audit означает разрешённое намерение, не завершённую доставку/download. KPI — paginated live reads, не immutable/transactional snapshots; параллельные записи могут менять выборку. Finance ledger/currency/basis, утверждённая health модель, approval state, completion history и AI execution provenance отсутствуют. Остаются JIT/MFA UI, полный browser E2E/visual acceptance и review старых owner. Весь G1 не завершён.

Далее: review acceptance для JIT/MFA UI и старых Inbox/document owner; решения по historical retention и transactional actor/outcome audit. Для G1-07 rollout нужно отдельное последующее одобрение; сейчас push/deploy запрещены.

Files: .github/workflows/ci.yml; supabase/migrations/20261229165113_audit_redaction_contract.sql; supabase/functions/_shared/logging.ts; supabase/functions/server/{index.ts,middleware/resource-authorization.ts,routes/support-access.ts,services/audit{,.test}.ts,services/reporting{,.test}.ts,services/member-management{,.test}.ts,services/platform-access.ts,services/resource-access.test.ts}; supabase/tests/{database/audit_redaction_contract.test.sql,integration/audit_reporting.test.mjs,integration/realtime_authorization.test.mjs}; frontend/src/app/i18n.ts; frontend/src/features/{reports,admin} changed APIs/hooks/pages/tests; docs/{README,DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE,AUDIT_KPI_CONTRACT}.md and translated closeout. Evidence: /tmp/ai-concierge-g1-07/{ci-tests-verified,ci-quality-verified,pgtap-verified,live-verified,jit,realtime-verified,storage,frontend-final,frontend-types-final-green,build,security,index-final}.log. Existing user duplicate files, diagrams and supabase/.branches preserved.

> Client rollout контракт: dashboard/analytics/platform-health отклоняют ответы без g1-07-v1 provenance; finance/health/history без источника в v1 остаются unavailable. Частичные AI-stat числа отклоняются, а не превращаются в0. Новые wire tests10/10 PASS.


## 2026-12-29 — G1 выпущен в production

Одобренные владельцем G1-01/02/03/04/05/06 и минимальные service_role grants развёрнуты. Прежние local-only/pending записи исторические; текущая запись приоритетна. PR #15 объединён с main: 607178fd671a06520e7f02206e5eb719898e1679.

VERIFIED: production migrations 36 -> 44 (8 applied; 4 backend prerequisites + 4 G1), bright-api v78 ACTIVE. Private schema/data backup and previous v77 source retained outside Git at /tmp/ai-concierge-release-20261229 (credentials/data never committed). Release CI [52564968212](https://github.com/sherzot/ai-business-concierge/actions/runs/52564968212) PASS; main CI [52566661840](https://github.com/sherzot/ai-business-concierge/actions/runs/52566661840) PASS. Deno197/197, frontend143/143 (31 files), typecheck/build/security PASS, production dependency audit0. Fresh local replay44/44, pgTAP136/136, local WS28/28, JIT40/40, Edge8/8, Storage6/6 scenarios retained evidence.

Production Netlify deploy [6b33e3254456aa272319b79f](https://app.netlify.com/projects/ai-business-concierge1/deploys/6b33e3254456aa272319b79f) ready/published, commit607178f, build29s. Live / and /dashboard/tasks HTTP200, /assets/index-cFstDyis.js HTTP200, production project ref/CSP/HSTS PASS; backend health200. Real production Auth/WS/MFA/JIT functional checks18/18 PASS: tenant/platform/HR denial, native scope, minimal hints, independent approval, projection, revoke. No full visual/browser UI E2E claim.

Retained failures: fresh CI Hono JSON typing (6 errors) fixed with typed JSON boundary; locked SDK empty DELETE union fixed with runtime hint guard and regression tests. Final CI passed without gate bypass. Full server/index.ts retains15 pre-existing logging/risk type errors outside targeted CI; advisor104 WARN retained from local evidence. Production admin writes require MFA; JIT/MFA UI remains pending. Staging remains inactive; no Telegram activation/provider secret changes.

Очистка: первый WS запуск завершился timeout 8s, повторный с окном 15s дал 18/18 функциональных PASS; причина не подтверждена. Очистка tenant второго запуска завершилась 409 из-за FK неизменяемого JIT audit. Отдельная очистка и SQL read-back: тестовых Auth users0, memberships0, tasks/documents/Inbox/notifications0. Намеренно сохранены один blocked тестовый tenant и revoked JIT audit. Две задачи/один документ первого запуска удалены по точному fixture scope. Реальные количества: tasks3/documents2/Inbox4/notifications15.

Далее: G1-07 — actor/audit redaction и матрица проверки реальных источников KPI. Остаются JIT/MFA UI, полная браузерная проверка и review владельцев старых Inbox/document. Новый код требует отдельного одобрения. R-029 Partial; весь G1 не завершён.

Files: .github/workflows/ci.yml; supabase/functions/server/middleware/resource-authorization.ts; frontend/src/shared/hooks/useRealtimeResource{,.test}.ts/tsx; approved G1 files in PR #15; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,JIT_SUPPORT_ACCESS,REALTIME_ACCESS}.md and English/Russian/日本語 equivalents. Local main tracks origin/main; user-owned duplicate files and visual artifacts preserved. Evidence: /tmp/ai-concierge-release-20261229/{production-migrations,production-backend,production-smoke-diagnostic,production-cleanup}.log and frontend-production-smoke.json; cleanup SQL read-back verified independently. Next exact action: prepare G1-07 acceptance matrix; no additional implementation authorized.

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

