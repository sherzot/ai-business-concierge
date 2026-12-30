# AI Business Concierge — current status

## 2026-12-30 — FA-05 docs pushed; Netlify canceled deployment for no content change

FA-05 plan and AB-D01…04 decisions pushed in25 documents as main2ccba47bca5639261e84d992ce853544b93088cb. AB-D01…04 owner-approved, AB-D05…08 open. Docs-only publication: accounts/openings remain unimplemented and were not deployed. Independent-checker policy recorded; no real financial writes/SQL/MFA/role/env/secret changes.

GitHub CI52763450798 SUCCESS: backend285/285, frontend42 files/251/251, full backend/frontend typecheck, focused PGlite75/75, deploy-env14/14, build/security and production dependency audit PASS. Netlify production attempt6b350bfd4d5cc9d94a19c9fd for2ccba47 state=error: “Canceled build due to no content change”, published_at=null. No new artifact published; this is not a successful application deployment. Previous production6b3503b2c9e9b9a8faf17266 (775c0c7)/bright-api81 retained. No unnecessary forced rebuild/backend redeploy.

Production public/artifact smoke14/14 PASS:5 SPA routes200, CSP/HSTS, Finance bundle/styles, production-only Supabase endpoint, no secret/JWT, Edge health200, anonymous Finance401. Live index-C1TQwpyr.js/index-BKTV8r7i.css unchanged. No new authenticated/mutation/role-browser tests or fixtures; prior46/16 evidence not represented as rerun. Original15 owner paths hash-preserved. Next AB-D05 MFA, then AB-D06…08; coding needs separate approval/relevant blockers resolved. R-026 remains deployed read-only estimator.

Evidence: /tmp/ai-concierge-finance-ab-d04-release-20261230/{release-ci.log,release-ci-watch.log,deploy-attempt.json,artifact-smoke.log,artifact-proof.json,baseline.json,CHECKPOINT.md}. Files: initial25 docs; closeout updates docs/{DEVLOG,STATUS,FINANCE_A_ACCOUNTS_OPENING}.md + English/Russian/日本語 (12 files). Architecture/roadmap unchanged. [CI](https://github.com/sherzot/ai-business-concierge/actions/runs/52763450798) · [Production](https://ai-business-concierge1.netlify.app).

## 2026-12-30 — FA-05-01 / AB-D04 — independent approval policy accepted; docs release started

Owner approved AB-D04: accounting/accountant prepares and submits account/opening; a different active leader/company_admin reviews and approves. Makers cannot self-approve via multiple roles/sessions. A leader preparing a draft needs another authorized checker. Errors return with a reason; maker edits/resubmits, revised version requires approval. Applies regardless of amount. No independent checker means submitted/no activation. AB-D01…04 owner-approved, AB-D05…08 open:4 approved policies+4 open. Actual cutover/source/professional review and other gates remain.

Owner requested deployment. The existing25-file docs-only FA-05 plan/decision release proceeds GitHub → CI → Netlify production. Accounts/openings are not implemented; publication does not claim they are deployed or authorize new coding/SQL/real opening activation. Backend/schema/env/secrets unchanged. Release result PENDING; next entry records evidence.

Docs verification:4 locales,4 approved policies+4 open;8 AB-D/12 FA-05/16 AB-T IDs per locale; local links and git diff --check PASS. Existing source/owner files/history preserved. Application/config/schema changes0. Application tests/build/deploy results recorded after CI/release. Files: approved25 docs paths (FINANCE_A_ACCOUNTS_OPENING,FINANCE_A_POLICY,PLAN,REQUIREMENTS,STATUS,DEVLOG in4 locales + docs/README); baseline main@4ce28f6. Evidence: /tmp/ai-concierge-finance-ab-d04-release-20261230/.

## 2026-12-30 — FA-05-01 / AB-D03 — monetary precision and technical maximum approved

Owner approved AB-D03: UZS/USD/EUR/RUB monetary amounts allow at most2 fractional digits, JPY none; integer part at most12 digits. Maximum999999999999.99 for UZS/USD/EUR/RUB,999999999999 for JPY. Reject excess fractional digits, no automatic rounding. Opening zero or positive; negative opening/overdraft deferred. Applies to stored account/opening monetary amounts, not CBU rate precision; technical maximum is not a spending-approval limit. AB-D01…03 owner-approved, AB-D04…08 open:3 approved policies+5 open. Actual cutover/source/accountant review, FX rounding/revaluation and remaining FA01-D-09 details pending; no schema/implementation authorized.

Next AB-D04: maker/independent checker, self-approval and small-team rules. Still proposed: accounting/accountant prepares, different active leader/company_admin approves; without checker remain submitted. No new approval yet.

Docs-only:4 locales,3 approved policies+5 open, matching AB-D03 scale/max/nonnegative/rounding/CBU boundary;8 AB-D/12 FA-05/16 AB-T IDs each, local links/git diff --check PASS. Prior DEVLOG/other files preserved. Application/config/schema changes0; tests/build/migration/remote smoke0, no commit/push/deploy. R-026 Partial — deployed read-only estimator/runtime unchanged.

Files: docs/{FINANCE_A_ACCOUNTS_OPENING,FINANCE_A_POLICY,PLAN,STATUS,DEVLOG}.md + English/Russian/日本語 (20 docs). Baseline main@4ce28f6; prior local/owner changes retained. REQUIREMENTS/ARCHITECTURE/ROADMAP unchanged. Evidence/checkpoint: /tmp/ai-concierge-finance-ab-d03-20261230/{verification.json,CHECKPOINT.md}.

## 2026-12-30 — FA-05-01 / AB-D02 — opening-balance date policy approved

Owner approved one company/tenant cutover date: opening is the balance immediately before start-of-day Asia/Tashkent; subsequent operations are counted separately from that start. Month-start is preferred; the actual date will be agreed later with the pilot company and accountant. The January1 example is not a selected date. Source evidence/accountant review remain pending; FA01-D-07 is not fully closed. AB-D01 and AB-D02 policy owner-approved, AB-D03…08 open:2 approved policies+6 open. No coding/real activation/push/deploy authorization.

Next decision AB-D03: currency decimal scale, maximum amount, excess-precision/rounding and negative-opening rules. Still proposed; no numeric defaults or schema approved.

Docs-only verification:4 locales agree on AB-D02 policy approval/date pending and2 approved policies+6 open;8 AB-D/12 FA-05/16 AB-T IDs each, local links/git diff --check PASS. Prior DEVLOG/other files preserved. Application/config/schema changes0; application tests/build/migration/remote smoke0, no commit/push/deploy. R-026 Partial — deployed read-only estimator/runtime unchanged.

Files: docs/{FINANCE_A_ACCOUNTS_OPENING,FINANCE_A_POLICY,PLAN,STATUS,DEVLOG}.md + English/Russian/日本語 (20 docs). Baseline main@4ce28f6; prior local/owner changes preserved. REQUIREMENTS/ARCHITECTURE/ROADMAP unchanged. Evidence/checkpoint: /tmp/ai-concierge-finance-ab-d02-20261230/{verification.json,CHECKPOINT.md}.

## 2026-12-30 — FA-05-01 / AB-D01 — five currencies and UZS-first activation approved

Owner explicitly approved accounts in UZS/USD/EUR/JPY/RUB, one currency per account and UZS activation first. Foreign accounts may be prepared as drafts; opening activation waits for historical CBU/rounding and other relevant gates. AB-D01 owner-approved, AB-D02…08 open:1 approved+7 open. FA-01’s20 decisions are not closed; no new coding/real-data/push/deploy authorization. R-026 Partial — deployed read-only estimator unchanged.

Next decision AB-D02: opening cutover date/boundary policy. Proposal: one explicit tenant date; balance immediately before start-of-day Asia/Tashkent, subsequent transactions from that start. Neither policy nor actual date approved yet; source evidence/accountant review pending.

Docs-only:4 locales have matching AB-D01 row/approval reference and1 approved+7 open;8 AB-D/12 FA-05/16 AB-T IDs retained, local links/git diff --check PASS. Historical DEVLOG/original owner files preserved. Application/config/schema changes0; application tests/build/migration/remote smoke0, no commit/push/deploy or fresh runtime verification.

Files: docs/{FINANCE_A_ACCOUNTS_OPENING,FINANCE_A_POLICY,PLAN,STATUS,DEVLOG}.md + English/Russian/日本語 (20 docs). REQUIREMENTS/ARCHITECTURE/ROADMAP unchanged: no new capability/boundary/phase. Baseline main@4ce28f6; prior uncommitted plan/owner changes retained. Evidence/checkpoint: /tmp/ai-concierge-finance-ab-d01-20261230/{verification.json,CHECKPOINT.md}.

## 2026-12-30 — Finance A — local accounts/opening-balance delivery plan

Owner requested concrete work, permissions and ordering; local docs only, no code/push/deploy. Baseline main@4ce28f6. Previously only the read-only CBU estimator was deployed. Source/migration review confirms no account/opening persistence or write API, separate appendAudit inserts and no write authority from estimator access.

FINANCE_A_ACCOUNTS_OPENING.md v0.1 defines12 FA-05 work items with FA-02/03/04 prerequisites, action/role matrix,8 open AB-D proposals and16 planned AB-T scenarios. Recommendation: five-currency drafts, UZS activation first; cutover/precision/source/checker/MFA gates and independent approval+initial effect+activation+verified actor/audit/idempotency in one transaction. Private DB/least-privilege RPC, no self-approval/platform finance JIT, posted immutability, recovery and UI scope clearing. Historical CBU/rounding FX separately; bank import/simulator/transactions/payroll/ERP excluded. New approvals0; FA-01 decisions and R-026 Partial — deployed read-only estimator unchanged.

VERIFIED docs-only:4 new localized plans, each8 AB-D +12 FA-05 +16 AB-T table rows; ID parity/local links/git diff --check and original owner-file hashes PASS. Tracked application/config/schema diff0; application tests/build/migration/browser/remote smoke0, unnecessary for docs-only scope. Prior PR19/bright-api81/smoke46+14+16 remain recorded evidence, not fresh runtime verification. No code/commit/push/deploy/real import/remote changes.

Exact next action FA-05-01: review AB-D01…08 and sign off relevant UZS scope/cutover/scale-max/source/checker/MFA/recovery decisions, then FA-05-02/03 detailed contracts and separate local coding approval. G1 legacy mapping/recovery/retention remains. Production publication needs separate approval. A prepared plan is not policy sign-off or coding authorization.

Files: docs/FINANCE_A_ACCOUNTS_OPENING.md + English/Russian/日本語; docs/README.md; docs/{FINANCE_A_POLICY,PLAN,REQUIREMENTS,STATUS,DEVLOG}.md + English/Russian/日本語 (25 files). ROADMAP/ARCHITECTURE unchanged: phase/product direction/implemented boundaries unchanged. Evidence/checkpoint: /tmp/ai-concierge-finance-accounts-plan-20261230/{baseline,verification}.json; CHECKPOINT.md.

## 2026-12-30 — CBU/Finance — production rollout completed

Previous state: locally verified estimator/Finance UI, production v80. Owner-authorized push/deploy/smoke completed: PR19 merged and backend/frontend released to production. The evidence below establishes the newly verified production state.

Release: [PR #19](https://github.com/sherzot/ai-business-concierge/pull/19), release commit `2ed55b0c9eda91bbeb9e22740f8f88cc4885f96f`, main merge `775c0c737ff350ff5aaf7b7f22a93078d4e8b9dd`. [Production](https://ai-business-concierge1.netlify.app): Netlify `6b3503b2c9e9b9a8faf17266`, ready/published 2026-12-30T13:14:55.914Z; `index-C1TQwpyr.js` / `index-BKTV8r7i.css`. Supabase bright-api **v81 ACTIVE**, verify_jwt=false (existing application Auth preserved); source SHA256 `7735899564831ec90b199bac403f3378566c1a7138372c2a47eb7394ea709d12`. No migration/env/secret change; migrations46.

CI: [PR run52757082587](https://github.com/sherzot/ai-business-concierge/actions/runs/52757082587) + [main run52757523825](https://github.com/sherzot/ai-business-concierge/actions/runs/52757523825) SUCCESS. Backend285/285, frontend42 files/251/251, focused PGlite75/75, full backend/frontend typecheck0, fmt/lint/build/security12 files PASS, deploy-env14/14, production dependency audit0 high/critical. Existing chunk/dynamic-import/Browserslist warnings remain.

Production smoke: **46/46** Auth/tenant/role/CBU/browser checks, **14/14** artifact/header/health/anonymous checks, **16/16** visual checks across5 mobile variants (UZ light/dark, EN/RU/JA dark). Nine roles; leader/company_admin/accounting/accountant allowed, HR/employee/department_head/super_admin/sub_admin denied. Leader all5 currencies, foreign tenant403, synthetic role revocation403 plus UI output clearing, production-only Supabase browser requests; runtime errors0/overflow0. Visual harness retained its old “Local” log label; actual URL/project and proof are production. No application regression failure in this production run.

Cleanup:10 synthetic Auth users/4 tenants removed; independent SQL confirmed synthetic users/tenants/memberships/tasks/documents/notifications/Realtime hints all0. Business counts remain tenants10/tasks3/documents2/Inbox4/notifications18. Immutable finance audit24 rows retained, verified actor/source true, forbidden amount/rate/body payload rows0. No historical audit deletion.

Evidence/checkpoint: `/tmp/ai-concierge-finance-release-20261230/` — `{pr-ci,main-ci,backend-deploy,production-smoke,production-visual,artifact-smoke}.log`, `{backend,deploy,browser,artifact,cleanup}-proof.json`, `visual/browser-visual-proof.json`, screenshots, previous backend source/manifest and preserved-file hashes; credentials excluded from Git. Changed paths: approved41-file Finance release (see previous entry/PR19); closeout updates `docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,FINANCE_A_POLICY}.md` + `English/`, `Russian/`, `日本語/` equivalents. Application source unchanged by closeout.

R-026 **Partial — deployed read-only estimator**. Full Finance A remains incomplete. Bank import, simulator, ledger/posting, real financial record storage, historical recognition, rounding and closing require separately approved scope. Visible-result reauthorization after15s is not instant push revocation. Exact next action: owner reviews production Finance; define acceptance and policy/audit/permission contracts for accounts/writes/approval. No further approval needed for this release; future write scope needs approval.

## 2026-12-30 — CBU/Finance release — owner push/deploy authorization

Owner authorized GitHub push, production deploy and post-deploy smoke for CBU estimator/Finance UI. Previous local-only restriction lifted for this41-file release. Baseline main@0ed7441; PR CI → bright-api backend → main/Netlify frontend → real production Auth/CBU/browser smoke → synthetic cleanup. Preflight46 migrations/bright-api80, Netlify6b34bffa35b4504167b9aa63 ready; tasks3/docs2/Inbox4/notifications18/tenants10. No SQL/env/provider-secret changes. Local285 backend/251 frontend/45 role checks/5 visual variants evidence retained; new release PENDING.

Files: approved41-file Finance release; four-language documentation. Evidence: /tmp/ai-concierge-finance-release-20261230/. Previous backend source kept privately; no credentials in Git.


## 2026-12-30 — Finance A — local live CBU estimator and Finance UI

Owner authorized live CBU integration, local Finance UI, tenant/role checks, tests and docs; no push/deploy. Baseline main@0ed7441 and prior FA-01/domain work preserved. Previously only the pure domain foundation existed.

POST /finance/estimate verifies native Auth subject/session, native_session_active, active DB tenant/membership and platform exclusion. Allowed: leader/company_admin/accounting/accountant; HR/employee/department_head/manager/platform/unknown denied. Tenant header is membership-checked; identity/role/rate/date never come from body. Strict amount/currency body1024 bytes/3s, no-store and fail-closed metadata audit using server trace, without amounts/body. Auth/session/tenant/role are rechecked after provider fetch. ACCOUNTANT alias gains finance only; no other grants, RLS or migrations.

CBU adapter uses fixed HTTPS host/currency/date, redirect:error,8s fetch/body deadline,32KiB response limit and JSON/currency/rate/nominal/effective-date validation. Server date is Asia/Tashkent. A date-specific provider response establishes prior effective-rate applicability; future rates fail. No historical accounting/revaluation certification. Public evidence cache60s/max8 entries, never private amounts/tenants/results; no failed-rate or Google fallback. Latest means observed within that60s bound, with fetched_at and effective date separate.

Finance UI accepts decimal amount/five currencies, displays exact UZS estimate and source/rate/nominal/effective/as-of/fetched timestamps; UZS needs no CBU call. UZ/EN/RU/JA/mobile/light/dark and explicit estimate disclosure. Keyed token/user/tenant/role reset, input/hidden/offline clearing, abort/generation isolation. Visible results clear and reauthorize/recalculate after15s, client timeout12s; errors never become zero. This is not immediate push revocation.

VERIFIED local: backend285/285 (263 prior +6 CBU +16 HTTP), frontend42 files/251/251 (29 new), full backend/frontend typecheck0, backend lint/fmt6 files PASS. Vite6.4.3 build PASS index-DQpWZKqc.js/index-gPo5NzZX.css; security12 files PASS, deploy-env14/14, production audit0 high/critical. Real isolated local Auth/Edge/PostgreSQL/Chromium and public CBU:39 native checks across7 identities,6/6 platform checks across2 roles; relevant45 checks cover9 roles. Leader all5 currencies, foreign tenant denials, real role revocation403/15s output clearing; unit audit/session boundaries. Separate5 locale/theme/mobile variants16/16 PASS, runtime errors0/overflow0, final dark input screenshot reviewed. No production smoke.

Diagnostics retained: fetch mock signal overload fixed via explicit RequestInit; lint inner declaration converted to arrow. Browser duplicate h1/h2 and admin aside selectors corrected; select accessibility and dark input color fixed. One repeated company_admin cross-currency UI timeout had no independently proven root cause; scope was reassessed as leader all-currency acceptance plus each role USD permission/UI checks. The native harness passed39 checks then stopped on admin selector; separate platform run6/6 PASS, explicitly represented in acceptance-summary.json. Mobile visual harness needed actual hamburger/backdrop navigation; final16/16 PASS. Failed logs/proofs retained; no force-click or gate bypass. Existing chunk/dynamic-import/Browserslist warnings remain.

Independent local SQL cleanup: finance-ui Auth users/tenants/memberships/documents/tasks/notifications/Realtime hints all0; immutable metadata audit retained. Original15 owner paths hash-preserved. No remote DB/Auth/env/secrets changes. Bank import/simulator/ledger/posting/historical recognition/rounding/closing and real financial record persistence remain outside scope. R-026 Partial — local integrated estimator. Next: owner local Finance review, then acceptance contract for separately scoped accounts/writes/approval. Publication needs separate authorization.

Files: .github/workflows/ci.yml; supabase/functions/server/{index.ts,routes/finance{,.test}.ts,services/finance/cbu{,.test}.ts}; frontend/src/{App.tsx,app/{i18n,financeTranslations}.ts,features/finance/{api/financeApi.ts,pages/FinancePage.tsx,__tests__/{FinancePage.test.tsx,financeApi.test.ts}},styles/workplace.css}; docs/{FINANCE_A_POLICY,DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE}.md + English/Russian/日本語. Existing finance foundation source/tests and all prior work preserved.

Evidence: /tmp/ai-concierge-finance-live-20261230/{backend-verified,backend-types-verified,lint-verified,frontend-verified,frontend-types-verified,build-delivery,security-delivery,deploy-env,audit,browser-native,browser-admin,browser-visual-final}.log; {acceptance-summary,cleanup-proof,browser-native-proof,browser-admin-proof,browser-visual-proof}.json; actual local screenshots. Failed harness attempts retained. Credentials remain outside Git.


## 2026-12-30 — Finance A — local development started, bank integration deferred

Owner requested development from D-01…D-05 choices, deferring D-06 bank/import complexity. Local foundation coding is authorized; prior no-code notes are historical for this bounded scope. Closing all20 decisions is not a prerequisite for this isolated module; actual posting/real-data/go-live remain gated by relevant unresolved decisions. D-06 Deferred, D-01…D-05 Partial;14 Open+5 Partial+1 Deferred/0 closed. Bank reconciliation target is retained.

VERIFIED implementation: services/finance/foundation.ts provides frozen approved pilot settings, supported-currency and decimal-string validation, and exact BigInt amount×rate/nominal estimates with source/effective-date/fetched_at/nominal provenance and estimated status.128-character transport bound is not a rounding policy. Non-terminating results require ROUNDING_POLICY_REQUIRED. Floats/scientific notation, unsupported currency, missing/mismatched source, future rates and invalid dates/rates/nominals fail. Prior rates need explicit caller applicability; that flag is not authorization or live CBU verification.

Boundary: no HTTP/DB/Auth/Storage/Realtime/frontend wiring or CBU feed call; pure estimator uses supplied synthetic/validated evidence only. Static pilot settings do not grant rights or configure all tenants. No posting/snapshots/revenue. Live estimator/UI/tenant API/CBU adapter remain next work. R-026 Partial — local domain foundation, not financial product acceptance. Recognition/rounding/applicability/freshness/privileged audit contracts remain required.

VERIFIED local Deno2.1.14: targeted finance12/12; full CI backend list263/263; lint/fmt2 files PASS; full server/index.ts + bright-api/index.ts + finance typecheck0. CI workflow now includes finance tests/quality paths. No new remote CI/build/deploy/browser/DB/CBU acceptance; frontend unchanged. Synthetic rates only, not market quotations. Evidence: /tmp/ai-concierge-finance-foundation-20261230/{tests-final,backend-tests,lint-final,fmt-final,types-final}.log. Initial fetch-time review added impossible-date and millisecond regression coverage before final263/263.

Next: define read-only estimator tenant/API permissions and CBU adapter applicability/freshness/error contract, then wire Finance UI. Bank import, simulator, posting and real financial data require separate scope. No push/deploy authorization.

Files: supabase/functions/server/services/finance/{foundation,foundation.test}.ts; .github/workflows/ci.yml; docs/{FINANCE_A_POLICY,DEVLOG,STATUS,PLAN,REQUIREMENTS}.md + English/Russian/日本語. Baseline main@0ed7441, prior FA-01 work preserved, no commit/push/deploy. Checkpoint: /tmp/ai-concierge-finance-foundation-20261230/.


## 2026-12-30 — D-05 — platform selected as primary financial register

Owner approved our platform as the primary financial register, reconciled against bank statements. Approved platform records are register authority; statements evidence actual bank movement and reconciliation. Statements never silently replace the register or cause duplicate posting.

D-05 partial: per-object/field mapping, import/sync direction, opening balances, settlement links and conflict reviewer authority remain pending. Difference-review queue/no silent overwrite is a design proposal; no individual approver assigned.15 Open +5 Partial/0 closed; R-026 Planned. Next D-06: first bank/provider, real statement format and minimal read-only import. Proposal: CSV/XLSX upload for pilot reconciliation if supported by the bank; bank API/accounting connector separately scoped later. No format/provider approval or completed R-026 integration acceptance inferred.

Docs-only verification:4 locales/20 decision IDs each,15 Open+5 Partial/0 closed; historical DEVLOG preserved; local links/git diff --check PASS. App code/config/schema changes0, app tests/build0. No commit/push/deploy; baseline main@0ed7441. Files: docs/{FINANCE_A_POLICY,DEVLOG,STATUS,PLAN,REQUIREMENTS}.md + English/Russian/日本語. Checkpoint: /tmp/ai-concierge-fa01-d05-20261230/. Next: D-06 bank/provider and statement format review.


## 2026-12-30 — D-04 — calendar year, monthly periods and Tashkent selected

Owner selected Jan1–Dec31 calendar year, calendar-month accounting periods and Asia/Tashkent. Approval covers period/timezone scope, not statutory framework or detailed recognition/late-import rules.

D-04 partially approved: effective/recognition/cutoff mapping, late imports and close/reopen authority await accountant review/D-12. Exclusive next-month00:00 boundary and UTC system timestamp/local accounting-date separation remain detailed-design proposals.16 Open +4 Partial/0 closed; R-026 Planned. Next D-05: authority per account/transaction/invoice/settlement/balance, sync direction and conflict reviewer. Platform register, bank evidence and external accounting must not repost the same event.

Docs-only verification:4 locales/20 decision IDs each,16 Open+4 Partial/0 closed, historical DEVLOG preserved, local links/git diff --check PASS. Application changes/tests/build0. Baseline main@0ed7441; no commit/push/deploy. Files: docs/{FINANCE_A_POLICY,DEVLOG,STATUS,PLAN,REQUIREMENTS}.md + English/Russian/日本語. Checkpoint: /tmp/ai-concierge-fa01-d04-20261230/. Next: owner D-05 source-authority review; earlier professional reviews remain pending.


## 2026-12-30 — D-03 — accrual basis and separate cash-flow view selected

Owner explicitly approved accrual accounting with a separate cash-flow view. One recognition basis and a separate cash-movement report, not a switch between cash/accrual to change profit. Income earned/expenses incurred are attributed to their recognition period; cash receipts/payments and receivables/payables remain separate.

D-03 Partially approved: advance/fee/refund/loan/capital classification, service recognition evidence/date and gross/operating/net definitions await accountant review. D-01/D-02 follow-ups retained;17 Open +3 Partial/0 closed; R-026 Planned. D-04 proposal only: Jan1–Dec31 calendar year, monthly periods, quarterly/annual aggregates, Asia/Tashkent; inclusive start/exclusive next-month00:00 end. UTC system timestamps and local accounting dates separate. Late imports never silently alter closed periods; close/reopen D-12.

Docs verification:4 locales,20 decision IDs each; D-03 partial/D-04 Open; local links and git diff --check PASS. Historical DEVLOG preserved. Application code/config/schema changes0, app tests/build0. No commit/push/deploy. Baseline main@0ed7441. Files: docs/{FINANCE_A_POLICY,DEVLOG,STATUS,PLAN,REQUIREMENTS}.md + English/Russian/日本語. Checkpoint: /tmp/ai-concierge-fa01-d03-20261230/. Next: owner D-04 period/timezone selection.


## 2026-12-30 — D-02 — owner approved rate-date policy

Owner approved: booked UZS uses the CBU rate effective on the applicable accounting date; estimator uses the latest published currently effective rate; non-publication days use a prior rate only with confirmed applicability; unverified historical rates block posting, estimator stale/unavailable. Posted values never silently follow current rates. CBU Date/requested date/fetched_at/nominal are separate.

Per-operation recognition-date mapping still requires accountant review; timezone/calendar D-04, revaluation and D-09 precision/rounding remain pending. D-02 stays partial:18 Open +2 Partial/0 closed; D-01 framework/reviewer pending, R-026 Planned. Next D-03 cash versus accrual. Proposal: accrual income/expense plus separate cash-flow view, not two competing accounting bases and not approved yet.

Docs-only:4 locales/20 decision IDs each, historical DEVLOG preserved; local links/git diff --check PASS. App code/config/schema changes0; app tests/build0. No commit/push/deploy. Baseline main@0ed7441. Files: docs/{FINANCE_A_POLICY,DEVLOG,STATUS,PLAN,REQUIREMENTS}.md + English/Russian/日本語. Checkpoint: /tmp/ai-concierge-fa01-date-20261230/.


## 2026-12-30 — D-02 — CBU rate source approved

Owner explicitly selected CBU for accounting and estimator rates. UZS base/accounting/report, UZS/USD/EUR/JPY/RUB and estimator-first/simulator-later retained. Provider choice approved; effective-date/timezone, missing-day/outage, rate type, revaluation and D-09 rounding pending. D-02 partial,18 Open +2 Partial/0 closed; R-026 Planned. Google not selected, no automatic fallback.

Next: date policy review. Proposal: effective operation/recognition-date CBU rate for accounting subject to accountant review; latest published currently effective rate for estimator, never future-effective rates early. Requested date, CBU Date, fetched_at and Nominal separate. Carry prior rate only when demonstrably effective; distinguish normal non-publication from outage. Unverified historical rate blocks posting; estimator stale/unavailable. These date/failure choices are not approved.

Docs-only: policy/DEVLOG/STATUS/PLAN synchronized in4 locales;20 IDs per policy; local links/git diff --check PASS; app changes/tests/build0. No commit/push/deploy. Baseline main@0ed7441. Files: docs/{FINANCE_A_POLICY,DEVLOG,STATUS,PLAN}.md + English/Russian/日本語. Checkpoint: /tmp/ai-concierge-fa01-cbu-20261230/. D-01 framework/reviewer remains pending.


## 2026-12-30 — D-02 — estimator first, simulator deferred

Owner approved planning the estimator first and deferring the simulator. This approves delivery order, not implementation or a Google/CBU provider. UZS base/accounting/report, original currencies and UZS/USD/EUR/JPY/RUB remain approved. D-02 FX source/date/review pending;18 Open +2 Partial/0 closed.

Review proposal: official CBU API; accountant-approved effective operation/recognition date rate for booked UZS, latest published effective rate for estimator. Preserve rate date, nominal, source and fetched_at separately. Missing data is unavailable/stale; no false real-time or silent Google fallback. Actual bank conversion/fees are separate evidence. These provider/date options remain unapproved.

Docs-only: four policy summaries, STATUS/DEVLOG/PLAN synchronized;20 decision IDs per locale, local links and git diff --check PASS. Code/schema/config changes0; app tests/build0; no commit/push/deploy. D-01 framework/reviewer pending, R-026 Planned. Files: docs/{FINANCE_A_POLICY,STATUS,DEVLOG,PLAN}.md + English/Russian/日本語. Checkpoint: /tmp/ai-concierge-fa01-estimator-20261230/. Next: owner selects FX provider/date proposal; accountant recognition/rounding review remains.


## 2026-12-30 — D-02 — UZS base/accounting and consolidated report approved

Owner approved retaining original-currency operations with UZS base/accounting and consolidated reports. UZS/USD/EUR/JPY/RUB retained. FX source/rate/date/revaluation/rounding pending; D-02 partial,18 Open +2 Partial/0 closed. Google-rate estimator and what-if simulator recorded as proposals, not implementation/provider approval. Proposed estimates show source/as_of/stale; scenarios never mutate posted records or approved reports. Google accuracy and usage restrictions require commercial rights/API/currency-coverage review.

Docs-only: policy/STATUS/DEVLOG/PLAN synchronized UZ/EN/RU/JA; local links and git diff --check PASS. App tests/build0; no code/config/schema/import/commit/push/deploy. Next: FX source/date and estimator/simulator scope review; D-01 framework/reviewer pending. Files: docs/{FINANCE_A_POLICY,STATUS,DEVLOG,PLAN}.md + translations.


## 2026-12-30 — FA-01 D-02 — UZS/USD/EUR/JPY/RUB selected

Owner selected UZS/USD/EUR/JPY/RUB as supported currencies. Policy v0.3, D-02 owner-01:18 Open +2 Partial (D-01/D-02),0 closed. Base/report currency, account mapping, FX source/type/date/conversion/revaluation and rounding remain pending; UZS base/report is only proposed. This list does not confirm actual accounts/transactions. D-01 framework/reviewer pending; R-026 Planned.

Next: owner confirms UZS base/report or another choice, then FX/accountant review. No code/import/push/deploy authorization.

Docs checks:4 locales ×20 IDs;18 Open/2 Partial/0 closed,26 policy link targets, prior DEVLOG preserved,15 owner paths preserved, git diff --check PASS. Application code/config/schema changes0; app tests/build0 (docs-only). Baseline main@0ed7441; no commit/push/deploy. Files: docs/FINANCE_A_POLICY.md + English/Russian/日本語; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS}.md + translations. Evidence: /tmp/ai-concierge-fa01-d02-20261230/.

## 2026-12-30 — FA-01 D-01 — Uzbekistan service-sector MChJ pilot selected

Owner explicitly approved a service-sector MChJ in Uzbekistan for the first pilot. Policy v0.2 replaces v0.1’s20 Open decisions with19 Open and1 Partially approved,0 fully closed. D-01 owner-01 records the chat approval and rationale. Named company details, accounting framework, professional reviewer/approval, tax regime, currency/basis/cutover remain unselected. D-02 UZS-only/UZS plus needed foreign accounts/multi-currency options are proposals, without currency or FX approval. R-026 Planned.

Next: D-02 review of actual foreign-currency needs and owner selection of base/account/report currencies; FX source/time/precision review if needed. D-01 framework/reviewer remains unresolved. No code/schema/config/remote test/push/deploy; existing owner files preserved.

Docs verification:4 locales/20 decision IDs each,26 policy local link targets,19 Open +1 Partial in each policy, historical DEVLOG suffix preserved,15 user paths preserved; git diff --check PASS. Application tests/build0: docs-only. Baseline main@0ed7441 remains unchanged; no commit.

Files: docs/FINANCE_A_POLICY.md + English/Russian/日本語; docs/README.md; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS}.md + English/Russian/日本語. Evidence/checkpoint: /tmp/ai-concierge-fa01-d01-20261230/.

## 2026-12-30 — FA-01 — local accounting policy and scope draft documented

Owner authorized documenting FA-01 accounting policy, Finance A scope and decisions requiring approval, without code/push/deploy. Baseline main@0ed7441fb4686616d199e4e9fef4e43a4741aa03. Previously the target design and chat work order existed, without a dedicated policy/decision register.

Created FINANCE_A_POLICY.md v0.1 Draft: full Finance A scope versus early partial slice, ERP B/payroll/tax/funds non-goals,12 target policy principles,20/20 Open decisions with responsible reviewers, sign-off fields,10 planned synthetic acceptance scenarios and FA-02…FA-12 dependencies. New policy-choice approvals0; jurisdiction/currency/basis/provider/rounding/retention/approvers not selected. Drafting is ready; policy approval remains open. R-026 stays Planned.

VERIFIED docs-only:4 policy/review documents, identical20 decision IDs per locale (80 rows),10 canonical scenarios and26 local link targets PASS;15 existing user-owned paths preserved. Application code/config/schema diff0; application test/build/DB/remote smoke0 (not required for this batch). Prior production snapshot is historical evidence, not a new live check. README index, PLAN/REQUIREMENTS pointer and UZ/EN/RU/JA DEVLOG/STATUS synchronized. ROADMAP/ARCHITECTURE unchanged because direction/boundaries did not change. No commit/push/deploy.

Next action: owner/accountant answer and approve FA01-D-01…D-07 context/source/cutover, then D-08…D-20 controls/acceptance. N/A requires reason/approval. Later FA-02/G4 implementation or real import needs separate scope/authorization.

Files: docs/FINANCE_A_POLICY.md + English/Russian/日本語 review summaries; docs/README.md; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS}.md + English/Russian/日本語. Evidence: /tmp/ai-concierge-fa01-20261230/{verification,preserved-files}.json.

## 2026-12-30 — LP and role dashboards deployed to production

Owner-authorized push/deploy/smoke completed. Previously the new LP and native/platform dashboards were local only. Release6311e192d56630d95c3e03b44be17e32bafaf016 (45 files) merged through [PR18](https://github.com/sherzot/ai-business-concierge/pull/18) as main dd84ec62085358b1fc9e56bfa6469c76d8c05ea5. Release branch retained; unrelated owner diagrams, * 2.* copies and supabase/.branches preserved. Earlier local-only/pending entries are historical.

Production now serves the UZ/EN/RU/JA LP, clearly synthetic public role demo, native contact/login, five native desks backed by real task/Inbox/HR APIs and separate Super/Sub Admin metadata dashboards. Server ACL remains authoritative. Finance/Payroll/Messenger/editors remain planned. Public Telegram CTAs removed; backend retirement not performed. One OFL trailing whitespace was normalized without changing license terms. No backend/schema/env/secret/provider changes or Telegram activation:46 Supabase migrations and bright-api80 ACTIVE/verify_jwt=false reconfirmed.

[PR CI52709863134](https://github.com/sherzot/ai-business-concierge/actions/runs/52709863134) and [main CI52710342261](https://github.com/sherzot/ai-business-concierge/actions/runs/52710342261) SUCCESS: frontend40 files/222/222, Deno251/251, focused PGlite75/75, full frontend/backend typecheck0, fmt/check/lint, deploy-env14/14, production audit0 high/critical, build/security12 files PASS. Unchanged local51 role checks and earlier pgTAP evidence reused; no fresh full DB replay claimed.

[Netlify production6b34be2a17f35e9e3212f10e](https://app.netlify.com/projects/ai-business-concierge1/deploys/6b34be2a17f35e9e3212f10e) ready/published2026-12-30T08:18:15.657Z, commitdd84ec6, Git CD/manual_deploy=false,27s; secrets scan87612 files/matches0. Previous deploy6b34791b237126f3a5ea6f6a. Live index-BUgLf660.js / index-Duik9eNc.css. Later docs-only commits do not change the application artifact.

Production smoke:16/16 route/asset/CSP/HSTS/endpoint-isolation/no-secret/health checks PASS. Public LP4 locale/theme/viewport variants PASS, private API calls0, Inter loaded, runtime errors0/overflow0. Real Chromium/Supabase Auth/Edge/PostgreSQL:7 roles59/59 PASS covering role headings, three metrics matching scoped API, authorized tasks, employee private-task isolation, HR directory, foreign-tenant/native-platform denial, metadata-only admin endpoints and Sub menu limits; desktop1440×1000/mobile390×844, employee dark EN/RU/JA and native task navigation. Production mobile screenshot reviewed. This is not full E2E of every legacy module/JIT/provider/mutation; the new company-status UI guard is unit tested.

Retained diagnostics: preview addInitScript accessed localStorage in Netlify's sandbox iframe; restricting the helper to the top frame yielded4 variants PASS. The first artifact smoke mistook an alphabet substring for the synthetic project ref; using the existing endpoint extractor yielded16/16 PASS. The first role run expected403 for /dashboard denial; current requireTenant returns401, so the expectation was aligned and final59/59 PASS. These were harness fixes without post-release application changes; failed logs/proofs retained. Existing chunk/dynamic-import/Browserslist warnings remain.

Independent SQL cleanup confirms14 synthetic Auth users and4 tenants across two attempts removed, with0 matching memberships/employee_profiles/tasks/docs/chunks/Inbox/notifications/Realtime hints. Immutable audit retained. Final business counts equal preflight: tasks3/docs2/Inbox4/notifications18/tenants10. No credentials/private payload documented.

R-023/R-030 Partial — deployed; full native onboarding/workflow and Messenger/editors/Finance/Payroll remain. R-031 Planned, only public CTA retirement shipped. Next action: owner reviews production LP/role screens and turns feedback into next acceptance criteria; remaining G1 recovery/legacy mapping/retention and G2/G3/G4 backlog in [PLAN](PLAN.md). New scope requires separate authorization.

Files: approved45-file frontend/docs release in PR18; closeout docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE}.md + English/Russian/日本語.

Evidence: /tmp/ai-concierge-ux3-release-20261230/{pr-ci,main-ci,preview-public-final,production-public,production-workdesks-final,artifact-verified}.log; {deploy-proof,artifact-proof,public-proof,workdesk-final-proof,cleanup-proof,committed-manifest,preserved-files}.json; production screenshots. Failed harness logs/proofs retained; no credentials in Git.

## 2026-12-30 — LP/workdesk release — owner push/deploy authorization

The owner authorized GitHub push, production deployment and post-deploy smoke tests for the new LP and role dashboards. The previous local-only restriction is lifted for this45-file frontend/docs release. Baseline main@3af9e2f; release branch/PR CI → main/Netlify Git CD → real production public and7-role browser/Auth/API smoke → synthetic cleanup. No backend/schema/env/secret/provider changes or Telegram activation. Production preflight46 migrations, prior bright-api80, Netlify6b34791b237126f3a5ea6f6a; tasks3/docs2/Inbox4/notifications18/tenants10. Verified local222 tests/51 role checks/4 public variants reused; new CI/deploy/smoke PENDING. Unrelated copies/diagrams preserved.

Files: approved45-file release; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE}.md + English/Russian/日本語. Evidence: /tmp/ai-concierge-ux3-release-20261230/.

## 2026-12-30 — LP and role work desks — real local frontend

The owner authorized implementing the actual frontend locally instead of standalone mockups, then removing unnecessary mockups. Baseline main@3af9e2fb4158512374e4dbae8d3801bce2fa4946. No commit, push, deployment or remote database change in this batch. The existing production46 migrations/bright-api80 and Netlify6b34791b237126f3a5ea6f6a belong to the prior release.

The real LP supports UZ/EN/RU/JA, a keyboard-accessible five-role explicitly synthetic demo, truthful available/partial/planned capabilities, native contact/login CTAs, Digital Office preview and security. The public demo makes no private API calls. LP/contact Telegram CTAs were removed; backend retirement was not performed. Local Inter WOFF2 and its OFL license were added.

Five native work desks cover leader, HR, accounting, department head and employee plus legacy aliases. Existing dashboard/Inbox/task/HR APIs supply scoped data; canAccess filters actions while server ACL remains authoritative. Metrics are activeTasks, tasksOverdue and documents with metadata.status=review, not total documents. Previews are authorized subsets. Token/user/tenant/role changes isolate scoped state; loading/error/empty/reload states are present. Fabricated revenue, AI task counts, health and member totals inferred from list length were removed. Finance/Payroll/Messenger/editors remain planned or unavailable; their backends were not implemented.

Separate Super/Sub Admin dashboards use platform metadata without native tenant content. Sub Admin navigation is restricted, own MFA remains available, and company status mutation controls/handler require Super Admin. Existing backend authorization remains authoritative. Super Admin can navigate to JIT/audit/security without permanent tenant content access. Mobile header crowding was fixed; reduced motion, dark mode and locales were reviewed.

Exactly21 design-only files created in this batch were removed under owner authorization:17 SVGs, review HTML, manifest, TTF and duplicate OFL. Runtime WOFF2/OFL remain. Existing owner diagrams, * 2.* copies, supabase/.branches and historical audit were preserved. Runtime screenshots in /tmp are verification evidence.

VERIFIED locally: frontend40 files/222 tests PASS, frontend typecheck0; Vite6.4.3 build PASS, security12 build files PASS, deploy-env14/14, production dependency audit0 high/critical. Real local Supabase Auth/Edge/PostgreSQL and Chromium:7 roles51/51 PASS covering authoritative scoped metrics, native/platform boundaries, HR data, employee task action, desktop/mobile, dark and EN/RU/JA. Public LP4 locale/viewport variants PASS, private API calls0, Inter loaded, overflow0. This is not full E2E coverage of all legacy modules. An initial final unit invocation omitted synthetic Vite environment variables and13 suites stopped at import; corrected run40/222 PASS. Earlier browser locale initialization was corrected; failure logs retained. Existing chunk-size/dynamic-import and Browserslist warnings remain.

Independent SQL cleanup read-back: UX3 synthetic Auth users/tenants/memberships/tasks/documents/Inbox/Realtime hints all0; immutable audit retained. No credentials or private payload in documentation.

Next: owner reviews the local LP and7 role screens; first action is to turn feedback into explicit acceptance criteria. R-023/R-030 Partial — local; R-031 Planned, only public CTAs removed. Full native onboarding, editors/Messenger/Finance/Payroll and Telegram retirement require separate scope. Push/deploy require new owner authorization.

Files: frontend/src/{App.tsx,app/{i18n,workplaceTranslations}.ts,features/{landing,workplace,reports,admin,auth},styles/{fonts,globals,workplace}.css}; frontend/public/fonts/{inter-variable.woff2,Inter-OFL.txt}; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE}.md + English/Russian/日本語.

Evidence: /tmp/ai-concierge-ux3-20261230/{tests-final,types-delivery,build-delivery,security-delivery,deploy-env,audit,workdesk-delivery,public-review}.log; {workdesk-final-proof,public-proof,cleanup-readback,deleted-mockups}.json; runtime screenshots. Private local evidence, not committed. Build: Node22.18.0 / Vite6.4.3; index-B_MAJHUJ.js, index-B4Blfi2Q.css. Checkpoint: main@3af9e2f, local working tree only; no commit/push/deploy authorization for this batch.

## 2026-12-30 — JIT/MFA UI and ownership deployed to production

Owner-authorized push/deploy/smoke completed. Previously45 migrations/bright-api79 with local UI/ownership. Release5a9f2ea32b983bd064c0ca96cd3a9ab6b1fc649a merged via PR17 as main3b61e3bce2467f862819bb04e8902b0fdb7112f2; release branch retained. Earlier local-only/pending entries are historical; this entry is current.

[PR17](https://github.com/sherzot/ai-business-concierge/pull/17); [PR CI52669973985](https://github.com/sherzot/ai-business-concierge/actions/runs/52669973985); [main CI52670485590](https://github.com/sherzot/ai-business-concierge/actions/runs/52670485590); [Netlify production6b34791b237126f3a5ea6f6a](https://app.netlify.com/projects/ai-business-concierge1/deploys/6b34791b237126f3a5ea6f6a).

Production46 migrations, bright-api80 ACTIVE, verify_jwt=false preserved. Only20261230025626_ownership_review.sql applied; no seed/role/provider/env/secret or other function deployment. Catalog read-back confirms service-only RPC, browser/anon EXECUTE=false, service private-audit SELECT/DELETE/TRUNCATE=false, RLS+FORCE and append-only trigger. Backup→migration→backend→main/Netlify. Production Netlify ready/published2026-12-30T03:23:37.484Z, commit3b61e3b; previous ready deploy6b347252df9f21e07fd7ac05/commit5e5637d. /,/app,/admin/security HTTP200; live index-C_pWeKEK.js verifies security UI/ownership route/exact production ref, CSP/HSTS and no secret-shaped key. Later documentation-only commits do not change this app artifact.

PR and main GitHub CI SUCCESS: PGlite75/75, Deno251/251, frontend37 files/183/183, full backend/frontend typecheck0, fmt/check/lint, deploy-env14/14, production dependency audit0 high/critical, build/security10 files PASS. Previous unchanged local pgTAP194/194 and browser23/23 evidence reused. Actual production Chromium/Auth/Edge smoke36/36 PASS: fresh MFA deny/UI message, real TOTP/AAL2 for two roles, explicit document/task/Inbox ownership,409 existing owner, foreign tenant/recipient deny, platform ownership403 despite AAL2, pending/no read, self-approval deny, independent owner approval, approved-content-only projection, browser read/15s auto-hide, mobile390×844 overflow0, revoke/403/UI reload, employee own-MFA-only, native assigned-owner read200, all browser Supabase requests use production. Mobile screenshot inspected. No claim of full legacy-feature E2E, live AI provider or production audit-outage injection.

Independent SQL verifies zero synthetic Auth users/memberships/documents/tasks/Inbox/notifications/hints. Final run used4 users/2 tenants; both earlier harness runs with4 users each were also cleaned (12 users total). One blocked synthetic tenant intentionally retained for JIT FK/audit history; grant revoked. Private ownership listed2/assigned3 with exact verified actor/recipient, JIT reads2, public metadata audit36 rows retained. No historical audit purge. Business counts match preflight: tasks3/docs2/Inbox4/notifications18; tenants9→10 only because of the retained blocked fixture. Actual legacy owners untouched.

Private backups: schema203191 bytes/data4817531 bytes and v79 source in /tmp/ai-concierge-jit-release-20261230; schema/data0600, directory0700, SHA256 manifest. Initial parallel data dump hit temporary CLI login authentication failure; subsequent data dump exit0/nonempty artifact verified. Existing collation153.120/153.121 and data-only circular-FK warnings remain; no restore rehearsal. Footer validation adjusted for CLI no-comments dump format. Initial path scanner hit Git Japanese quotePath; NUL-delimited48/48 scan passes. First two browser attempts stopped on factor-list loading and an overly exact nested-label selector after MFA; scoped combobox wait yielded final36/36. These were harness corrections; deployed application source unchanged. Failure logs/proofs retained.

Production advisor ERROR0/WARN3/INFO1; warnings remain public vector/extension versions/leaked-password protection. No automatic paid-plan/extension/grant changes. Remaining: actual legacy owner mapping with the owner, factor recovery/removal, broader browser regression, historical retention and general CRUD atomic human actor/outcome design. Finance/models/snapshots separate. G1/R-029 Partial. Next: review acceptance/scope for those remaining items; further implementation requires separate approval. [public extension](https://supabase.com/docs/guides/database/database-linter?lint=0014_extension_in_public), [extension versions](https://supabase.com/docs/guides/database/database-linter?lint=0022_extension_versions_outdated), [leaked-password protection](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection).

Files: approved48-file release in PR17; supabase/migrations/20261230025626_ownership_review.sql; server ownership routes and frontend security feature; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,JIT_SUPPORT_ACCESS}.md + English/Russian/日本語 closeout.

Evidence: /tmp/ai-concierge-jit-release-20261230/{backup-manifest,frontend-smoke,smoke-proof,cleanup-proof,advisor-summary}.json; {pr-ci,main-ci,production-migration,production-backend,production-smoke-final}.log; production-jit-mobile.png; both failed harness logs/proofs retained. Private schema/data and previous backend source are outside Git. No credentials or private business payload in documentation.


## 2026-12-30 — JIT/MFA + ownership release — owner authorization

Owner authorized pushing JIT/MFA UI and ownership fixes to GitHub, production deployment and post-deploy smoke. The previous local-only restriction is lifted for this release. Baseline main@5e5637d; local frontend183/backend251/pgTAP194/PGlite75/browser23 PASS, full backend typecheck0. Production preflight45 migrations/bright-api79; tasks3/documents2/Inbox4/notifications18/tenants9. GitHub CI/preview → private backup →migration46 →bright-api →main/Netlify →synthetic MFA/JIT/ownership smoke and cleanup. Results PENDING; final evidence will be appended. Real legacy ownership mapping and audit purging are out of scope.

Files: approved JIT/MFA/ownership source, migration, tests and four-language documentation. Existing duplicate files/diagrams and supabase/.branches preserved.


## 2026-12-30 — G1 follow-up — local JIT/MFA interface and ownership review

Owner authorized local JIT/MFA UI, ownership, tests and documentation; no push/deploy. Baseline main@5e5637df7a5af3a89e1c25cc24b8293084ccf0d0. Previously the production JIT API existed without a UI or legacy owner review mechanism. Existing user-owned duplicates and diagrams were preserved.

New Security and access screen in native /app navigation and /admin/security. All roles can enroll their own TOTP or step up with an existing verified factor using SDK enroll/challengeAndVerify. Code/QR/manual key are transient. The server remains authoritative for the 5-minute MFA window. Super Admin requests one resource with explicit fields/reason/TTL; an active native leader/company_admin independently approves/rejects/revokes. Sub Admin and employees see own MFA only. No automatic write replay; explicit reload follows step-up. UZ/EN/RU/JA strings are synchronized.

20261230025626_ownership_review.sql and GET/POST /ownership/review require active native leader/company_admin plus fresh MFA. The service-only RPC checks live session, tenant, actor and active native recipient membership. Only owner_id NULL/deleted_at NULL documents/tasks/Inbox; one resource, explicit owner and confirmed=true. UUID keyset pages contain50 records plus a next sentinel and label/ID/department/date metadata, without bodies. Row locks and409 prevent concurrent replacement. Existing owner/ACL/department stay unchanged; task/document row_version increases. Ownership plus private metadata-only append-only audit is one transaction; audit outage rolls owner/version back. No inference from metadata labels, exporter or assignee.

Changing token/user/tenant/role remounts security children, aborts requests and clears private state. A JIT projection lasts at most15 seconds or grant expiry; blur/offline/visibility/hide also clear it, and delayed read/enrollment responses cannot reopen a secret. Every reopen is a new authorized/audited read. This is not push-based immediate erasure after remote revocation: an already displayed projection can remain for up to15 seconds. No localStorage/query persistence; HTTP no-store and5s fetch abort.

VERIFIED local: frontend typecheck PASS;37 files/183/183 tests (19 new). Full server/index.ts+bright-api typecheck0; CI Deno list251/251 (9 new HTTP tests), targeted ownership/platform36/36; CI fmt/check/lint PASS. Focused PGlite75/75 (11 new); local upgrade45→46 migrations, pgTAP8 files/194/194 (35 new). Real Chromium/Auth/Edge/PostgreSQL browser acceptance23/23: actual TOTP/AAL2 for two roles, explicit ownership/atomic audit,409 replay, foreign tenant deny, pending/no read→independent approve→audited scoped read→hide→revoke/403, employee/platform UI boundaries. Desktop1440×1000/mobile390×844, mobile horizontal overflow0; synthetic screenshots inspected. This is not a full browser regression of every existing feature.

Node22.18.0/Deno2.1.14/Vite6.4.3 local synthetic-ref build: index-CyLbdUHm.js/index-DePv20cJ.css; security10 files PASS, deploy-env14/14, production dependency audit0 high/critical. Existing chunk-size and stale Browserslist warnings remain. Local advisor ERROR0/WARN104 (103 performance,1 public vector), unchanged count and warning types. No new remote CI/deploy/production smoke.

Retained diagnostics: initial Hono route lacked a typed Context and produced one c.set diagnostic; final full check passes. First browser launch lacked the Playwright-expected binary and stopped before fixtures; the installed local Chromium executable passed23/23. The new SQL function metadata label projection was refined locally and verified by SQL/browser/CI fixtures; no linked database changes.

Final local read-back:46 migrations; synthetic UI Auth users0/business documents0. Four synthetic users and business/membership fixtures across two tenants cleaned; one blocked tenant remains for immutable JIT FK/audit history, with ownership listed2/assigned1 and JIT audit retained. Previous local fixtures untouched. No audit purge, real owner mapping, remote Auth/secrets/env, commit/push/deploy.

Remaining: actual legacy owners must be explicitly identified by the owner; this batch does not guess assignments. Factor recovery/removal, broader browser regression, historical retention and an atomic human actor/outcome model across all CRUD remain separate. Next: review local diff/evidence; rollout only after new owner push/deploy authorization: backup→migration46→backend→frontend→smoke. G1/R-029 remains Partial; production unchanged by this batch.

Additional script lint reported2 pre-existing process-global diagnostics; an explicit node:process import resolved them. Final lint and PGlite75/75 PASS.

Files: frontend/src/features/security/{api/securityApi.ts,components/{MfaPanel.tsx,SupportAccessPanel.tsx,OwnershipPanel.tsx,useSecurityPanel.ts},pages/SecurityPage.tsx,__tests__/{security.test.tsx,apiErrorCode.test.ts}}; frontend/src/{App.tsx,app/{router.tsx,i18n.ts,securityTranslations.ts},features/admin/components/AdminLayout.tsx,shared/lib/apiClient.ts,styles/globals.css}; supabase/functions/server/{index.ts,routes/{ownership{,.test}.ts,support-access.ts}}; supabase/migrations/20261230025626_ownership_review.sql; supabase/tests/{database/ownership_review.test.sql,integration/jit_ownership_ui.test.mjs}; scripts/test-resource-authorization.mjs; .github/workflows/ci.yml; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE,JIT_SUPPORT_ACCESS}.md + English/Russian/日本語.

Evidence: /tmp/ai-concierge-jit-ui-20261230/{frontend-verified,backend-full,backend-check-final,pgtap-verified,pglite,browser-final,build-verified,security-build-verified,deploy-env,audit}.log; jit-{desktop,mobile}.png; advisors.json. No secrets recorded.


## 2026-12-30 — G1-07 and backend typecheck deployed to production

The owner-authorized push/deploy/smoke release is complete. Production previously had44 migrations/bright-api78; G1-07/typecheck were local. PR #16 merged as3e7dfd996c0f84e080a226deaa01ccc0ea8d97ec. Frontend provenance guards shipped first, then migration20261229165113 and backend. Production now has45 migrations, bright-api79 ACTIVE; earlier local-only/pending notes are historical.

GitHub: [PR16](https://github.com/sherzot/ai-business-concierge/pull/16), source c79e5d5 + Hono pin c03b7bd, main release3e7dfd9. PR CI [52662876839](https://github.com/sherzot/ai-business-concierge/actions/runs/52662876839) and main CI [52663235099](https://github.com/sherzot/ai-business-concierge/actions/runs/52663235099) SUCCESS: full backend typecheck0, Deno242/242, frontend164/164, quality/deploy-env/audit/build/security gates. No gate bypass. Initial CI52576593044 failed119 JSON type diagnostics because unversioned npm:hono selected Hono5.0.6 rather than locally tested4.13.3; all tracked imports now pin4.13.3, green fresh CI verifies the exact source.

Netlify production [6b346c948caa54d63e8475da](https://app.netlify.com/projects/ai-business-concierge1/deploys/6b346c948caa54d63e8475da) ready/published2026-12-30T02:30:11Z, commit3e7dfd9, build29s, secrets scan87593 files/no matches. Live /, /dashboard, /dashboard/reports, /dashboard/analytics and /assets/index-3pxxUwtH.js HTTP200; production ref, g1-07-v1 guard, CSP/HSTS and no secret key in bundle verified. Later documentation-only commits do not change the application artifact.

Backup: private schema/data snapshots and previous v78 source in /tmp/ai-concierge-g1-07-release-20261229; pre-deploy files refreshed before mutation, manifest hashes retained. Dump emitted existing collation-version and data-only circular-FK restore warnings; schema and data were both retained, no restore rehearsal claimed. Function download first lacked a workdir; directory created and download completed before release. Schema history exact44 ->45, no seed/role/provider/Telegram changes. Supabase verify_jwt=false preserved for bright-api’s own auth boundary.

Production security advisor: ERROR0, WARN3, INFO16. Follow-up references: [public extension](https://supabase.com/docs/guides/database/database-linter?lint=0014_extension_in_public), [outdated extension versions](https://supabase.com/docs/guides/database/database-linter?lint=0022_extension_versions_outdated), [leaked password protection](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection). No automatic extension/paid-plan or policy changes. INFO no-policy entries include deliberately server-only private/audit tables; browser audit SELECT/INSERT and service audit UPDATE/DELETE/TRUNCATE read-back are false.

Production authenticated smoke45/45 PASS: native/foreign/platform scope, resource ACL, task/Inbox/document counts, unavailable finance/health/approval/trends, membership scope, header-independent verified actor/server trace, stored payload redaction, path/IP/UA minimization, service audit UPDATE denial, metadata audit viewer, closed risk-scan, minimal5-field real WebSocket, real TOTP/AAL2 and KB create HTTP201/delete. Health200; unauthenticated tasks/realtime/admin401. This is not full browser visual/E2E or live AI provider acceptance.

Cleanup PASS:3 synthetic Auth users,2 tenants, zero fixture tasks/documents/Inbox/notifications/chunks/memberships/hints.36 metadata-only audit rows intentionally retained append-only; historical audits untouched. Real business counts match preflight: tasks3/documents2/Inbox4/notifications15, tenants9 (the older blocked JIT-audit test tenant is unchanged).

Remaining: JIT/MFA UI/full browser acceptance, legacy ownership, historical retention and atomic human actor/outcome design; financial sources/models/ledger and immutable snapshots remain absent. The entire G1 gate is not closed. Next exact action: review UI/ownership/audit follow-up acceptance; further implementation requires separate scope approval.

Files: approved69-file release in PR16 +11 Hono import pins and four-language closeout; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,AUDIT_KPI_CONTRACT}.md and English/Russian/日本語. Evidence: /tmp/ai-concierge-g1-07-release-20261229/{production-migration,production-backend,production-smoke}.log; frontend-smoke.json, smoke-proof.json, backup manifests; metadata/cleanup SQL read-back verified separately. Original duplicate files, diagrams and supabase/.branches preserved.


## 2026-12-29 — Release CI — Hono major drift fixed

CI52576593044 stopped with119 JSON-body diagnostics: unversioned npm:hono resolved Hono5.0.6, while the locally verified graph used4.13.3. All tracked Hono imports now pin npm:hono@4.13.3. Local full entrypoint check0, Deno242/242 and quality47 PASS. This stabilizes the verified runtime rather than migrating to Hono5. Production remains44/v78; schema/data and v78 source backups obtained. Deployment waits for a green rerun.

Files: Hono imports in server/index.ts, middleware/{auth,tenant,resource-authorization}.ts, routes/{hr-candidate,risk-scan,support-access}.ts, services/{api-response{,.test},audit.test,resource-access.test}.ts; four-language DEVLOG/STATUS. Previous user duplicates are preserved.

## 2026-12-29 — G1-07 release — push/deploy authorized

The owner authorized publishing G1-07 audit/redaction/KPI and backend typecheck fixes to GitHub and production, followed by smoke tests. Previous local-only restrictions are superseded for this release. Release CI/preview -> private schema/data backup -> main/Netlify frontend guards -> single audit migration -> bright-api -> authenticated smoke and fixture cleanup. Retained local evidence: full check0,Deno242,frontend164,pgTAP159,Auth42/WS28/JIT40/Storage6. Production preflight ACTIVE_HEALTHY,44 migrations,bright-api78; business counts3 tasks/2 documents/4 Inbox/15 notifications. Rollout outcomes PENDING; a new entry will record them.

Scope: approved G1-07/typecheck files only; existing duplicate files/diagrams and supabase/.branches preserved. No Telegram activation, provider setup, JIT UI or historical log purge.

## 2026-12-29 — Full backend typecheck — 8 legacy errors resolved

The owner approved local full-backend typecheck fixes, tests and documentation. Baseline main@612c94e plus prior uncommitted G1-07 work; all preserved. Rechecking reproduced exactly8 diagnostics.

KB create passed201 as metadata. The apiSuccess helper separates HTTP status from metadata: existing responses keep200 and the same envelope/trace/meta; KB creation now returns the intended201. Four PostgREST PromiseLike queries use riskQueryData with await; rejection, builder exceptions and resolved errors use the no-data fallback. riskProbeResult supports synchronous and async boolean checks. SDK SupabaseClient replaces the generic factory ReturnType, and unknown pg_extension data is narrowed by a runtime object/field guard. Platform deny rules are unchanged; risk-scan routes remain closed and no Telegram probe was run.

VERIFIED local (Deno2.1.14 / Node22.18.0): `npm exec --yes --package=deno@2.1.14 -- deno check supabase/functions/server/index.ts supabase/functions/bright-api/index.ts` exit0, diagnostics0. New regression tests14/14; targeted set including existing platform-scope tests41/41 PASS; full CI backend list242/242 PASS (previous228 +14). CI fmt/check/lint47 files PASS; git diff --check PASS. New explicit CI step `Full backend type check` covers both entrypoints, alongside the new tests/quality paths. These are local commands; no new remote CI, build/deploy version or production smoke.

The first correction left one extnamespace/never inference diagnostic; narrowing unknown data at runtime resolved it. This batch verifies typechecking and adapters; authenticated KB/MFA flow and DB/Storage/Realtime/provider/browser acceptance were not rerun. No schema/dependency/frontend changes or new frontend build.

The full-typecheck blocker is closed. Next: JIT/MFA UI, browser acceptance, legacy ownership and historical retention/atomic actor-outcome decisions; [PLAN](PLAN.md). No push/deploy is authorized now. The whole G1 gate remains partial.

Files: .github/workflows/ci.yml; supabase/functions/server/index.ts; supabase/functions/server/routes/risk-scan.ts; supabase/functions/server/services/{api-response,risk-probe}{,.test}.ts; docs/{DEVLOG,STATUS,PLAN,AUDIT_KPI_CONTRACT}.md + English/Russian/日本語. Evidence: /tmp/ai-concierge-backend-types-20261229/{before,after,targeted,ci-tests,ci-quality,full-check-verified}.log. Baseline patch retained privately. Existing user duplicates/diagrams, local fixtures and uncommitted G1-07 work preserved; no commit/push/deploy or remote DB/Auth/env/secret changes.


## 2026-12-29 — G1-07 — local audit/redaction and KPI sources

The owner approved G1-07 inspection, local fixes, tests and documentation. Baseline main@612c94e; prior production evidence for G1-01/02/03/04/05/06 is preserved. This batch has no commit/push/deploy, remote migration or secret changes.

New DB audits contain metadata instead of full before/after snapshots; audits are append-only and service UPDATE/DELETE/TRUNCATE is revoked. Application actors come only from verified Auth context. DB service changes never infer a human from owner fields: unattributed/database. Request traces are server UUIDs, paths are route templates; X-User-Id/X-Trace-Id are not actor/trace authority; raw IP/user-agent are omitted. Denied requests retain a verified Auth subject, never an unauthorized tenant header as canonical scope. New AI logs omit input/output/context/tool content and raw provider errors; structured metadata is allowlisted. Resolved Supabase errors are recognized as audit failures.

HR/document/task reads, document search/polish/export and resource mutation intent audits fail closed. Member mutation attempts, authorized role/password intents and MFA-authorized platform writes are audited; audit outage returns 503 before role/password side effects. Ordinary request/outcome logs remain best-effort and never imply rollback of committed work. Existing private atomic JIT read+audit behavior is preserved.

Invented revenue, health/department scores, percentage trends, cash/burnout/contract claims and hardcoded role tips were removed. Missing sources are null/unavailable; successful empty results are zero; query failures return 503. ACL/deleted_at counts page to completion, with explicit 503 beyond 10,000 rows per source. API provenance includes source/scope/period/unit/as_of/version. Done tasks do not prove AI execution; created_at is not completion time, so completion trends are unavailable. Membership counts are not people/employment starts and use self/department/tenant scope. Platform health checks exact metadata counts/errors and excludes tenant notification counts. Denied AI-stats data is unavailable, not zero. Provider-free AI fallback invents no figures and is not recorded as successful AI execution. Tenant/token changes and API failure clear frontend KPI/export state; four-locale empty states are synchronized.

VERIFIED local: 44 -> 45 migrations (upgrade; no fresh 45-migration reset/replay claim), pgTAP 7 files/159/159 PASS (23 new), PGlite64/64 PASS. Real Auth/Edge/PostgreSQL audit+KPI42/42 PASS; JIT40/40, Realtime WS28/28 and Storage6/6 scenarios PASS. Deno CI list228/228 PASS (31 added); targeted fmt/check/lint PASS. Frontend Node22.18.0 typecheck PASS, 35 files/164/164 PASS (21 added), deploy-env14/14, production audit0 high/critical, Vite6.4.3 build/security10 files PASS: index-B0LH8t1i.js, index-D89KpE6v.css. This is a local build, not a deployment. Full server/index.ts check still FAILS with8 pre-existing diagnostics (previous15 minus7 logging diagnostics resolved); targeted CI does not check the full entrypoint. Browser visual/full UI E2E and live provider calls NOT RUN.

Retained failures: initial audit HTTP test stubs lacked row_version/native manager scope; reporting fixture nullability and admin effect placement type errors were corrected before final checks. New wire-validation tests first rejected legacy admin mocks; their fixtures now include the required versioned provenance, and the partial AI-stats regression expects rejection instead of fabricated zeros. First WS run timed out waiting for a hint; unchanged retry28/28 passed. Harness now additionally waits for PostgreSQL system readiness rather than only channel SUBSCRIBED; final28/28 PASS with a bounded15s window. Timeout root cause was not independently established. Local-only synthetic fixtures remain for review; audit INSERT grant temporarily revoked during outage checks was restored in finally. No real user/email/provider/remote changes.

Limits: historical audit/AI/request records are neither rewritten nor deleted; retention/redaction requires an owner policy. Unattributed DB mutations remain explicitly unattributed, linked with application intent/outcome; no claim of atomic human attribution/outbox for all CRUD. Read audit records authorized intent, not completed delivery/download. KPI pages are live reads, not immutable/transactional report snapshots; concurrent writes can change the collection. Finance ledger/currency/basis, approved health model, approval state, completion history and AI execution provenance remain absent. JIT/MFA UI, full browser E2E/visual acceptance and legacy ownership review remain. The whole G1 gate is not complete.

Next: review acceptance for JIT/MFA UI and legacy Inbox/document ownership; decide historical log retention and transactional actor/outcome audit. G1-07 rollout needs separate later owner approval; no push/deploy now.

Files: .github/workflows/ci.yml; supabase/migrations/20261229165113_audit_redaction_contract.sql; supabase/functions/_shared/logging.ts; supabase/functions/server/{index.ts,middleware/resource-authorization.ts,routes/support-access.ts,services/audit{,.test}.ts,services/reporting{,.test}.ts,services/member-management{,.test}.ts,services/platform-access.ts,services/resource-access.test.ts}; supabase/tests/{database/audit_redaction_contract.test.sql,integration/audit_reporting.test.mjs,integration/realtime_authorization.test.mjs}; frontend/src/app/i18n.ts; frontend/src/features/{reports,admin} changed APIs/hooks/pages/tests; docs/{README,DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE,AUDIT_KPI_CONTRACT}.md and translated closeout. Evidence: /tmp/ai-concierge-g1-07/{ci-tests-verified,ci-quality-verified,pgtap-verified,live-verified,jit,realtime-verified,storage,frontend-final,frontend-types-final-green,build,security,index-final}.log. Existing user duplicate files, diagrams and supabase/.branches preserved.

> Client rollout contract: dashboard/analytics/platform-health reject responses without g1-07-v1 provenance; unsupported v1 finance/health/history claims stay unavailable. Partial AI-stat numbers are rejected, not converted to zero. New wire tests10/10 PASS.


## 2026-12-29 — G1 production release completed

The owner-approved G1-01/02/03/04/05/06 and minimal service_role grants are deployed. Earlier local-only/pending rollout notes are historical; this entry is current. PR #15 merged to main as 607178fd671a06520e7f02206e5eb719898e1679.

VERIFIED: production migrations 36 -> 44 (8 applied; 4 backend prerequisites + 4 G1), bright-api v78 ACTIVE. Private schema/data backup and previous v77 source retained outside Git at /tmp/ai-concierge-release-20261229 (credentials/data never committed). Release CI [52564968212](https://github.com/sherzot/ai-business-concierge/actions/runs/52564968212) PASS; main CI [52566661840](https://github.com/sherzot/ai-business-concierge/actions/runs/52566661840) PASS. Deno197/197, frontend143/143 (31 files), typecheck/build/security PASS, production dependency audit0. Fresh local replay44/44, pgTAP136/136, local WS28/28, JIT40/40, Edge8/8, Storage6/6 scenarios retained evidence.

Production Netlify deploy [6b33e3254456aa272319b79f](https://app.netlify.com/projects/ai-business-concierge1/deploys/6b33e3254456aa272319b79f) ready/published, commit607178f, build29s. Live / and /dashboard/tasks HTTP200, /assets/index-cFstDyis.js HTTP200, production project ref/CSP/HSTS PASS; backend health200. Real production Auth/WS/MFA/JIT functional checks18/18 PASS: tenant/platform/HR denial, native scope, minimal hints, independent approval, projection, revoke. No full visual/browser UI E2E claim.

Retained failures: fresh CI Hono JSON typing (6 errors) fixed with typed JSON boundary; locked SDK empty DELETE union fixed with runtime hint guard and regression tests. Final CI passed without gate bypass. Full server/index.ts retains15 pre-existing logging/risk type errors outside targeted CI; advisor104 WARN retained from local evidence. Production admin writes require MFA; JIT/MFA UI remains pending. Staging remains inactive; no Telegram activation/provider secret changes.

Cleanup: first WS run timed out at 8s; second 15s window passed 18/18 functional checks; root cause is unconfirmed. Second run tenant cleanup exited with 409 due to immutable JIT audit FK retention. Separate cleanup and SQL read-back: synthetic Auth users0, memberships0, tasks/documents/Inbox/notifications0; one blocked synthetic tenant and revoked JIT audit intentionally retained. Two tasks/one document left by the first run were removed with exact fixture scope. Real business counts: tasks3/documents2/Inbox4/notifications15.

Next: G1-07 actor/audit redaction and verified KPI-source acceptance matrix. JIT/MFA UI, full browser acceptance and legacy Inbox/document ownership review remain; further coding needs separate approval. R-029 is Partial; the whole G1 gate is not complete.

Files: .github/workflows/ci.yml; supabase/functions/server/middleware/resource-authorization.ts; frontend/src/shared/hooks/useRealtimeResource{,.test}.ts/tsx; approved G1 files in PR #15; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,JIT_SUPPORT_ACCESS,REALTIME_ACCESS}.md and English/Russian/日本語 equivalents. Local main tracks origin/main; user-owned duplicate files and visual artifacts preserved. Evidence: /tmp/ai-concierge-release-20261229/{production-migrations,production-backend,production-smoke-diagnostic,production-cleanup}.log and frontend-production-smoke.json; cleanup SQL read-back verified independently. Next exact action: prepare G1-07 acceptance matrix; no additional implementation authorized.

## 2026-12-29 — G1 release: owner authorized push/deploy

Owner approved publishing session G1-01/02/03/04/05/06, active service_role grants, tests/docs to GitHub and production. Prior local-only/no-push restriction is lifted for this release. Order: backup/preflight -> eight pending migrations (four earlier backend prerequisites + four G1) -> bright-api -> main/Netlify -> smoke. Release-branch CI first; never restore raw browser grants/bypasses. Duplicate * 2.*, old visual artifacts and supabase/.branches stay local. No G1-07/new finance/Telegram activation.

VERIFIED preflight: main 36eb487; production ACTIVE_HEALTHY, 36 migrations; Netlify previous deploy 6b3167261f56acca0061e7bc ready. Prior entry records local fresh44/pgTAP136/WS28/Deno197/frontend143/build/security. Fifteen pre-existing full-index errors remain known. Production rollout/new CI results PENDING; append results after execution.

Files: existing approved G1 source/tests/migrations/docs; branch release/g1-security-20261229.

## 2026-12-29 — G1-06 local Realtime scope, reconnect and revoke

VERIFIED: owner approved local Inbox/task/notification Realtime, reconnect/revoke fixes, tests and docs; no push/deploy. Previously raw business rows were published, logout retained Realtime auth, reconnect missed snapshots and stale/error responses could retain private cache. Because DELETE cannot rely on row filtering/RLS, raw tasks/inbox_items/notifications publication and browser grants are removed. Migration 20261229115358_realtime_invalidation_authorization.sql coalesces one realtime_invalidations marker per tenant/recipient/resource: only id, tenant_id, user_id, resource, created_at; no business text, source resource IDs or old-row payload. RLS checks current native membership/tenant, platform exclusion, actual auth.sessions/JWT expiry/not_after and recipient for each delivery. Triggers notify authorized old/new readers, including revoke/delete refetch, with no browser/service API marker writes. Markers are bounded per recipient/resource, not event history.

Inbox API/source RLS now enforce owner/assignee/shared/department visibility; legacy owners remain NULL for review. Ingest assigns verified caller ownership/department, empty Inbox returns no mock; dashboard/analytics Inbox counts use the same scope. Notifications use service-only scoped_notifications RPC for own/current task/document ACL reads/mark-read. New document_id links grants; unlinked legacy doc/task notifications remain closed, HR setup history hides after role loss. Native APIs verify Auth subject/session/expiry and DB session liveness without requiring MFA; JIT retains its separate MFA gate. [Contract](REALTIME_ACCESS.md).

Shared frontend hook subscribes after scope validation and reloads API snapshots instead of merging wire data. SUBSCRIBED/reconnect, online and visibility changes resync; logout/tenant/user/token changes, channel error or access failure clear private cache. Poll 15s plus access HTTP timeout 5s: silent revoke detection up to approximately 20s in an active tab, not an immediate client push-revoke promise. Superseded requests/mutations cannot populate another tenant/session/scope cache. Hints must match recipient/tenant/resource; notification updates also resync.

VERIFIED: final fresh replay 44/44 on separate DB-only scratch; six-file pgTAP 136/136 PASS (31 new G1-06 checks). Real local WebSocket/Auth/Edge/PostgreSQL 28/28 PASS: minimal payload, foreign-recipient/private Inbox denial, ACL revoke/DELETE/reconnect/refresh/department changes, live membership/tenant/platform revoke and logout. Existing Edge 8/8, JIT 40/40 and Storage six/six named scenarios PASS. Deno backend 197/197 and targeted CI fmt/check/lint PASS. Frontend typecheck, 31-file 143/143 tests PASS (16 new hook/cache/AuthSync cases). Synthetic valid 20-character project-ref Vite 6.4.3 build and bundle security PASS: index-BlWByami.js, index-D89KpE6v.css; no deployment. Full index check still fails with 15 pre-existing logging/risk errors; diagnostic headers unchanged. Advisors: 104 WARN (103 performance, one public-vector security), no ERROR; separate triage. Browser visual/full UI E2E NOT RUN: React hooks and real transport verified separately.

Retained failures: initial SQL fixtures needed auth.users/category/priority/content; WS harness without SDK Auth setSession missed hints, corrected using a real SDK session. Invalid-length synthetic project ref was correctly rejected by build security; valid 20-character placeholder passed. Reset only the new empty scratch DB; full-stack synthetic environment and original user/linked DB preserved (synthetic marker duplicates coalesced). No secrets/providers/email/production actions or commit/push/deploy. Exact next action G1-07 actor/audit redaction and verified KPI sources. JIT/MFA UI, browser acceptance, legacy Inbox/document ownership review and rollout approval remain. R-029 stays Partial — local only; no full G1/production-ready claim.

Scratch DB stopped after verification to save resources; volume retained, main local full stack remains running.

Files: supabase/migrations/20261229115358_realtime_invalidation_authorization.sql; supabase/functions/server/{index.ts,middleware/resource-authorization.ts,services/platform-access{,.test}.ts}; supabase/tests/database/{realtime_invalidation_contract,realtime_tenant_isolation}.test.sql; supabase/tests/integration/{realtime_authorization,jit_support_access}.test.mjs; frontend/src/shared/hooks/{useRealtimeResource,useScopedData}{,.test}.tsx/ts; frontend auth context/RealtimeAuthSync{,.test}, Inbox/Tasks hooks, notifications hooks/page/dropdown; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE,REALTIME_ACCESS}.md + English/Russian/日本語.
Main@36eb487; previous dirty changes preserved. Evidence: /tmp/ai-concierge-real-auth-20261229/realtime-*; /tmp/ai-concierge-realtime-replay-20261229/{replay-verified,pgtap-verified}.log.


## 2026-12-29 — Active backend service_role grants and Storage acceptance

VERIFIED: owner approved a minimal local doc_templates/active-table migration, Storage retest and docs, without push/deploy. Fresh DB previously failed doc_templates fixture INSERT with 42501. CLI-created 20261229114419_restore_active_backend_service_grants.sql adds 12 required operation grants on seven active bright-api tables only: SELECT doc_templates/subscriptions/usage_tracking; INSERT ai_usage_logs/ai_feedback; SELECT/INSERT/UPDATE contact_requests; SELECT/INSERT/UPDATE/DELETE knowledge_base. Verified consumers: services/usage-tracking.ts, services/hr-candidate/quota.ts, services/knowledge-base.ts and server/index.ts. Usage/rate-limit writes retain existing SECDEF RPCs. No grants on Telegram/legacy/unused ai_conversations, ai_messages, catalogs, employee_invites, job_logs, orders, payments, rate_limit_logs or sales_bots. No ALL TABLES/default/browser/sequence/Storage/RLS/private JIT changes; existing service_role permissions were not revoked. [Grant matrix](ARCHITECTURE.md).

DECISION/VERIFIED: the migration adds only SELECT on doc_templates; in the fresh local Data API CRUD scope INSERT/UPDATE/DELETE remain absent. Other pre-existing service_role grants are preserved. Fixture creation/deletion does not become application authority. Optional SUPABASE_TEST_DB_CONTAINER enables postgres synthetic-template provisioning/cleanup only after loopback API and g1-auth-acceptance-20261229 Docker-label checks. Actual application reads/generation/metadata/signed tokens/download/lease/delete still use real Edge/PostgREST/Storage. Only this local harness translates CLI internal http://kong:8000 signed origins to the published localhost origin, preserving tenant bucket path/token; raw browser URL acceptance is not claimed. Export assertions now handle current meta.errors[0].code and legacy error.code envelopes. Application TypeScript/frontend behavior unchanged.

VERIFIED: applied only to isolated local DB via --local; schema_migrations now 43 (previous fresh 42 + one new; no new full reset). New grant pgTAP 38/38 PASS: 12 server operations, 24 browser denials, two private JIT bypass denials. Full local pgTAP five files, 105/105 PASS. Real Auth/MFA/JIT regression 40/40 PASS. Final Storage acceptance exit 0, six/six named scenarios PASS: DOCX creation/download 3,894,449 bytes; browser direct Storage 400; cross-tenant export 404; edited PDF regeneration/download 3,961,630 bytes; active download lease rejects overlapping export with 409; document/generated metadata/private object deletion. Browser/JIT controls remain closed. Node syntax, Deno fmt/lint and git diff --check PASS. Previous 196/196 Deno regression/frontend build not repeated for SQL/test-only changes; existing 15 full-index logging/risk errors remain separate.

Retained failures: initial post-grant download failed ENOTFOUND kong; after the local-origin bridge, old body.error.code assertions raised TypeError against the current envelope. Harness transport/assert adapters were corrected and the final complete run passed. Evidence retains storage-grants.log, storage-grants-final.log and final storage-grants-verified.log. No extra grants to accommodate fixtures. Test environment/previous local work preserved; original linked project and remote DB/env/secrets unchanged. No commit/push/deploy/new production build/live smoke.

Remaining/next action: grant/Storage blocker resolved. JIT/MFA UI and real-browser local download URL acceptance, legacy ownership review, G1-06 remaining realtime and G1-07 general audit/redaction/verified KPI remain. Next scoped action: G1-06 acceptance matrix; rollout requires separate owner approval. R-029 remains Partial — local only; no complete G1/production-readiness claim. Previous 104 advisor warnings were not triaged in this batch.

Files: supabase/migrations/20261229114419_restore_active_backend_service_grants.sql; supabase/tests/database/active_backend_service_grants.test.sql; supabase/tests/integration/document_binary_storage.test.mjs; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE,JIT_SUPPORT_ACCESS}.md + English/Russian/日本語.
Branch main@36eb487; existing dirty work preserved. Evidence: /tmp/ai-concierge-real-auth-20261229/{grants-migration,pgtap-grants,jit-grants,storage-grants-verified}.log; no credentials included.


## 2026-12-29 — Real Supabase/Auth acceptance after Docker recovery

VERIFIED: owner requested the previously blocked real local tests after opening Docker. Docker 29.10.2 is available. An isolated g1-auth-acceptance-20261229 project at /tmp/ai-concierge-real-auth-20261229 uses copied source/config/tests and synthetic fixtures without production secrets; existing repository DB/volumes were preserved. Supabase CLI 2.112.0 fresh start applied 42/42 migrations, confirmed by schema_migrations count. PostgreSQL 17.6, GoTrue v2.195.0, PostgREST v14.16, Edge Runtime v1.74.3. Enabled local containers and fixtures remain for review. Original linked project/config unchanged.

VERIFIED: supabase test db --local --workdir /tmp/ai-concierge-real-auth-20261229: four files, 67/67 pgTAP PASS, including 21 Realtime cases. Existing real Auth Edge tenant acceptance 8/8 PASS; cleanup of its two tenants/five synthetic users PASS. New node supabase/tests/integration/jit_support_access.test.mjs /tmp/ai-concierge-real-auth-20261229: 40/40 PASS. Real Auth creation/login/TOTP enrollment/challenge/verify/AAL2; independent MFA approval, pending/self/foreign-owner denials; exact resource/fields; session binding/expiry/approver revocation/revoke; concurrent read/audit locking makes revoke wait; audit outage returns 503/no data; real logout denies old tokens with 401/403. Browser RPC spoof/direct tables and mixed platform/native Realtime SELECT denied. Real embedded PostgREST search excludes unowned same-tenant documents; protected doc detail/HR profile returns 404. Actual support_access SECDEF owner postgres has BYPASSRLS and auth.sessions SELECT. New test enforces loopback URL and Docker project label, accepts no remote credentials and prints no password/token/TOTP secret. Node syntax, Deno fmt/lint and git diff --check PASS. Application code unchanged; previous 196/196 backend regression was not repeated.

Initial harness failures were corrected: unequal bulk tenant fixture keys caused PGRST102/400; actual Auth returned 401 after logout rather than the expected 403; protected HR profiles use policy 404. Expectations now match those fail-closed contracts. Eight initial Deno lint Node-global/require-await findings were fixed with explicit node:process/node:buffer imports and removal of unnecessary async; final fmt/lint/syntax PASS. Only the new test harness changed, not application code.

BLOCKER/FAILED: extra document_binary_storage acceptance stopped at doc_templates fixture insertion with 42501 permission denied; PDF/DOCX/Storage flow was not reached. Fresh DB service_role lacks SELECT on 16 public tables: ai_conversations, ai_feedback, ai_messages, ai_usage_logs, catalogs, contact_requests, doc_templates, employee_invites, job_logs, knowledge_base, orders, payments, rate_limit_logs, sales_bots, subscriptions, usage_tracking. No wider grant patch or reopened PUBLIC/browser access. Legacy sales_bots remains excluded from the target, not proposed for activation. Exact next action: inventory operations on active backend tables, approve a minimal explicit service_role grant migration scope, then rerun Storage acceptance. Local CLI db advisors: 104 WARN (103 PERFORMANCE, one SECURITY: vector extension in public), no ERROR; separate triage, not a complete security-gate pass.

VERIFIED read-only remote snapshot: GitHub main 36eb487654f0bac2ba2d96f904e113c7188d9fb1, CI 52159930432 success; Netlify production deploy 6b3167261f56acca0061e7bc ready at that exact commit, HTTP 200/CSP present. Supabase production ACTIVE_HEALTHY, bright-api v77 ACTIVE, 36 remote migrations; staging INACTIVE and not resumed. Production public Edge health 200, unauthenticated /tasks 401. Local 42 vs remote 36 migrations differ: local G1 and four earlier backend migrations remain unapplied remotely. No remote Auth/MFA/business-data testing or commit/push/deploy/remote migration/env/secret changes.

Remaining: service_role grant/Storage blocker, JIT/MFA UI/browser acceptance, G1-06 remaining realtime, G1-07 general audit/redaction/verified KPI, legacy ownership review. R-029 stays Partial — local only; no production G1 readiness claim. Docker/fresh replay/real Auth/JIT/PostgREST/concurrency blockers are resolved for this test scope. Rollout still requires owner authorization.

Files: supabase/tests/integration/jit_support_access.test.mjs; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,JIT_SUPPORT_ACCESS}.md + English/Russian/日本語. Baseline main@36eb487; previous local changes preserved. Evidence: /tmp/ai-concierge-real-auth-20261229/{start,pgtap,edge,jit-final,storage,advisors}.log (credentials omitted).


## 2026-12-29 — G1-04 — Platform/tenant separation and local JIT API

VERIFIED: owner approved local G1-04 implementation/tests/docs only. Previously getTenantContext promoted Super Admin across non-member tenants, /auth/me synthesized memberships, and admin responses exposed confidential tenant fields. nativeTenantRole now excludes any active platform identity from business APIs, including identities with employee membership elsewhere. /auth/me returns actual platform assignments with admin permission only. Companies use a metadata allowlist; users exclude HR PII; audit omits payload; admin KB is tenant_id IS NULL only. Legacy admin AI/risk/statistics routes that consume tenant data are denied. Sub Admin has only companies/health GET; platform writes by Super Admin require MFA step-up. Platform onboarding contacts remain platform control records.

DECISION/VERIFIED: dedicated read-only JIT API: active Super Admin requests one active tenant, one document/task/employee_profile UUID, explicit fields and reason. An independent active tenant leader/company_admin approves/rejects; self and any platform operator cannot approve. TTL 60–1800s, default 900; pending expires in one hour; requester limit five/minute. Every JIT action requires Auth-verified aal2, TOTP within 300s, verified subject/session/expiry. The grant is bound to the original session; DB checks auth.sessions existence and current requester/approver/tenant state. Read/revoke lock the grant row; projection and read audit commit atomically or no data returns. No native role elevation, write, role/password, finance, AI or binary export/download grant. Audit records request/approval/rejection/revoke/read/denied identifiers without content/reason/token. Private tables deny direct browser/service client access; service_role-only RPC. Browser public table/view grants are closed except scoped tasks/inbox/notifications; restrictive Realtime policies also deny mixed platform/native identities. [API contract](JIT_SUPPORT_ACCESS.md).

VERIFIED: Deno 2.1.14 new policy/HTTP tests 26/26 PASS; full CI backend list 196/196 PASS; CI fmt/check/lint PASS. Node 22.18.0 + PGlite 0.3.14/PostgreSQL 17 focused migrations/RLS/JIT 64/64 PASS (18 previous + 46 new). Coverage includes MFA/forged identity, independent approval, projection, session/role/tenant/expiry/revoke, audit outage, browser/RPC bypass and rate limits. Full index check still has 15 pre-existing logging/risk errors; diagnostic headers match the previous snapshot. Docker info FAILED: daemon socket unavailable. Full Supabase replay/pgTAP/PostgREST/real Auth MFA/logout/concurrency/browser acceptance NOT RUN. No frontend MFA enrollment/JIT approval UI added; restricted existing admin actions return 403/MFA errors. No build/deploy version or live smoke. No commit/push/deploy or remote DB/Auth/env/secret changes.

Remaining/BLOCKER: restore Docker and run fresh Supabase replay, existing pgTAP/Edge acceptance plus real MFA/JIT lifecycle/concurrency tests; verify SECDEF owner/auth.sessions privileges in that environment. JIT/MFA UI and legacy ownership review remain for approved follow-up. G1-06 remaining realtime and G1-07 general audit/redaction/KPI remain separate. R-029 stays Partial — local only; no G1 gate/production readiness claim. Any rollout requires separate owner authorization: backup/replay -> ownership migration -> JIT migration -> backend -> smoke. Rollback must not reopen confidential data grants. Exact next action: restore local Docker/Supabase for real integration acceptance. Main@36eb487; previous dirty work preserved.

Files: supabase/functions/server/{index.ts,services/platform-access{,.test}.ts,routes/support-access.ts}; supabase/migrations/20261229010000_platform_jit_support_access.sql; scripts/test-resource-authorization.mjs; supabase/tests/integration/edge_tenant_authorization.test.mjs; .github/workflows/ci.yml; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE,JIT_SUPPORT_ACCESS}.md + English/Russian/日本語.


## 2026-12-29 — G1-02/G1-03 — local HR and resource scope

Owner authorized local HR profile, document and task permission fixes/tests/docs only; no push/deploy. Previously tenant membership alone exposed confidential profiles and tenant-wide resources. resource-access policy and resource-authorization middleware now resolve actual active DB membership/role/department; global platform context is no grant. HR/leader/company_admin and self can read the full profile; department managers receive work-only fields from their own department, excluding salary/passport/IDs/contacts/notes/emergency data. Other employees/accounting are self-only. Profile writes require HR/owner, cannot target self or protected leadership/platform roles; only leader/company_admin may transfer authorization department.

Tasks: owner/tenant owner manage; department manager manages own department; assignee reads, changes status or acknowledges only. Active same-tenant assignee and server-owned display/department are validated. Documents: owner/tenant owner manage; department manager may manage explicitly department-visible documents; assigned/shared/department readers get read/export only. List/detail/search/export/polish/update/delete and task/document dashboard/analytics queries are scoped inside DB queries. ACL edits require owner/tenant owner; metadata.owner is a label, never authority. Forged owner/ACL/binary metadata is rejected. Recipient grants obey delegation; HR/accounting receive no implicit tenant-wide work-resource grants.

Migration 20261229000000_resource_ownership_authorization.sql adds task owner_id/department/row_version and document owner_id/department/assignee_id/shared_with/visibility. All legacy owners remain NULL: doc_generated.user_id changes on export and is not creation provenance. No guessed ownership; legacy documents need owner review before ordinary user access. Restrictive task SELECT RLS enforces owner/assignee/department-manager scope; browser direct HR/doc/chunk/generated grants are revoked, service access retained. A trigger synchronizes profile department and canonical membership in one transaction. Task due_date/dueDate transport is aligned; earlier member-management hardening is preserved.

Verification: Deno 2.1.14 new policy/HTTP tests 34/34 PASS; full CI backend list 170/170 PASS; targeted CI fmt/check/lint PASS. Node 22.18.0 + pinned temporary PGlite 0.3.14/PostgreSQL 17.5: focused schema/migration/RLS 18/18 PASS (pgcrypto extension declaration omitted only in fixture; built-in UUID used). Full index deno check FAILED: 15 pre-existing logging/risk errors remain; pre-change snapshot had 21, diagnostic comparison found no new error groups. Docker info failed (daemon socket unavailable); full Supabase replay/pgTAP/PostgREST/browser/live checks NOT RUN. No real user/Auth/email/provider operations; no commit/push/deploy.

Remaining: real local Supabase replay, 21-case pgTAP and authenticated acceptance (Docker daemon unavailable), PostgREST embedded search and browser acceptance, reviewed legacy ownership. G1-04 JIT, remaining G1-06 Inbox/reconnect/revoke/payload, G1-07 audit/redaction and real KPI correction are separate. Rollout requires migration before backend, backup and owner approval; no remote schema/secrets/env changed. Next: restore local Supabase and run integration acceptance; otherwise continue G1-04 design.

Files: supabase/functions/server/{index.ts,middleware/resource-authorization.ts,services/resource-access{,.test}.ts}; supabase/migrations/20261229000000_resource_ownership_authorization.sql; supabase/tests/database/realtime_tenant_isolation.test.sql; scripts/test-resource-authorization.mjs; .github/workflows/ci.yml; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE}.md and EN/RU/JA equivalents. Branch main@36eb487; existing local changes preserved. No frontend/product phase/production capability change claimed.


## 2026-12-29 — G1-01/G1-05 local permission hardening

Owner authorized only local G1-01/G1-05 fixes, tests and documentation. Previously reset omitted target tenant membership and HR could grant leader. member-management.ts now rereads the caller's actual active tenant assignment; global super-admin context grants no authority. HR manages employees only; leader/company_admin manages HR/accounting/accountant/department_head/manager/employee only. Self, owner/platform/unknown roles and blocked/terminated targets are denied. Role updates compare the checked target role/status and return 409 on concurrent change. Creation/invitation enforces the same grant ceiling before Auth.

Both reset link/set require target membership and management permission. Any other tenant assignment, even blocked, denies global credential reset. Redirect uses server APP_URL, never request Origin. Set requires a string of at least 12 characters; raw DB/Auth errors are not returned. No credential or private identity values are documented.

Verification (local, Deno 2.1.14): member-management 25/25 PASS; complete CI backend list 136/136 PASS; CI backend fmt/check/lint PASS; server/index.ts TypeScript syntax PASS; git diff --check PASS. Adapters were synthetic/in-memory: no real Auth/DB/email operation. Initial conflict test failed due to shared fixture references; corrected snapshot-copy fixture and final targeted/full runs passed. No frontend/dependency/schema migration changes; frontend build/browser/live smoke not run. No commit, push, remote CI or deployment.

Remaining: G1-02/03 HR/document/task object/field scope, G1-04 JIT/platform separation, G1-06 Realtime and G1-07 actor/redaction/privileged audit. Next: design G1-02/03 acceptance matrix. Real non-production Auth/DB integration, transactional policy for credential changes concurrent with membership/grant/revocation, and rollout remain separate. R-029 is Partial for this local slice only, not complete JIT/permission capability.

Files: supabase/functions/server/index.ts; supabase/functions/server/services/member-management{,.test}.ts; .github/workflows/ci.yml; docs/{DEVLOG,STATUS,PLAN,REQUIREMENTS,ARCHITECTURE}.md and English/Russian/日本語 equivalents. Branch main, baseline 36eb487; pre-existing local changes retained.


## 2026-12-29 — Local/GitHub synchronization and next work

Local `main` fast-forwarded from `e166f8f` to GitHub `36eb487`: 3 commits, 49 files (PR #13 dependency security, #12 README, #14 Business OS). Commit difference 0/0. The 8 pre-existing tracked documentation changes were backed up outside the repository and reapplied; 15 untracked paths remained. The September diagram describes the old code baseline, not the new target architecture.

Node 22.18.0: typecheck PASS; frontend 28/28 files, 127/127 tests PASS with CI synthetic environment. Initial run without VITE variables: 12 suites blocked, 63 tests passed; CI placeholders resolved this. DocEditModal ref warning remains. npm ci --ignore-scripts: 704 packages; installer used Node 21.4.0 and warned about engines; verification explicitly used Node 22. Full install audit: 26 (1 low/11 moderate/10 high/4 critical); separate production-only audit: 0 total. Dev dependency triage remains separate scope. Exact remote HEAD CI 52159930432 success. No new build/deploy/live smoke or DB changes.

Next: G1 read-only endpoint/role/object/field/RLS/Storage/Realtime/AI permission and KPI-source inventory, threat model and negative-test plan. Then G2 specialist-reviewed Finance A/ERP B design; G3 role workspace/native workflow/editor/landing design; G4 API/DB/events/rollback and coding approval. Delivery: security/data truth → Finance A → native workplace → verified reports/decisions/landing → ERP B. Telegram activation is cancelled; retirement needs verified replacement and separate approval.


## 2026-12-28 — Product direction and design gates

Owner target decision does not change runtime. Telegram rollout/secret setup and sales bot cancelled; native replacement/decommission Planned (R-031). Finance/payroll/workplaces/JIT access/UX 3.0 Planned. Existing MVP and earlier runtime evidence below are historical. PRs #13 and #12 merged; D2 merge CI 47384709017 success, PR #12 final CI 47385010795 success. Current base efa8c28d197b2628f0035a0efdda47f7d88ae136. No fresh build/deploy/live smoke. Prior provider/HR 501 evidence not reverified. Next: G1 permission/data-truth detailed design, P0 coding only after owner approval.

[BUSINESS_OS_DESIGN.md](../BUSINESS_OS_DESIGN.md) · [ADR-001](../adr/ADR-001-native-workplace.md) · [ADR-002](../adr/ADR-002-privileged-access.md) · [ADR-003](../adr/ADR-003-finance-erp.md) · [PLAN](PLAN.md).

> Historical baseline below is evidence, not active rollout instructions.


> Last code/platform snapshot verified: **2026-08-22**
> 2026-09-07: an interactive architecture HTML bound to code/config evidence at revision `e166f8f` was generated; Archify showcase 9/9, browser containment/readability, and light/dark perceptual review are green. Runtime/deployment is unchanged.
> Documentation normalized: **2026-08-07**
> The local runtime, production health/auth, and remote GitHub Actions baseline were re-verified on 2026-08-07. The P0 commits were pushed and the new CI run completed fully green.
> 2026-08-08: the publishable-key commit was pushed and passed CI/Netlify deploy, but the production bundle still uses the legacy fallback. Direct browser Data API access to risk-scanner tables was closed in production.
> 2026-08-08: Realtime tenant isolation was hardened in production; active membership/tenant checks and service-role Edge authorization were centralized.
> 2026-08-08: fresh local replay passed all 32 migrations, pgTAP passed 21/21, and real local Auth-token Edge acceptance passed 8/8.
> 2026-08-08: production migration history was aligned with local; local Storage/Auth pin drift was closed and enabled full-stack health was verified.
> 2026-08-08: Supabase CLI was upgraded to `v2.112.0`; fresh replay and all acceptance/regression gates passed under the new local key/grant contract.
> 2026-08-08: the Portfolio-inspired frontend redesign passed browser acceptance, commits `83bc7e0`/`509bc2d` were pushed, PR #2 is open, and CI is green.
> 2026-08-10: PR #3 was merged into `main` as `79be466`; Codex review hotfix `aee6692` was also pushed to `main`. Netlify production deploy `6a79d69c9aa5a6bcf326e83c` is ready and `bright-api` v75 is ACTIVE; authenticated two-role smoke tests remain.
> 2026-08-10: The user confirmed successful authenticated production checks for Leader Company Profile and the Super Admin dashboard. The landing Why Us fix from PR #4 and Company Dashboard fix from PR #5 are merged into `main` and shipped in Netlify production deploy `6a79e664a453161423131204`; an authenticated dashboard visual recheck remains.
> 2026-08-11: Netlify production moved to the modern `sb_publishable_...` key, Auth `200` and Realtime `OPEN` smoke tests passed, and the legacy frontend env was deleted. Source fallback removal was prepared on `agent/remove-legacy-supabase-anon-fallback`, and GitHub CLI auth was verified through the keyring.
> 2026-08-11: The no-fallback source was merged to `main` through PR #6 as `2b71a49`; GitHub CI is green and final Netlify deploy `6a7ab5474835d660f21249cd` is ready. Production bundle/Auth/Realtime rechecks passed; the publishable-key handoff is complete.
> 2026-08-11: The user opened an authenticated Leader production session; the Company Dashboard Business Status panel was fully checked in dark mode through computed contrast and visual screenshot review. Text is visible with no overlap, overflow, or browser errors; acceptance is complete.
> 2026-08-11: The raw npm production audit returned zero vulnerabilities; the temporary GHSA-qwww metadata exception was removed and the exception-free production audit gate passed.
> 2026-08-11: The GHSA exception removal was pushed directly to `main` as `1fb6c0c`; GitHub CI run `31466592524` completed green across every security-gate step.
> 2026-08-11: Netlify + Supabase was fixed as the only active delivery platform and the Vercel Git integration was disconnected. The `$0/month` staging Supabase project was created after two-step user confirmation; 32/32 migrations, `bright-api` v1, Auth hardening, and Netlify context isolation are green 4/4.
> 2026-08-11: Isolation PR #7 merged into `main` as `3fb1592`; PR and main CI are green. Netlify preview and production smoke tests confirmed the appropriate staging/production ref, Auth/health `200`, Realtime `OPEN`, CSP, and preview noindex/no-store; Vercel created no new deployment.
> 2026-08-11: The PR #7 Codex `.env`/CSP hotfix shipped through PR #8 as `e2b3e78` to main/production; CI `31479695709`/`31479985070` and preview/production smoke tests are green. PR #8 Codex mode/STATUS follow-ups are active on `agent/fix-security-check-build-mode`.
> 2026-08-11: The PR #9 Codex endpoint-drift P2 finding was fixed before merge; the security gate compares the generated CSP ref with every bundled Supabase HTTPS/WSS endpoint ref. Deployment/security environment tests are 14/14 and the mismatched fixture was blocked as expected.
> 2026-08-11: PR #9 merged as `c00362a` to main/production; PR and main CI are green. Preview and production CSP/bundle isolation, Auth/health, and production Realtime smoke tests passed.
> 2026-08-11: Staging moved to modern Edge key overrides and disabled legacy anon/service-role keys. Real synthetic authenticated Edge acceptance passed 8/8 with mandatory cleanup of two tenants/five Auth users and a final fixture count of 0/0.
> 2026-08-11: Acceptance changes were pushed as `cc31fe7` in draft PR #10; GitHub CI run `31485875838` and Netlify deploy-preview `6a7b047d3150bc00088fc18d` are green.
> 2026-08-11: Real AI Document Assistant PDF/DOCX, embedded Noto Sans JP, and the private Storage contract are complete in staging; 12/12 pgTAP and binary/frontend gates are green, and `bright-api` v5 is ACTIVE. Production was intentionally left unchanged.
> 2026-08-12: PR #11 CI is green at `7837778`; Codex re-review P2s for signed-URL compensation and concurrent export were fixed with DB-first cleanup, compare-and-swap, and a 120-second retained-version grace. Staging is at 35/35 migrations, `bright-api` v7, health `200`.
> 2026-08-12: Codex P2s after green `35fa078` replaced retained cleanup with a 65-second export lease and `documents.row_version` CAS. Staging is at 36/36 migrations, `bright-api` v8, health `200`.
> 2026-08-12: Codex P2s on `0532a74` were closed with post-signing final lease pinning and delete/export row-version CAS. Staging `bright-api` v9 is ACTIVE, health `200`.
> 2026-08-12: Codex P2s on `661401a` were closed with binary-before-DB publication and O(n) PDF wrapping. Staging `bright-api` v10 is ACTIVE, health `200`, Deno 7/7.
> 2026-08-12: PR #11 final head `6db478d` passed CI/Netlify gates and a Codex re-review with no major issues, then merged to `main` as `8f179da`. Production shipped 36/36 migrations, `bright-api` v76, and Netlify deploy `6a7bad961b16200007cfd88e`; public/protected smoke tests are green. Authenticated synthetic acceptance was blocked by Cloudflare `403` before fixture creation, with final residue 0/0/0/0/0/0.
> 2026-08-21: Tenant-scoped AI Document Assistant polishing preview is complete locally. Backend 9/9, frontend 24/24 files and 111/111 tests, type-check/build/security/deploy-env/audit gates are green; staging/production deploy and real-provider smoke remain pending.
> 2026-08-21: The landing hero TEAM/08 card and caption overlap was fixed locally; frontend 25/25 files and 112/112 tests plus type-check are green. At 2048×1080 browser acceptance measured a 12.73px gap and 0 overlap/overflow/console errors.
> 2026-08-21: Three P2 and one P3 AI polishing review findings were closed locally: chat/polish token budgets are separated, unusable outputs are usage/cost-accounted, raw instructions are removed from logs, and the four-locale error envelope is standardized. Backend 14/14 and frontend 26/26 files with 115/115 tests are green.
> 2026-08-21: The remaining five AI polishing review findings were closed locally: Telegram cache scope was restored, provider timeout now covers the complete body lifecycle, polishing quota is atomically reserved in PostgreSQL, stale AI output cannot overwrite the user draft, and the modal scrolls within short viewports. Backend 18/18, Telegram check, frontend 26/26 files and 117/117 tests, type-check/build, canonical fresh migration replay 37/37, and local database pgTAP 45/45 are green.
> 2026-08-21: `4b51fec` was pushed to main; CI `32461091448` and Netlify production deploy `6a88056075359300089b9fa5` are green. Staging moved to 37/37 migrations and `bright-api` v11; authenticated smoke is blocked at `503 AI_UNAVAILABLE` because staging lacks `ANTHROPIC_API_KEY`, with fixture residue 0/0/0/0.
> 2026-08-21: Production authenticated binary acceptance is green: DOCX/PDF signed downloads, direct Storage deny `400`, cross-tenant deny `404`, delete `200`; authoritative document/generated/object residue is 0/0/0 and final fixture residue is 0/0/0/0/0. A Smart CDN cached URL may remain `200` for up to 60 seconds after deletion.
> 2026-08-21: Telegram webhook v14 accepted invalid POST with `200` when the secret was absent. After a pure guard and 4/4 tests, production v15 has health `200`, invalid POST fail-closed `503`, PUT `405`. `67ac675` is on main and CI `32485618740` is green; secret setup plus Telegram `setWebhook` remain.
> 2026-08-21: HR Candidate now has a real public GitHub adapter with bounded REST/pagination/response, timeout, repository-tree aggregation, and a ten-minute cache; Deno 10/10 and a live `octocat` smoke are complete. `8496aae` is on main and CI `32487503062` is green. The route remains `501`; Supabase Free keeps Pro+ Leaked Password Protection BLOCKED.
> 2026-08-21: Secret-free PDF/DOCX parsing is implemented for HR Candidate with 5 MiB/file-magic/PDF 50-page/text bounds, DOCX ZIP-bomb defenses, and EN/UZ/RU/JA date/section signals. `2526d72` is on main and CI `32489478394` is green with Deno 22/22; Haiku semantic structuring and route `501` remain gated by the provider key.
> 2026-08-21: The HR request boundary/orchestrator is hardened fail-closed with pre-provider validation, tenant role guard, plan policy, failed-CV hard stop, timer cleanup, canonical ULID, and schema exclusivity. `2656e6a` is on main and CI `32491296828` is green with Deno 34/34; persistent quota/LLM/route wiring remain.
> 2026-08-22: HR tenant quota and multipart boundaries are complete without provider secrets: PostgreSQL minute/day/concurrency leases, database plan mapping, 5 MiB + 64 KiB bounded streaming, and safe disabled-route draining. Staging has 39 migrations and the remote 22-case pgTAP runner succeeded; Deno 47/47 and frontend 117/117 are green. Production DB/Edge is unchanged; local fresh replay is blocked by the Docker socket.
> 2026-08-22: The HR Candidate frontend upload/state/result boundary is production-grade: bounded client validation, tenant/session-first multipart, timeout/cancellation, stale-response protection, runtime result validation, and accessible responsive UX. Frontend 28/28 files, 127/127 tests, and every build/security gate are green; desktop/mobile browser acceptance has zero horizontal overflow. The backend route intentionally remains `501`.
> 2026-08-22: `f77dd9a` is on main, GitHub CI `32545770532` is green, and Netlify production deploy `6a89065505b5600008dd0385` is ready. `/` and `/dashboard/hr/candidates` return `200`; CSP and the production-only bundle are green. The provider route remains `501`.
> 2026-08-22: HR provider usage/cost accounting is atomic and idempotent; staging has 40 migrations, remote transactional acceptance and Deno 51/51 are green. Prompt/CV/output data is not stored; production and `501` are unchanged.
> 2026-08-22: Deterministic six-category HR scoring and a UZ/JA/EN evidence-linked report fallback are complete. Scoring `5395da1` CI `32547412956` and final `b222cf9` CI `32547588906` are green: Deno 60/60 plus all quality/frontend/security gates passed. Semantic provider refinement, accounting call-sites, and production `501` are unchanged.
> 2026-08-22: The strict HR provider JSON/bounds and fail-closed account-before-validation boundary is ready, raw output is excluded from the accounting type boundary, and the low-evidence report schema edge case is fixed. Final `550ca8b` CI `32552046675` is green: Deno 69/69 and all quality/frontend/security gates passed; live provider/route, staging/production runtime, and `501` are unchanged.
> 2026-08-22: The HR quota reserve/execute/finally-release lifecycle is complete across denial, success, provider failure, and cleanup failure. `8b11515` CI `32552288887` is green: Deno 74/74 and all gates passed; the active route and production `501` are unchanged.
> 2026-08-22: Trusted-system/untrusted-data HR prompt contracts now enforce exact output, injection escaping, bias/privacy guards, and minimized evidence. `d07577f` CI `32552683005` is green: Deno 80/80 and all gates passed; live provider and production `501` are unchanged.
> 2026-08-22: The injectable HR provider-stage pipeline now enforces model/budget/cache policy, metadata-only accounting, strict validation, and deterministic merge behavior. `deadcdc` CI `32553032864` is green: Deno 88/88 and all gates passed; live key/composition-root wiring and `501` remain.
> 2026-08-22: A 16k-bounded sanitized raw-CV in-memory seam and injectable provider-stage orchestration are complete; private text never enters results/logs/persistence and is absent on failed parses. `116c833` CI `32553502762` is green: Deno 92/92 and all gates passed; server composition, live smoke, and `501` remain.
> 2026-08-22: The HR server composition factory binds the server-only key and canonical tenant/user/request context to tenant+request+stage caching and atomic accounting; invalid configuration fails before the provider. `2e4db5c` CI `32553827974` is green: Deno 95/95 and all gates passed; application execution/live smoke and `501` remain.
> 2026-08-22: The HR application boundary now combines role/input prechecks, one request ULID, provider composition, and quota reserve/execute/finally-release with typed HTTP mapping. `eac2a3d` CI `32554187835` is green: Deno 102/102 and all gates passed; the global 30s deadline, live smoke, and `501` remain.
> 2026-08-22: HR application execution now enforces a maximum 30s global deadline and typed `504 TIMEOUT`; background provider accounting and quota cleanup still complete after the deadline. `11ab6af` CI `32554430334` is green: Deno 103/103 and all gates passed; typed provider-unavailable, live smoke, and `501` remain.
> 2026-08-22: Provider/config/accounting failures now map to localized `AI_UNAVAILABLE` and HTTP `503`; backend schema and four-locale frontend copy are synchronized. `f184434` CI `32554684769` is green: Deno 105/105 and all gates passed; live smoke and `501` remain.
> 2026-08-22: A secret-safe transactional rollout helper is ready for Telegram secret + `setWebhook`: exact-target preflight, accidental-rotation denial, temporary env file, pre-commit rollback, subprocess env isolation, strict Telegram result, redaction, and post-commit `getWebhookInfo`/health/401 verification. Final `67381df` CI `32555376998` is green with Deno 111/111 and all gates. No token/secret was read or set; production remains fail-closed `503` pending secure local `TELEGRAM_BOT_TOKEN` access.
> 2026-08-22: `36b9553` is on main and GitHub CI `32546561166` completed green in 1m12s; Netlify was skipped because frontend runtime did not change.

## Current delivery direction

- Design-only G0–G4; legacy Phase 1 Telegram no activation, R-031 retirement Planned.
- Foundation/company management/document binary historical evidence; polishing partial, HR Candidate 501/provider verification pending as recorded.
- Finance A/ERP B, workspaces, decisions and Landing UX 3.0 Planned.

## Last verified technical snapshot

| Check | Status |
|---|---|
| Git | Live GitHub `main` and local `main` are synchronized by this closeout; only three user-owned untracked copies remain |
| Runtime | Node.js `22.18.0`; `.nvmrc` and package engine pin `22.x` |
| Supabase CLI | Official Homebrew tap `v2.112.0`; verified with a fresh local volume |
| Backend | Production Supabase Edge Function `bright-api` v76, `ACTIVE`, `verify_jwt=false`; SHA matches staging v10 |
| Health | `200` |
| Staging Supabase | `piqsyfwrjtormrlenjix`, `ap-southeast-1`, `$0/month`, `ACTIVE_HEALTHY`; 40 migrations, `bright-api` v11 ACTIVE, health `200`, unauthenticated docs/polish `401 TENANT_REQUIRED` |
| Staging Auth/API keys | Netlify preview wildcard + local Vite redirect allow-list; email confirmation ON, 8-digit/1-minute OTP, TOTP ON; Auth settings HTTP `200`, autoconfirm false. Edge uses modern `SB_ANON_KEY`/`SB_SERVICE_ROLE_KEY` overrides; legacy anon/service-role API keys are disabled |
| Type-check | Passed in a clean temporary frontend install |
| Unit tests | Frontend 28/28 files, 127/127 tests; HR backend 101/101, Telegram guard 4/4, and Telegram rollout helper 6/6; targeted Deno 111/111 |
| Deployment environment guard | 14/14 Node tests: 10 isolation-contract checks, 2 Vite `.env` fallback/runtime-precedence regressions, and 2 bundled-endpoint extraction regressions |
| Production build/security check | Build passed with a synthetic non-production ref; CSP was generated from that ref; security checked 10 build/Netlify files |
| Production dependency audit | Raw audit: 0 total vulnerabilities; scoped gate: 0 high/critical with no exceptions |
| Frontend design system | Portfolio-inspired warm/ink/Sher-blue system; landing, public/auth, product core, and admin shell redesign completed locally |
| Visual browser acceptance | Landing Why Us 6/6 inverse text is green. Landing hero TEAM/caption has a 12.73px gap at 2048×1080 with 0 overlap/overflow/console errors. Authenticated Company Dashboard dark mode has title/percentage contrast `16.73:1`, muted text `7.5:1`, success signal `10.66:1`, and 12/12 text nodes inside the panel |
| Delivery platform | Netlify only. The repository has no Vercel config/dependency; the external Vercel project remains, with `gitRepositoryConnected=false` verified |
| Environment isolation | Authoritative Netlify CLI read-back 4/4: `production` -> production Supabase; `deploy-preview`/`branch-deploy`/`dev` -> staging. Optional URL envs are absent; on Personal only browser-public `VITE_*` values use `All` scope |
| Staging security advisor | Errors `0`; known `vector` public-schema warning `1`; server-only RLS/no-policy infos `11` |
| Remote GitHub Actions | Final code commit `67381df` main run `32555376998` succeeded in 53s: Deno 111/111 and all backend/frontend/build/security gates green |
| Netlify preview | No new deploy preview was created because this slice was pushed directly to `main`; Netlify used production context |
| Production frontend | Deploy `6a89065505b5600008dd0385` ready, build `6a89065505b5600008dd0383`, commit `f77dd9a`, 29s, plugin success, 0 secret matches across 87,145 files; `/` and `/dashboard/hr/candidates` `200`, CSP and production-only `index-DipHAHEa.js` green |
| Frontend Supabase key contract | Code and production accept only the modern publishable key; bundle has 1 modern key, 0 JWT-like keys, no legacy env name, and the format guard; Auth settings `200`, Realtime `OPEN`; Netlify legacy frontend env deleted |
| DB/Edge security acceptance | Fresh migration replay 32/32; local pgTAP 21/21; local real Auth-token Edge tests 8/8; staging modern-key remote Edge 8/8, cleanup of two tenants/five Auth users, final fixture 0/0; Realtime tables are SELECT-only and require active membership/tenant |
| Document binary/Storage acceptance | Real PDF/DOCX lifecycle passes 7/7 Deno tests. Production authenticated DOCX/PDF signed downloads are green; direct Storage `400`, cross-tenant export `404`, delete `200`, document/generated/object residue 0/0/0, and final fixture residue 0/0/0/0/0. Smart CDN cached signed-URL deletion invalidation can take up to 60 seconds |
| Migration history | Previous canonical local fresh replay 37/37 and full database pgTAP 45/45 are green. Staging has 39 migrations; the new HR quota remote 22-case pgTAP runner succeeded, with 2/2 private-table RLS+FORCE and RPC grants read back green. Production remains 36/36 and unchanged. The user-owned duplicate migration copy remains unchanged |
| Local Supabase services | The Docker socket did not respond in this session, so fresh local 39-migration replay is BLOCKED. New SQL was verified on staging PostgreSQL 17.6 by dry-run/pgTAP; the previous local baseline remains 37/37 and pgTAP 45/45 green |

## Capability status

| Area | Status | Note |
|---|---|---|
| Auth, multi-tenant, RBAC and core web modules | Done | Main product foundation works |
| Realtime and task notifications | Done | Inbox, Tasks, Notifications, acknowledgement |
| Admin platform | Partial | Core management/monitoring exists; tenant-profile/AI-stats authenticated smoke tests and Company Dashboard dark-contrast visual acceptance were confirmed in a user session |
| Telegram legacy | Partial / retirement planned | Old rollout cancelled; R-031 |
| Resend inbox | Partial | Code exists; receiving/delivery E2E is unverified |
| AI Concierge/RAG and cost tracking | Partial | Foundation exists; polishing request quota is race-safe through PostgreSQL atomic reservation/release, and provider usage is accounted before output validation. Migration rollout, citation UX, billing dashboard, unified endpoint enforcement, and full smoke tests remain |
| AI Document Assistant | Production binary + staged AI polish preview / provider blocked | 15 templates, 4 languages, and real PDF/DOCX/private Storage are live. The polishing frontend is in production and migration plus `bright-api` v11 are in staging; Auth/tenant/document boundaries and cleanup are green, but real-provider smoke returns `503 AI_UNAVAILABLE` because staging lacks `ANTHROPIC_API_KEY`. Production backend/migration rollout is intentionally pending |
| HR Candidate Analysis | Partial / provider blocked | Bounded adapters, local PDF/DOCX plus sanitized raw-CV in-memory seam, request/role, PostgreSQL quota/finally-release, multipart, atomic usage/cost persistence, minimized prompts, injectable Haiku/Sonnet stages, strict output/account-before-validation, server composition, deterministic merge/scoring/report, provider-stage orchestrator, 30s-deadline application execution, typed `AI_UNAVAILABLE`, and the frontend boundary are tested; live smoke and the active route remain; production `501` |
| Billing / Click / Payme and AI Sales Bot | Planned | Phase 3 |

## Immediate order

1. Owner review of docs PR / G0.
2. G1 read-only permissions/KPI inventory, security test design; then G2/G3/G4.
3. Legacy provider/HR/email work deferred in PLAN; no coding/deployment/Telegram activation without approval.

[PLAN](PLAN.md).

