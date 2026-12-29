# G1-04 — Local JIT support API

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
