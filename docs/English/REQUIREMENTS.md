# AI Business Concierge – Requirements

## 2027-01-02 JST — FA-10 — financial reports and KPIs in production

Owner-authorized push/deploy/smoke completed. PR29 source f64effb16c85fc26624d3318e496e222ba42ce03 → first main0be9c467e89f9216d484b9e5c8e1768e0ed8776c; PR30 source b7f3ec7fe62d06e777e3f39248a8a12f5413717d → final application mainf20ea1301821f999040ec441b292fca6fbcd125e. Production54 migrations; bright-api89 ACTIVE, verify_jwt=false with verified app Auth, source SHA256 ef5141cd7e754ea2565f288e4c192d4007714cf6b34e02a4ef0ae75c07e5b29b. Netlify6b38ad2518de1ffa85c37b90 production ready/published2027-01-02T07:54:46.108Z,31s; commitf20ea1301821f999040ec441b292fca6fbcd125e.

Initial production browser smoke found duplicate /v1 in the report client, causing404 despite passing API/public checks. The browser failure was not reported as pass. PR30 changes only the frontend relative base to /finance/reports and adds generate/page/download URL regression coverage. Targeted19/typecheck0; PR30 and final main CI SUCCESS: frontend338/backend targeted372/PGlite75+51+45+68+45+56+50/deploy-env14/seedguards2/build/security12/audit0high-critical. Earlier local full backend384/3ignored, fresh54/16pgTAP519/ACL-preserving restore519/Auth36 retained separately. No DB/backend redeploy for the hotfix.

Final production real Auth/MFA/Edge/Chromium36/36 PASS: native4 own-tenant reads, AAL1 export deny, accounting fresh-MFA export/download, foreign tenant/actor/employee deny, source mutation stale409, exact1500000.03 UI/CSV,7 reports, invalid scope deny and current membership revocation denying existing runs/downloads.8 UZ/EN/RU/JA desktop/mobile views verified names/no UUID/runtime/overflow and actual UI CSV download; no HTTP/Auth/API interception. Public/artifact24/24 verifies health200/anonymous401, production-only endpoints/CSP/HSTS, no secret/JWT and report/MFA/source/CSS artifacts. Per run5 synthetic Auth/memberships removed,2 tenants blocked, immutable history retained; failed runs are not added. Postflight users0/membership0/active smoke tenants0. Existing6 demo accounts code/status/version unchanged, DEMO_2active/v10 retained. No real-company/owner financial action, bank execution or automatic demo seed.

Only migration20270101120000:2 private forced-RLS tables; service-only RPCtrue/browserfalse/direct service readfalse. Protected schema/data/backend88 source backups0600 under0700; existing collation/circularFK warnings and3 advisor WARN unchanged, expected deny-all INFO55→57. Preview uses existing staging project, so a production-only preview CSP assertion was inapplicable; actual production24 passed. Netlify Pages changed NEUTRAL is informational; required gates passed. No provider/env/Auth-policy/dependency/Telegram changes.16 owner artifacts hash-unchanged and excluded; no files/branches removed.

R-026 partial: FA-10 deployed. Real Xalq/source/privacy-retention/professional/cutover, physical report retention/purge governance, accrual P&L/tax/FX/ERP B and FA-11/12 remain open. Five-minute expiry is not physical deletion; real-bank close blocker preserved. Next: owner production Finance reports/dashboard review; scoped FA-11 or real-source acceptance separately authorized. [PR29](https://github.com/sherzot/ai-business-concierge/pull/29), [PR30](https://github.com/sherzot/ai-business-concierge/pull/30), [final main CI](https://github.com/sherzot/ai-business-concierge/actions/runs/53268820681), [production deploy](https://app.netlify.com/projects/ai-business-concierge1/deploys/6b38ad2518de1ffa85c37b90). Evidence /tmp/ai-concierge-fa10-release/: production/local-proof.json,8 screenshots/browser-export.csv, artifact-proof.json, CI logs, protected backups, CHECKPOINT.md.

## 2027-01-02 JST — FA-10 — RP-D01…08 approved; financial reports and KPIs local

The owner approved all eight RP decisions and local implementation/tests/docs. Previously planning only. Finance → Reports and KPIs now provides monthly UZS balances, signed external cash/internal transfers/reversals, AR/AP aging and eligible unallocated payments, reviewed operating payment budget actuals, bank differences/coverage, approved close history and a current approval queue. Native4 own-tenant access is rechecked on every read/export/download; no automatic platform/JIT/department/HR/AI grant. Accrual policy and unavailable generic revenue/profit/health remain unchanged; cash is not profit and CBU estimates are not posted facts.

Additive local migration20270101120000,54 total: private forced-RLS immutable report runs/events, service-only finance_reports_command; coherent trusted finance-lock SQL aggregation and exact decimal strings. Actor/scope/source-bound five-minute runs, whole-filter totals/50-row pages, unchanged-run reuse, stale409/expiry/current ACL and atomic fail-closed audit. CSV≤10000rows/5MiB with fresh verified Auth/DB MFA≤300s, actor-bound authenticated download and formula-text protection; accountant export adds no approval rights. Expiry denies access but does not physically delete retained technical runs; retention/purge remains a governance gate.

Live current knowledge and approved historical snapshots are separate; SQL extracts legacy numeric JSON exactly, missing captured fields remain null/unavailable without live substitution or historical rewrites. Reopened/expired periods are unfinished. Budget trends require comparable complete adjacent closed months with identical captured policy/basis/mode and unfiltered scope; denominator0 yields null percent with absolute delta. Other unproven comparisons remain unavailable. Four languages, responsive filters/drilldown/source-readiness/MFA and permitted dashboard balance cards; no rendered source UUID.

Final verification: PGlite50; backend384 passed/3 pre-existing ignored; frontend55files/337 passed; both full typechecks0. Fresh54 migrations/16pgTAPfiles/519 PASS; full fresh ACL/ownership-preserving dump restored into a separate scratch DB,519 PASS. Initial postgres restore lacked SET ROLE ownership authority; a new isolated database restored using existing supabase_admin without stripping ACL/owners. No production restore claim. Real local Auth/MFA/Edge/Chromium36 PASS, actual Finance UI/CSV, native4/AAL1/foreign actor/tenant/revoke/stale checks;8 locale/viewport screenshots without runtime errors or viewport overflow. Five synthetic Auth/memberships removed, two tenants blocked, immutable synthetic history retained. Previous failed harness runs are not added to final counts. Build/security12/audit0high-critical/fmt/lint PASS; existing chunk/Browserslist warnings remain. Earlier fixture/config/type/SQL alias failures were corrected before final verification.

Real Xalq CSV/source/privacy-retention/professional/cutover acceptance, accrual P&L/tax/FX/ERP B and FA-11/12 remain open. Existing real-bank close blocker remains. R-026 partial: FA-10 local; last recorded production PR28/53/bright-api88 was not reverified remotely. Main ad40c73; no commit/push/deploy/provider/Auth-policy/dependency/Telegram change.16 owner artifacts hash-unchanged. Evidence /tmp/ai-concierge-fa10-impl/, final-browser/protected backups/CHECKPOINT.md. Next: owner local Finance reports/dashboard review; publication needs separate explicit authorization.

Changed: supabase/migrations/20270101120000_finance_reports.sql; server index/routes/finance-reports{,.test}.ts/services/finance/reports{,.test}.ts; frontend FinancePage/ReportsWorkspace/reportsApi/tests/financeReportTranslations/i18n/RoleBasedDashboard/workplace.css; scripts/test-finance-reports.mjs; pgTAP/integration finance_reports; CI; canonical FA-10/README/AUDIT_KPI_CONTRACT and four-language DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE.

## 2027-01-01 JST — FA-10 — local financial-report and KPI plan

The owner requested FA-10 work, gaps, sources, formulas, permissions and delivery order; documentation only. [Canonical FA-10](../FINANCE_A_REPORTS_KPI.md):10 work packages and8 open RP-D01…08 decisions. Proposed monthly UZS register/cash flow, AR/AP aging, payment-budget actual, bank-source state, closed snapshots and current finance approval queue; no implementation/export/role approval implied.

Verified source gaps: generic g1-07-v1 Dashboard/Reports is not wired to the native finance register; existing client CSV is not audited financial export. Latest-opening/register/bank views do not implement arbitrary historical knowledge; effective-date ARAP is not an as-known snapshot. FA-09 close revision v1/v2 is not schema version; metrics missing from stored cumulative effects/opening cannot be filled from live rows. Exact SQL decimal adapters are needed for numeric snapshot fields. Transfer/reversal lineage prevents double counting; accrual policy stays unchanged, cash is not revenue/profit and FX estimates are not posted facts. Missing/partial/stale/synthetic/readiness and valid comparable trends stay distinct.

Native finance4/current Auth/tenant/field ACL; no automatic department/HR/platform/JIT/AI access. Ordinary read proposes no new checker/MFA; bounded server CSV proposes native4+fresh read-export MFA/audit,10k rows/5MiB/5min handle, still open RP-D06. Existing privileged helper needs separate read-export step-up without accountant approval rights. Consistent run/full-filter totals/drilldown/export, current ACL on old snapshots, fail-closed audit and no raw CSV/HR/secrets. Real Xalq CSV/privacy/source/professional/cutover/checker gates remain, as does real-mode close blocking. R-026 partial/FA-09 deployed, FA-10 planned. Next review RP-D01…08, then separately authorize local code.

Baseline mainad40c73. Recorded PR28/53 migrations/bright-api88 was not remotely reverified. No app/SQL/config/DB/commit/push/deploy change; tests/build/migration/smoke not run. Documentation checks: local source links,8 decisions/10 work IDs,4-language closeout, whitespace and16 owner hashes. Changed canonical FA-10, README, AUDIT_KPI_CONTRACT context note and four-language DEVLOG/STATUS/PLAN/REQUIREMENTS. SPEC/policy/ROADMAP/ARCHITECTURE unchanged; proposal only, not a runtime/grant/policy change.

## 2027-01-01 JST — FA-09 — budgets and accounting periods deployed

Owner-authorized push/deploy/smoke completed. [PR28](https://github.com/sherzot/ai-business-concierge/pull/28): source624daec5ea71278032da37b0a6e94deb75e37374 → application main4d792e90534e5a597301839d73779a0041858011. Production53 migrations; bright-api88 ACTIVE, existing verify_jwt=false with verified application Auth preserved; source SHA256 a4f578c629d00bb883f7affd6f52b137d36fda57ce9739a017e96531f6a3a50c. Netlify6b37592b7c85bc50ab515de2 production ready, published2027-01-01T07:44:07.140Z,25s, matching application main.

Production43/43 PASS: isolated synthetic real Auth/MFA/browser budget approval/replay/receipt, maker/role/foreign/revoked membership deny, pending-close freeze, parallel close200/409, scoped24h reopen and denied opening mutation, immutable v1/reclose v2 and original historical snapshot. Real-mode bank close stays blocked without a verified adapter.8 four-language desktop/mobile views passed names/no UUID/runtime/overflow; actual maker UI create-submit and independent checker UI approve persisted. Public/artifact21/21: health200/anonymous401, production-only endpoints/CSP/HSTS, no secret/JWT, new budget/basis/expiry/asOf contract shipped.3 synthetic Auth/memberships removed,2 tenants blocked, immutable history retained. Postflight users0/memberships0; existing6 demo code/status/version unchanged including DEMO_2active/v10. No owner/real-company financial mutation, bank execution or automatic budget seed.

[PR CI53108075968](https://github.com/sherzot/ai-business-concierge/actions/runs/53108075968) and [main CI53108539280](https://github.com/sherzot/ai-business-concierge/actions/runs/53108539280) SUCCESS: backend360/frontend319/types0, PGlite75+51+45+68+45+56, deploy-env14/seedguards2/build/security12/audit0high-critical. Earlier local fresh53/15pgTAP488/ACL restore488/Auth40 retained, not added to production counts. Only migration20270101080000 applied:5 BP forced-RLS tables, service RPCtrue/browserfalse/direct snapshot writefalse/old4 private cores servicefalse. Protected public/private schema/data and prior backend87 source saved. Initial parallel backup ephemeral-login collision resolved by sequential retry; existing collation/circularFK warnings retained, no extension/role/Auth-policy changes. Existing3 advisor WARN unchanged; private deny-all INFO expected. No production-data restore rehearsal claim.

Four-language DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE and canonical FA-09/policy/README updated.42 source paths;16 owner/artifact hashes preserved/excluded, no file/branch deletion. Exact committed archive deployed to backend and main Git CD to frontend; application source unchanged after tests. No provider/env/dependency/Telegram change. Evidence /tmp/ai-concierge-fa09-release/ logs/proofs/8screenshots/protected backups/CHECKPOINT.md.

BP-D01…08 remain approved; UZS payment budget is separate from unchanged accrual accounting. Real Xalq CSV/source/privacy-retention/professional/cutover/checker acceptance remains open; synthetic proof is not real-bank readiness. R-026 partial: FA-09 deployed, FA-10 verified reports/FA-11 scoped UX/FA-12 full acceptance and ERP B/statutory close remain separate. Next owner reviews production Finance → Budgets and periods; FA-10 planning requires a new request.

## 2027-01-01 JST — FA-09 — BP-D01…08 approved; local budgets and accounting periods

The owner approved all eight decisions and local implementation/tests/docs. Previously this was a proposal. Local scope now includes monthly UZS operating payment budgets, stable department/category IDs, reviewed mapping revisions, original/current budget revisions, signed posted expense minus linked reversal actual, advisory overspend, source-dependent close and scoped24h reopen. Accrual accounting remains unchanged. Native finance4 own drafts; independent leader/company_admin approvals require verified Auth/DB MFA≤300s, CAS, idempotent receipts and atomic audit/locks/immutable snapshots. No new HR/department/platform/JIT/AI grants.

open → close_requested (writes frozen) → closed. FA-05…08 wrappers guard original/effect/carry-forward/statement-coverage periods. Reopen explicitly lists permitted actions; expiry locks an incomplete period, retries cannot extend the deadline, no cascading unlock/backdating. Reclose creates linked v2 without replacing v1; approved-close detail reads its stored snapshot. Approved open/overdue AP is retained and does not itself block close. Partial/missing/zero/negative actual and -0.01 remain distinct. Four-language Finance UI exposes figures, differences, names, source verification, MFA, preflight, deadlines and history; synthetic mode has a visible banner.

Verification: PGlite56/56; backend360/360 (+14); full frontend53files/319 (+13); full frontend/backend typechecks0. Fresh53 migrations,15pgTAPfiles/488 PASS; ACL-preserving isolated restore and488 checks retained in final evidence. Real local Auth/MFA/Edge/Chromium40/40: browser independent approval/replay/receipt, parallel close200/409, freeze/reopen/reclose, actual maker UI creation/submission and checker UI approval,8 locale/viewport variants, no UUID/runtime/overflow. Each run removes3 synthetic Auth/memberships and blocks2 fixture tenants while retaining immutable history; overlapping runs are not added. Build/security12/audit0high-critical/fmt/lint PASS; existing chunk/Browserslist warnings remain. Initial selector/fixture assertions and SQL alias issues were corrected before final evidence.

Limits: real Xalq CSV/source/privacy-retention/professional/cutover/checker acceptance remains open. Real-mode close with participating bank accounts is blocked; explicit synthetic mode is not real-bank proof. Submitted content is replaced via withdraw/new proposal; scoped Department Head read, accrual actual, forecasts/FX/ERP B/statutory close remain separate. R-026 partial, FA-09 local only; recorded production PR27/52/bright-api87 was not reverified. Existing local acceptance DB was not reset; only the isolated session scratch DB was replayed. Existing real/demo tenant data was preserved.

Changed: migration20270101080000; budget server route/service/tests/index; frontend API/workspace/tests/translations/i18n/FinancePage/presentation/styles; PGlite/pgTAP/local-only browser integration; CI; canonical FA-09/policy/README and four-language DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE. Baseline main0a840c8; uncommitted.16 pre-existing owner/artifact hashes unchanged. Evidence /tmp/ai-concierge-fa09-impl/. No commit/push/deploy/provider/Auth-policy/Telegram/dependency change. Next: owner reviews local Finance → Budgets and periods, resolves real-source gates, then separately authorizes publication.

## 2027-01-01 JST — FA-09 — local budget and accounting-period plan

The owner requested concrete budget/actual/close/reopen work, permissions and rules; documentation only. [Canonical Uzbek plan](../FINANCE_A_BUDGET_PERIODS.md):10 work packages,8 open BP-D01…08 decisions, native-role/ownership/MFA matrix, immutable budget baseline/revisions, deterministic actual/completeness, preflight/close-request freeze/atomic snapshot/lock, latest-period scoped reopen/deadline/reclose. Existing accrual plus separate cash-flow, UZS, monthly/calendar-year/Asia-Tashkent decisions preserved.

Important new proposal BP-D02: first separate operating-payment budget with reviewed posted expense minus linked reversals. This is not accrual cost/P&L actual or an accounting-policy change. Accrual actual remains unavailable until recognition mapping/professional fixtures. No transfer/opening/loan-capital/unclassified/ARAP/bank-match double counting; zero/missing/partial/negative net distinct. Basis/name choice is not yet owner-approved. Native4 finance roles, independent leader/company_admin approval of budget/close/reopen with fresh MFA≤300s proposed; no automatic department/AI/platform/JIT grants.

Source gaps checked: category/department/cost_center free text; no stable reviewed dimensions/mapping, budget or owner close/reopen/snapshot API/UI. Private finance_locked_periods exists; FA-05 opening/carry-forward and FA-06/07/08 original/effect/coverage periods need unified lifecycle guards. Close depends on draft/submitted conflicts, classification/source/bank readiness/chronology; approved open debt alone is not a blocker. Proposed24h scoped reopen/expiry locked-incomplete/no auto cascade/backdate; old snapshots immutable. Actual Xalq CSV/privacy/source gate remains open; synthetic reconciled is not real-bank readiness. R-026 partial, FA-09 planned. Next BP-D01…08 review, then separate local coding authorization.

Baseline main0a840c8. Recorded PR27/production52/bright-api87 is not new remote verification. No app code/SQL/config/DB/push/deploy changes; no tests/build/migration/smoke run. Docs checks:9 local links,8 decision IDs,10 work IDs, four-language closeout, whitespace, original15 owner files and generated deno.lock unchanged. Changed: canonical FA-09/README and four-language DEVLOG/STATUS/PLAN/REQUIREMENTS. SPEC/ROADMAP/ARCHITECTURE/policy unchanged: proposed design, not runtime or policy approval.

## 2027-01-01 JST — FA-08 — CSV import and bank reconciliation in production

Owner-authorized push/deploy/smoke completed. [PR27](https://github.com/sherzot/ai-business-concierge/pull/27): source0482a713660700e8c38e5b71d2f672f7404b639f → mainb6db8feea6a2a08bc2401b78722b299e4d9bc057. Production52 migrations; bright-api87 ACTIVE, verify_jwt=false, source SHA256 f8fa6da3f726f64d167dd0010ac6c71173c6333920bb23c7fad2899114f3d65f. Netlify6b3745e27306bbda33e9fc8b ready, published2027-01-01T06:21:47.192Z, 23s. Assets /assets/index-sz27yFXK.js / /assets/index-D95i0wpT.css.

Production smoke49/49 PASS: isolated synthetic tenants, actual browser CSV upload/independent fresh-MFA acceptance/match/replay/receipt, original private download/BOM preservation, actual UI file input-submit and separate leader UI approval. Exact coverage/opening/closing, no duplicate cash, unmatch, matched-cash reversal guard, match/match and match/reversal200/409, tenant/employee/revoked-membership denial passed. Four-language desktop/mobile detail/names/noUUID/runtime/overflow PASS. Public/artifact18/18: health200, anonymous401, production-only endpoints/CSP/HSTS, no secret/JWT, bank contract and real-format limitation shipped. Three synthetic Auth users/memberships removed, two tenants blocked; immutable finance/audit history retained. Existing6 demo accounts and real tenant data preserved; no automatic bank demo seed. No bank fund execution or owner financial action. Only the controlled synthetic checker's real MFA session was refreshed before UI approval.

[PR CI53099632162](https://github.com/sherzot/ai-business-concierge/actions/runs/53099632162) + [main CI53099925332](https://github.com/sherzot/ai-business-concierge/actions/runs/53099925332): SUCCESS — backend346/frontend306/types0; PGlite75+51+45+68+45, deploy-env14/seed guards2, build/security12/audit0high-critical. Prior local fresh52/14pgTAP454, ACL-preserving scratch restore454, real Auth/browser48 and Finance84 retained. Only migration20270101052714 applied:7 private forced-RLS tables, service RPCtrue/browserfalse/direct original readfalse/old cash-account core servicefalse. Protected public/private schema/data and previous backend86 backed up; no production-data restore rehearsal claimed. Existing collation mismatch/data-only circular-FK warnings retained. Advisors retain public.vector/outdated index_advisor/disabled leaked-password protection WARN; deny-all INFO43→50 expected, no new WARN. No provider/env/Auth-policy/extension/Telegram changes.

Limit remains: synthetic-csv-v1 has not been validated against actual Xalq banki exports. Bank and RC-D01…08 approved; sanitized bank mapping/coverage/privacy-retention/professional/source/cutover/checker reviews remain. No bank API/external accounting/FX/automatic cash adjustment/historical-status snapshot API/ledger. R-026 partial; deployment is not full real-bank or Finance A acceptance.

Four-language DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE, canonical FA-08/policy/README updated. Source44 paths,15 owner files hash-preserved; generated untracked deno.lock excluded and retained. Exact committed archive deployed, application source unchanged after tests. Evidence /tmp/ai-concierge-fa08-release/ logs/proofs/8screenshots/protected backups. Next: owner production Finance → Bank reconciliation review; sanitized real Xalq CSV/native mapping and real-data gates, then FA-09 scope.

## 2027-01-01 JST — FA-08 — RC-D01…08 approved; Xalq banki CSV/reconciliation local

The owner approved RC-D01…08, selected Xalq banki and authorized local implementation/tests/docs. [Canonical contract](../FINANCE_A_RECONCILIATION.md): UTF-8 CSV≤5MiB/10000rows, immutable private source/normalized rows, draft→submit→independent fresh-MFA acceptance, exact1:1 reviewed match, full unmatch, duplicate/overlap/coverage/differences. Import/match/unmatch never changes cash or AR/AP. FA-06 reversal/opening guards, FA-07 allocation guards, tenant/native4 role/session/ownership/platform-deny and atomic audit/receipt apply. Original CSV is private PostgreSQL evidence; only importer or leader/company_admin can download through authenticated/audited API; no public Storage bucket. Checker sees exact proposed line/effect/source/date/amount/name. Four-language Finance UI and actionable existing guard messages.

Local evidence: PGlite45/45; backend346/346 (new targeted11); full frontend51files/306, final Finance11files/84; both typechecks0. Fresh52 migrations/14pgTAPfiles/454, ACL-preserving scratch restore454 PASS. Final real local Auth/MFA/Edge/Chromium48/48: browser upload/accept/match/replay, UI file upload-submit-independent approval, original BOM/private download, tenant/employee/revoke denial, match/match and match/reversal200/409, no duplicate cash, unmatch, four-language desktop/mobile/noUUID/runtime/overflow. Earlier41/45/45 retained, overlapping counts not added. Build/security12/audit0high-critical PASS; local advisor only existing public.vector WARN; existing chunk/Browserslist warnings remain. Test environment, SQL aliases and harness setup issues were resolved before final evidence.

Limits: synthetic-csv-v1 is not yet an actual Xalq banki export adapter. Bank selected; sanitized real format, source/coverage/privacy-retention/professional/cutover/checker review remain. No bank API/external accounting/FX/ledger activation. Draft source is immutable; corrections use new upload/withdraw old pending. Stable-ID duplicates blocked; no-ID candidates need per-row distinct acknowledgement/reason and independent approval. Overlapping accepted coverage blocks full status. Reconciled applies only to supplied period/template; asOf is current server read, no arbitrary historical-status snapshot API. R-026 partial: FA-08 local, latest recorded production FA-07/PR26/51/bright-api86 not remotely rechecked. No commit/push/deploy.

Changed: migration20270101052714; reconciliation backend route/service/tests/index and accounts/transactions error mapping; frontend API/workspace/tests/translations/FinancePage/i18n/guard messages; PGlite/pgTAP/local-only integration; CI; canonical FA-08/policy/README and four-language DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE. Baseline main435cca3; prior planning and15 owner files hash-preserved. Original acceptance DB not reset; missing migration source files restored and only52 applied, no history repair. Synthetic Auth/memberships cleaned after each run; blocked tenant immutable history retained. Evidence /tmp/ai-concierge-fa08/ logs/proofs/screenshots/protected backup; no production-data restore claim. Next: real sanitized Xalq banki CSV mapping/privacy/source/pilot review; publication needs separate owner authorization.

## 2027-01-01 JST — FA-08 — local bank reconciliation plan

The owner requested concrete work, permissions, matching and approval rules; documentation only. [Canonical Uzbek plan](../FINANCE_A_RECONCILIATION.md):10 work packages,8 open RC-D01…08 decisions, tenant/role/ownership/private-evidence matrix, safe import/dedup/overlap, exact1:1 manual matching, independent checker/fresh MFA, full unmatch and FA-06/07 reversal/opening/period dependencies. Bank matching is separate from debt/payment allocation and changes no cash or AR/AP amounts.

Recommended first slice: one owner-selected bank, UZS bank account and one UTF-8 CSV adapter;5MiB/10000row limits proposed. Bank/format/retention are not approved. XLSX/PDF/API, tolerance/splits, automatic cash adjustments, FX/ledger and external accounting connector remain later scope. Planning does not close the previously Deferred FA01-D-06. Four native finance roles; independent leader/company_admin; fresh MFA≤300s proposed for batch acceptance/match/unmatch approval, no self approval. Closed-period mutations require specific policy; FA-06 today-only is not widened to backdating.

Targeted source search found no native Finance statement/import/reconciliation API/UI/model. Opening bank_statement references and legacy SaaS billing reconciliation are not this capability. Dependency-ordered10 work packages and parsing/ACL/Storage/dedup/race/audit/as_of/UI/restore acceptance matrix recorded. R-026 partial: FA-07 deployed, FA-08 planned; professional/source/cutover/checker/privacy gates open. Next: review RC-D01…08, select bank/sanitized format, then separate local implementation authorization.

Baseline main435cca3; recorded production51/bright-api86/PR26 is not new remote verification. No application code/SQL/config/DB/push/deploy changes; no tests/build/migration/smoke run. Docs checks: local links,8 decision IDs,10 work IDs, four-language closeout, diff whitespace and15 owner files hash-unchanged. Changed: canonical FA-08, README, four-language DEVLOG/STATUS/PLAN/REQUIREMENTS. SPEC/ROADMAP/ARCHITECTURE/policy unchanged: proposed design, not runtime or provider approval.

## 2027-01-01 JST — FA-07 — AP-D01…08 approved; AR/AP implemented locally

The owner approved all eight decisions. The previous state was planning only. Local UZS receivables/payables, stable counterparties, reviewed posted-payment bindings, partial/full many-to-many allocation and full unlink are implemented. Invoice/allocation never posts cash twice. Independent leader/company_admin approval, fresh MFA≤300s, tenant/role/ownership checks, immutable audit/idempotency and allocation-aware FA-06 reversal guards apply. Finance → Debts and payments provides AR/AP, available payments, counterparties, proposals, aging/as-of and linked-payment detail in four locales. AP-D01…08 are no longer open. [Canonical contract](../FINANCE_A_AR_AP.md).

Evidence: PGlite68/68; backend335/335 (329+6), new targeted12; full frontend49 files/298 tests and final affected9 files/76 tests; both typechecks0. Fresh51 migrations and13 pgTAP files/420 PASS; ACL-preserving dump restored to a separate local scratch database and420 tests passed. Final real local Auth/MFA/Edge/Chromium138/138, focused allocation/cash-reversal race88/88; earlier147/147 retained, overlapping runs are not added. Build/security12 PASS; audit0 high/critical. Existing chunk/Browserslist and public.vector advisor warnings remain. This is not a production restore or readiness claim.

Limits: UZS/manual reference evidence; approved counterparty name changes/archive supported, type/reference immutable. Both new and existing posted cash require separate reviewed binding. Human review certifies trade purpose; known loan/capital/advance/internal categories are denied. Detail retains latest100 links with linksMore; full history uses paged proposals; summaries cover all filtered records. FX/import/bank execution/tax/ledger and professional pilot/source/cutover/checker gates remain. R-026 partial: FA-07 is local only; latest recorded production is FA-06, not remotely rechecked here. No commit, push or deploy.

Changed: migration20261231154821; finance-arap backend route/service/tests/index and FA-06 reversal wrapper/route; frontend AR/AP API/workspace/tests/translations/FinancePage; PGlite/pgTAP/real integration; CI; canonical FA-07, README and four-language DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE. Baseline main163cf3f; prior planning and15 owner files preserved. Evidence /tmp/ai-concierge-fa07/ logs/proofs/screenshots/protected backup. Next: local UX/pilot review; publication requires separate owner authorization.

## 2027-01-01 JST — FA-07 — local AR/AP and payment allocation plan

Owner requested planning only. The [canonical Uzbek plan](../FINANCE_A_AR_AP.md) defines10 work packages,8 open AP-D01…08 decisions, tenant/role/ownership permissions, independent checker/fresh MFA, immutable obligations/allocations, partial/full many-to-many limits, full unlink and FA-06 cash-reversal guards, stable counterparty/legacy-payment binding, unallocated overpayments, dates/aging/as-of and acceptance tests. Invoice/allocation approval creates no second cash effect. New recommendations await owner/accountant/security sign-off; TX-D01…08 do not approve FA-07.

Code gap verified: FA-06 counterparty is free text and cash reversal is not allocation-aware. Stable identity/binding and shared locking/guards are prerequisites for detailed design/real linking. FA-07 planned, R-026 partial/deployed FA-06 unchanged. Next review8 decisions, then separate implementation authorization; professional pilot/source/cutover/reviewer gates remain open.

Baseline main163cf3f; prior production50/bright-api85/PR25 evidence is not a new runtime verification. No application tests/build/DB/migration/smoke/push/deploy. Closeout checks6 local canonical links,8 decision IDs,10 work IDs,4-language status/devlog/plan/requirements and whitespace; original15 owner paths preserved. Changed docs/FINANCE_A_AR_AP.md, README index (corrected stale FA-06 planning label),4-language DEVLOG/STATUS/PLAN/REQUIREMENTS. SPEC/ROADMAP/ARCHITECTURE/policy unchanged; no implemented architecture or new policy approval.


## 2027-01-01 JST — FA-06 — receipts, disbursements and transfers in production

[PR25](https://github.com/sherzot/ai-business-concierge/pull/25), source3bdd931186b0953440a9152765386b8020da2829 → main85c60bf0a9f101a23f3d168d24f6d76eb9049e2c. Explicit owner push/deploy/smoke authorization fulfilled. Only migration20261231133601 applied: production50, browser RPCfalse/service RPCtrue/direct service effect writefalse. bright-api85 ACTIVE, verify_jwt=false retained with verified Auth boundary; source SHA256f0d05e6136b78c5a994e13dee03ab3e90b9737e1e3e97c8468aaa1b320d81cf8. Netlify6b3673cd551d856c7a30b1bd ready, published2026-12-31T15:25:32.442Z,29s. Assets /assets/index-BCLrIWCF.js / /assets/index-cim_7erK.css.

Production smoke41/41 PASS: isolated synthetic tenants, actual browser posting/replay of3 kinds, source/MFA/maker/employee/cross-tenant deny, transfer conservation, full reversal race200/409, overdraft rollback, opening guard, actor names;4-language desktop/mobile detail/runtime/overflow checks. Public/artifact15/15 PASS: health200, anonymous401, production endpoint isolation, no secret/JWT, transaction UI/API shipped. No owner/real-company financial impersonation or bank execution.3 synthetic Auth users/memberships removed,2 smoke tenants blocked; immutable financial/audit/effect history intentionally retained. Existing demo/real data preserved; transactions were not automatically seeded into the visible demo tenant.

[PR CI52989773240](https://github.com/sherzot/ai-business-concierge/actions/runs/52989773240) and [main CI52990208696](https://github.com/sherzot/ai-business-concierge/actions/runs/52990208696) SUCCESS: backend323/frontend287/types0/PGlite45+51+75/deploy-env14/seed guards2/build/security/audit0 high-critical. Existing local Auth/MFA/browser101, fresh50/pgTAP361 and ACL-preserving scratch restore361 evidence retained. Protected public/private schema/data backup and previous v84 source captured; no production restore rehearsal claimed. Data-only circular-FK and pre-existing collation mismatch warnings retained, no remote constraint/collation/role changes. Initial Python archive incompatibility caused an empty-source deployment rejection without changing the active backend; corrected exact Git archive deployment succeeded, excluding untracked owner copies.

Four-language DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE and canonical FA-06 contract updated. Source release43 paths, original15 owner files hash-unchanged. Evidence /tmp/ai-concierge-finance-tx-release/{db-deploy,backend-deploy,pr-ci-full,main-ci-full,production-smoke,artifact-smoke}.log, proof JSON/8 screenshots, protected backup/. No provider/env/secret/Telegram/dependency change. R-026 partial: UZS transactions deployed; full Finance A/FX/import/AR/AP/ledger remain. Next owner reviews production Moliya/Finance → Transactions; professional pilot/source/cutover/checker gate and next module separately scoped.


## 2026-12-31 JST — FA-06 — TX-D01…08 approved, transactions local

TX-D01…08 owner-approved (8/8); local implementation authorized, no push/deploy. UZS manual income/expense/internal transfer; independent leader/company_admin checker with AAL2/fresh TOTP≤300s, sourceVerified, atomic approval+posting+audit+receipt. Draft/pending do not affect register balance. Transfer has paired effects; full linked reversal only; no overdraft/reservation, today Asia/Tashkent only, period guard. Source reference is case-sensitive, trimmed and unique per tenant among posted transactions (one manual reference per posting; split/import deferred). No bank payment execution, accrual profit, FX, import, AR/AP, payroll or ledger.

Private6-table migration20261231133601 adds transactions/effects/receipts/events/versions/locked_periods; RLS forced, no browser/direct service table grants, service-only verified RPC. Same IAM/tenant/account locking boundary as openings; transaction-specific creator/submitter independence; platform/JIT bypass denied. Posted history immutable; original opening immutable; existing posted transaction effects block opening correction/reversal even after those transactions are reversed. Register opening/incoming/outgoing/balance/as-of exposed through authorized account RPC, never fabricated bank balance. No full close/reopen API; locked periods fail closed.

Local Moliya → Operatsiyalar:4-language list/filter/create/edit/submit/withdraw/reject/approve-post/reversal, actor names, separate opening/register balance, shared MFA with Finance-specific instructions, explicit receipt/same-key retry after unknown outcome, scoped private-state clearing/revalidation. Rejected/withdrawn normal drafts can be revised; reversal uses a fresh linked proposal.

Verified: PGlite45/45; backend CI test set317/317 (new12 targeted); full backend/frontend types0; final frontend47 files/287 tests including MFA and Tashkent date-boundary regression; fresh50 migrations and pgTAP12 files/361 tests. Real local Auth/MFA/Edge/Chromium101/101 includes real browser posting of3 types, parallel overspend deny, concurrent reversal200/409 exactly once, role/cross-tenant checks, previous opening regressions and4-language desktop/mobile UI. Final current SQL replay additionally tested by fresh pgTAP/PGlite. Build/security12/production audit0 high-critical PASS. Initial frontend run lacked CI env; rerun used explicit non-production placeholders. Historical browser selector updated to current cards. No production test/deploy claimed.

Fresh local DB dump with ACL restored into a separate scratch database using built-in supabase_admin; restored12 files/361 pgTAP PASS. Initial clean/empty-schema and restricted-postgres Realtime-function restores failed; final rehearsal preserves grants, uses correct bootstrap/admin role and passed. This is local fresh backup/restore, not a production data restore rehearsal. Local security advisors: only pre-existing public.vector WARN, no new warning. Synthetic local Auth/memberships cleaned; immutable test history remains in blocked synthetic tenants. Original acceptance DB retained; fresh scratch volumes retained. Evidence /tmp/ai-concierge-finance-tx/{db-tests-final,backend-full,backend-types,frontend-final-full,frontend-final-target,frontend-types-final,live,pgtap-final,restore-secure,restore-tests,advisors,build-final,security-final,audit,fmt-check,lint-final}.log; live/ screenshots/proof.

Baseline main4be7287; prior local FA-06 planning docs preserved, original15 owner files unchanged. Changed: .github/workflows/ci.yml; new migration/pgTAP/PGlite harness; server routes/finance-transactions{,.test}.ts, services/finance/transactions{,.test}.ts, index.ts, finance-accounts error mapping; real integration harness; frontend transaction API/UI/tests/translations, FinancePage/accounts balance projection and shared MfaPanel optional helpText. Canonical FA-06/current state/plan/requirements/architecture and4-language DEVLOG/STATUS/PLAN/REQUIREMENTS/ARCHITECTURE updated. Source files are local/uncommitted; no push, remote migration, deploy, provider/env/secret/Telegram change.

Next: owner reviews local synthetic transaction UX and selects next acceptance; professional pilot reviewer/cutover/evidence/real-data go-live and broader FA-01 follow-ups remain open. R-026 partial: transactions locally implemented, production still prior accounts/estimator release. Publication needs separate explicit instruction.


## 2026-12-31 JST — FA-06 — local income/outflow/transfer plan

Owner authorized planning only. The [canonical Uzbek FA-06 plan](../FINANCE_A_TRANSACTIONS.md) defines10 work packages,8 open TX-D01…08 decisions, tenant/ownership/role permissions, fresh MFA/independent checker, atomic transfer/approve-post/reversal, balance/overdraft/date/period/opening integration invariants and acceptance tests. New defaults are recommendations awaiting owner/accountant/security sign-off. R-026 partial; transactions planned. Bank execution/import/FX/AR/AP/ledger deferred. Next: review8 decisions, then separate coding authorization. Baseline main4be7287; recorded49 migrations/bright-api84/PR24 evidence is not newly verified runtime. Docs only; no application test/build/DB/smoke/push/deploy. Closeout checks docs links/IDs/diff. New canonical plan plus four-language README/DEVLOG/STATUS/PLAN/REQUIREMENTS updated; original15 owner paths preserved. Architecture/SPEC/ROADMAP/policy unchanged.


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


## 2026-12-28 — Accepted target requirements (planned)

AI-native Business OS and Digital Workplace for SMBs with 50–200 employees. Daily work happens in role-based native workspaces. Telegram bot/channel/group/webhook/API/connector are entirely excluded from the target; native Messenger, Inbox, notifications, AI Concierge, Tasks, Approvals, Docs and Reports replace the business needs. Other approved data connectors may remain.

| ID | Capability | Status | Acceptance / scope |
|---|---|---|---|
| R-023 | Role-Based Workspace | Partial — deployed | Five native roles and separate platform metadata dashboards deployed with scoped API/ACL; real browser59/59 PASS. Complete native workflows remain. |
| R-024 | Native collaboration | Planned | Messenger/announcements/inbox/notifications/approvals; scoped realtime |
| R-025 | Digital Workplace editors | Planned | Document versions/ACL/review, safe spreadsheets/export/workflow |
| R-026 | Finance A | Partial — FA-10 deployed | RP-D01…08 approved; source-backed UZS reports/KPI/CSV-MFA, PR29+30/mainf20ea1301821f999040ec441b292fca6fbcd125e, migration54/bright-api89/Netlify6b38ad2518de1ffa85c37b90; production36+artifact24 PASS. Real Xalq/source/privacy-retention/professional/FA-11…12/accrual P&L/ERP B remain. [FA-10](../FINANCE_A_REPORTS_KPI.md), [STATUS](STATUS.md). |
| R-027 | ERP B / Payroll | Planned | Balanced ledger; private payroll, maker-checker, country validation |
| R-028 | Verified reports & decisions | Partial — operational data-truth guard deployed | Scoped current counts/provenance and unavailable finance/health/trends; production smoke45/45. Finance/report snapshots/decision register remain planned. [Contract](AUDIT_KPI_CONTRACT.md). |
| R-029 | Security & permission design | Partial — G1-01..07 + JIT/MFA/ownership deployed | Production46 migrations, bright-api80, real browser/Auth smoke36/36; enrollment/step-up UI, JIT request/independent approval/revoke and explicit unowned-resource review. Actual owner mapping, recovery/removal, retention and general atomic actor/outcome remain. |
| R-030 | Landing UX 3.0 | Partial — deployed | Four-language LP and synthetic demo deployed; public4 variants PASS. Full native onboarding and further UX feedback remain. |
| R-031 | Telegram sunset | Planned | Public LP/contact CTAs removed; backend dependency retirement remains unimplemented. |

[BUSINESS_OS_DESIGN.md](../BUSINESS_OS_DESIGN.md) · [ADR-001](../adr/ADR-001-native-workplace.md) · [ADR-002](../adr/ADR-002-privileged-access.md) · [ADR-003](../adr/ADR-003-finance-erp.md)

> Existing capability rows below are recorded MVP evidence; the planned target does not change their runtime state. R-003 is platform subscription billing. Status rows above distinguish implemented partial/local capabilities from planned scope.

This document defines project requirements and future directions. Refer to this document when adding new features.

> Updated 2026-08-22. Current operational snapshot: [STATUS.md](STATUS.md). Status terms are Done, Partial, Skeleton, and Planned.

---

## 1. Current Status (MVP)

### 1.1 Auth & Roles
- [x] Supabase Auth (email/password)
- [x] Multi-tenant: `tenants`, `user_tenants`
- [x] Roles: super_admin, sub_admin, company_admin, leader, hr, accounting/accountant, department_head/manager, employee
- [x] Role-based access: `canAccess(module)`
- [x] Tenant switcher

### 1.2 Modules
- [x] Reports – KPI, health score, daily report
- [x] Inbox – unified inbox (email/telegram)
- [x] Tasks – board/list, CRUD
- [x] HR – cases, surveys
- [x] Docs – list, search, index
- [x] Integrations – historical Email/AmoCRM/legacy Telegram foundations; no rollout; R-031 planned
- [x] AI Concierge – chat, tools
- [x] Settings – profile, language

### 1.3 Tech Stack
- Frontend: React + Vite + TypeScript
- Backend: Supabase Edge Function (Hono)
- DB: Supabase Postgres
- Deploy: Netlify + Supabase

---

## 2. Future Requirements (by Priority)

### 2.1 High Priority
| ID | Requirement | Description | Module |
|----|-------------|-------------|--------|
| R-001 | Real inbox integration | Email (Resend) webhook – partially done ✅ | Inbox |
| R-002 | Supabase Realtime | Done (MVP) / G1-06 deployed | Previous production release44/v78; local G1-07 regression28/28 WS PASS. [STATUS](STATUS.md). |
| R-015 | Task assignment notifications | Done (MVP) / G1-06 deployed | Scoped task/document/HR notification permissions; latest local G1-07 regression PASS; no new production change. |
| R-016 | HR Candidate Analysis | Partial; provider-independent and mocked-provider boundaries, typed `AI_UNAVAILABLE`, 30s deadline, quota/accounting, and frontend are ready (backend HR 101/101; frontend 12/12). Live smoke, active route, and full flow remain | HR |
| R-017 | AI rate limiting | Partial; polishing daily reservation and HR tenant minute/day/concurrency leases are race-safe in service-role-only PostgreSQL; HR denial/success/error/cleanup lease lifecycle is verified with `finally`, and staging HR's 22-case pgTAP runner succeeded. Production rollout, unified policy for other endpoints, and `Retry-After` remain | Backend |
| R-018 | AI cost tracking | Partial; logging exists, tenant usage dashboard/enforcement remains | Backend |
| R-019 | Vector Search (RAG) | Partial; vector/embedding foundation exists, explicit tool/citations remain | Docs |
| R-020 | Admin Dashboard | Partial; core pages exist, billing/advanced agents remain | Admin |
| R-021 | AI Document Maker binary output | Production / authenticated acceptance green; real PDF/DOCX, embedded Noto Sans JP, O(n) PDF wrap, binary-before-DB publish, private immutable Storage, lease/CAS, restrictive RLS, and 60s signed URLs are live. Authenticated DOCX/PDF downloads are green; direct Storage `400`, cross-tenant `404`, delete `200`, authoritative residue 0/0/0, and final fixture 0/0/0/0/0. Smart CDN invalidation can take up to 60 seconds | Docs |
| R-022 | AI Document Assistant polishing preview | Partial; tenant-scoped endpoint, current-draft input, untrusted-data prompt, full-body timeout, atomic quota, stale-draft protection, viewport scrolling, scoped cache, and four-locale UX are local/CI green; frontend is in production, staging is at 37/37 and `bright-api` v11. Real-provider smoke returns `503 AI_UNAVAILABLE` because staging lacks `ANTHROPIC_API_KEY`; setting the secret and production backend rollout remain | Docs |
| R-003 | Billing/Payments | Subscription, plans, payment history | New |
| R-004 | Audit log | Partial — G1-07 deployed | Metadata-only new writes, canonical application actor, append-only/strict intent-read audit verified production; historical retention and atomic human actor/outcome remain. |
| R-005 | Export/Import | Excel, CSV export; bulk import | Reports, Tasks |

### 2.2 Medium Priority
| ID | Requirement | Description | Module |
|----|-------------|-------------|--------|
| R-006 | Push/notifications | Browser push, email notifications | All |
| R-007 | Mobile devices | Partial PWA shell; deep offline sync/push remains | All |
| R-008 | Multilingual expansion | Done: uz, ru, en, ja | Settings |
| R-009 | Custom branding | Logo, colors per tenant | Settings |
| R-010 | API rate limiting | Partial: AI protection exists; unified API policy remains | Backend |

### 2.3 Low Priority
| ID | Requirement | Description | Module |
|----|-------------|-------------|--------|
| R-011 | SSO / OAuth | Google, Microsoft login | Auth |
| R-012 | MFA / 2FA | Partial — deployed TOTP enrollment/step-up UI and real AAL2/browser smoke; recovery/removal and broader acceptance remain. | Auth |
| R-013 | Advanced analytics | Partial — provenance guards deployed | ACL-scoped current operational counts; versioned clients reject missing/partial sources instead of fabricated zeros; immutable snapshots/drilldown remain planned. |
| R-014 | Webhook output | Send events to external systems | Integrations |

---

## 3. Rules for Adding Requirements

When adding a new requirement:
1. **ID** – in `R-XXX` format (next number)
2. **Description** – brief, clear
3. **Module** – which module it belongs to
4. **Priority** – high / medium / low
5. **Dependencies** – dependencies on other requirements

---

## 4. Architecture Principles

- **Feature-based** – each module in its own `features/` folder
- **API-first** – backend endpoints first, then frontend
- **Role-based** – each module checks `canAccess`
- **Tenant isolation** – all data separated via `tenant_id`
