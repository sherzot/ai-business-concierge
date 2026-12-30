# G1-04 — Local JIT support API

## 2026-12-30 — JIT/MFA UI and ownership deployed to production

Production46 migrations, bright-api80 ACTIVE, verify_jwt=false preserved. Only20261230025626_ownership_review.sql applied; no seed/role/provider/env/secret or other function deployment. Catalog read-back confirms service-only RPC, browser/anon EXECUTE=false, service private-audit SELECT/DELETE/TRUNCATE=false, RLS+FORCE and append-only trigger. Backup→migration→backend→main/Netlify. Production Netlify ready/published2026-12-30T03:23:37.484Z, commit3b61e3b; previous ready deploy6b347252df9f21e07fd7ac05/commit5e5637d. /,/app,/admin/security HTTP200; live index-C_pWeKEK.js verifies security UI/ownership route/exact production ref, CSP/HSTS and no secret-shaped key. Later documentation-only commits do not change this app artifact.

PR and main GitHub CI SUCCESS: PGlite75/75, Deno251/251, frontend37 files/183/183, full backend/frontend typecheck0, fmt/check/lint, deploy-env14/14, production dependency audit0 high/critical, build/security10 files PASS. Previous unchanged local pgTAP194/194 and browser23/23 evidence reused. Actual production Chromium/Auth/Edge smoke36/36 PASS: fresh MFA deny/UI message, real TOTP/AAL2 for two roles, explicit document/task/Inbox ownership,409 existing owner, foreign tenant/recipient deny, platform ownership403 despite AAL2, pending/no read, self-approval deny, independent owner approval, approved-content-only projection, browser read/15s auto-hide, mobile390×844 overflow0, revoke/403/UI reload, employee own-MFA-only, native assigned-owner read200, all browser Supabase requests use production. Mobile screenshot inspected. No claim of full legacy-feature E2E, live AI provider or production audit-outage injection.

Independent SQL verifies zero synthetic Auth users/memberships/documents/tasks/Inbox/notifications/hints. Final run used4 users/2 tenants; both earlier harness runs with4 users each were also cleaned (12 users total). One blocked synthetic tenant intentionally retained for JIT FK/audit history; grant revoked. Private ownership listed2/assigned3 with exact verified actor/recipient, JIT reads2, public metadata audit36 rows retained. No historical audit purge. Business counts match preflight: tasks3/docs2/Inbox4/notifications18; tenants9→10 only because of the retained blocked fixture. Actual legacy owners untouched.

Production advisor ERROR0/WARN3/INFO1; warnings remain public vector/extension versions/leaked-password protection. No automatic paid-plan/extension/grant changes. Remaining: actual legacy owner mapping with the owner, factor recovery/removal, broader browser regression, historical retention and general CRUD atomic human actor/outcome design. Finance/models/snapshots separate. G1/R-029 Partial. Next: review acceptance/scope for those remaining items; further implementation requires separate approval.

[PR17](https://github.com/sherzot/ai-business-concierge/pull/17); [PR CI52669973985](https://github.com/sherzot/ai-business-concierge/actions/runs/52669973985); [main CI52670485590](https://github.com/sherzot/ai-business-concierge/actions/runs/52670485590); [Netlify production6b34791b237126f3a5ea6f6a](https://app.netlify.com/projects/ai-business-concierge1/deploys/6b34791b237126f3a5ea6f6a).

## 2026-12-30 — G1 follow-up — local JIT/MFA interface and ownership review

New Security and access screen in native /app navigation and /admin/security. All roles can enroll their own TOTP or step up with an existing verified factor using SDK enroll/challengeAndVerify. Code/QR/manual key are transient. The server remains authoritative for the 5-minute MFA window. Super Admin requests one resource with explicit fields/reason/TTL; an active native leader/company_admin independently approves/rejects/revokes. Sub Admin and employees see own MFA only. No automatic write replay; explicit reload follows step-up. UZ/EN/RU/JA strings are synchronized.

20261230025626_ownership_review.sql and GET/POST /ownership/review require active native leader/company_admin plus fresh MFA. The service-only RPC checks live session, tenant, actor and active native recipient membership. Only owner_id NULL/deleted_at NULL documents/tasks/Inbox; one resource, explicit owner and confirmed=true. UUID keyset pages contain50 records plus a next sentinel and label/ID/department/date metadata, without bodies. Row locks and409 prevent concurrent replacement. Existing owner/ACL/department stay unchanged; task/document row_version increases. Ownership plus private metadata-only append-only audit is one transaction; audit outage rolls owner/version back. No inference from metadata labels, exporter or assignee.

Changing token/user/tenant/role remounts security children, aborts requests and clears private state. A JIT projection lasts at most15 seconds or grant expiry; blur/offline/visibility/hide also clear it, and delayed read/enrollment responses cannot reopen a secret. Every reopen is a new authorized/audited read. This is not push-based immediate erasure after remote revocation: an already displayed projection can remain for up to15 seconds. No localStorage/query persistence; HTTP no-store and5s fetch abort.

VERIFIED local: frontend typecheck PASS;37 files/183/183 tests (19 new). Full server/index.ts+bright-api typecheck0; CI Deno list251/251 (9 new HTTP tests), targeted ownership/platform36/36; CI fmt/check/lint PASS. Focused PGlite75/75 (11 new); local upgrade45→46 migrations, pgTAP8 files/194/194 (35 new). Real Chromium/Auth/Edge/PostgreSQL browser acceptance23/23: actual TOTP/AAL2 for two roles, explicit ownership/atomic audit,409 replay, foreign tenant deny, pending/no read→independent approve→audited scoped read→hide→revoke/403, employee/platform UI boundaries. Desktop1440×1000/mobile390×844, mobile horizontal overflow0; synthetic screenshots inspected. This is not a full browser regression of every existing feature.

Remaining: actual legacy owners must be explicitly identified by the owner; this batch does not guess assignments. Factor recovery/removal, broader browser regression, historical retention and an atomic human actor/outcome model across all CRUD remain separate. Next: review local diff/evidence; rollout only after new owner push/deploy authorization: backup→migration46→backend→frontend→smoke. G1/R-029 remains Partial; production unchanged by this batch.

Ownership API (prefix-relative):
- GET /ownership/review?kind=document|task|inbox&after=<optional UUID>, X-Tenant-Id; response {items:[{id,label,department,created_at}],members:[{user_id,role,department}]}. UI displays50 of at most51 items; item50 is the next cursor, item51 a sentinel.
- POST /ownership/review, X-Tenant-Id; body {kind,id,owner_id,confirmed:true}. Unknown fields denied, body ≤2048 bytes.409 OWNERSHIP_CONFLICT,403 OWNERSHIP_DENIED,422 OWNERSHIP_INVALID_REQUEST,503 OWNERSHIP_UNAVAILABLE; no raw DB details.
- Both endpoints require verified Auth plus recent TOTP; database RPC is executable only by service_role. Browser direct business/private table grants remain closed. Ownership review is an explicit resource grant, never platform impersonation or bulk backfill.

Browser acceptance: start Vite with loopback Supabase Auth/API and a modern local publishable key, then run `node supabase/tests/integration/jit_ownership_ui.test.mjs <isolated-workdir> <playwright-module-path> [evidence-dir]`. The harness enforces the g1-auth-acceptance-20261229 Docker label and loopback URLs; optional PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH selects an installed local Chromium. It creates synthetic data, retains immutable JIT/audit evidence, and never accepts production credentials. Factor recovery/removal is outside this interface; existing verified factors are never automatically deleted.


> 2026-12-29 — G1 production release completed. The owner-approved G1-01/02/03/04/05/06 and minimal service_role grants are deployed. Earlier local-only/pending rollout notes are historical; this entry is current. PR #15 merged to main as 607178fd671a06520e7f02206e5eb719898e1679. Production functional18/18 PASS; Next: G1-07 actor/audit redaction and verified KPI-source acceptance matrix. JIT/MFA UI, full browser acceptance and legacy Inbox/document ownership review remain; further coding needs separate approval. R-029 is Partial; the whole G1 gate is not complete. [STATUS](STATUS.md).

> 2026-12-29 latest verification: minimal service_role grant migration applied locally; Storage blocker resolved (six/six scenarios), pgTAP 105/105 and real JIT 40/40 PASS. [Latest STATUS](STATUS.md) supersedes older blocker/pending notes below. Browser/local signed URL acceptance and rollout remain separate.


> 2026-12-29 VERIFIED: Docker restored; real fresh replay 42/42, pgTAP 67/67, Edge 8/8, Auth/MFA/JIT 40/40 PASS. [Latest STATUS](STATUS.md) supersedes earlier acceptance-pending notes below for this scope. Storage acceptance is blocked by doc_templates service_role grant 42501; UI/browser and production rollout remain unverified. Rerun: `node supabase/tests/integration/jit_support_access.test.mjs /tmp/ai-concierge-real-auth-20261229` (repo root, Node 22, Supabase CLI/Docker; isolated project label enforced).


VERIFIED: local backend/migration contract only; production and real Auth acceptance pending. [STATUS](STATUS.md), [ADR-002](../adr/ADR-002-privileged-access.md).


| Method | Path (API prefix-relative) | Action |
|---|---|---|
| POST | /admin/support-access/requests | request |
| GET | /admin/support-access/requests | requester list |
| GET | /support-access/requests?tenant_id=… | tenant owner list |
| POST | /support-access/requests/:id/decision | approve / reject |
| POST | /support-access/requests/:id/revoke | revoke |
| GET | /admin/support-access/requests/:id/resource | read |

Each action authenticates Authorization: Bearer with Auth first. JWT metadata and MFA-like headers grant no assurance. Requires AAL2 and TOTP within 300 seconds; step-up can be required again while the grant remains active. JWT session_id/sub/exp are checked; SQL verifies that auth.sessions exists and belongs to the actor. Grants bind to the original session and cannot transfer to another session.

Super Admin requests; Sub Admin cannot. Only an independent active leader/company_admin of the target tenant who is not any platform operator decides. No self-approval. Supplying a JIT ID to native tenant endpoints grants nothing. Read returns only approved fields; no role/password, finance operation, AI, write or binary/download URL authority. Platform writes require Super Admin plus step-up; Sub Admin only GET companies/health.

Request JSON: tenant_id, resource_kind, resource_id, fields, reason, optional ttl_seconds. Kinds: document/task/employee_profile; profile resource_id means employee_profiles.user_id, not the profile row ID. Reason 10–500 characters; TTL 60–1800s (default 900); body at most 8192 bytes; 1–16 fields. TTL starts on approval; pending expires after one hour; five requests/minute. Client cannot set actor/session/expiry/status/approver; unknown request keys are rejected.

Decision body: decision approve or reject; URL ID is canonical. Other-tenant listing/approval is denied. List/response reasons are visible only to requester or authorized tenant owner; never put sensitive content in reasons. Requester or current owner may revoke. Current role/tenant/session state is rechecked on reads/actions. No grant extension or scope-edit endpoint; request new approval.

Read/revoke serialize on the grant row lock. SQL selects the exact tenant/resource; field projection and read audit share one transaction. Audit failure returns no data. private.support_access_events records request/approve/reject/revoke/read/denied identifiers, not reason/content/token. No audit UI/export endpoint; operator-controlled DB evidence remains part of real acceptance.

No MFA enrollment/JIT screens added. Tests use synthetic Auth adapters and focused PGlite; real MFA/logout/full migration/PostgREST/concurrent read-revoke acceptance waits for Docker. Verify SECDEF owner access to private/auth.sessions on real Supabase. Rollout: backup/replay, 20261229000000, 20261229010000, backend, acceptance; separate owner approval for push/deploy. On failure keep JIT closed and never restore uncontrolled platform data grants.

| resource_kind | Allowed fields |
|---|---|
| document | title, content |
| task | title, description, status, priority, due_date, assignee, department |
| employee_profile | first_name, last_name, position, department, hire_date, work_type, work_schedule, salary, salary_currency, passport_number, jshshir, birth_date, address, phone, email |

Errors: 401 UNAUTHORIZED; 403 MFA_STEP_UP_REQUIRED / SUPPORT_ACCESS_DENIED / PLATFORM_SCOPE_DENIED; 409 SUPPORT_STATE_CONFLICT; 422 SUPPORT_INVALID_REQUEST; 429 SUPPORT_RATE_LIMITED; 503 AUTH_UNAVAILABLE / ACCESS_UNAVAILABLE / SUPPORT_ACCESS_UNAVAILABLE.

API prefix: /make-server-6c2837d6/v1 (existing gateway/legacy aliases also registered). Response: {data: …} / {error: {code, message}}.

Sources: [Supabase MFA](https://supabase.com/docs/guides/auth/auth-mfa), [JWT fields](https://supabase.com/docs/guides/auth/jwt-fields), [Auth sessions](https://supabase.com/docs/guides/auth/sessions). Current code and verified tests take precedence over this contract.
