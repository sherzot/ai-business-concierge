# ARCHITECTURE.md — AI Business Concierge

## 2027-01-02 JST — FA-10 production

PR29 source f64effb16c85fc26624d3318e496e222ba42ce03 → first main0be9c467e89f9216d484b9e5c8e1768e0ed8776c; PR30 source b7f3ec7fe62d06e777e3f39248a8a12f5413717d → final application mainf20ea1301821f999040ec441b292fca6fbcd125e. Production54 migrations; bright-api89 ACTIVE, verify_jwt=false with verified app Auth, source SHA256 ef5141cd7e754ea2565f288e4c192d4007714cf6b34e02a4ef0ae75c07e5b29b. Netlify6b38ad2518de1ffa85c37b90 production ready/published2027-01-02T07:54:46.108Z,31s; commitf20ea1301821f999040ec441b292fca6fbcd125e.

Native4 finance-reports-v1/private forced-RLS/source-bound runs/current ACL/atomic audit/read-export MFA; no monetary writes or extra approval/JIT/AI grants. Client API_BASE_URL owns /v1; relative report path /finance/reports (PR30). Legacy G1/accrual boundaries retained. Physical retention/purge and real-source gates remain.

## 2027-01-02 JST — FA-10 local

FA-10 local boundary: private forced-RLS readonly projections/events and service-only finance_reports_command, IAM→tenant finance lock, no monetary writes. Actor/tenant/scope/source-bound5min runs, full-filter totals/50-row pages, current ACL/stale409/atomic audit. Native4 read-export MFA separate from approval authorization. SQL exact legacy snapshot decimals, missing=null, finance-reports-v1 separate from unchanged g1-07-v1. No automatic confidential JIT/department/AI grant. CSV≤10000rows/5MiB with actor-bound authenticated download. Expiry does not physically purge technical runs; retention ownership remains open.

## 2027-01-01 JST — FA-09 — budgets and accounting periods deployed

Owner-authorized push/deploy/smoke completed. [PR28](https://github.com/sherzot/ai-business-concierge/pull/28): source624daec5ea71278032da37b0a6e94deb75e37374 → application main4d792e90534e5a597301839d73779a0041858011. Production53 migrations; bright-api88 ACTIVE, existing verify_jwt=false with verified application Auth preserved; source SHA256 a4f578c629d00bb883f7affd6f52b137d36fda57ce9739a017e96531f6a3a50c. Netlify6b37592b7c85bc50ab515de2 production ready, published2027-01-01T07:44:07.140Z,25s, matching application main.

Production43/43 PASS: isolated synthetic real Auth/MFA/browser budget approval/replay/receipt, maker/role/foreign/revoked membership deny, pending-close freeze, parallel close200/409, scoped24h reopen and denied opening mutation, immutable v1/reclose v2 and original historical snapshot. Real-mode bank close stays blocked without a verified adapter.8 four-language desktop/mobile views passed names/no UUID/runtime/overflow; actual maker UI create-submit and independent checker UI approve persisted. Public/artifact21/21: health200/anonymous401, production-only endpoints/CSP/HSTS, no secret/JWT, new budget/basis/expiry/asOf contract shipped.3 synthetic Auth/memberships removed,2 tenants blocked, immutable history retained. Postflight users0/memberships0; existing6 demo code/status/version unchanged including DEMO_2active/v10. No owner/real-company financial mutation, bank execution or automatic budget seed.

[PR CI53108075968](https://github.com/sherzot/ai-business-concierge/actions/runs/53108075968) and [main CI53108539280](https://github.com/sherzot/ai-business-concierge/actions/runs/53108539280) SUCCESS: backend360/frontend319/types0, PGlite75+51+45+68+45+56, deploy-env14/seedguards2/build/security12/audit0high-critical. Earlier local fresh53/15pgTAP488/ACL restore488/Auth40 retained, not added to production counts. Only migration20270101080000 applied:5 BP forced-RLS tables, service RPCtrue/browserfalse/direct snapshot writefalse/old4 private cores servicefalse. Protected public/private schema/data and prior backend87 source saved. Initial parallel backup ephemeral-login collision resolved by sequential retry; existing collation/circularFK warnings retained, no extension/role/Auth-policy changes. Existing3 advisor WARN unchanged; private deny-all INFO expected. No production-data restore rehearsal claim.

Four-language DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE and canonical FA-09/policy/README updated.42 source paths;16 owner/artifact hashes preserved/excluded, no file/branch deletion. Exact committed archive deployed to backend and main Git CD to frontend; application source unchanged after tests. No provider/env/dependency/Telegram change. Evidence /tmp/ai-concierge-fa09-release/ logs/proofs/8screenshots/protected backups/CHECKPOINT.md.

BP-D01…08 remain approved; UZS payment budget is separate from unchanged accrual accounting. Real Xalq CSV/source/privacy-retention/professional/cutover/checker acceptance remains open; synthetic proof is not real-bank readiness. R-026 partial: FA-09 deployed, FA-10 verified reports/FA-11 scoped UX/FA-12 full acceptance and ERP B/statutory close remain separate. Next owner reviews production Finance → Budgets and periods; FA-10 planning requires a new request.

## 2027-01-01 JST — FA-09 — BP-D01…08 approved; local budgets and accounting periods

Browser → apiClient → bright-api → service-only finance_budget_command →5 private forced-RLS tables. Immutable budget/mapping revisions, receipts/events/snapshots and private period lifecycle. Common IAM→tenant lock, independent current-native checker/fresh DB MFA, expectedVersion and exactly-once receipts. FA-05…08 wrappers enforce legacy/pending/expiry/action-scope and original/effect/carry-forward/coverage guards; old private cores are not service-executable. Server UZS payment-basis projection and exact UI minor units. Close preflight/fingerprints + snapshot/lock/receipt/audit are atomic. Scoped24h reopen needs no expiry scheduler and never fabricates successful close. Live actor names do not change financial fingerprints; historical close reads its snapshot. No direct Data API/Realtime or new HR/platform/AI/JIT grants. Real-mode bank close fails closed pending verified format. Local only; production boundaries unchanged.

## 2027-01-01 JST — FA-08 — CSV import and bank reconciliation in production

[PR27](https://github.com/sherzot/ai-business-concierge/pull/27): source0482a713660700e8c38e5b71d2f672f7404b639f → mainb6db8feea6a2a08bc2401b78722b299e4d9bc057. Production52 migrations; bright-api87 ACTIVE, verify_jwt=false, source SHA256 f8fa6da3f726f64d167dd0010ac6c71173c6333920bb23c7fad2899114f3d65f. Netlify6b3745e27306bbda33e9fc8b ready, published2027-01-01T06:21:47.192Z, 23s. Assets /assets/index-sz27yFXK.js / /assets/index-D95i0wpT.css.

## 2027-01-01 JST — FA-08 — RC-D01…08 approved; Xalq banki CSV/reconciliation local

FA-08 local boundary: browser → apiClient → bright-api → service-only finance_reconciliation_command →7 private forced-RLS tables. Original CSV is private PostgreSQL evidence; no new Storage/public URL scope. Existing finance_arap_auth supplies IAM/tenant locks and active session/native role/independent fresh MFA; effects/receipts/audit atomic. Approved source/match/unmatch immutable; old cash/account wrappers private and service-unexecutable; reversal/opening guards extended. No cash/ARAP effect. Local52, production unchanged.

## 2027-01-01 JST — FA-07 — receivables/payables and payment allocation in production

[PR26](https://github.com/sherzot/ai-business-concierge/pull/26): source f995e848dd59a9d76ba95cf2067b45ee1dc7cfae → main c7997633b845a0348edbf06a3938f5a736f2e9c1. Production51 migrations; bright-api86 ACTIVE, verify_jwt=false, source SHA256 2d230058c5f9a2862ff5bc640eb9b4dc0ec666e69af7a8384b49c94810d39920. Netlify 6b3724eb0211cbf468ab7d34 ready, published 2027-01-01T04:01:12.064Z, 27s. Assets /assets/index-Df_a_G9m.js / /assets/index-cim_7erK.css.

## 2027-01-01 JST — FA-07 — AP-D01…08 approved; AR/AP implemented locally

Local FA-07 boundary: browser → apiClient → bright-api → service-only public.finance_arap_command → private forced-RLS tables. Direct CRUD is revoked from browser and service_role. Eleven private tables: proposals, counterparties, party_changes, obligations, obligation_voids, payment_bindings, allocations, allocation_unlinks, receipts, events, versions (finance_ prefix; proposals/receipts/events/versions use finance_arap_). Fixed search_path; immutable effects/approved snapshots; same IAM+tenant finance locks as opening/transactions. Public finance_transactions_command wraps the private v1 core to reject cash reversal while active allocations exist; rejection rolls back all prior work. Approval rechecks current tenant membership/session/platform exclusion, independent maker/checker and database-backed MFA≤300s; atomic business effect/audit/version/idempotent receipt. Invoice/allocation/unlink have no cash effect. IDs stay immutable internally; display names resolve only authorized tenant participants. No provider/dependency/production changes. Canonical details: [FA-07](../FINANCE_A_AR_AP.md).

## 2027-01-01 JST — FA-06 — receipts, disbursements and transfers in production

[PR25](https://github.com/sherzot/ai-business-concierge/pull/25), source3bdd931186b0953440a9152765386b8020da2829 → main85c60bf0a9f101a23f3d168d24f6d76eb9049e2c. Explicit owner push/deploy/smoke authorization fulfilled. Only migration20261231133601 applied: production50, browser RPCfalse/service RPCtrue/direct service effect writefalse. bright-api85 ACTIVE, verify_jwt=false retained with verified Auth boundary; source SHA256f0d05e6136b78c5a994e13dee03ab3e90b9737e1e3e97c8468aaa1b320d81cf8. Netlify6b3673cd551d856c7a30b1bd ready, published2026-12-31T15:25:32.442Z,29s. Assets /assets/index-BCLrIWCF.js / /assets/index-cim_7erK.css.

Production smoke41/41 PASS: isolated synthetic tenants, actual browser posting/replay of3 kinds, source/MFA/maker/employee/cross-tenant deny, transfer conservation, full reversal race200/409, overdraft rollback, opening guard, actor names;4-language desktop/mobile detail/runtime/overflow checks. Public/artifact15/15 PASS: health200, anonymous401, production endpoint isolation, no secret/JWT, transaction UI/API shipped. No owner/real-company financial impersonation or bank execution.3 synthetic Auth users/memberships removed,2 smoke tenants blocked; immutable financial/audit/effect history intentionally retained. Existing demo/real data preserved; transactions were not automatically seeded into the visible demo tenant.

[PR CI52989773240](https://github.com/sherzot/ai-business-concierge/actions/runs/52989773240) and [main CI52990208696](https://github.com/sherzot/ai-business-concierge/actions/runs/52990208696) SUCCESS: backend323/frontend287/types0/PGlite45+51+75/deploy-env14/seed guards2/build/security/audit0 high-critical. Existing local Auth/MFA/browser101, fresh50/pgTAP361 and ACL-preserving scratch restore361 evidence retained. Protected public/private schema/data backup and previous v84 source captured; no production restore rehearsal claimed. Data-only circular-FK and pre-existing collation mismatch warnings retained, no remote constraint/collation/role changes. Initial Python archive incompatibility caused an empty-source deployment rejection without changing the active backend; corrected exact Git archive deployment succeeded, excluding untracked owner copies.

Four-language DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE and canonical FA-06 contract updated. Source release43 paths, original15 owner files hash-unchanged. Evidence /tmp/ai-concierge-finance-tx-release/{db-deploy,backend-deploy,pr-ci-full,main-ci-full,production-smoke,artifact-smoke}.log, proof JSON/8 screenshots, protected backup/. No provider/env/secret/Telegram/dependency change. R-026 partial: UZS transactions deployed; full Finance A/FX/import/AR/AP/ledger remain. Next owner reviews production Moliya/Finance → Transactions; professional pilot/source/cutover/checker gate and next module separately scoped.


## FA-06 — local transaction boundary / 2026-12-31

Local private transaction/effect/receipt/event/version/locked-period tables; service-only RPC behind bright-api verified native actor/tenant. Shared IAM/tenant finance locks cover opening and posting. Paired transfer effects, immutable posted records/audit, opening-adjustment guard, independent fresh-MFA checker, unique source reference, today-only/period/no-overdraft checks. Browser business access via API only;4 native finance roles; no platform/JIT write. No bank execution or ERP ledger. [Canonical contract](../FINANCE_A_TRANSACTIONS.md).


## 2026-12-31 JST — Approver full names in production

[PR24](https://github.com/sherzot/ai-business-concierge/pull/24): source3be76f43e100c6651e85cc6f922b24dc94045671 → main64fc7c12c50d6dfd0843537b3c5707a821e33d88. Only migration20261231124455 applied: production49, service wrappertrue/browserfalse/private core servicefalse. bright-api84 unchanged. Netlify6b3652a66354052ecc6704a7 ready, published2026-12-31T13:04:08.342Z,32s. Names come only from current-tenant memberships for authorized account participants; immutable UUID audit retained.

Production read-only synthetic accounting API +4-language desktop/mobile30/30 PASS:5 DEMO_1…5 retained alongside the owner's additional sixth account; DEMO_2 active/version10, original200000.00/Sevara DEMO, effective245000.00/Jasurbek Abdullayev, preparer Adham DEMO. No raw actor UUID, runtime/overflow0. Browser used an Auth-issued magic-link session for the controlled @example.test fixture only; no email sent, owner login/MFA or financial mutation. Labels are current membership names, not historical snapshots; localized fallback for absent names/memberships.

[PR CI52969234857](https://github.com/sherzot/ai-business-concierge/actions/runs/52969234857) and [main CI52969572672](https://github.com/sherzot/ai-business-concierge/actions/runs/52969572672) SUCCESS: backend311/frontend280/types0/PGlite51+75/deploy-env14/seed guards2/build/security/audit0 high-critical. Local fresh49 migrations/pgTAP327 and real Auth/MFA/Edge/Chromium47/47 PASS. Public/artifact14/14 PASS; assets /assets/index-DRtIqDSg.js / /assets/index-cim_7erK.css; no secret/JWT, production endpoint isolation retained. Only name/UI/RPC projection changed; no amount/approval/MFA/role/provider/env/Telegram change. Protected schema/data backup exists; no restore rehearsal claimed.

Four-language DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE/FINANCE_A_ACCOUNTS_OPENING updated. Evidence /tmp/ai-concierge-finance-names/{production-names,artifact-smoke,pr-ci-full,main-ci-full,db-deploy,live,pgtap,pglite,frontend}.log and proof JSON/screenshots. Source release33 paths; original15 owner files hash-unchanged. Next: owner refreshes and reviews names; R-026 partial, real pilot/professional review and FX/transactions/ledger separately scoped.


## 2026-12-31 JST — Finance approver names — locally verified

The owner independently approved DEMO_2: active/version10, original200000.00 approved by Sevara DEMO, effective245000.00 approved by Jasurbek Abdullayev. Raw UUID display was a UI defect. Financial values, immutable approval history and maker/checker/MFA rules remain unchanged.

The detail RPC adds actorNames using only full_name from current-tenant user_tenants memberships for participants already present in this authorized account detail. Names represent current membership labels, not historical name snapshots. No other-tenant/Auth/HR-directory fallback; missing/deleted names show “Name unavailable”. UUIDs stay in audit; original/latest approvers, preparer, effects and history display names. The private v1 command is not directly executable by service_role; the service-only wrapper preserves transaction locks, session and expiry checks.

Verified: frontend45 files/280 tests; PGlite51/51; fresh49 migrations + pgTAP11 files/327 tests; real local Auth/MFA/Edge/Chromium47/47; frontend typecheck0; build/security12/production audit0 high-critical PASS. Protected local schema/data backup exists; no restore rehearsal claimed. Linked dry-run includes only20261231124455_finance_actor_display_names.sql, seeds/roles[]. Production remains48 migrations/bright-api84; DB/UI release pending, no Edge redeploy needed.

Changed paths: frontend/src/app/accountsTranslations.ts; frontend/src/features/finance/{api/accountsApi.ts,pages/AccountsWorkspace.tsx,__tests__/accountsApi.test.ts,__tests__/AccountsWorkspace.test.tsx}; scripts/test-finance-accounts.mjs; supabase/{migrations/20261231124455_finance_actor_display_names.sql,tests/database/finance_actor_names.test.sql,tests/integration/finance_accounts.test.mjs}; four-language DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE/FINANCE_A_ACCOUNTS_OPENING. Evidence /tmp/ai-concierge-finance-names/. Owner15 files preserved. Next CI → single DB migration → frontend CD → synthetic demo read-only smoke. R-026 remains partial; real pilot/professional review and FX/transactions/ledger separately scoped.


## 2026-12-31 JST — Browser Finance approval CORS hotfix deployed

Owner failure fixed: [PR23](https://github.com/sherzot/ai-business-concierge/pull/23), source9c897860aad6d7b9331f00f20c393ed8a64d56ef → maincc6a76e8eeaca92516c33bc5c43a9f1bb198f7da. Backend deployed before frontend. Production CORS now permits Idempotency-Key while preserving three origins and all Auth/MFA/native tenant/independent-checker/idempotency/audit boundaries. No MFA reenrollment or expanded privileges.

Production backend84/Netlify6b364c2419873021a5bf5aaf; CI311+277/local browser46/prod transport4+artifact14 PASS. [STATUS](STATUS.md). Owner approves DEMO_2 with fresh MFA and reviews the result. Real pilot/professional review and FX/transactions/ledger remain separately scoped.

## 2026-12-31 JST — Finance approval — CORS hotfix verified locally

Owner reported generic permission/unknown-outcome failure despite enrolled MFA. Production OPTIONS confirms correct origin but no Idempotency-Key in Access-Control-Allow-Headers. Browser blocked POST before API/DB execution. DEMO_2 remains frozen/version9, submitted245000.00, owner approval receipts0/effects1. Approval was not applied. This is transport configuration, not a request to expand MFA/owner privileges.

CORS extracted into shared businessCors; only Idempotency-Key added. Existing three origins/methods/credentials/expiry and Auth/MFA/native tenant/maker-checker/audit/idempotency remain intact; no wildcard or security bypass. Frontend distinguishes an unverified server response from permission failure, preserving explicit same-key retry/receipt and no automatic mutation retry. Prior browser coverage mostly read flows; actual browser-origin correction-approve regression closes this gap.

Real local Auth/MFA/Edge/PostgreSQL+Chromium46/46 PASS. Two concurrent real browser correction-approve POSTs produce200/409 and one effect. No-MFA/self/cross-tenant/replay/reversal/redaction checks preserved. Three new CORS tests cover Auth/tenant/idempotency preflight, untrusted-origin denial and visible401 responses. Backend311/frontend277, full types0, lint/fmt/build/security12/production audit0 high-critical PASS. Production v83 unchanged, rollout PENDING. Owner DEMO_2 and MFA factor untouched.

[STATUS](STATUS.md). CI → backend hotfix → frontend → production browser preflight/401 and pending-state checks. Then owner verifies a fresh six-digit MFA code and approves DEMO_2 once.

## 2026-12-31 JST — Visible demo and clear Finance deployed

[PR22](https://github.com/sherzot/ai-business-concierge/pull/22), source e9c40ef7a040daf34747abe4e1189132e0908d38 → main3fa4f0aed6d4784a2eceead71b2d8f4bfacfe900. Owner’s visible-demo/UI/push/deploy request completed. Evidence supersedes prior UI rollout PENDING. Refresh with the existing leader account, select “DEMO — Biznes namunalari” in the company menu or Finance → Open demo company. No separate demo login required.

Production CI277+308/browser20+API9+artifact14 PASS; backend83/migrations48 unchanged. [STATUS](STATUS.md). Owner uses the live demo and supplies concrete UX feedback, then professional real-pilot acceptance. Never copy demo records into a real tenant.

## 2026-12-31 JST — Visible demo company and clearer Finance workspace

Owner reported that samples were invisible and Finance confusing, and authorized five visible samples, simplified UI, tests/push/deploy. Previous data existed only in local-business-demo-v1. A separate production demo-business-visible-v1 / “DEMO — Biznes namunalari” is now provisioned. The screenshot’s unique active Acme leader assignment was verified; only that existing account received demo leader membership. Original tenant/roles/data were preserved; no public access or permission bypass. This explicitly authorized synthetic production batch does not lift local-only restrictions for all existing seed data.

Visible modules contain five accounts, employee profiles, tasks, Inbox items, documents and owner notifications; additionally five web AI conversations/messages. Five synthetic Auth users belong only to the demo, including independent maker/checker. Finance has5 initials/5 effects/6 proposals,1 pending, created through real Auth/API/fresh TOTP/MFA without bypassing immutable/audit controls. Names/topics identify DEMO. No global templates, Telegram, billing/provider, salary/KPI or unimplemented-module production samples. Documents are text samples, not fabricated PDF/Storage/ingest success. Other demo leaders cannot read the owner’s notifications. Provisioning audit is database/unattributed, not an unverified human actor.

Finance opens on accounts; estimator is secondary. Compact headings, account count and pending/active/reversed counts, exact decimal formatting, rows for account/amount/status/next action. Selection shows four steps: created → amount/source → submitted → approved by another leader, plus next action. Reversal stays distinct from zero; unknown/error/loading counts show “—”. All demo modules display a banner; Finance offers one-click entry only for an assigned demo membership. Native tenant switch, token/tenant/role remount/clearing and existing API/MFA/idempotency/CAS remain intact.

[STATUS](STATUS.md). Owner refreshes the page and selects “DEMO — Biznes namunalari” in the company menu or Finance demo button. Next scope: real pilot acceptance; FX/transactions/ledger separate.

## 2026-12-31 JST — Correction/reversal deployed; local dataset complete

Owner authorization completed: [PR21](https://github.com/sherzot/ai-business-concierge/pull/21), source155b950893540610ed6ffa33b48dd205ae391c2c → main d0539c04eb527b63e2f0448f29dc4ff107b28f81. Previously local-only correction/reversal is now live. This evidence supersedes earlier PENDING/local-only rollout qualifiers. The five-per-table synthetic dataset stays local.

Production48 migrations/bright-api83/Netlify6b358f1fb27f4bbfb790a901. PR21, CI308+273, production57+14 PASS. [STATUS](STATUS.md).

Owner reviews production Accounts → freeze → correction/reversal → independent MFA review. Next actual pilot date/evidence/checker/professional acceptance. FX openings/transactions/import/ledger/payroll/full Auth+Storage DR remain separately scoped.

## 2026-12-31 JST — Opening correction/reversal and synthetic local business dataset

Owner authorized implementation/tests/docs and GitHub push/production deploy/smoke. Baseline main79c01ae previously supported freeze/archive but no linked correction. A frozen UZS account now accepts a source reference and reason with a correction or reversal proposal, submitted directly without a separate draft step. Its maker may withdraw; a different leader/company_admin rejects or approves with sourceVerified=true and fresh300s TOTP/AAL2. Neither the proposal maker nor original account creator may approve, even after changing role/session.

New private.finance_corrections and immutable finance_balance_effects have FORCE RLS and no direct browser/service DML. One pending proposal/account, version CAS, prior-effect link, tenant serialization, IAM/session guard, current authorization/MFA recheck, idempotency and metadata audit share one transaction. Audit failure rolls back proposal/effect/account/receipt. Pending proposals block archive. Original opening/initial balance/cutover remain immutable. Correction records reversal of the prior effective amount plus replacement and activates the account. Reversal has amount=null/status=reversed and keeps the account frozen; the UI never presents it as approved zero. Double reversal is denied; a later independently approved correction may establish a genuine zero. Four-language UI separates original/effective opening and latest100 effects, preserving private-state clearing. This adjusts openings, not a ledger/transaction or current bank balance.

Local-only scripts/seed-local-business.mjs creates a dedicated local-business-demo-v1 dataset:5 synthetic Auth users/roles,5 companies,5 rows in each of22 business tables. Coverage: HR, tasks, Inbox, documents/templates/generated, notifications, web AI conversations/messages/feedback, knowledge, catalogs/inert cancelled orders, contact CRM, expired subscriptions/cancelled payments, Finance accounts/openings/initials/corrections/effects. Billing uses5 companies to respect one subscription/tenant; other fixtures use the primary demo tenant. Finance uses real local Auth/API/TOTP and independent approval/audit:3 corrections and2 reversals. Repeating stable ids/keys creates no duplicates. Loopback API plus exact Docker project label are mandatory; remote/wrong-project guards2/2 PASS. Credentials/MFA secrets live only in a0600 /tmp file, excluded from Git/docs/logs. Seed is never run by migrations/deploy. No Telegram bot/webhook/provider activation, fabricated security/audit/usage telemetry or unimplemented module outputs. Generated document fixtures have no file and do not certify downloads. The dataset stays local.

[STATUS](STATUS.md). Record release CI/production smoke, then owner UI review and actual pilot date/evidence/checker/professional acceptance. FX openings, transactions/import/ledger/payroll and full Auth/Storage DR remain separate.

> Production release / 2026-12-30: Production47 migrations/bright-api82; native tenant/maker-checker/MFA, atomic audit/idempotency/private register/freeze/archive. PR20/CI305+269, production44 Auth/role/MFA/browser +14 artifact PASS. Full Finance A/transactions/FX/correction pending. R-026 **Partial — deployed accounts/UZS openings**. Exact next action: owner reviews production Finance → Accounts and two-person approval. Actual pilot cutover/evidence/checker/professional review and linked correction/reversal remain separately scoped; no real pilot opening auto-inserted. Foreign opening/historical FX/rounding, transactions/import/simulator/ledger/payroll excluded. New implementation or real-data batch requires its own scope. [STATUS](STATUS.md). Earlier local/pending entries are historical; PR20 production evidence supersedes their deployment qualifiers.

> 2026-12-30 · Local Finance boundary: private finance_accounts/openings/initial_balances/cutovers/events/versions/receipts, FORCE RLS, no direct browser/service table DML; service-only finance_accounts_command via verified Edge. Atomic independent approval/initial effect/actor-audit, session/role/MFA recheck and IAM statement advisory guard. UZS openings only; foreign drafts, no finance JIT/export/ledger. Local47 migrations, production recorded46 unchanged. Local accounts+UZS openings: native tenant/action/maker-checker/MFA, atomic audit/idempotency, private DB, freeze/archive; backend305/frontend269/pgTAP275/live45 PASS. Production only read-only estimator; no new rollout. [Contract](FINANCE_A_ACCOUNTS_OPENING.md).

## 2026-12-30 — Local Finance estimator boundary

POST /finance/estimate verifies native Auth subject/session, native_session_active, active DB tenant/membership and platform exclusion. Allowed: leader/company_admin/accounting/accountant; HR/employee/department_head/manager/platform/unknown denied. Tenant header is membership-checked; identity/role/rate/date never come from body. Strict amount/currency body1024 bytes/3s, no-store and fail-closed metadata audit using server trace, without amounts/body. Auth/session/tenant/role are rechecked after provider fetch. ACCOUNTANT alias gains finance only; no other grants, RLS or migrations.

CBU adapter uses fixed HTTPS host/currency/date, redirect:error,8s fetch/body deadline,32KiB response limit and JSON/currency/rate/nominal/effective-date validation. Server date is Asia/Tashkent. A date-specific provider response establishes prior effective-rate applicability; future rates fail. No historical accounting/revaluation certification. Public evidence cache60s/max8 entries, never private amounts/tenants/results; no failed-rate or Google fallback. Latest means observed within that60s bound, with fetched_at and effective date separate.

Finance UI accepts decimal amount/five currencies, displays exact UZS estimate and source/rate/nominal/effective/as-of/fetched timestamps; UZS needs no CBU call. UZ/EN/RU/JA/mobile/light/dark and explicit estimate disclosure. Keyed token/user/tenant/role reset, input/hidden/offline clearing, abort/generation isolation. Visible results clear and reauthorize/recalculate after15s, client timeout12s; errors never become zero. This is not immediate push revocation.

[STATUS](STATUS.md). Local integration only, no publication.

## 2026-12-30 — LP and role work desks — real local frontend

Public LP demo uses synthetic local data only, without private Auth/report API calls. Native work desks use existing scoped APIs through useDashboard/useScopedData; frontend role/action filtering never replaces server ACL. Platform admin uses metadata APIs; unknown/platform roles do not mount native dashboard loading. Token/user/tenant/role cache isolation and error/empty states are preserved. No invented finance or planned KPIs. This frontend boundary is deployed; see STATUS for runtime evidence.

[STATUS](STATUS.md).

## 2026-12-30 — G1 follow-up — local JIT/MFA interface and ownership review

20261230025626_ownership_review.sql and GET/POST /ownership/review require active native leader/company_admin plus fresh MFA. The service-only RPC checks live session, tenant, actor and active native recipient membership. Only owner_id NULL/deleted_at NULL documents/tasks/Inbox; one resource, explicit owner and confirmed=true. UUID keyset pages contain50 records plus a next sentinel and label/ID/department/date metadata, without bodies. Row locks and409 prevent concurrent replacement. Existing owner/ACL/department stay unchanged; task/document row_version increases. Ownership plus private metadata-only append-only audit is one transaction; audit outage rolls owner/version back. No inference from metadata labels, exporter or assignee.

Changing token/user/tenant/role remounts security children, aborts requests and clears private state. A JIT projection lasts at most15 seconds or grant expiry; blur/offline/visibility/hide also clear it, and delayed read/enrollment responses cannot reopen a secret. Every reopen is a new authorized/audited read. This is not push-based immediate erasure after remote revocation: an already displayed projection can remain for up to15 seconds. No localStorage/query persistence; HTTP no-store and5s fetch abort.

[STATUS](STATUS.md) · [JIT contract](JIT_SUPPORT_ACCESS.md). Local only; no remote rollout.

> 2026-12-29 G1-07 local contract: New DB audits contain metadata instead of full before/after snapshots; audits are append-only and service UPDATE/DELETE/TRUNCATE is revoked. Application actors come only from verified Auth context. DB service changes never infer a human from owner fields: unattributed/database. Request traces are server UUIDs, paths are route templates; X-User-Id/X-Trace-Id are not actor/trace authority; raw IP/user-agent are omitted. Denied requests retain a verified Auth subject, never an unauthorized tenant header as canonical scope. New AI logs omit input/output/context/tool content and raw provider errors; structured metadata is allowlisted. Resolved Supabase errors are recognized as audit failures. HR/document/task reads, document search/polish/export and resource mutation intent audits fail closed. Member mutation attempts, authorized role/password intents and MFA-authorized platform writes are audited; audit outage returns 503 before role/password side effects. Ordinary request/outcome logs remain best-effort and never imply rollback of committed work. Existing private atomic JIT read+audit behavior is preserved. KPI sources/availability and remaining boundaries: [AUDIT_KPI_CONTRACT](AUDIT_KPI_CONTRACT.md). No remote deployment.

## 2026-12-29 — G1-06 local Realtime boundary

Raw business tables are neither browser-readable nor published. Browser uses Auth and recipient/session-RLS coalesced realtime_invalidations markers; business payload is reauthorized through API snapshots. Inbox ACL, current task/document/HR notification scope and native session liveness are required. Client poll 15s/access timeout 5s, reconnect snapshots and token/tenant/scope cache isolation. Source RLS retained as defense in depth; production rollout pending. [Contract](REALTIME_ACCESS.md).


## 2026-12-29 — Explicit active-backend service_role grants (local)

Additive grants for current code operations, not default/all-table authority. Browser/private JIT/RLS unchanged; templates maintained by migrations, local test fixtures by postgres. No direct grants for legacy Telegram/sales_bots or RPC-only tables. Existing service_role privileges are not revoked.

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


## 2026-12-29 — G1-04 local security boundary

Platform membership is not tenant business authority; mixed active platform/native identities cannot access native business APIs or Realtime data. Platform uses metadata allowlists and admin-only permission. JIT is a dedicated read RPC: one tenant/resource/field list, independent tenant-owner approval, AAL2/recent TOTP, original Auth session, TTL up to 30 minutes, revoke/current-role checks. Projection and audit are atomic under grant row lock. Private grant/event tables deny direct browser/service clients. Admin AI/risk and tenant KB routes cannot bypass data separation. [Contract and local limitations](JIT_SUPPORT_ACCESS.md); runtime/production acceptance remains pending.


## 2026-12-29 — G1-02/G1-03 — local HR and resource scope

Owner authorized local HR profile, document and task permission fixes/tests/docs only; no push/deploy. Previously tenant membership alone exposed confidential profiles and tenant-wide resources. resource-access policy and resource-authorization middleware now resolve actual active DB membership/role/department; global platform context is no grant. HR/leader/company_admin and self can read the full profile; department managers receive work-only fields from their own department, excluding salary/passport/IDs/contacts/notes/emergency data. Other employees/accounting are self-only. Profile writes require HR/owner, cannot target self or protected leadership/platform roles; only leader/company_admin may transfer authorization department.

Tasks: owner/tenant owner manage; department manager manages own department; assignee reads, changes status or acknowledges only. Active same-tenant assignee and server-owned display/department are validated. Documents: owner/tenant owner manage; department manager may manage explicitly department-visible documents; assigned/shared/department readers get read/export only. List/detail/search/export/polish/update/delete and task/document dashboard/analytics queries are scoped inside DB queries. ACL edits require owner/tenant owner; metadata.owner is a label, never authority. Forged owner/ACL/binary metadata is rejected. Recipient grants obey delegation; HR/accounting receive no implicit tenant-wide work-resource grants.

Migration 20261229000000_resource_ownership_authorization.sql adds task owner_id/department/row_version and document owner_id/department/assignee_id/shared_with/visibility. All legacy owners remain NULL: doc_generated.user_id changes on export and is not creation provenance. No guessed ownership; legacy documents need owner review before ordinary user access. Restrictive task SELECT RLS enforces owner/assignee/department-manager scope; browser direct HR/doc/chunk/generated grants are revoked, service access retained. A trigger synchronizes profile department and canonical membership in one transaction. Task due_date/dueDate transport is aligned; earlier member-management hardening is preserved.

Remaining: real local Supabase replay, 21-case pgTAP and authenticated acceptance (Docker daemon unavailable), PostgREST embedded search and browser acceptance, reviewed legacy ownership. G1-04 JIT, remaining G1-06 Inbox/reconnect/revoke/payload, G1-07 audit/redaction and real KPI correction are separate. Rollout requires migration before backend, backup and owner approval; no remote schema/secrets/env changed. Next: restore local Supabase and run integration acceptance; otherwise continue G1-04 design.


## 2026-12-29 — G1-01/G1-05 local permission hardening

Owner authorized only local G1-01/G1-05 fixes, tests and documentation. Previously reset omitted target tenant membership and HR could grant leader. member-management.ts now rereads the caller's actual active tenant assignment; global super-admin context grants no authority. HR manages employees only; leader/company_admin manages HR/accounting/accountant/department_head/manager/employee only. Self, owner/platform/unknown roles and blocked/terminated targets are denied. Role updates compare the checked target role/status and return 409 on concurrent change. Creation/invitation enforces the same grant ceiling before Auth.

Both reset link/set require target membership and management permission. Any other tenant assignment, even blocked, denies global credential reset. Redirect uses server APP_URL, never request Origin. Set requires a string of at least 12 characters; raw DB/Auth errors are not returned. No credential or private identity values are documented.

Remaining: G1-02/03 HR/document/task object/field scope, G1-04 JIT/platform separation, G1-06 Realtime and G1-07 actor/redaction/privileged audit. Next: design G1-02/03 acceptance matrix. Real non-production Auth/DB integration, transactional policy for credential changes concurrent with membership/grant/revocation, and rollout remain separate. R-029 is Partial for this local slice only, not complete JIT/permission capability.


## 2026-12-28 — Product direction and design gates

AI-native Business OS and Digital Workplace for SMBs with 50–200 employees. Daily work happens in role-based native workspaces. Telegram bot/channel/group/webhook/API/connector are entirely excluded from the target; native Messenger, Inbox, notifications, AI Concierge, Tasks, Approvals, Docs and Reports replace the business needs. Other approved data connectors may remain.

Super Admin fully controls platform metadata/operations, but confidential tenant access requires explicit approved, audited, time/scope-limited JIT grant and MFA (default read-only). Sub Admin is delegated, not equal. Company Owner: own company; HR: permitted employee/case; Accountant: finance/payroll; Department Head: own department; Employee: self/assigned/shared; optional Sales/Auditor and actor-delegated AI. Default-deny on action/object/field/tenant at API/DB/storage/realtime.

Finance A: verified internal finance, receipts/disbursements, accounts, receivables/payables, budget/reconciliation and accounting integration. Finance B: ERP ledger, payroll and jurisdiction-specific tax. SaaS billing is separate. Verified source or not_available, never invented KPIs. AI COO/CFO propose evidence-based actions; sensitive changes need human approval.

[BUSINESS_OS_DESIGN.md](../BUSINESS_OS_DESIGN.md) · [ADR-001](../adr/ADR-001-native-workplace.md) · [ADR-002](../adr/ADR-002-privileged-access.md) · [ADR-003](../adr/ADR-003-finance-erp.md)

Current React/Vite + Hono/Deno + Supabase Auth/Postgres/Realtime/private Storage + Netlify remain. Modular monolith. Current architecture and remaining legacy handlers below are inventory, not target authorization or a mandate to activate Telegram. Detailed API/data/event/permissions/test contracts require separate approval. No stack migration.

> Project architecture, design patterns, and unit testing rules
> Version: 1.3 | Updated: 2026-08-21
>
> Current runtime status is in [STATUS.md](STATUS.md). `hr-candidate` is partial: bounded adapters, local PDF/DOCX plus a private sanitized-text in-memory seam, request policy, PostgreSQL quota/finally-release, multipart, tenant/request-scoped server provider/accounting composition, injectable provider-stage orchestration, 30s-deadline application execution, typed `AI_UNAVAILABLE`, and deterministic merge/scoring/report are real. Live smoke and full HTTP wiring are not production-ready.

---

## 1. GENERAL ARCHITECTURE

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

**Rule:** Each layer can only import itself or a lower layer. A lower layer does not know about higher layers.

### 1.1 Delivery and environment boundary

- The active hosting path is `GitHub -> Netlify` only; Vercel is not a runtime, preview, or deployment platform.
- Netlify `production` connects only to the production Supabase project.
- Netlify `deploy-preview`, `branch-deploy`, and `dev` connect to a separate staging Supabase project; they must never use production project refs, keys, secrets, or real data.
- Supabase Free has no Branching, so staging is a separate project. Schema is synchronized only through versioned migrations and test data comes from synthetic seeds.
- The `validate:deploy-env` build guard fails closed on context/project mismatch. CSP is generated at build time from the selected project ref.

### 1.2 AI Document Assistant private binary boundary

- PDF and DOCX are generated only inside `bright-api`; the browser neither generates binaries nor performs direct Supabase Storage CRUD.
- Binaries live in private `generated-documents` at immutable `<tenant>/<user>/documents/<document-id>/document-<storage-version>.<pdf|docx>` paths. `storage_path` CAS serializes parallel exports; publication takes a five-minute provisional lease and pins `download_expires_at` to 65 seconds after URL signing. `documents.row_version` is the edit/export/delete CAS boundary, and superseded objects are removed only after the new metadata/document commit. Legacy paths remain readable and restrictive Storage policy blocks direct browser access.
- `bright-api` validates active tenant membership. Generate prepares the binary with O(n) PDF wrapping before publishing the document DB row. Downloads use 60-second signed URLs; export regenerates editable content, while delete and compensation are DB-first and clean private objects afterward.
- A pinned SHA-256-verified `Noto Sans JP` OTF covers all four languages. It is fully embedded in PDF, embedded as obfuscated `.odttf` in DOCX, and cached in private `document-assets`.

### 1.3 AI Document Assistant polishing boundary

- The browser sends the current editable draft and user instruction through tenant-scoped `POST /docs/:id/polish`; `bright-api` first verifies that the document belongs to the active tenant.
- Model output is never persisted automatically. The frontend applies it only to the edit-textarea preview, and the existing optimistic document update runs only when the user selects **Save**. If the draft revision changes during a request, the late AI result is not applied; the modal is bounded to short viewports with internal scrolling.
- The system prompt isolates document title/content as untrusted data. Tenant scope, the complete prompt, and the effective output-token budget are included in the SHA-256 cache key; shared document chat defaults to 2,000 tokens while polishing explicitly opts into 8,000.
- Raw document, output, and instruction text is not written to observability storage; interaction logs retain only instruction length. Provider tokens/cost are accounted before output validation. The authoritative polishing plan-quota check and increment run as one atomic PostgreSQL statement in the service-role-only `reserve_ai_request` RPC; a reservation is released when the provider call does not complete. Safety, the DB-backed minute rate limit, the four-locale standard error envelope, and a bounded timeout covering fetch plus complete response-body parsing apply at the provider boundary.

---

## 2. FRONTEND ARCHITECTURE

### 2.1 Feature Slice + Clean Architecture

Each feature must have 4 layers:

```
features/
  {domain}/
    types.ts              # Domain: Entity + Value Object + Interface definitions
    api/                  # Infrastructure: Server communication
      {domain}Api.ts
    hooks/                # Application: ViewModel
      use{Domain}.ts
    components/           # Presentation: Pure UI blocks
      {Domain}Card.tsx
      {Domain}Form.tsx
    pages/                # Presentation: Thin routing shell
      {Domain}Page.tsx
    __tests__/
      {domain}Api.test.ts
      use{Domain}.test.ts
      {Domain}Card.test.tsx
```

### 2.2 Layer Responsibilities

#### `types.ts` — Domain layer
```typescript
// ✅ Correct: full entity + value objects
export type TaskStatus = 'todo' | 'in_progress' | 'review' | 'done';
export type Task = {
  id: string;
  title: string;
  status: TaskStatus;
  dueDate: string | null;
};
export type CreateTaskInput = Omit<Task, 'id'>;

// ❌ Incorrect: empty placeholder
export type Task = { id: string };
```

#### `api/` — Infrastructure layer (Repository pattern)
```typescript
// ✅ Correct: typed, no 'any'
export async function createTask(tenantId: string, input: CreateTaskInput): Promise<Task>

// ❌ Incorrect: using any type
export async function createTask(tenantId: string, task: any)
```

#### `hooks/` — Application layer (ViewModel)
```typescript
// ✅ Correct: all state + logic in hook
export function useTasks(tenantId: string) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  return { tasks, loading, error, create, remove };
}

// ❌ Incorrect: empty hook or return []
export function useTasks() { return []; }
```

#### `pages/` — Presentation layer (Thin Page)
```typescript
// ✅ Correct: hook + render only
export function TasksPage({ tenant }: { tenant: TenantAssignment }) {
  const { tasks, loading, error, create } = useTasks(tenant.id);
  if (loading) return <Spinner />;
  if (error) return <ErrorState />;
  return <TaskBoard tasks={tasks} onCreate={create} />;
}

// ❌ Incorrect: state management in page
export function TasksPage() {
  const [tasks, setTasks] = useState([]);
  useEffect(() => { fetch(...).then(setTasks) }, []); // should be in hook
}
```

---

## 3. BACKEND ARCHITECTURE (Hono + Deno)

### 3.1 Folder Structure

```
supabase/functions/server/
  domain/types.ts
  application/
    services/
      llm-router.ts
      knowledge-base.ts
      hr-candidate/        ← PARTIAL; real adapters/request/quota/multipart/orchestrator, semantic LLM stub remains
        index.ts           # Orchestrator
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

### 3.2 Route Handler — Thin Principle

```typescript
// ✅ Correct: handler is HTTP only, logic is in service
router.post("/tasks", authMiddleware, tenantMiddleware, async (c) => {
  const body = await c.req.json();
  const task = await createTaskUseCase(c.var.tenantId, body);
  return c.json({ data: task });
});

// ❌ Incorrect: all logic in route handler
router.post("/tasks", async (c) => {
  const { data: { user } } = await supabase.auth.getUser(...);
  if (!user) return c.json({ error: "Unauthorized" }, 401);
  // ...50 lines of business logic...
});
```

---

## 4. DESIGN PATTERNS

### 4.1 Repository Pattern — Data Access Abstraction
```typescript
export interface ITaskRepository {
  findAll(tenantId: string): Promise<Task[]>;
  create(tenantId: string, input: CreateTaskInput): Promise<Task>;
  update(tenantId: string, id: string, input: UpdateTaskInput): Promise<Task>;
  delete(tenantId: string, id: string): Promise<void>;
}
```

### 4.2 Strategy Pattern — LLM Router (EXISTS, reference)
```typescript
// simple → Haiku, document → Sonnet, analysis → Sonnet
const complexity = classifyComplexity(message);
const model = selectModel(complexity);
```

### 4.3 Observer Pattern — Realtime subscriptions
```typescript
supabase.channel('tasks').on('postgres_changes', ...).subscribe();
```

### 4.4 Facade Pattern — apiClient (EXISTS, reference)
```typescript
// All API calls go through this — auth token, tenant header, error handling
apiRequest<Task[]>("/tasks", { tenantId });
```

### 4.5 Use Case Pattern — Application Logic Isolation
```typescript
export async function createTaskUseCase(
  tenantId: string,
  input: CreateTaskInput,
  repository: ITaskRepository,
): Promise<Task> {
  if (!input.title.trim()) throw new DomainError("Task title cannot be empty");
  return repository.create(tenantId, { ...input, status: 'todo' });
}
```

---

## 5. UNIT TESTING

### 5.1 Stack
| Layer | Technology |
|---|---|
| Frontend | Vitest + @testing-library/react + @testing-library/jest-dom |
| Backend (Deno) | Deno built-in test runner (`deno test`) |
| API mocking | `vi.fn()` / `vi.mock()` (frontend), `Deno.test` stubs (backend) |

### 5.2 Test File Location
```
features/tasks/__tests__/
  tasksApi.test.ts       # Infrastructure: API call shapes and response mapping
  useTasks.test.ts       # Application: hook state transitions
  TaskCard.test.tsx      # Presentation: UI render + user interactions
```

### 5.3 What to Test

#### Infrastructure (api/) — input/output
```typescript
it('createTask sends due_date format correctly', async () => {
  const spy = vi.fn().mockResolvedValue({ data: mockTask });
  vi.mocked(apiRequest).mockImplementation(spy);
  await createTask('tenant1', { title: 'Test', dueDate: '2026-06-01' });
  expect(spy.mock.calls[0][1].body).toContain('"due_date":"2026-06-01"');
});
```

#### Application (hooks/) — state transitions
```typescript
it('useTasks: starts with loading true, false after data arrives', async () => {
  vi.mocked(getTasks).mockResolvedValue([mockTask]);
  const { result } = renderHook(() => useTasks('tenant1'));
  expect(result.current.loading).toBe(true);
  await waitFor(() => expect(result.current.loading).toBe(false));
  expect(result.current.tasks).toHaveLength(1);
});
```

### 5.4 Coverage Goals
| Layer | Target |
|---|---|
| Domain (types + pure functions) | 100% |
| Application (use cases + hooks) | 80%+ |
| Infrastructure (api calls) | 70%+ |
| Presentation (components) | 60%+ |

### 5.5 What NOT to Test
- **Supabase client internals** — Supabase's responsibility
- **CSS/styling** — no snapshot tests added, only interactions
- **Third-party lib internals** — Radix UI, React Router, etc.
- **Simple getters/setters** — functions with no logic

---

## 6. RULE: HOW TO WRITE A NEW FEATURE

### 6.1 Frontend Checklist
```
✅ types.ts — full entity (not empty)
✅ api/*.ts  — typed functions (no 'any')
✅ hooks/use{Domain}.ts — all state + logic
✅ pages/*Page.tsx — hook + render only (max 100 lines)
✅ __tests__/*.test.ts — at least 3 tests (infrastructure + application + domain)
```

### 6.2 Backend Checklist
```
✅ Complex logic → services/{domain}/ folder (hr-candidate pattern)
✅ Route handler → max 20 lines (validate + call service + return json)
✅ Auth/tenant check → via middleware (not inline)
✅ Zod schema → for each input
✅ Deno test → at least 3 tests for services
```

---

## 7. NAMING CONVENTIONS

| Element | Pattern | Example |
|---|---|---|
| Feature hook | `use{Domain}` | `useTasks`, `useInbox` |
| Repository class | `{Domain}ApiRepository` | `TaskApiRepository` |
| Use case fn | `{verb}{Domain}UseCase` | `createTaskUseCase` |
| Domain type | PascalCase | `Task`, `TaskStatus` |
| Input type | `{Action}{Domain}Input` | `CreateTaskInput` |
| Test file | `{subject}.test.ts(x)` | `tasksApi.test.ts` |

---

## 8. ANTI-PATTERNS (DON'T DO)

| Anti-pattern | Instead |
|---|---|
| `task: any` parameters | `CreateTaskInput` typed interface |
| 500+ line pages | Move logic to hooks, UI to components |
| `export type X = { id: string }` placeholder | Full domain entity |
| `return []` hooks | Full ViewModel hook |
| 50+ lines of business logic in route handler | Service / use case |
| Inline `supabase.auth.getUser()` in every route | `authMiddleware` |
| Feature without tests | `__tests__/` folder + at least 3 tests |

---

*ARCHITECTURE.md — AI Business Concierge v1.0*
*Date: 2026-05-05*
*HR Candidate is the target modular pattern: bounded adapter/request/quota-lifecycle/multipart/orchestrator/30s-deadline application, private in-memory CV seam, minimized prompt/injectable provider-stage/strict output, server key/accounting composition, typed `AI_UNAVAILABLE`, and deterministic merge boundaries are real; live smoke/full HTTP wiring remains a partial scaffold.*
