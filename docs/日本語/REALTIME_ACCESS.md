# G1-06 — ローカルRealtime契約

> 2026-12-29 — G1 production リリース完了. 所有者が承認した G1-01/02/03/04/05/06 と最小限の service_role grants を production に反映。以前の local-only/pending 記録は履歴であり、本記録が最新。PR #15 を main に統合: 607178fd671a06520e7f02206e5eb719898e1679。 Production functional18/18 PASS; 次は G1-07 の actor/audit redaction と実際の KPI データ源の受入条件。JIT/MFA UI、ブラウザ全体の受入確認、既存 Inbox/document の所有者確認は未完了。追加実装には別途承認が必要。R-029 は Partial、G1 全体の完了ではない。 [STATUS](STATUS.md).

VERIFIED local only, 2026-12-29。[STATUS](STATUS.md)、[ARCHITECTURE](ARCHITECTURE.md)。Local実装/テスト/docs承認、push/deploy禁止。

BrowserはAuthとcoalesced public.realtime_invalidationsのrefresh hintsだけを使用。Raw tasks/inbox_items/notificationsはbrowser SELECT/publicationから除外。Markerはid, tenant_id, user_id, resource, created_atの5 fields（created_atは最終更新時刻）。Tenant/user/resource当たり1 marker、本文/source resource IDなし。INSERT/UPDATEでAPI refetch、DELETEの空new rowは無視。Business DELETE old rowはwireに送らない。Marker書込みはSECDEF triggerのみ、browser/service-role API不可。

RLSはdeliveryごとにrecipient、active native role/membership/tenant、platform除外、実Auth session、not_after/JWT expを確認。Channel name/filter/metadataは権限ではない。Clientでもuser/tenant/resource一致を確認。Old/new readerはrevoke/delete hintを受けても旧resource grantを保持しない。Inboxはowner/assigned/shared/explicit department visibility/tenant owner。Legacy owner NULLはreview待ち。Notificationsはown/current task/document/HR SQL RPCで承認、未リンクlegacy doc/taskは閉鎖。

GET /realtime/accessはAuth/DB session/current native membershipを確認し{tenantId,userId,scope}を返す。UIはrole/department fingerprintを比較。API snapshotも毎回承認、JITはnative roleに昇格しない。Poll 15秒+access fetch timeout 5秒でactive JS tabのcache boundは概ね20秒、network/schedulerのreal-time保証ではない。Channel error/logout/token/user/tenant変更でcache消去。SUBSCRIBED reconnect/visibility/onlineでsnapshot。古いfetch/mutation epochは後続scopeにcommit不可。Full browser E2Eは別、hooks/transportを別層で検証。

Owner承認後のrolloutはmigration -> backend -> frontend -> two-tenant/revoke smoke。旧clientのためにraw-table accessを戻さない。Rollbackはforward/fail-closed、legacy notificationへの推測ownership/backfill禁止。次はG1-07 actor/audit redaction/verified KPI、UI/browser/ownership review、advisor triage。

Verification: fresh migrations 44/44; pgTAP 136/136 (31 new); live local WebSocket/Auth/Edge 28/28; Deno backend 197/197; frontend 143/143 (16 new), typecheck/build/bundle security PASS. Prior Edge 8/8, JIT 40/40, Storage 6/6 scenarios PASS. Full-index 15 existing logging/risk errors remain; advisors 104 WARN, 0 ERROR. No remote CI/deployment or production Auth actions.

Local commands (Node 22; frontend npm dependencies installed; Docker/Supabase CLI):

```sh
supabase test db --local --workdir /tmp/ai-concierge-realtime-replay-20261229
node supabase/tests/integration/realtime_authorization.test.mjs /tmp/ai-concierge-real-auth-20261229
```

API prefix: /make-server-6c2837d6/v1 (existing aliases preserved). Migration: 20261229115358_realtime_invalidation_authorization.sql. Source tests: realtime_invalidation_contract.test.sql, realtime_authorization.test.mjs, frontend shared hook/AuthSync tests. Local harness enforces loopback URL and g1-auth-acceptance-20261229 Docker project label; prints no credentials.

[Supabase Postgres Changes: DELETE/RLS constraints](https://supabase.com/docs/guides/realtime/postgres-changes) · [Realtime authorization](https://supabase.com/docs/guides/realtime/authorization). This implementation uses Postgres Changes RLS, not cached Broadcast channel authorization.
