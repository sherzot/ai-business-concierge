# G1-04 — ローカルJIT support API

## 2026-12-30 — JIT/MFA UI・ownership を production に反映

Production46 migrations、bright-api80 ACTIVE、verify_jwt=false 維持。20261230025626_ownership_review.sql のみ適用、seed/role/provider/env/secret/他 function deploy なし。Catalog read-back で service-only RPC、browser/anon EXECUTE=false、service private-audit SELECT/DELETE/TRUNCATE=false、RLS+FORCE/append-only trigger 確認。backup→migration→backend→main/Netlify。Netlify ready/published2026-12-30T03:23:37.484Z、commit3b61e3b、以前の ready deploy6b347252df9f21e07fd7ac05/5e5637d。/,/app,/admin/security HTTP200、live index-C_pWeKEK.js に UI/ownership path/正しい production ref、CSP/HSTS、secret-shaped key なしを確認。後続 docs-only commit は app artifact を変更しない。

PR/main CI SUCCESS: PGlite75/75、Deno251/251、frontend37 files/183/183、full backend/frontend typecheck0、fmt/check/lint、deploy-env14/14、production dependency audit0 high/critical、build/security10 files PASS。以前の未変更 local pgTAP194/194・browser23/23 証拠を再利用。実 production Chromium/Auth/Edge smoke36/36 PASS: fresh MFA deny/UI message、2ロールの実 TOTP/AAL2、document/task/Inbox ownership、409 replay、foreign tenant/recipient deny、AAL2 platform ownership403、pending/no read、self-approval deny、独立 owner approve、approved content のみ、browser read/15s auto-hide、mobile390×844 overflow0、revoke/403/UI reload、employee own-MFA-only、assigned owner read200、全 browser Supabase requests は production。Screenshot 確認済。全既存機能 E2E/live AI/provider/production audit-outage injection は未実施。

独立 SQL で synthetic Auth users/memberships/documents/tasks/Inbox/notifications/hints0。Final run は4 users/2 tenants、前2回も各4 users を清掃（計12）。JIT FK/audit のため blocked synthetic tenant1件保持、grant revoked。Ownership listed2/assigned3 は正確な verified actor/recipient、JIT reads2、public metadata audit36保持。Historical audit purge なし。Business counts は preflight と一致 tasks3/docs2/Inbox4/notifications18。Tenant9→10 は blocked fixture のみ。実 legacy owner 変更なし。

Production advisor ERROR0/WARN3/INFO1、既存 public vector/extension versions/leaked-password protection。自動 paid-plan/extension/grant 変更なし。残りは実 legacy owner mapping の owner review、factor recovery/removal、広範 browser regression、historical retention、全 CRUD の atomic human actor/outcome。Finance/models/snapshots は別。G1/R-029 Partial。次は残項目 acceptance/scope review、新規実装は別承認。

[PR17](https://github.com/sherzot/ai-business-concierge/pull/17); [PR CI52669973985](https://github.com/sherzot/ai-business-concierge/actions/runs/52669973985); [main CI52670485590](https://github.com/sherzot/ai-business-concierge/actions/runs/52670485590); [Netlify production6b34791b237126f3a5ea6f6a](https://app.netlify.com/projects/ai-business-concierge1/deploys/6b34791b237126f3a5ea6f6a).

## 2026-12-30 — G1 follow-up — ローカル JIT/MFA UI と所有者レビュー

/app ナビゲーションと /admin/security にセキュリティとアクセス画面を追加。全ロールが自身の TOTP を SDK enroll/challengeAndVerify で登録・step-up。コード/QR/キーは一時 state のみ。直近5分の MFA 判定はサーバーが行う。Super Admin は1リソース・明示 fields/reason/TTL で申請し、有効な native leader/company_admin が独立して承認/却下/取消。Sub Admin と従業員は自身の MFA のみ。書込の自動再試行なし、step-up 後は明示的再読込。UZ/EN/RU/JA 対応。

20261230025626_ownership_review.sql と GET/POST /ownership/review は有効な native leader/company_admin と fresh MFA が必要。service-only RPC が session liveness・tenant・actor・有効な native recipient membership を確認。owner_id NULL/deleted_at NULL の document/task/Inbox のみ、1リソース・明示 owner・confirmed=true。UUID keyset50件と next sentinel、label/ID/部署/日時のみで body は返さない。row lock/409 で並行上書きを拒否。既存 owner/ACL/部署は維持、task/document row_version を増加。所有者と private metadata-only append-only audit は同一トランザクションで、audit 障害時は owner/version を rollback。metadata/exporter/assignee から推測しない。

token/user/tenant/role 変更で security subtree を再生成し、要求取消と private state 消去。JIT projection は最大15秒または grant expiry まで。blur/offline/visibility/hide でも消去し、遅延 read/enrollment が秘密を再表示しない。再表示は毎回新たに権限確認・監査。remote revoke による即時 push 消去保証ではなく、表示済み結果は最大15秒残り得る。localStorage/query persistence なし、HTTP no-store・5s fetch abort。

VERIFIED local: frontend typecheck PASS、37 files/183/183 tests（新規19）。Full server/index.ts+bright-api typecheck0、Deno CI251/251（新規 HTTP9）、targeted ownership/platform36/36、fmt/check/lint PASS。PGlite75/75（新規11）、local upgrade45→46 migrations、pgTAP8 files/194/194（新規35）。実 Chromium/Auth/Edge/PostgreSQL browser acceptance23/23: 2ロールの実 TOTP/AAL2、明示 ownership/atomic audit、409 replay、foreign tenant deny、pending/no read→独立承認→audited read→hide→revoke/403、employee/platform UI 境界。Desktop1440×1000/mobile390×844、横 overflow0、synthetic screenshot 確認済み。全機能の full browser regression ではない。

実 legacy 所有者はオーナーと明示確認する必要があり、本作業では推測割当しない。factor recovery/removal、広範な browser regression、historical retention、全 CRUD の atomic human actor/outcome は別作業。次は local diff/evidence review。rollout は新たな push/deploy 許可後: backup→migration46→backend→frontend→smoke。G1/R-029 は Partial、production は今回変更なし。

Ownership API (prefix-relative):
- GET /ownership/review?kind=document|task|inbox&after=<optional UUID>, X-Tenant-Id; response {items:[{id,label,department,created_at}],members:[{user_id,role,department}]}. UI displays50 of at most51 items; item50 is the next cursor, item51 a sentinel.
- POST /ownership/review, X-Tenant-Id; body {kind,id,owner_id,confirmed:true}. Unknown fields denied, body ≤2048 bytes.409 OWNERSHIP_CONFLICT,403 OWNERSHIP_DENIED,422 OWNERSHIP_INVALID_REQUEST,503 OWNERSHIP_UNAVAILABLE; no raw DB details.
- Both endpoints require verified Auth plus recent TOTP; database RPC is executable only by service_role. Browser direct business/private table grants remain closed. Ownership review is an explicit resource grant, never platform impersonation or bulk backfill.

Browser acceptance: start Vite with loopback Supabase Auth/API and a modern local publishable key, then run `node supabase/tests/integration/jit_ownership_ui.test.mjs <isolated-workdir> <playwright-module-path> [evidence-dir]`. The harness enforces the g1-auth-acceptance-20261229 Docker label and loopback URLs; optional PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH selects an installed local Chromium. It creates synthetic data, retains immutable JIT/audit evidence, and never accepts production credentials. Factor recovery/removal is outside this interface; existing verified factors are never automatically deleted.


> 2026-12-29 — G1 production リリース完了. 所有者が承認した G1-01/02/03/04/05/06 と最小限の service_role grants を production に反映。以前の local-only/pending 記録は履歴であり、本記録が最新。PR #15 を main に統合: 607178fd671a06520e7f02206e5eb719898e1679。 Production functional18/18 PASS; 次は G1-07 の actor/audit redaction と実際の KPI データ源の受入条件。JIT/MFA UI、ブラウザ全体の受入確認、既存 Inbox/document の所有者確認は未完了。追加実装には別途承認が必要。R-029 は Partial、G1 全体の完了ではない。 [STATUS](STATUS.md).

> 2026-12-29最新検証: minimal service_role grant migrationをlocal適用、Storage blocker解消（6/6 scenarios）、pgTAP 105/105、実JIT 40/40 PASS。[最新STATUS](STATUS.md)が以下の旧blocker/pending記述に優先。Browser/local signed URL acceptanceとrolloutは別。


> 2026-12-29 VERIFIED: Docker復旧、実replay 42/42、pgTAP 67/67、Edge 8/8、Auth/MFA/JIT 40/40 PASS。[最新STATUS](STATUS.md)が以下の旧acceptance-pending記述に優先。Storageはdoc_templates service_role grant 42501で停止、UI/browser/production rollout未実施。再試験: `node supabase/tests/integration/jit_support_access.test.mjs /tmp/ai-concierge-real-auth-20261229`（repo root、Node 22、CLI/Docker、isolated project label必須）。


VERIFIED: ローカルbackend/migration契約のみ。Production/実Auth acceptance未実施。[STATUS](STATUS.md)、[ADR-002](../adr/ADR-002-privileged-access.md)。


| Method | Path (API prefix-relative) | Action |
|---|---|---|
| POST | /admin/support-access/requests | request |
| GET | /admin/support-access/requests | requester list |
| GET | /support-access/requests?tenant_id=… | tenant owner list |
| POST | /support-access/requests/:id/decision | approve / reject |
| POST | /support-access/requests/:id/revoke | revoke |
| GET | /admin/support-access/requests/:id/resource | read |

各actionはまずAuthorization: BearerをAuthで検証する。JWT metadataやx-mfa等のheaderに権限はない。AAL2と300秒以内のTOTPが必要で、grant有効中も再step-upが必要になり得る。JWT session_id/sub/expとauth.sessionsの存在・actor所属を確認する。Grantは申請時session固定で別sessionには移せない。

申請はSuper Adminのみ、Sub Admin不可。同tenantの独立active leader/company_adminでplatform operatorでない人だけが判断する。自己承認不可。Native tenant APIにJIT IDを渡しても権限は増えない。Readは承認fieldsのみでrole/password、finance、AI、write、binary/download URL権限はない。Platform書込みはSuper Admin+step-up、Sub Adminはcompanies/health GETのみ。

Request JSON: tenant_id, resource_kind, resource_id, fields, reason, optional ttl_seconds。Kindはdocument/task/employee_profile。Profile resource_idはemployee_profiles.user_idでありprofile行idではない。Reason 10–500文字、TTL 60–1800秒(default 900)、body最大8192 bytes、fields 1–16。TTLは承認時から、pendingは1時間、申請5件/分。Clientはactor/session/expiry/status/approverを設定できず、未知request fieldsは拒否。

Decision bodyはdecision approve/reject。URL IDが正。別tenant list/approval不可。Reasonはrequesterと権限を持つtenant ownerのみ閲覧でき、機密内容を記入しない。Requesterまたは現ownerがrevokeできる。Read/actionごとにrole/tenant/sessionを再確認。延長・scope変更endpointなし、新規承認が必要。

Read/revokeはgrant row lockで直列化。SQLで正確なtenant/resourceを選び、projectionとread auditを同一transactionで確定。Audit失敗時はdataなし。private.support_access_eventsはrequest/approve/reject/revoke/read/deniedの識別子のみ、reason/content/tokenなし。Audit UI/exportは未追加で、operator管理のDB evidenceを実acceptanceで確認する。

MFA enrollment/JIT UI未追加。テストはsynthetic Authとfocused PGlite。実MFA/logout/full migrations/PostgREST/concurrent read-revokeはDocker復旧後。実SupabaseでSECDEF owner/private/auth.sessions privilegesを確認する。Rollout: backup/replay、20261229000000、20261229010000、backend、acceptance。Push/deployは別途owner承認。障害時はJITを閉じ、旧無制限grantsを戻さない。

| resource_kind | Allowed fields |
|---|---|
| document | title, content |
| task | title, description, status, priority, due_date, assignee, department |
| employee_profile | first_name, last_name, position, department, hire_date, work_type, work_schedule, salary, salary_currency, passport_number, jshshir, birth_date, address, phone, email |

Errors: 401 UNAUTHORIZED; 403 MFA_STEP_UP_REQUIRED / SUPPORT_ACCESS_DENIED / PLATFORM_SCOPE_DENIED; 409 SUPPORT_STATE_CONFLICT; 422 SUPPORT_INVALID_REQUEST; 429 SUPPORT_RATE_LIMITED; 503 AUTH_UNAVAILABLE / ACCESS_UNAVAILABLE / SUPPORT_ACCESS_UNAVAILABLE.

API prefix: /make-server-6c2837d6/v1 (existing gateway/legacy aliases also registered). Response: {data: …} / {error: {code, message}}.

Sources: [Supabase MFA](https://supabase.com/docs/guides/auth/auth-mfa), [JWT fields](https://supabase.com/docs/guides/auth/jwt-fields), [Auth sessions](https://supabase.com/docs/guides/auth/sessions). Current code and verified tests take precedence over this contract.
