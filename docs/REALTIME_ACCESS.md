# G1-06 — Lokal Realtime kontrakti

> 2026-12-29 — G1 production release yakunlandi. Owner tasdiqlagan G1-01/02/03/04/05/06 va minimal service_role grantlari productionga chiqarildi. Oldingi local-only/pending rollout qaydlari tarixiy; ushbu entry joriy holat. PR #15 main’ga 607178fd671a06520e7f02206e5eb719898e1679 bilan merge qilindi. Production functional18/18 PASS; Keyingi ish: G1-07 actor/audit redaction va haqiqiy KPI manbalari uchun acceptance matritsasi. JIT/MFA UI, full browser acceptance va legacy Inbox/document ownership review qolgan; yangi coding alohida tasdiq bilan. R-029 Partial; butun G1 yakunlandi deyilmaydi. [STATUS](STATUS.md).

VERIFIED local only, 2026-12-29. [STATUS](STATUS.md), [ARCHITECTURE](ARCHITECTURE.md). G1-06 coding/test/docs ruxsati bor, push/deploy yo‘q.

Browser Auth va coalesced `public.realtime_invalidations` orqali faqat qayta yuklash signalini oladi. Raw tasks/inbox_items/notifications browser SELECT va publication’dan yopilgan. Markerning 5 maydoni: id, tenant_id, user_id, resource, created_at; created_at markerning oxirgi o‘zgarish vaqtiga yangilanadi. Bir tenant/user/resource uchun bitta marker, biznes kontenti va source resource ID yo‘q. Client INSERT/UPDATE signalini API refetchga aylantiradi; DELETE payloadidagi bo‘sh new row ishlanmaydi. Eski business DELETE satri wire’ga chiqmaydi. Marker yozish faqat SECDEF triggerda; browser va service-role API to‘g‘ridan yozolmaydi.

RLS current recipient, active native role/membership/tenant, global platform exclusion, Auth session row, not_after va JWT exp talab qiladi. Postgres Changes deliveryda qayta tekshiradi; faqat kanal nomi/filter/claim metadata vakolat emas. Signalni olayotgan user tenant/resource mosligini ham tekshiradi. Source old/new o‘quvchisi ACL o‘zgarsa revoke/delete signali olishi mumkin; bu eski resursga qayta kirish granti emas. Inbox owner/self-assigned/shared/explicit department visibility yoki tenant owner. Legacy owner NULL owner reviewgacha yopiq. Notifications own va current task/document/HR vakolati bilan SQL RPCdan; legacy doc/task manba topilmasa yopiq.

GET /realtime/access verified Auth + DB session + current native membership bilan {tenantId,userId,scope} qaytaradi. UI scope role/department fingerprintini solishtiradi. Har API refetch ham mustaqil authorize qilinadi; JIT normal native rolga aylantirilmaydi. Scope poll 15s, access fetch timeout 5s: faol JS tabdagi silent revoke uchun taxminan 20s cache bound, tarmoq/JS scheduler real-time kafolati emas. Channel error/logout/token/user/tenant o‘zgarishi cache clear qiladi. Reconnect SUBSCRIBED, visibility va online snapshotni qayta oladi. Eskirgan fetch/mutation epochlari keyingi scope cache’iga commit qilolmaydi. Browser UI E2E alohida, hooks va transport qatlamlari tekshirildi.

Rollout owner approval bilan migration -> backend -> frontend -> authenticated two-tenant/revoke smoke. Eski klientlarni raw-table permission qayta ochish bilan qo‘llab-quvvatlamaslik. Rollback forward/fail-closed; legacy owners yoki eski doc notifications’ga taxminiy backfill yo‘q. Asosiy keyingi ish G1-07 actor/audit redaction va haqiqiy KPI; UI/browser/ownership review va advisor triage qolgan.

Verification: fresh migrations 44/44; pgTAP 136/136 (31 new); live local WebSocket/Auth/Edge 28/28; Deno backend 197/197; frontend 143/143 (16 new), typecheck/build/bundle security PASS. Prior Edge 8/8, JIT 40/40, Storage 6/6 scenarios PASS. Full-index 15 existing logging/risk errors remain; advisors 104 WARN, 0 ERROR. No remote CI/deployment or production Auth actions.

Local commands (Node 22; frontend npm dependencies installed; Docker/Supabase CLI):

```sh
supabase test db --local --workdir /tmp/ai-concierge-realtime-replay-20261229
node supabase/tests/integration/realtime_authorization.test.mjs /tmp/ai-concierge-real-auth-20261229
```

API prefix: /make-server-6c2837d6/v1 (existing aliases preserved). Migration: 20261229115358_realtime_invalidation_authorization.sql. Source tests: realtime_invalidation_contract.test.sql, realtime_authorization.test.mjs, frontend shared hook/AuthSync tests. Local harness enforces loopback URL and g1-auth-acceptance-20261229 Docker project label; prints no credentials.

[Supabase Postgres Changes: DELETE/RLS constraints](https://supabase.com/docs/guides/realtime/postgres-changes) · [Realtime authorization](https://supabase.com/docs/guides/realtime/authorization). This implementation uses Postgres Changes RLS, not cached Broadcast channel authorization.
