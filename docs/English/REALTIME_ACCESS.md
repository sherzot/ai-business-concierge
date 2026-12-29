# G1-06 — Local Realtime contract

> 2026-12-29 — G1 production release completed. The owner-approved G1-01/02/03/04/05/06 and minimal service_role grants are deployed. Earlier local-only/pending rollout notes are historical; this entry is current. PR #15 merged to main as 607178fd671a06520e7f02206e5eb719898e1679. Production functional18/18 PASS; Next: G1-07 actor/audit redaction and verified KPI-source acceptance matrix. JIT/MFA UI, full browser acceptance and legacy Inbox/document ownership review remain; further coding needs separate approval. R-029 is Partial; the whole G1 gate is not complete. [STATUS](STATUS.md).

VERIFIED local only, 2026-12-29. [STATUS](STATUS.md), [ARCHITECTURE](ARCHITECTURE.md). Local implementation/tests/docs authorized; no push/deploy.

Browser uses Auth and coalesced public.realtime_invalidations refresh hints only. Raw tasks/inbox_items/notifications are not browser-readable or published. Five marker fields: id, tenant_id, user_id, resource, created_at; created_at tracks the last marker update. One marker per tenant/user/resource, no business content/source resource ID. Client INSERT/UPDATE signals cause API refetch; empty new rows on DELETE are ignored. Business DELETE old rows never reach the wire. Only SECDEF triggers write markers, not browser/service-role API clients.

RLS requires current recipient, active native role/membership/tenant, global platform exclusion, actual Auth session, not_after and JWT exp. Postgres Changes rechecks on delivery; channel names/filters/metadata are not authority. Client also checks user/tenant/resource. Old/new readers may receive ACL revoke/delete hints without retaining old resource access. Inbox is owner/assigned/shared/explicit department visibility or tenant owner; unknown legacy owners require review. Notifications use own/current task/document/HR SQL RPC authorization; unlinked legacy doc/task notifications remain closed.

GET /realtime/access verifies Auth/DB session/current native membership and returns {tenantId,userId,scope}. UI compares role/department fingerprints. API snapshots independently authorize; JIT does not become a native role. Poll 15s plus access fetch timeout 5s gives an approximately 20s cache bound in an active JS tab, not a real-time network/scheduler guarantee. Channel errors/logout/token/user/tenant changes clear cache. SUBSCRIBED reconnect, visibility and online trigger fresh snapshots. Superseded fetch/mutation epochs cannot commit to a later scope. Full browser E2E remains separate; hooks and transport were verified independently.

Owner-approved rollout order: migration -> backend -> frontend -> authenticated two-tenant/revoke smoke. Never restore raw-table access for older clients. Rollback forward/fail-closed, without guessed ownership/backfill for legacy notifications. Next G1-07 actor/audit redaction and verified KPI; UI/browser/ownership review and advisor triage remain.

Verification: fresh migrations 44/44; pgTAP 136/136 (31 new); live local WebSocket/Auth/Edge 28/28; Deno backend 197/197; frontend 143/143 (16 new), typecheck/build/bundle security PASS. Prior Edge 8/8, JIT 40/40, Storage 6/6 scenarios PASS. Full-index 15 existing logging/risk errors remain; advisors 104 WARN, 0 ERROR. No remote CI/deployment or production Auth actions.

Local commands (Node 22; frontend npm dependencies installed; Docker/Supabase CLI):

```sh
supabase test db --local --workdir /tmp/ai-concierge-realtime-replay-20261229
node supabase/tests/integration/realtime_authorization.test.mjs /tmp/ai-concierge-real-auth-20261229
```

API prefix: /make-server-6c2837d6/v1 (existing aliases preserved). Migration: 20261229115358_realtime_invalidation_authorization.sql. Source tests: realtime_invalidation_contract.test.sql, realtime_authorization.test.mjs, frontend shared hook/AuthSync tests. Local harness enforces loopback URL and g1-auth-acceptance-20261229 Docker project label; prints no credentials.

[Supabase Postgres Changes: DELETE/RLS constraints](https://supabase.com/docs/guides/realtime/postgres-changes) · [Realtime authorization](https://supabase.com/docs/guides/realtime/authorization). This implementation uses Postgres Changes RLS, not cached Broadcast channel authorization.
