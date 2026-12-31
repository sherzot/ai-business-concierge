# Finance A — accounts and opening balances

## FA-06 deployed / 2027-01-01 JST

PR25 / migrations50 / bright-api85 / Netlify6b3673cd551d856c7a30b1bd; production smoke41+15 PASS. UZS transactions, paired transfer/full reversal and registerBalance are deployed. Posted transaction effects block opening correction/reversal even after transaction reversal; original opening remains immutable. Existing demo/real data preserved. [Transaction contract](../FINANCE_A_TRANSACTIONS.md). [STATUS](STATUS.md).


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

> Current local v0.6 / 2026-12-30: Owner approved AB-D05…08 and authorized local accounts/UZS opening implementation, tests and docs; no push/deploy. Baseline main@ae77c35; previously4/8 decisions approved and only estimator deployed. AB-D01…08 policy now owner-approved8/8 with local coding authorization. This does not close all20 FA-01 decisions or approve actual pilot dates/evidence/reviewer/real-data go-live. R-026 **Partial — local accounts/UZS openings; deployed read-only estimator**. Exact next action: owner reviews local Accounts and independent two-person approval. Actual pilot cutover/source/checker/professional review, linked correction/reversal, backup/restore and fresh full replay remain real-data gates. Foreign historical FX/rounding, import/simulator/transactions/ledger/payroll separately scoped. Recorded production46 migrations/bright-api81 unchanged and not reverified here. Local only until separate push/deploy instruction. [STATUS](STATUS.md). Earlier dated planning/publication records below remain historical.

> 2026-12-30 · Release outcome: GitHub CI52763450798 SUCCESS: backend285/285, frontend42 files/251/251, full backend/frontend typecheck, focused PGlite75/75, deploy-env14/14, build/security and production dependency audit PASS. Netlify production attempt6b350bfd4d5cc9d94a19c9fd for2ccba47 state=error: “Canceled build due to no content change”, published_at=null. No new artifact published; this is not a successful application deployment. Previous production6b3503b2c9e9b9a8faf17266 (775c0c7)/bright-api81 retained. No unnecessary forced rebuild/backend redeploy. [STATUS](STATUS.md).

> 2026-12-30 · AB-D04 owner-01 / v0.5: Owner approved AB-D04: accounting/accountant prepares and submits account/opening; a different active leader/company_admin reviews and approves. Makers cannot self-approve via multiple roles/sessions. A leader preparing a draft needs another authorized checker. Errors return with a reason; maker edits/resubmits, revised version requires approval. Applies regardless of amount. No independent checker means submitted/no activation. AB-D01…04 owner-approved, AB-D05…08 open:4 approved policies+4 open. Actual cutover/source/professional review and other gates remain. Owner requested deployment. The existing25-file docs-only FA-05 plan/decision release proceeds GitHub → CI → Netlify production. Accounts/openings are not implemented; publication does not claim they are deployed or authorize new coding/SQL/real opening activation. Backend/schema/env/secrets unchanged. Release result PENDING; next entry records evidence.

> 2026-12-30 · AB-D03 owner-01 / v0.4: Owner approved AB-D03: UZS/USD/EUR/RUB monetary amounts allow at most2 fractional digits, JPY none; integer part at most12 digits. Maximum999999999999.99 for UZS/USD/EUR/RUB,999999999999 for JPY. Reject excess fractional digits, no automatic rounding. Opening zero or positive; negative opening/overdraft deferred. Applies to stored account/opening monetary amounts, not CBU rate precision; technical maximum is not a spending-approval limit. AB-D01…03 owner-approved, AB-D04…08 open:3 approved policies+5 open. Actual cutover/source/accountant review, FX rounding/revaluation and remaining FA01-D-09 details pending; no schema/implementation authorized.

> 2026-12-30 · AB-D02 owner-01 / v0.3: Owner approved one company/tenant cutover date: opening is the balance immediately before start-of-day Asia/Tashkent; subsequent operations are counted separately from that start. Month-start is preferred; the actual date will be agreed later with the pilot company and accountant. The January1 example is not a selected date. Source evidence/accountant review remain pending; FA01-D-07 is not fully closed. AB-D01 and AB-D02 policy owner-approved, AB-D03…08 open:2 approved policies+6 open. No coding/real activation/push/deploy authorization.

> 2026-12-30 · AB-D01 owner-01 / v0.2: Owner explicitly approved accounts in UZS/USD/EUR/JPY/RUB, one currency per account and UZS activation first. Foreign accounts may be prepared as drafts; opening activation waits for historical CBU/rounding and other relevant gates. AB-D01 owner-approved, AB-D02…08 open:1 approved+7 open. FA-01’s20 decisions are not closed; no new coding/real-data/push/deploy authorization. R-026 Partial — deployed read-only estimator unchanged.

2026-12-30 · FA-05 plan v0.6 · **Proposal; implementation not approved**. Owner requested planning only: local documentation, no code/SQL/config, push or deploy. New defaults below require approval. [Canonical Uzbek plan](../FINANCE_A_ACCOUNTS_OPENING.md), [policy](FINANCE_A_POLICY.md), [status](STATUS.md), [audit](../AUDIT_KPI_CONTRACT.md), [ADR-002](../adr/ADR-002-privileged-access.md), [ADR-003](../adr/ADR-003-finance-erp.md).

## 1. Verified baseline and gaps

Local `main@4ce28f6`: `foundation.ts` provides five currencies and exact decimal estimation; `routes/finance.ts` only serves POST /finance/estimate; FinancePage is an estimator. Migration review found no finance accounts/openings tables. Missing: persistence/constraints, action permissions, approved precision/cutover/evidence, independent checker, transactional actor/audit/idempotency, account/review UI and real database acceptance. Existing appendAudit is a separate insert and does not make a financial write atomic. Existing MFA helper checks AAL2 and recent300s TOTP; finance write policy is still proposed.

Last recorded production: PR19/bright-api81,46 role/browser +14 artifact +16 visual checks. No new runtime verification in this planning batch. R-026 remains **Partial — deployed read-only estimator**. SaaS payments/subscriptions, HR salary and company bank profile are not account registers or opening evidence.

## 2. Smallest delivery slice

Propose cash/bank account cards, one initial opening, independent review and atomic activation. An account is a cash/bank asset, not an ERP chart-of-accounts entry. One immutable currency/account; drafts in UZS/USD/EUR/JPY/RUB, initial activation UZS first. Foreign activation waits for approved historical FX/rounding.

Card: tenant, unique code/name, cash/bank type, currency, state, creator/version; safe bank alias/last4 only. Opening: account, cutover date, original decimal amount, controlled source type/reference, short private note, policy/version, makers/checker. Full bank details/credentials, uploads/exports/connectors excluded; evidence files would need separate Storage/ACL/retention scope. Explicit approved zero differs from missing opening. Recommend nonnegative pilot amounts; overdraft needs separate policy.

Display “approved opening balance as of cutover”, never current bank balance/revenue/cash-flow/profit. No transaction module in this slice; overall finance KPIs remain unavailable. No unsupported currency totals. Latest estimator cannot replace historical stored valuation. Future foreign snapshot must retain requested/effective date, CBU/rate/nominal/fetched_at and calculation/policy version; no provider calls inside DB locks. One initial effect/account; posted amount/currency/date immutable. On error, block further account use until approved linked correction/reversal; archive/recreate must not duplicate openings. Archive preserves history and does not imply funds withdrawal or period closing.

## 3. Eight decisions — eight policies approved; local implemented slice

Source-account identity is an owner-controlled stable noncredential `source_account_ref`, unique within tenant/type/reference/currency including archived rows. Last4/name are display only. Checker verifies mapping; a new code cannot justify duplicate opening for the same real account. This is not an external bank verification claim.

| ID | Recommendation / approval and blocker |
|---|---|
| AB-D01 | **Owner approved:** accounts in UZS/USD/EUR/JPY/RUB, one currency per account; activate UZS accounts first. | Explicit owner confirmation in current chat, 2026-12-30. Scope choice only, no coding/real activation authorization; remaining gates open. |
| AB-D02 | **Owner approved date policy:** one tenant cutover date, balance immediately before start-of-day Asia/Tashkent, operations from that start; month-start preferred. | Explicit current-chat approval, 2026-12-30. Actual date later with pilot company/accountant; evidence/review pending. No real activation or FA01-D-07 closure. |
| AB-D03 | **Owner approved:** UZS/USD/EUR/RUB at most2 fractional digits, JPY none;12 integer digits. Max999999999999.99 (JPY999999999999); reject excess fraction, no automatic rounding; opening≥0. | Explicit current-chat approval,2026-12-30. CBU rate precision separate; technical bound, not approval limit. DB representation/implementation and FX rounding/FA01-D-09 professional review pending. |
| AB-D04 | **Owner approved:** accounting/accountant prepares, different active leader/company_admin approves; no self/multi-role bypass. Leader maker needs another checker. Reject with reason, edit/resubmit/reapprove; applies at any amount. | Explicit chat approval,2026-12-30. No checker: submitted/no activation. Named checker selected for pilot; MFA AB-D05 separate. |
| AB-D05 | **Owner approved:** approve/activate/archive require AAL2+recent300s TOTP; read/draft active session. Freeze is regular leader action, grants no activation | Owner explicit current-chat confirmation,2026-12-30; local implementation authorized, no push/deploy. |
| AB-D06 | **Owner approved:** manual source type/reference/balance date/private note;4 native finance roles tenant read; alias/last4 only, files/export later | Owner explicit current-chat confirmation,2026-12-30; local implementation authorized, no push/deploy. |
| AB-D07 | **Owner approved:** edit drafts, never overwrite/delete posted; freeze on error, retain original. Linked independent correction separately implemented before real-data go-live | Owner explicit current-chat confirmation,2026-12-30; local implementation authorized, no push/deploy. |
| AB-D08 | **Owner approved:** UZS activation first; foreign drafts only until historical CBU snapshot/rounding. Latest estimator cannot replace old valuation | Owner explicit current-chat confirmation,2026-12-30; local implementation authorized, no push/deploy. |

AB-D01…08 policies **owner-approved8/8**, local coding authorized for this accounts/UZS opening slice. Professional review/actual pilot cutover/source/checker and real-data correction/go-live gates remain. Prior planning restrictions below are historical within this authorized local scope; publication separate.

## 4. Proposed permissions

Every allow requires live native session, active tenant/membership, current DB role and matching resource tenant. Estimator access does not grant writes. Accounting/accountant alias mapping needs action-level approval.

| Action | leader/company_admin | accounting/accountant | hr/manager/department_head/employee | super_admin/sub_admin/unknown |
|---|---|---|---|---|
| List/detail | Tenant read | Tenant read | Deny | Deny |
| Create draft | As maker | As maker | Deny | Deny |
| Edit/cancel/submit/withdraw | Own draft, state/version checked | Own draft, state/version checked | Deny | Deny |
| Reject submitted | Independent checker, reason | Deny | Deny | Deny |
| Approve + effect + activate | Independent checker + fresh MFA | Deny | Deny | Deny |
| Archive active account | Fresh MFA, retain history | Deny | Deny | Deny |
| Posted edit/delete/currency/date change | Deny | Deny | Deny | Deny |
| Finance JIT/export/role grant/payment | Outside slice | Outside slice | Deny | Deny |

Creators, monetary/date/source editors and submitters are makers of that version; role/session switch or ownership transfer cannot enable self-approval. Leader rejects another maker’s draft instead of editing it. Department labels grant no bank read. Mixed platform/native identity denied; existing JIT supports document/task/employee_profile only and gains no finance scope. No autonomous AI maker/checker/payment tools.

## 5. Integrity and boundary contract

Account draft → active → archived; opening draft → submitted → posted. Rejection/withdraw closes submitted version, new draft version required. Approval+initial effect+activation+verified human audit form one commit, without an approved-but-unapplied gap. “Posted” means opening registration, not ERP journal/bank transfer.

Proposed routes, not implemented: GET/POST /finance/accounts, GET /finance/accounts/:id, PATCH /finance/accounts/:id/draft, POST /finance/accounts/:id/opening, PATCH /finance/openings/:id/draft, POST /finance/openings/:id/{submit,withdraw,reject,approve}, POST /finance/accounts/:id/archive; explicit draft cancel action. Existing bright-api prefixes retained. Allowlist bodies; reject actor/role/tenant/status/approved_by/balance injection. Versioned mutations plus tenant/action/actor-scoped idempotency fingerprint/receipt; same key/body one effect, different body409, replay still requires current authorization. Exact errors/limits and API shape reviewed in03.

Proposed entities: Account, OpeningProposal/immutable version, AcceptedOpening, MutationReceipt, finance audit. Composite tenant FK, unique tenant-code and one initial opening, state/version constraints. Private/RLS default-deny; no browser business table CRUD or privileged RPC execution. Server gets only necessary service-only read/transition RPC, no broad/default/table-DML grants. SECURITY DEFINER requires fixed search_path/minimal owner/grants and internal tenant/session/role checks.

Transaction checks/locks account/proposal and relevant authorization rows in consistent order, rechecks active session/membership/tenant, version, maker/checker and trusted fresh MFA at commit boundary. Verified Hono context passed through trusted port, never caller identity flags. Concurrent revoke/approve must have tested serialization. Parallel approvals produce one effect; revoke linearized first denies write, committed write first means subsequent access denied. No provider/network/notification inside locks; notifications post-commit/minimal, no new raw Realtime publication.

Atomic metadata audit holds actor/action/target/version/outcome/server trace/policy, no amount/bank/private note/token; values live in ACL-protected immutable business versions. Write-audit failure rolls back; read audit fail-closed before disclosure. Existing appendAudit alone is insufficient; preserve historical audit. Private/no-store; clear UI on scope/logout/deny/offline/hidden, discard late responses, reauthorize reconnect. No automatic mutation retry; timeout uses authorized idempotency status lookup.

## 6. Execution order — all Planned

| ID | Work / dependency and completion evidence |
|---|---|
| FA-05-01 | Approve relevant8 decisions, cutover/source/precision/checker and synthetic expected values; separate coding authorization. |
| FA-05-02 | Action/field/role executable permission contract; depends01; native/platform/maker/MFA negative matrix. |
| FA-05-03 | Review API/DB/numeric/locks/revocation/idempotency/actor-audit/grants/rollback contract; depends01–02. |
| FA-05-04 | Minimal local migration and transactional RPC boundary; depends03+coding approval; synthetic fresh replay/upgrade/pgTAP, no destructive reset. |
| FA-05-05 | Account draft/list/detail/edit/cancel domain/API; depends04; unit/HTTP tenant/role/version/injection tests. |
| FA-05-06 | UZS opening draft/submit/withdraw/reject/atomic activate; depends04–05; real DB race/retry/self/MFA/revoke/audit rollback tests. |
| FA-05-07 | Accounts/card/opening/review/history native UI; depends05–06; four locales/mobile/themes/keyboard/missing-zero-error-conflict-MFA tests. |
| FA-05-08 | Archive and safe error/recovery path; depends06–07; immutable history/no reopen/delete/currency swap. Unresolved recovery blocks real data. |
| FA-05-09 | Two-tenant/nine-role + manager alias real local Auth/PostgREST/DB/browser acceptance; depends04–08;16 scenarios, cleanup and G1/estimator regression. |
| FA-05-10 | Separate historical CBU/rounding FX opening sub-batch; AB-D08/D-09 and06/09; blocks foreign, not local UZS slice. |
| FA-05-11 | Local owner review, four-language docs/checkpoint, typecheck/tests/build/security; depends09. |
| FA-05-12 | Only with separate push/deploy approval: backup/restore readiness → migration → backend → frontend → production smoke/cleanup; depends11. |

Decisions → permission/API/DB contract → local DB → accounts → UZS approval → UI/recovery → local acceptance → review. No hidden expansion into transactions/AR/AP/payroll/import/closing/ERP. Rollback after real opening stops writes/preserves versions/audit; compatible old UI or forward fix, never table drop. Restore requires separate controlled decision.

## 7. Sixteen planned acceptance scenarios

| ID | Expected check |
|---|---|
| AB-T01 | Two-tenant list/detail/write/FK/receipt isolation. |
| AB-T02 | Nine roles+manager; revoked/blocked/unknown/mixed platform-native deny. |
| AB-T03 | Own draft/state/version and privileged-field/bank-data injection denial. |
| AB-T04 | No self-approval by switching role/session/owner or editing; no checker stays submitted. |
| AB-T05 | Real AAL2/fresh/expired300s TOTP, logout/expiry, concurrent revoke/block/approve. |
| AB-T06 | Currency scale/max/decimal formats/negative/extra precision, explicit zero versus missing. |
| AB-T07 | Valid cutover/Tashkent boundary/source; future historical-import overlap contract fixture. |
| AB-T08 | Idempotent retry, changed payload409, timeout status lookup and revoked replay deny. |
| AB-T09 | Parallel approval/proposals/submit-edit produces one initial effect, stale409, no partial activation. |
| AB-T10 | Atomic audit-outage rollback/read deny, exact business values and redacted logs. |
| AB-T11 | Browser table/RPC/PostgREST embedding/service-DML/SECDEF grant/search_path boundaries. |
| AB-T12 | Posted immutability; archive preserves history/no reopen/duplicate initial effect. |
| AB-T13 | Foreign drafts/activation gate; historical FX/outage/date/nominal/rounding/revaluation in separate FX fixtures. |
| AB-T14 | Four-language mobile/themes/keyboard, error/conflict/MFA/double click/scope/late/offline/reconnect states. |
| AB-T15 | Opening excluded from revenue/cash-flow/current-bank KPIs; estimator/billing isolation. |
| AB-T16 | Synthetic replay+upgrade/backup-recovery rehearsal/cleanup/audit retention/owner data preservation. |

These are scenario IDs, not executed test counts. This batch verifies documentation links/ID parity and unchanged source only; no app tests/build/migration/browser/remote checks. [PLAN](PLAN.md), newest [DEVLOG](DEVLOG.md) retain exact handoff. Next action FA-05-01 / AB-D05 finance MFA policy, then AB-D06…08; no implementation/publication approval requested now.

## Local implementation — finance-accounts-v1

Local verification: backend **305/305** (20 new), frontend **44 files/269/269** (18 new), full backend/frontend typecheck0, new backend/script lint6 files PASS; DB pgTAP **9 files/275/275** (81 new); focused PGlite finance18/18 + resource75/75 PASS. Real local Auth/Edge/PostgREST/PostgreSQL/TOTP plus read-only mobile browser UZ/EN/RU/JA: **45/45 PASS**, runtime errors0/overflow0. Browser checks read approved snapshots; they do not certify every UI mutation flow. UI mutations also have React/API tests, real mutation integrity uses Auth/HTTP/DB tests. Build Vite6.4.3 PASS: index-CNHy4r-8.js/index-r7zeDr14.css (synthetic environment, not production). Security12 files/deploy-env14/14/production dependency audit0 high-critical PASS. Existing chunk/dynamic-import/Browserslist warnings remain.

Local migration20261230135852_finance_accounts_openings.sql: private7 tables + service-only finance_accounts_command RPC; browser/direct service table DML denied; RLS+FORCE, immutable initial balances/business versions/audit, exact decimal strings and numeric(14,2), UZS-only opening. Statement-level IAM exclusive / finance shared advisory guard, per-tenant finance serialization and session locks serialize platform/membership/tenant changes and approval. No Auth schema triggers, no raw Realtime publication. New HTTP routes use verified Auth/session/expiry and request bounds8KiB/3s; approve/archive require verified recent300s TOTP+AAL2 in both Edge and DB. Metadata audit and write share one transaction; audit failure rolls back, reads fail closed. Idempotency scoped tenant/actor/key with action/payload match, version conflict409 and reauthorization before replay. Read list50/page, detail history latest100; no invented totals. Cache private/no-store.

Account states draft/active/frozen/archived/cancelled; opening draft/submitted/posted/rejected/withdrawn/cancelled. Rejected/withdrawn proposals retained; resubmission uses new proposal/version. Independent leader/company_admin checker, creator cannot self-approve through another role/session. Explicit sourceVerified confirmation required. First approved UZS opening establishes the tenant cutover date supplied by the user, never an invented pilot date; subsequent dates must match. Future cutover cannot activate early. Source type/reference and balance-as-of date are stored; this is not external evidence certification. No separate document issue-date field or file upload. Posted record overwrite/delete/reopen absent; freeze records private reason, archive preserves history. Linked correction/reversal remains a separate implementation before real-data go-live. Amount is an approved initial balance at cutover, not current bank balance/revenue/cash-flow/profit; reporting KPIs unchanged.

UI: Accounts tab beside existing CBU estimator, five-currency account drafts, own draft edit/cancel, UZS opening/source/note/date form, submit/withdraw, independent source-confirmed review/reject/approve, history/freeze/archive and existing MFA panel. Four locales, light/dark/mobile/keyboard. Tenant/token/user/role remount, hidden/offline/deny clearing, abort/generation isolation, reconnect/visible15s refetch (12s HTTP bound, not instant push revocation). No automatic mutation retries; unknown outcome offers explicit authorized receipt lookup or identical-key resend. Currency/cutover/approved amount cannot be overwritten. No finance JIT/export/connector/bank credentials; HR/manager/department/employee/platform and mixed platform/native identities denied. ACCOUNTANT gains no unrelated access.

Cleanup/read-back:40 synthetic Auth users from4 harness runs removed, memberships/notifications/Realtime hints0. Immutable synthetic history deliberately retained in8 blocked local tenants:20 accounts/4 initial balances/86 finance audit rows; no historical audit purge. Original15 owner paths hash-preserved. Existing isolated local DB upgraded/prototyped; final RPC replaced during iteration, local CLI history repaired after verification, schema_migrations47. PGlite verifies fresh finance schema in a minimal fixture; **no fresh full47-migration Supabase replay or backup/restore rehearsal claimed**. Earlier successful46-migration evidence is not relabelled. Advisor ERROR0/WARN1 (existing public vector); no new security finding.

Retained diagnostics: initial HTTP Context overload typing fixed using explicit Hono Context; SQL fixture required Auth factor timestamps/AMR id/membership full_name, and list SQL alias ambiguity was fixed before final275/275. First browser attempts stopped at closed mobile navigation and then duplicate synthetic account names; real hamburger/backdrop plus account-ID selector gave final45/45, no force-click/security bypass. Failure logs/screenshot retained. A source-copy attempt entered ignored node_modules, was stopped; only local copy/runtime touched, no repo dependencies changed. These synthetic failed attempts explain retained fixture counts. No production request/DB/env/secret/provider/push/deploy/commit in this batch.

Evidence/checkpoint: /tmp/ai-concierge-finance-accounts-local-20261230/ — {backend-full,backend-targeted,backend-types,frontend-final,frontend-types,db-verified,pgtap-full,pglite,resource-pglite,live-verified,build-final,security-final,deploy-env,audit,advisors,lint-final}.log; {live,cleanup}-proof.json; accounts-{en,uz,ru,ja}.png; initial failure logs/browser-failure files; CHECKPOINT.md. Source paths: supabase/functions/server/{index.ts,routes/finance-accounts{,.test}.ts,services/finance/accounts{,.test}.ts}; migration20261230135852; tests/database/finance_accounts.test.sql; tests/integration/finance_accounts.test.mjs; scripts/test-finance-accounts.mjs; .github/workflows/ci.yml; frontend/src/{features/finance/{api/accountsApi.ts,pages/{AccountsWorkspace,FinancePage}.tsx,__tests__/{AccountsWorkspace.test.tsx,accountsApi.test.ts}},app/{accountsTranslations,i18n}.ts,styles/workplace.css}; docs/{FINANCE_A_ACCOUNTS_OPENING,FINANCE_A_POLICY,DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE}.md + English/Russian/日本語; docs/README.md. No ROADMAP change: phase/product direction unchanged.

R-026 **Partial — local accounts/UZS openings; deployed read-only estimator**. Exact next action: owner reviews local Accounts and independent two-person approval. Actual pilot cutover/source/checker/professional review, linked correction/reversal, backup/restore and fresh full replay remain real-data gates. Foreign historical FX/rounding, import/simulator/transactions/ledger/payroll separately scoped. Recorded production46 migrations/bright-api81 unchanged and not reverified here. Local only until separate push/deploy instruction.
