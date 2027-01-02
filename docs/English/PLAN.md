# AI Business Concierge — Active Plan

> 2026-12-30: LP and role dashboards are in production; PR18/Netlify6b34be2a17f35e9e3212f10e, smoke59/59 +16/16 +4 public variants PASS. [STATUS](STATUS.md).

## P0 — next review

- [ ] FA-10: owner reviews local Finance → Reports and KPIs and permitted dashboard card; implementation/tests/docs complete. Separate permission for push/deploy; real-source/professional/retention gates remain.

- [ ] FA-09: owner reviews production Finance → Budgets and periods; real-source/professional/Xalq CSV gates remain. Push/deploy/smoke completed.

- [ ] FA-08: owner reviews production Finance → Bank reconciliation; sanitized actual Xalq CSV mapping/coverage/privacy/source/pilot gates; real-bank acceptance remains separate.

- [ ] FA-07: owner reviews production Finance → Receivables and payables; real-pilot professional/source/cutover/checker gates remain.

- [ ] FA-06: owner production Transactions review; professional real-pilot/source/cutover/checker gate; FX/import/AR/AP/ledger separately scoped.

- [ ] Owner reviews the displayed names; real pilot/professional review and FX/ledger separately scoped.

- [ ] Owner reviews production LP and7 role screens; turn feedback into explicit next acceptance criteria. This release push/deploy/smoke is complete.
- [ ] G1 follow-up: real legacy owner mapping review, factor recovery/removal, broader browser regression, historical retention and common atomic human actor/outcome design. Prior JIT/MFA/ownership rollout is complete.
- [ ] G0: remaining owner target/ADR/documentation review decisions.

## P1 — separate scope and authorization

- [ ] G2: Finance A/ERP B specialist basic/detailed design, reconciliation examples and country/payroll rules.
- [ ] G3 remaining: complete native onboarding, Messenger/approvals/editors/decisions; no need to recreate standalone LP/workdesk mockups.
- [ ] G4: API/DB/invariants/migrations/rollback/test contracts and coding authorization for new backends.
- [ ] R-031: native replacement acceptance, then separately approved Telegram dependency retirement; never reactivate old bot/webhook/secrets.

## P2 — deferred

- [ ] R-022: staging provider secret, authenticated acceptance and backend rollout.
- [ ] R-016: HR Candidate staging provider, full quota/route acceptance before removing501.
- [ ] R-001: Resend domain/signature/mapping/redelivery smoke; Netlify preview protection.
- [ ] R-012: paid-plan approval for Supabase Pro+ leaked-password protection; rate limit/cost/RAG review.
- [ ] Development dependency audit triage: prior install26 vulnerabilities, production audit0 high/critical. Separate remediation, no automatic audit fix.
- [ ] Review existing owner diagrams and * 2.* copies; preserve until separately authorized cleanup. The21 unnecessary mockups from this batch are already removed.
