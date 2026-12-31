# FA-01 — Finance A scope and accounting policy review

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

> 2026-12-30 · FA-05 local v0.6: Owner approved AB-D05…08 and authorized local accounts/UZS opening implementation, tests and docs; no push/deploy. Baseline main@ae77c35; previously4/8 decisions approved and only estimator deployed. AB-D01…08 policy now owner-approved8/8 with local coding authorization. This does not close all20 FA-01 decisions or approve actual pilot dates/evidence/reviewer/real-data go-live. R-026 **Partial — local accounts/UZS openings; deployed read-only estimator**. Exact next action: owner reviews local Accounts and independent two-person approval. Actual pilot cutover/source/checker/professional review, linked correction/reversal, backup/restore and fresh full replay remain real-data gates. Foreign historical FX/rounding, import/simulator/transactions/ledger/payroll separately scoped. Recorded production46 migrations/bright-api81 unchanged and not reverified here. Local only until separate push/deploy instruction. [Contract](FINANCE_A_ACCOUNTS_OPENING.md).

> Current v0.13 / 2026-12-30: Live CBU/Finance UI deployed: bright-api81, PR19; backend285/frontend251; production46 role/Auth/browser +14 artifact +16 visual checks PASS. Read-only estimator; posting/import/ledger pending. R-026 **Partial — deployed read-only estimator**. Full Finance A remains incomplete. Bank import, simulator, ledger/posting, real financial record storage, historical recognition, rounding and closing require separately approved scope. Visible-result reauthorization after15s is not instant push revocation. Exact next action: owner reviews production Finance; define acceptance and policy/audit/permission contracts for accounts/writes/approval. No further approval needed for this release; future write scope needs approval. [STATUS](STATUS.md). Owner-authorized production release supersedes earlier local-only publication restrictions for this estimator release; earlier policy entries remain historical.

> Historical v0.12 / 2026-12-30: Finance UI accepts decimal amount/five currencies, displays exact UZS estimate and source/rate/nominal/effective/as-of/fetched timestamps; UZS needs no CBU call. UZ/EN/RU/JA/mobile/light/dark and explicit estimate disclosure. Keyed token/user/tenant/role reset, input/hidden/offline clearing, abort/generation isolation. Visible results clear and reauthorize/recalculate after15s, client timeout12s; errors never become zero. This is not immediate push revocation. Independent local SQL cleanup: finance-ui Auth users/tenants/memberships/documents/tasks/notifications/Realtime hints all0; immutable metadata audit retained. Original15 owner paths hash-preserved. No remote DB/Auth/env/secrets changes. Bank import/simulator/ledger/posting/historical recognition/rounding/closing and real financial record persistence remain outside scope. R-026 Partial — local integrated estimator. Next: owner local Finance review, then acceptance contract for separately scoped accounts/writes/approval. Publication needs separate authorization. Earlier no-wiring/no-code records are historical for this authorized local estimator scope.


> Current v0.5 / 2026-12-30: Owner approved planning the estimator first and deferring the simulator. This approves delivery order, not implementation or a Google/CBU provider. UZS base/accounting/report, original currencies and UZS/USD/EUR/JPY/RUB remain approved. D-02 FX source/date/review pending;18 Open +2 Partial/0 closed. Earlier delivery-order statements are historical; this update supersedes them.


> Current update v0.4 / 2026-12-30: Owner approved retaining original-currency operations with UZS base/accounting and consolidated reports. UZS/USD/EUR/JPY/RUB retained. FX source/rate/date/revaluation/rounding pending; D-02 partial,18 Open +2 Partial/0 closed. Google-rate estimator and what-if simulator recorded as proposals, not implementation/provider approval. Proposed estimates show source/as_of/stale; scenarios never mutate posted records or approved reports. Google accuracy and usage restrictions require commercial rights/API/currency-coverage review. Earlier v0.3 base/report-pending statements below are historical; this update supersedes them.


2026-12-30 · FA-01 v0.12 · **Draft — awaiting owner/accountant review and approval**. This is a localized review summary; the [Uzbek canonical document](../FINANCE_A_POLICY.md) contains the full policy, decision register and acceptance scenarios. 14 decisions remain Open; D-01…D-05 are Partially approved, D-06 Deferred,0 fully closed. D-01 selects Uzbekistan/service-sector MChJ; framework/reviewer remain pending. D-02 selects UZS, USD, EUR, JPY and RUB; base/report currencies and FX rules remain undecided. Existing accepted target boundaries remain in force. Writing this document is authorized; implementation, real import, configuration/secret changes, push and deployment are not.

## Scope

Finance A covers tenant cash/bank accounts and approved opening balances; income/expense/transfers/refunds; counterparties, categories/departments and private evidence; invoices, AR/AP, partial settlements/credit/refund/aging; independent approval, idempotent posting, reversal/correction and period locks; reconciliation and a selected accounting connector; budget–actual/forecast; permission-scoped reports and four-language responsive UX. Accounts plus controlled transactions may be an early partial slice; manual/CSV alone does not complete R-026 or replace connector acceptance.

ERP B general ledger/chart of accounts/trial balance/statutory statements, payroll/payslips, country tax calculation/filing, actual bank funds movement and autonomous AI payments are outside this scope. Existing HR salary data is not automatically imported. SaaS subscriptions/payments do not establish tenant revenue. Current stack and JIT scope do not change. R-026 remains Planned; financial reporting sources are not implemented by this document.

## Policy contract

One authoritative source per fact and explicit import origin; no duplicate economic effect. Currency-aware fixed precision, no binary float; scale/rounding/FX remain undecided. Cash receipt differs from revenue; loan/capital/transfer are not automatically sales revenue. Separate effective/recognition/provider/recorded dates and cutoff. Balance uses opening plus posted inflows minus outflows; bank balance is reconciliation evidence, not another receipt. Approval is version-bound and independent where required, and does not prove bank settlement. Posting/balance effect/verified actor/audit must be atomic; transfers cannot half-post, replay cannot double-post. Posted records require linked corrections/reversals; closed periods and approved snapshots cannot silently change. AR/AP obligations, allocations and cash are separate. Reports expose source/basis/currency/period/version/as_of/completeness/last_sync; zero/missing/stale/estimate/verified differ. ACL applies to attachments/exports; no broad confidential Realtime payload or permanent platform finance access. AI only drafts within actor scope. Retention and finance support/JIT need explicit decisions; no historical purge authorization.

## Decisions — 18 Open, 2 Partially approved

| ID | Decision required | Reviewer / approver | Status |
|---|---|---|---|
| FA01-D-01 | Uzbekistan; first pilot is one service-sector MChJ. Accounting framework and professional reviewer remain Open | Owner + accountant | Partially approved |
| FA01-D-02 | Selected currencies: UZS, USD, EUR, JPY (Japanese yen), RUB (Russian ruble); base/report, account mapping, FX source/time/conversion still pending | Owner + accountant | Partially approved |
| FA01-D-03 | Accrual + separate cash-flow: owner approved; detailed recognition/classification/accountant review pending | Accountant + owner | Partially approved |
| FA01-D-04 | Calendar year Jan1–Dec31; monthly periods; Asia/Tashkent owner-approved; cutoff/recognition/late-import review pending | Accountant + owner | Partially approved |
| FA01-D-05 | Platform primary financial register; bank statements reconciliation evidence: owner-approved. Object mapping/sync/conflict reviewer pending | Owner + accountant | Partially approved |
| FA01-D-06 | Bank/provider/import integration deferred by owner; no format/provider selected | Owner + accountant; technical feasibility | Deferred |
| FA01-D-07 | Opening cutover/date/evidence, historical import overlap and difference handling | Accountant + owner | Open |
| FA01-D-08 | Accounts/categories/cost centers/departments, counterparty/evidence minimum and tax/fee classification boundary | Accountant + owner | Open |
| FA01-D-09 | Currency scale, rounding stage, FX precision and residual differences | Accountant; technical review | Open |
| FA01-D-10 | Prepare/approve/post/close/reopen/export authority, limits, delegation and independent checker for small teams | Owner + accountant | Open |
| FA01-D-11 | Fresh MFA actions, session/revoke/recovery and alignment with existing G1 rules | Owner + security; accountant review | Open |
| FA01-D-12 | Close/reopen/backdate/adjustment/reversal authority, evidence and period effects | Accountant + owner | Open |
| FA01-D-13 | AR/AP due dates, aging buckets/as-of, partial/overpayment, credits/refunds and currencies | Accountant + owner | Open |
| FA01-D-14 | Budget ownership/dimensions and actual basis/FX/period; forecast assumptions/version/uncertainty | Owner + accountant | Open |
| FA01-D-15 | Cash/revenue/cost/gross/operating/net definitions; snapshot/correction and export status | Accountant + owner | Open |
| FA01-D-16 | Field/attachment/export privacy, department scope, residency/storage requirements and professional review | Owner + accountant; relevant specialist | Open |
| FA01-D-17 | Audit/evidence retention and basis, deletion/legal hold exceptions, read/export rights and actor/outcome contract | Owner + accountant + security/relevant specialist | Open |
| FA01-D-18 | Whether finance support JIT is needed; resource/field/read scope, independent approver, TTL and emergency review | Owner + security; accountant review | Open |
| FA01-D-19 | Import dedup scope, reconciliation matching/tolerance, ambiguity review/replay/error handling | Accountant + owner; technical review | Open |
| FA01-D-20 | Pilot scope/dataset/expected totals, data owner, restore evidence, sign-off and separate go-live gate | Owner + accountant; engineering/security evidence | Open |

## D-01 owner record / v0.2 history

Owner record FA01-D-01/owner-01,2026-12-30, draft v0.2: explicit chat approval selects Uzbekistan and a service-sector MChJ, one legal entity for the first pilot. It does not select a named company, accounting framework, professional reviewer, tax regime, currency, recognition basis or cutover date. Rationale: a bounded first pilot with accountant-verifiable examples. v0.1 had20 Open decisions; v0.2 records only this partial owner choice. D-01 is not fully closed and implementation/go-live remains unauthorized. D-02 options for review: A UZS-only base/account/report; B UZS base/report plus explicitly needed foreign-currency accounts; C broad multi-currency. A is a proposal only if no real foreign-currency operations exist. No currency/FX source/time/conversion/rounding approval is recorded; UZS-only FX N/A also needs recording.

## D-02 owner record / v0.3

Record FA01-D-02/owner-01,2026-12-30, draft v0.3: owner selected UZS/USD/EUR/JPY/RUB; JPY/RUB normalize the supplied yen/ruble names. This approves the supported-currency list and multi-currency requirement, not evidence of actual accounts/transactions. Base/accounting and consolidated-report currencies, account mapping, FX source/rate type/date/conversion/revaluation and D-09 precision/rounding remain pending. Proposal only: UZS base/report, preserving original foreign amounts and separately evidenced UZS equivalents; never sum currencies without a rate. Ask owner to confirm UZS base/report next, then FX/accountant review. D-02 remains partial,0 fully closed; no implementation/import/push/deploy authorization.

## Sign-off

Each D-ID needs a chosen answer, rationale/alternatives, scope, effective date/version, dependency/fixture IDs and dated approval references from the owner and relevant accountant/reviewer. Only the owner country/entity-type choice is recorded below; company identity, framework and professional approval references remain unset. N/A needs reason and approval. Silence or a recommendation is not approval. FA-01 drafting is ready for review; the policy gate remains open until all20 decisions are resolved with applicable approval. Scope/policy sign-off is not coding or deploy authorization. Later policy changes are versioned and do not rewrite posted history.

## Acceptance scenarios

Planned accountant-validated synthetic scenarios FA01-T-01…T-10 cover: internal transfers; loan/capital receipts; invoice/partial payment/credit/refund; duplicate origins; opening/import overlap; FX/rounding or explicit unsupported currency; late import/close/reversal; concurrent posting/retry/audit outage; self-approval/foreign tenant/revoked role/platform denial; missing/stale/zero/forecast distinction. Amounts/dates/currencies/expected totals await policy decisions. No tests or numerical accounting results are claimed executed.

## Handoff

Next: confirm D-02 base/report currencies and FX rules; retain D-01 framework/reviewer as unresolved, then review D-03…D-20. Handoff to separately scoped FA-02 permission/maker-checker design, then FA-03 model/API and FA-04 atomic posting/audit; FA-05…FA-12 cover accounts, transactions, AR/AP, reconciliation/connector, budgets/periods, reports, role UX and acceptance/rollout. UI/tests accompany each implementation slice. Relevant G1 recovery/retention/actor-audit gaps remain dependencies. Documentation/link/ID/synchronization checks only; no application build/tests, remote verification, code/schema/config changes, push or deploy.

[STATUS](STATUS.md) · [PLAN](PLAN.md) · [REQUIREMENTS](REQUIREMENTS.md) · [ADR-003](../adr/ADR-003-finance-erp.md)

## D-02 owner-02 / v0.4

Owner approved retaining original-currency operations with UZS base/accounting and consolidated reports. UZS/USD/EUR/JPY/RUB retained. FX source/rate/date/revaluation/rounding pending; D-02 partial,18 Open +2 Partial/0 closed. Google-rate estimator and what-if simulator recorded as proposals, not implementation/provider approval. Proposed estimates show source/as_of/stale; scenarios never mutate posted records or approved reports. Google accuracy and usage restrictions require commercial rights/API/currency-coverage review.

Source review: [Google Finance disclaimer](https://www.google.com/googlefinance/disclaimer/), [GOOGLEFINANCE usage restrictions](https://support.google.com/docs/answer/3093281?hl=en). No rates fetched or stored; no integration implemented.

## D-02 owner-03 / v0.5

Owner approved planning the estimator first and deferring the simulator. This approves delivery order, not implementation or a Google/CBU provider. UZS base/accounting/report, original currencies and UZS/USD/EUR/JPY/RUB remain approved. D-02 FX source/date/review pending;18 Open +2 Partial/0 closed.

Review proposal: official CBU API; accountant-approved effective operation/recognition date rate for booked UZS, latest published effective rate for estimator. Preserve rate date, nominal, source and fetched_at separately. Missing data is unavailable/stale; no false real-time or silent Google fallback. Actual bank conversion/fees are separate evidence. These provider/date options remain unapproved.

Reference: [CBU official API documentation](https://cbu.uz/uz/arkhiv-kursov-valyut/veb-masteram/). Documentation reviewed; no rate feed integration, historical accounting validation or currency-coverage acceptance executed.

## D-02 owner-04 / v0.6

Owner explicitly selected CBU for accounting and estimator rates. UZS base/accounting/report, UZS/USD/EUR/JPY/RUB and estimator-first/simulator-later retained. Provider choice approved; effective-date/timezone, missing-day/outage, rate type, revaluation and D-09 rounding pending. D-02 partial,18 Open +2 Partial/0 closed; R-026 Planned. Google not selected, no automatic fallback.

Next: date policy review. Proposal: effective operation/recognition-date CBU rate for accounting subject to accountant review; latest published currently effective rate for estimator, never future-effective rates early. Requested date, CBU Date, fetched_at and Nominal separate. Carry prior rate only when demonstrably effective; distinguish normal non-publication from outage. Unverified historical rate blocks posting; estimator stale/unavailable. These date/failure choices are not approved.

[CBU effective Date and Nominal reference](https://cbu.uz/uz/arkhiv-kursov-valyut/veb-masteram/). Documentation review only; no rates imported, no API integration or accounting-rule certification.

## D-02 owner-05 / v0.7

Owner approved: booked UZS uses the CBU rate effective on the applicable accounting date; estimator uses the latest published currently effective rate; non-publication days use a prior rate only with confirmed applicability; unverified historical rates block posting, estimator stale/unavailable. Posted values never silently follow current rates. CBU Date/requested date/fetched_at/nominal are separate.

Per-operation recognition-date mapping still requires accountant review; timezone/calendar D-04, revaluation and D-09 precision/rounding remain pending. D-02 stays partial:18 Open +2 Partial/0 closed; D-01 framework/reviewer pending, R-026 Planned. Next D-03 cash versus accrual. Proposal: accrual income/expense plus separate cash-flow view, not two competing accounting bases and not approved yet.

Approval reference: owner explicit current-chat confirmation of the proposed rate-date policy, recorded2026-12-30. This is policy scope approval, not code/import/deploy authorization.

## D-03 owner-01 / v0.8

Owner explicitly approved accrual accounting with a separate cash-flow view. One recognition basis and a separate cash-movement report, not a switch between cash/accrual to change profit. Income earned/expenses incurred are attributed to their recognition period; cash receipts/payments and receivables/payables remain separate.

D-03 Partially approved: advance/fee/refund/loan/capital classification, service recognition evidence/date and gross/operating/net definitions await accountant review. D-01/D-02 follow-ups retained;17 Open +3 Partial/0 closed; R-026 Planned. D-04 proposal only: Jan1–Dec31 calendar year, monthly periods, quarterly/annual aggregates, Asia/Tashkent; inclusive start/exclusive next-month00:00 end. UTC system timestamps and local accounting dates separate. Late imports never silently alter closed periods; close/reopen D-12.

Approval: explicit current-chat owner confirmation, recorded2026-12-30. No accounting framework, statutory compliance, detailed tax rule, implementation or publication approval inferred.

## D-04 owner-01 / v0.9

Owner selected Jan1–Dec31 calendar year, calendar-month accounting periods and Asia/Tashkent. Approval covers period/timezone scope, not statutory framework or detailed recognition/late-import rules.

D-04 partially approved: effective/recognition/cutoff mapping, late imports and close/reopen authority await accountant review/D-12. Exclusive next-month00:00 boundary and UTC system timestamp/local accounting-date separation remain detailed-design proposals.16 Open +4 Partial/0 closed; R-026 Planned. Next D-05: authority per account/transaction/invoice/settlement/balance, sync direction and conflict reviewer. Platform register, bank evidence and external accounting must not repost the same event.

Approval reference: owner explicit current-chat selection, recorded2026-12-30. No implementation, import, push or deploy authorization.

## D-05 owner-01 / v0.10

Owner approved our platform as the primary financial register, reconciled against bank statements. Approved platform records are register authority; statements evidence actual bank movement and reconciliation. Statements never silently replace the register or cause duplicate posting.

D-05 partial: per-object/field mapping, import/sync direction, opening balances, settlement links and conflict reviewer authority remain pending. Difference-review queue/no silent overwrite is a design proposal; no individual approver assigned.15 Open +5 Partial/0 closed; R-026 Planned. Next D-06: first bank/provider, real statement format and minimal read-only import. Proposal: CSV/XLSX upload for pilot reconciliation if supported by the bank; bank API/accounting connector separately scoped later. No format/provider approval or completed R-026 integration acceptance inferred.

Approval reference: explicit owner current-chat instruction, recorded2026-12-30. Scope/policy choice only; no code/import/commit/push/deploy authorization.

## Local development batch / v0.11

Owner requested development from D-01…D-05 choices, deferring D-06 bank/import complexity. Local foundation coding is authorized; prior no-code notes are historical for this bounded scope. Closing all20 decisions is not a prerequisite for this isolated module; actual posting/real-data/go-live remain gated by relevant unresolved decisions. D-06 Deferred, D-01…D-05 Partial;14 Open+5 Partial+1 Deferred/0 closed. Bank reconciliation target is retained.

VERIFIED implementation: services/finance/foundation.ts provides frozen approved pilot settings, supported-currency and decimal-string validation, and exact BigInt amount×rate/nominal estimates with source/effective-date/fetched_at/nominal provenance and estimated status.128-character transport bound is not a rounding policy. Non-terminating results require ROUNDING_POLICY_REQUIRED. Floats/scientific notation, unsupported currency, missing/mismatched source, future rates and invalid dates/rates/nominals fail. Prior rates need explicit caller applicability; that flag is not authorization or live CBU verification.

Boundary: no HTTP/DB/Auth/Storage/Realtime/frontend wiring or CBU feed call; pure estimator uses supplied synthetic/validated evidence only. Static pilot settings do not grant rights or configure all tenants. No posting/snapshots/revenue. Live estimator/UI/tenant API/CBU adapter remain next work. R-026 Partial — local domain foundation, not financial product acceptance. Recognition/rounding/applicability/freshness/privileged audit contracts remain required.

Next: define read-only estimator tenant/API permissions and CBU adapter applicability/freshness/error contract, then wire Finance UI. Bank import, simulator, posting and real financial data require separate scope. No push/deploy authorization.

VERIFIED local Deno2.1.14: targeted finance12/12; full CI backend list263/263; lint/fmt2 files PASS; full server/index.ts + bright-api/index.ts + finance typecheck0. CI workflow now includes finance tests/quality paths. No new remote CI/build/deploy/browser/DB/CBU acceptance; frontend unchanged. Synthetic rates only, not market quotations. Evidence: /tmp/ai-concierge-finance-foundation-20261230/{tests-final,backend-tests,lint-final,fmt-final,types-final}.log. Initial fetch-time review added impossible-date and millisecond regression coverage before final263/263.

## Local integrated estimator / v0.12

Owner authorized live CBU integration, local Finance UI, tenant/role checks, tests and docs; no push/deploy. Baseline main@0ed7441 and prior FA-01/domain work preserved. Previously only the pure domain foundation existed.

POST /finance/estimate verifies native Auth subject/session, native_session_active, active DB tenant/membership and platform exclusion. Allowed: leader/company_admin/accounting/accountant; HR/employee/department_head/manager/platform/unknown denied. Tenant header is membership-checked; identity/role/rate/date never come from body. Strict amount/currency body1024 bytes/3s, no-store and fail-closed metadata audit using server trace, without amounts/body. Auth/session/tenant/role are rechecked after provider fetch. ACCOUNTANT alias gains finance only; no other grants, RLS or migrations.

CBU adapter uses fixed HTTPS host/currency/date, redirect:error,8s fetch/body deadline,32KiB response limit and JSON/currency/rate/nominal/effective-date validation. Server date is Asia/Tashkent. A date-specific provider response establishes prior effective-rate applicability; future rates fail. No historical accounting/revaluation certification. Public evidence cache60s/max8 entries, never private amounts/tenants/results; no failed-rate or Google fallback. Latest means observed within that60s bound, with fetched_at and effective date separate.

Finance UI accepts decimal amount/five currencies, displays exact UZS estimate and source/rate/nominal/effective/as-of/fetched timestamps; UZS needs no CBU call. UZ/EN/RU/JA/mobile/light/dark and explicit estimate disclosure. Keyed token/user/tenant/role reset, input/hidden/offline clearing, abort/generation isolation. Visible results clear and reauthorize/recalculate after15s, client timeout12s; errors never become zero. This is not immediate push revocation.

VERIFIED local: backend285/285 (263 prior +6 CBU +16 HTTP), frontend42 files/251/251 (29 new), full backend/frontend typecheck0, backend lint/fmt6 files PASS. Vite6.4.3 build PASS index-DQpWZKqc.js/index-gPo5NzZX.css; security12 files PASS, deploy-env14/14, production audit0 high/critical. Real isolated local Auth/Edge/PostgreSQL/Chromium and public CBU:39 native checks across7 identities,6/6 platform checks across2 roles; relevant45 checks cover9 roles. Leader all5 currencies, foreign tenant denials, real role revocation403/15s output clearing; unit audit/session boundaries. Separate5 locale/theme/mobile variants16/16 PASS, runtime errors0/overflow0, final dark input screenshot reviewed. No production smoke.

Independent local SQL cleanup: finance-ui Auth users/tenants/memberships/documents/tasks/notifications/Realtime hints all0; immutable metadata audit retained. Original15 owner paths hash-preserved. No remote DB/Auth/env/secrets changes. Bank import/simulator/ledger/posting/historical recognition/rounding/closing and real financial record persistence remain outside scope. R-026 Partial — local integrated estimator. Next: owner local Finance review, then acceptance contract for separately scoped accounts/writes/approval. Publication needs separate authorization.
