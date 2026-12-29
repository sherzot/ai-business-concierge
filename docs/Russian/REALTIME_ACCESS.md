# G1-06 — Локальный Realtime контракт

> 2026-12-29 — G1 выпущен в production. Одобренные владельцем G1-01/02/03/04/05/06 и минимальные service_role grants развёрнуты. Прежние local-only/pending записи исторические; текущая запись приоритетна. PR #15 объединён с main: 607178fd671a06520e7f02206e5eb719898e1679. Production functional18/18 PASS; Далее: G1-07 — actor/audit redaction и матрица проверки реальных источников KPI. Остаются JIT/MFA UI, полная браузерная проверка и review владельцев старых Inbox/document. Новый код требует отдельного одобрения. R-029 Partial; весь G1 не завершён. [STATUS](STATUS.md).

VERIFIED local only, 2026-12-29. [STATUS](STATUS.md), [ARCHITECTURE](ARCHITECTURE.md). Код/тесты/docs разрешены локально, push/deploy нет.

Browser получает Auth и coalesced public.realtime_invalidations hints. Raw tasks/inbox_items/notifications закрыты browser SELECT/publication. Пять полей marker: id, tenant_id, user_id, resource, created_at (время последнего обновления). Один marker на tenant/user/resource, без business content/source resource ID. INSERT/UPDATE вызывает API refetch, DELETE с пустым new игнорируется. Business DELETE old row не передаётся. Только SECDEF triggers пишут markers, не browser/service-role API.

RLS проверяет recipient, active native role/membership/tenant, отсутствие platform role, actual Auth session, not_after/JWT exp на delivery. Channel name/filter/metadata не даёт прав. Client дополнительно сверяет user/tenant/resource. Old/new reader получает revoke/delete hint, не grant старого доступа. Inbox owner/assigned/shared/explicit department visibility/tenant owner; legacy owner NULL требует review. Notifications проходят own/current task/document/HR SQL RPC, legacy doc/task без связи закрыты.

GET /realtime/access проверяет Auth/DB session/current native membership и возвращает {tenantId,userId,scope}, UI сравнивает role/department fingerprint. Каждый API snapshot авторизуется заново, JIT не превращается в native role. Poll 15s+access fetch timeout 5s: примерно до 20s cache bound в активной JS вкладке, без real-time гарантии сети/scheduler. Channel error/logout/token/user/tenant очищают cache; SUBSCRIBED reconnect/visibility/online получают snapshot. Старый fetch/mutation epoch не commit в новый scope. Full browser E2E отдельно, hooks/transport проверены раздельно.

Rollout только с owner approval: migration -> backend -> frontend -> two-tenant/revoke smoke. Старым клиентам не возвращать raw-table access. Rollback forward/fail-closed, без guessed ownership/backfill legacy notifications. Далее G1-07 actor/audit redaction/verified KPI, UI/browser/ownership review и advisor triage.

Verification: fresh migrations 44/44; pgTAP 136/136 (31 new); live local WebSocket/Auth/Edge 28/28; Deno backend 197/197; frontend 143/143 (16 new), typecheck/build/bundle security PASS. Prior Edge 8/8, JIT 40/40, Storage 6/6 scenarios PASS. Full-index 15 existing logging/risk errors remain; advisors 104 WARN, 0 ERROR. No remote CI/deployment or production Auth actions.

Local commands (Node 22; frontend npm dependencies installed; Docker/Supabase CLI):

```sh
supabase test db --local --workdir /tmp/ai-concierge-realtime-replay-20261229
node supabase/tests/integration/realtime_authorization.test.mjs /tmp/ai-concierge-real-auth-20261229
```

API prefix: /make-server-6c2837d6/v1 (existing aliases preserved). Migration: 20261229115358_realtime_invalidation_authorization.sql. Source tests: realtime_invalidation_contract.test.sql, realtime_authorization.test.mjs, frontend shared hook/AuthSync tests. Local harness enforces loopback URL and g1-auth-acceptance-20261229 Docker project label; prints no credentials.

[Supabase Postgres Changes: DELETE/RLS constraints](https://supabase.com/docs/guides/realtime/postgres-changes) · [Realtime authorization](https://supabase.com/docs/guides/realtime/authorization). This implementation uses Postgres Changes RLS, not cached Broadcast channel authorization.
