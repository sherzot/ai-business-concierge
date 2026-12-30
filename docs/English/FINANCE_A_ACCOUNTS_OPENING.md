# Finance A — accounts and opening balances

> 2026-12-30 · Release outcome: GitHub CI52763450798 SUCCESS: backend285/285, frontend42 files/251/251, full backend/frontend typecheck, focused PGlite75/75, deploy-env14/14, build/security and production dependency audit PASS. Netlify production attempt6b350bfd4d5cc9d94a19c9fd for2ccba47 state=error: “Canceled build due to no content change”, published_at=null. No new artifact published; this is not a successful application deployment. Previous production6b3503b2c9e9b9a8faf17266 (775c0c7)/bright-api81 retained. No unnecessary forced rebuild/backend redeploy. [STATUS](STATUS.md).

> 2026-12-30 · AB-D04 owner-01 / v0.5: Owner approved AB-D04: accounting/accountant prepares and submits account/opening; a different active leader/company_admin reviews and approves. Makers cannot self-approve via multiple roles/sessions. A leader preparing a draft needs another authorized checker. Errors return with a reason; maker edits/resubmits, revised version requires approval. Applies regardless of amount. No independent checker means submitted/no activation. AB-D01…04 owner-approved, AB-D05…08 open:4 approved policies+4 open. Actual cutover/source/professional review and other gates remain. Owner requested deployment. The existing25-file docs-only FA-05 plan/decision release proceeds GitHub → CI → Netlify production. Accounts/openings are not implemented; publication does not claim they are deployed or authorize new coding/SQL/real opening activation. Backend/schema/env/secrets unchanged. Release result PENDING; next entry records evidence.

> 2026-12-30 · AB-D03 owner-01 / v0.4: Owner approved AB-D03: UZS/USD/EUR/RUB monetary amounts allow at most2 fractional digits, JPY none; integer part at most12 digits. Maximum999999999999.99 for UZS/USD/EUR/RUB,999999999999 for JPY. Reject excess fractional digits, no automatic rounding. Opening zero or positive; negative opening/overdraft deferred. Applies to stored account/opening monetary amounts, not CBU rate precision; technical maximum is not a spending-approval limit. AB-D01…03 owner-approved, AB-D04…08 open:3 approved policies+5 open. Actual cutover/source/accountant review, FX rounding/revaluation and remaining FA01-D-09 details pending; no schema/implementation authorized.

> 2026-12-30 · AB-D02 owner-01 / v0.3: Owner approved one company/tenant cutover date: opening is the balance immediately before start-of-day Asia/Tashkent; subsequent operations are counted separately from that start. Month-start is preferred; the actual date will be agreed later with the pilot company and accountant. The January1 example is not a selected date. Source evidence/accountant review remain pending; FA01-D-07 is not fully closed. AB-D01 and AB-D02 policy owner-approved, AB-D03…08 open:2 approved policies+6 open. No coding/real activation/push/deploy authorization.

> 2026-12-30 · AB-D01 owner-01 / v0.2: Owner explicitly approved accounts in UZS/USD/EUR/JPY/RUB, one currency per account and UZS activation first. Foreign accounts may be prepared as drafts; opening activation waits for historical CBU/rounding and other relevant gates. AB-D01 owner-approved, AB-D02…08 open:1 approved+7 open. FA-01’s20 decisions are not closed; no new coding/real-data/push/deploy authorization. R-026 Partial — deployed read-only estimator unchanged.

2026-12-30 · FA-05 plan v0.5 · **Proposal; implementation not approved**. Owner requested planning only: local documentation, no code/SQL/config, push or deploy. New defaults below require approval. [Canonical Uzbek plan](../FINANCE_A_ACCOUNTS_OPENING.md), [policy](FINANCE_A_POLICY.md), [status](STATUS.md), [audit](../AUDIT_KPI_CONTRACT.md), [ADR-002](../adr/ADR-002-privileged-access.md), [ADR-003](../adr/ADR-003-finance-erp.md).

## 1. Verified baseline and gaps

Local `main@4ce28f6`: `foundation.ts` provides five currencies and exact decimal estimation; `routes/finance.ts` only serves POST /finance/estimate; FinancePage is an estimator. Migration review found no finance accounts/openings tables. Missing: persistence/constraints, action permissions, approved precision/cutover/evidence, independent checker, transactional actor/audit/idempotency, account/review UI and real database acceptance. Existing appendAudit is a separate insert and does not make a financial write atomic. Existing MFA helper checks AAL2 and recent300s TOTP; finance write policy is still proposed.

Last recorded production: PR19/bright-api81,46 role/browser +14 artifact +16 visual checks. No new runtime verification in this planning batch. R-026 remains **Partial — deployed read-only estimator**. SaaS payments/subscriptions, HR salary and company bank profile are not account registers or opening evidence.

## 2. Smallest delivery slice

Propose cash/bank account cards, one initial opening, independent review and atomic activation. An account is a cash/bank asset, not an ERP chart-of-accounts entry. One immutable currency/account; drafts in UZS/USD/EUR/JPY/RUB, initial activation UZS first. Foreign activation waits for approved historical FX/rounding.

Card: tenant, unique code/name, cash/bank type, currency, state, creator/version; safe bank alias/last4 only. Opening: account, cutover date, original decimal amount, controlled source type/reference, short private note, policy/version, makers/checker. Full bank details/credentials, uploads/exports/connectors excluded; evidence files would need separate Storage/ACL/retention scope. Explicit approved zero differs from missing opening. Recommend nonnegative pilot amounts; overdraft needs separate policy.

Display “approved opening balance as of cutover”, never current bank balance/revenue/cash-flow/profit. No transaction module in this slice; overall finance KPIs remain unavailable. No unsupported currency totals. Latest estimator cannot replace historical stored valuation. Future foreign snapshot must retain requested/effective date, CBU/rate/nominal/fetched_at and calculation/policy version; no provider calls inside DB locks. One initial effect/account; posted amount/currency/date immutable. On error, block further account use until approved linked correction/reversal; archive/recreate must not duplicate openings. Archive preserves history and does not imply funds withdrawal or period closing.

## 3. Eight decisions — four policies approved, four open

Source-account identity is an owner-controlled stable noncredential `source_account_ref`, unique within tenant/type/reference/currency including archived rows. Last4/name are display only. Checker verifies mapping; a new code cannot justify duplicate opening for the same real account. This is not an external bank verification claim.

| ID | Recommendation / approval and blocker |
|---|---|
| AB-D01 | **Owner approved:** accounts in UZS/USD/EUR/JPY/RUB, one currency per account; activate UZS accounts first. | Explicit owner confirmation in current chat, 2026-12-30. Scope choice only, no coding/real activation authorization; remaining gates open. |
| AB-D02 | **Owner approved date policy:** one tenant cutover date, balance immediately before start-of-day Asia/Tashkent, operations from that start; month-start preferred. | Explicit current-chat approval, 2026-12-30. Actual date later with pilot company/accountant; evidence/review pending. No real activation or FA01-D-07 closure. |
| AB-D03 | **Owner approved:** UZS/USD/EUR/RUB at most2 fractional digits, JPY none;12 integer digits. Max999999999999.99 (JPY999999999999); reject excess fraction, no automatic rounding; opening≥0. | Explicit current-chat approval,2026-12-30. CBU rate precision separate; technical bound, not approval limit. DB representation/implementation and FX rounding/FA01-D-09 professional review pending. |
| AB-D04 | **Owner approved:** accounting/accountant prepares, different active leader/company_admin approves; no self/multi-role bypass. Leader maker needs another checker. Reject with reason, edit/resubmit/reapprove; applies at any amount. | Explicit chat approval,2026-12-30. No checker: submitted/no activation. Named checker selected for pilot; MFA AB-D05 separate. |
| AB-D05 | Approval/activation/archive require verified AAL2 and last300s TOTP; read/draft active session. Owner/security D-11 approval pending. |
| AB-D06 | Verified manual reference/private note, uploads/export later; four native finance roles tenant-wide read. Owner/accountant D-16/D-17; evidence minimum/ACL/real-data retention review required, no invented retention period. |
| AB-D07 | Posted opening immutable, drafts cancel/archive; linked correction separately approved. Owner/accountant D-12; safe recovery required before real-data activation. |
| AB-D08 | Foreign opening uses historical CBU snapshot, not latest estimator. Owner/accountant D-02/D-09; separate FX sub-batch, D-06 bank/import remains deferred. |

AB-D01…04 policy **owner-approved**; AB-D05…08 remain **4 open proposals**. AB-D02 actual date/source/accountant review and relevant real-data gates remain pending. FA-01 gates remain pending. FA-01’s20 decision statuses unchanged. Do not require unrelated20 decisions for every local slice: relevant blockers plus separate coding authorization permit synthetic local work. Real activation requires cutover/precision/checker/MFA/evidence/integrity/audit/recovery gates; foreign activation also AB-D08. Production publication needs separate authorization.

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
