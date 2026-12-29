# AI Business Concierge — Active Plan

> 2026-12-29: G1-01/02/03/04/05/06 local-only implementation/test/docs authorized and locally verified; real Auth/JIT verified; Storage and G1-06 Realtime acceptance passed locally; owner-authorized release in progress.


> 2026-12-28 JST · [STATUS](STATUS.md) · [BUSINESS_OS_DESIGN.md](../BUSINESS_OS_DESIGN.md) · [REQUIREMENTS](REQUIREMENTS.md). Completed work remains in DEVLOG/Git, not active checkboxes.

## P0 — Local acceptance and next design gates

- [ ] G0: owner review of canonical target/ADRs and docs PR. No code/production changes.
- [ ] G1-07: canonical actor/audit redaction, privileged read audit and verified KPI sources; further coding requires approval. G1-06 locally verified: replay 44/44, pgTAP 136/136, WS 28/28, Deno 197/197, frontend 143/143. JIT/MFA UI, browser/full UI acceptance, legacy Inbox/document ownership review and rollout remain separate; owner-authorized release in progress.
- [ ] G2: Finance A and ERP B design, accountant-approved examples/reconciliation and country/payroll rules.
- [ ] G3: role workspace/native messenger/editors/decisions/landing design; legacy Telegram inventory and replacement acceptance.
- [ ] G4: API/DB/invariants/migration/rollback/test plan, explicit owner coding approval.

## Existing open items — deferred until approved delivery

- [ ] R-022 staging document polishing provider, authenticated acceptance and backend rollout.
- [ ] R-016 HR Candidate staging provider/full quota and route acceptance before removal of 501.
- [ ] R-001 Resend domain/signature/mapping/redelivery acceptance; Netlify preview protection.
- [ ] R-012 Pro+ leaked-password protection subject to paid plan; rate limits/cost/RAG.
- [ ] Native replacement then separately approved complete Telegram decommission (R-031); do not activate old webhook or bot.

Later delivery, not authorized: access/data truth → Finance A → native workflows/editors/roles/realtime → verified reports/decisions/AI/landing → ERP B specialist scope and admin/rollout. [ROADMAP](ROADMAP.md).

## 2026-12-29 — Local/GitHub synchronization and next work

Next: G1 read-only endpoint/role/object/field/RLS/Storage/Realtime/AI permission and KPI-source inventory, threat model and negative-test plan. Then G2 specialist-reviewed Finance A/ERP B design; G3 role workspace/native workflow/editor/landing design; G4 API/DB/events/rollback and coding approval. Delivery: security/data truth → Finance A → native workplace → verified reports/decisions/landing → ERP B. Telegram activation is cancelled; retirement needs verified replacement and separate approval.

- [ ] Development-dependency audit triage: full install reported 26 vulnerabilities; production-only audit 0. Separate approved remediation batch; no automatic audit fix.
- [ ] Review old local diagram against the target design and classify duplicate `* 2.*` files; preserve files until owner-approved cleanup.
