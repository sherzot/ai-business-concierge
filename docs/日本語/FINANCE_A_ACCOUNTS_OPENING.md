# Finance A — 口座と開始残高の計画

> 2026-12-30 · Release outcome: CI52763450798 SUCCESS: backend285/285、frontend42 files/251/251、full backend/frontend typecheck、focused PGlite75/75、deploy-env14/14、build/security/production dependency audit PASS。Netlify attempt6b350bfd4d5cc9d94a19c9fd、2ccba47、state=error: “Canceled build due to no content change”、published_at=null。新 artifact 公開なし、app deployment 成功とは記録しません。Production6b3503b2c9e9b9a8faf17266 (775c0c7)/bright-api81 継続。Forced rebuild/backend redeploy なし。 [STATUS](STATUS.md).

> 2026-12-30 · AB-D04 owner-01 / v0.5: Owner は AB-D04 を承認: accounting/accountant が account/opening を準備・提出、別 active leader/company_admin が確認・承認。Maker は複数 role/session でも self-approve 不可。Leader が maker なら別 checker が必要。誤りは理由付きで差戻し、maker が修正再提出、新 version を再承認。金額を問わず適用。独立 checker 不在なら submitted/no activation。AB-D01…04 owner-approved、AB-D05…08 未承認、4 approved policies+4 open。Cutover/source/professional review と他 gate は維持。 Owner は deployment 開始を依頼。既存25ファイル docs-only FA-05 release を GitHub → CI → Netlify production で公開。Accounts/openings は未実装で、公開はその deployment や coding/SQL/実 activation 承認を意味しません。Backend/schema/env/secrets 不変。結果 PENDING、次の entry で証拠記録。

> 2026-12-30 · AB-D03 owner-01 / v0.4: Owner は AB-D03 を承認: UZS/USD/EUR/RUB は小数最大2桁、JPY は整数、整数部分最大12桁。上限999999999999.99、JPY999999999999。余剰小数は拒否し自動丸めなし。Opening は0または正、negative opening/overdraft は延期。Account/opening 金額に適用し CBU rate 精度には適用しません。技術的上限であり支出承認 limit ではありません。AB-D01…03 owner-approved、AB-D04…08 未承認、3 approved policies+5 open。実 cutover 日/source/会計 review、FX rounding/revaluation と FA01-D-09 の残項目は未完了、schema/implementation 未承認。

> 2026-12-30 · AB-D02 owner-01 / v0.3: Owner は会社/tenant ごとに一つの cutover 日付という方針を承認。Opening は Asia/Tashkent 日初直前残高、その日初から後続取引を別計上。月初開始を推奨し、実際の日付は後日 pilot company と会計担当が決定。1月1日は例であり選択日ではありません。Source evidence/会計 review は未完了、FA01-D-07 全体は未完了。AB-D01 と AB-D02 policy owner-approved、AB-D03…08 未承認、2 approved policies+6 open。Coding/実 activation/push/deploy 承認ではありません。

> 2026-12-30 · AB-D01 owner-01 / v0.2: Owner は UZS/USD/EUR/JPY/RUB の口座、1口座1通貨、UZS activation 先行を明示承認。Foreign account は draft として準備し、opening activation は historical CBU/rounding と他の関連 gate 完了まで停止。AB-D01 owner-approved、AB-D02…08 未承認、1 approved+7 open。FA-01 の20決定完了や coding/real-data/push/deploy 承認を意味しません。R-026 Partial — deployed read-only estimator は不変。

2026-12-30 · FA-05 plan v0.5 · **提案、実装は未承認**。今回の依頼は作業・権限・順序の文書化のみです。ローカル文書のみを変更し、コード/SQL/config/push/deploy は行いません。以下の新しい規則は承認済みではありません。[正本](../FINANCE_A_ACCOUNTS_OPENING.md)、[方針](FINANCE_A_POLICY.md)、[状態](STATUS.md)、[監査](../AUDIT_KPI_CONTRACT.md)、[ADR-002](../adr/ADR-002-privileged-access.md)、[ADR-003](../adr/ADR-003-finance-erp.md)。

## 1. 確認済みの基盤と不足

Local main@4ce28f6。foundation.ts は5通貨と exact decimal estimator、routes/finance.ts は POST /finance/estimate のみ、FinancePage は estimator です。確認した migrations に finance account/opening テーブルはありません。保存制約、action 権限、cutover/precision/source 方針、独立 checker、atomic actor/audit/idempotency、口座/review UI、実 DB acceptance が必要です。appendAudit は独立 INSERT で、金融更新との atomicity はありません。既存 MFA helper は AAL2 と300s以内 TOTP を検査しますが、finance write への適用は提案段階です。

直近の記録済み production は PR19/bright-api81、46 role/browser +14 artifact +16 visual checks。今回は production を再検証していません。R-026 は **Partial — deployed read-only estimator**。SaaS payments/subscriptions、HR salary、company profile の銀行情報を口座台帳や開始残高の根拠にしません。

## 2. 最小の実装単位

Cash/bank account カード、一つの initial opening、独立 review、atomic activation を提案します。口座は現金/銀行資産で、ERP chart of accounts ではありません。1口座1固定通貨。UZS/USD/EUR/JPY/RUB で draft、最初の activation は UZS。Foreign activation は historical FX/rounding 承認・試験まで停止します。

カードは tenant/unique code/name/type/currency/state/creator/version、銀行表示は安全な alias/last4 のみ。Opening は account/cutover/元の decimal amount/source type と管理された reference/private note/policy/version/makers/checker。全銀行情報、credential、upload/export/connector は対象外。証拠ファイルには別途 Storage/ACL/retention 契約が必要です。明示して承認した0と opening 未登録を区別。Pilot は nonnegative を提案し、overdraft は別承認とします。

表示は「cutover 時点の承認済み開始残高」。現在の銀行残高/revenue/cash-flow/profit とは表示しません。取引はまだなく、全体 finance KPI は unavailable。FX 根拠なく異なる通貨を合計しません。最新 estimator 値で過去の保存評価を置換しません。将来の FX snapshot は requested/effective date、CBU/rate/nominal/fetched_at、calculation/policy version を保持し、network 呼出しは DB lock 外です。Initial effect は1口座1回、posted amount/currency/cutover は不変。誤りは利用を停止して承認済み linked correction/reversal で対応。Archive/recreate による重複 opening を禁止。Archive は履歴を残し、出金や会計期間締めを意味しません。

## 3. 8決定 — 4方針承認済み、4未承認

実口座の対応には owner 管理の安定した非 credential `source_account_ref` が必要です。Tenant/type/reference/currency は archive を含め unique。Last4/name は表示のみ。Checker が mapping を確認し、新 code で同じ口座の opening を重複登録できません。外部銀行照合の実施を主張するものではありません。

| ID | 推奨案 / 承認者と blocker |
|---|---|
| AB-D01 | **Owner 承認済み:** UZS/USD/EUR/JPY/RUB の口座、1口座1通貨、UZS activation を先行。 | 現在の会話で明示承認、2026-12-30。Scope 決定のみ、coding/実 activation 承認ではなく、他 gate は未完了。 |
| AB-D02 | **Owner が日付方針を承認:** tenant の一つの cutover date、Asia/Tashkent 日初直前残高、日初から後続取引。月初推奨。 | 現 chat 明示承認、2026-12-30。実日付は後日 pilot company/会計担当と決定、evidence/review 未完了。実 activation/FA01-D-07 closure は未承認。 |
| AB-D03 | **Owner 承認:** UZS/USD/EUR/RUB 小数最大2桁、JPY 整数、整数12桁。Max999999999999.99 (JPY999999999999)、余剰小数拒否、自動丸めなし、opening≥0。 | 現 chat 明示承認、2026-12-30。CBU precision は別、technical bound で approval limit ではない。DB representation/implementation、FX rounding/FA01-D-09 会計 review は未完了。 |
| AB-D04 | **Owner 承認:** accounting/accountant が準備、別 active leader/company_admin が承認。Self/multi-role bypass 禁止。Leader-maker は別 checker 必須。理由付き reject、edit/resubmit/reapprove、全金額。 | 現 chat 明示承認、2026-12-30。Checker 不在: submitted/no activation。実 checker は pilot で決定、MFA AB-D05 は別。 |
| AB-D05 | Approval/activation/archive は verified AAL2+300s以内 TOTP、read/draft は active session。Owner/security D-11。 |
| AB-D06 | Verified manual reference/private note、file/export は後続。4 native finance role が tenant 内 read。Owner/会計担当 D-16/D-17、evidence minimum/ACL/実データ retention review 必須。保存期間は未設定。 |
| AB-D07 | Posted opening は不変、draft cancel/archive、correction は別承認。Owner/会計担当 D-12、実データ activation 前に安全な recovery が必要。 |
| AB-D08 | Foreign opening は historical CBU snapshot、最新 estimate は使わない。Owner/会計担当 D-02/D-09、別 FX batch。D-06 bank/import は延期のまま。 |

AB-D01…04 policy は **owner 承認済み**、AB-D05…08 は **4未承認提案**。AB-D02 実日付/source/会計 review と real-data gate は未完了。 FA-01 gate は未完了です。 FA-01 の20決定の状態は変えません。各 local slice に無関係な全20件完了は要求せず、関連 blocker の合意と別 coding 承認で synthetic local 作業が可能です。実 activation は cutover/precision/checker/MFA/source/integrity/audit/recovery が前提。Foreign は AB-D08 も必要。Production 公開は別承認です。

## 4. 権限の提案

許可はすべて active native session/tenant/membership、現在の DB role、同 tenant object に限定。Estimator 権限から write を自動付与しません。Accounting/accountant alias は action 単位で合意します。

| 操作 | leader/company_admin | accounting/accountant | hr/manager/department_head/employee | super_admin/sub_admin/unknown |
|---|---|---|---|---|
| List/detail | Tenant read | Tenant read | 拒否 | 拒否 |
| Create draft | Maker として | Maker として | 拒否 | 拒否 |
| Edit/cancel/submit/withdraw | 自分の draft、state/version 検査 | 自分の draft、state/version 検査 | 拒否 | 拒否 |
| Reject submitted | 独立 checker、理由必須 | 拒否 | 拒否 | 拒否 |
| Approve+effect+activate | 独立 checker+fresh MFA | 拒否 | 拒否 | 拒否 |
| Archive active | Fresh MFA、履歴保持 | 拒否 | 拒否 | 拒否 |
| Posted edit/delete/currency/date change | 拒否 | 拒否 | 拒否 | 拒否 |
| Finance JIT/export/role grant/payment | 対象外 | 対象外 | 拒否 | 拒否 |

作成者、amount/date/source 編集者、submitter はその version の maker。Role/session 切替や owner 移転で self-approval を回避できません。Leader は他人の draft を編集せず reject。Department label は bank read 権限になりません。Mixed platform/native identity を拒否。既存 JIT の document/task/employee_profile 範囲を finance へ拡張しません。AI に自律的 maker/checker/payment tool は付与しません。

## 5. 整合性と境界

Account draft → active → archived、opening draft → submitted → posted。Reject/withdraw は submitted version を終了し、新 draft version が必要です。Approval+initial effect+activation+verified human audit を一つの commit にし、approved だけ残る中間状態を作りません。Posted は opening の登録で、ERP journal/payment ではありません。

未実装の route 案: GET/POST /finance/accounts、GET /finance/accounts/:id、PATCH /finance/accounts/:id/draft、POST /finance/accounts/:id/opening、PATCH /finance/openings/:id/draft、POST /finance/openings/:id/{submit,withdraw,reject,approve}、POST /finance/accounts/:id/archive、明示的 draft cancel。既存 bright-api prefix を維持。Body allowlist で actor/role/tenant/status/approved_by/balance injection を拒否。expected_version と tenant/action/actor scope の idempotency fingerprint/receipt。同 key/body は1 effect、異なる body は409、replay も現在の権限を再検査。詳細 error/size/rate-limit は03で review。

モデル案: Account、OpeningProposal/immutable version、AcceptedOpening、MutationReceipt、finance audit。Composite tenant FK、tenant-code unique、initial opening unique、state/version 制約。Private/RLS default-deny、browser table CRUD/privileged RPC EXECUTE 禁止。Server は必要な service-only read/transition RPC のみ、broad/default/table-DML grant 禁止。SECDEF は fixed search_path、minimal owner/grants、内部 tenant/session/role 検査。

Transaction は account/proposal と関連 authorization row を一定順で lock/check。Commit 境界で active session/membership/tenant、maker/checker/version/trusted fresh MFA を再検査します。Hono verified context を trusted port で渡し、caller identity flag を信頼しません。Revoke/approve の serialization を実証: revoke が先なら write 拒否、commit が先ならその後の access 拒否。並行 approval も1 effect。Provider/network/notification は lock 外、notification は commit 後の最小 metadata、新しい raw Realtime publication は追加しません。

Atomic audit は actor/action/target/version/outcome/server trace/policy のみ、amount/bank/private note/token は記録しません。正確な値は ACL-protected immutable business version に保存。Write audit failure は rollback、read audit は disclosure 前 fail-closed。appendAudit だけでは不十分で、過去 audit は保持します。Private/no-store、scope/logout/deny/offline/hidden 時の state clear、late response 排除、reconnect 再認証。Mutation 自動 retry は行わず、timeout は authorized idempotency status lookup を使用。

## 6. 実施順序 — すべて Planned

| ID | 作業 / 依存と完了証拠 |
|---|---|
| FA-05-01 | 関連8提案、cutover/source/precision/checker、synthetic expected 値を合意。Coding は別承認。 |
| FA-05-02 | Action/field/role executable permission 契約。01後、native/platform/maker/MFA negative matrix。 |
| FA-05-03 | API/DB/numeric/locks/revoke/idempotency/actor-audit/grants/rollback review。01–02後。 |
| FA-05-04 | Minimal local migration/transactional RPC。03+coding 承認後、synthetic replay+upgrade/pgTAP、破壊的 reset 禁止。 |
| FA-05-05 | Account draft/list/detail/edit/cancel domain/API。04後、unit/HTTP tenant/role/version/injection。 |
| FA-05-06 | UZS opening draft/submit/withdraw/reject/atomic activate。04–05後、実 DB race/retry/self/MFA/revoke/audit rollback。 |
| FA-05-07 | Native accounts/card/opening/review/history UI。05–06後、4言語/mobile/themes/keyboard/missing-zero-error-conflict-MFA。 |
| FA-05-08 | Archive と安全な error/recovery。06–07後、履歴保持/no reopen/delete/currency swap。Recovery 未解決なら実データ停止。 |
| FA-05-09 |2 tenant/9 role+manager alias、実 local Auth/PostgREST/DB/browser。04–08後、16 scenario/cleanup/G1/estimator regression。 |
| FA-05-10 | 別 historical CBU/rounding FX sub-batch。AB-D08/D-09+06/09。Foreign の blocker、local UZS は独立。 |
| FA-05-11 | Local owner review、4言語 docs/checkpoint、typecheck/tests/build/security。09後。 |
| FA-05-12 | 別 push/deploy 承認後のみ backup/restore readiness → migration → backend → frontend → production smoke/cleanup。11後。 |

決定 → permission/API/DB → local DB → accounts → UZS approval → UI/recovery → local acceptance → review。Transactions/AR/AP/payroll/import/closing/ERP へ拡大しません。実 opening 後の rollback は write 停止、audit/version 保持、互換 UI/forward fix。Table drop は禁止、restore は別管理判断です。

## 7. 計画した16 acceptance scenario

| ID | 期待する確認 |
|---|---|
| AB-T01 |2 tenant list/detail/write/FK/receipt isolation。 |
| AB-T02 |9 role+manager、revoked/blocked/unknown/mixed platform 拒否。 |
| AB-T03 | Own draft/state/version、privileged/bank field injection 拒否。 |
| AB-T04 | Role/session/owner/edit による self-approval 禁止、checker 不在 submitted。 |
| AB-T05 | Real AAL2/fresh/expired300s TOTP、logout/expiry、並行 revoke/block/approve。 |
| AB-T06 | Scale/max/decimal/negative/extra precision、explicit zero と missing。 |
| AB-T07 | Cutover/Tashkent/source、将来 historical-import overlap 契約 fixture。 |
| AB-T08 | Retry idempotency/changed payload409/timeout status/revoked replay 拒否。 |
| AB-T09 | Parallel approval/proposal/submit-edit は1 effect、stale409、partial activation なし。 |
| AB-T10 | Atomic audit-outage rollback/read 拒否、exact business values/redacted logs。 |
| AB-T11 | Browser table/RPC/PostgREST embedding/service-DML/SECDEF grants/search_path。 |
| AB-T12 | Posted 不変、archive 履歴保持、no reopen/duplicate。 |
| AB-T13 | Foreign draft/activation gate、historical FX/outage/date/nominal/rounding/revaluation は別 fixture。 |
| AB-T14 |4言語/mobile/themes/keyboard、error/conflict/MFA/double click/switch/late/offline/reconnect。 |
| AB-T15 | Opening は revenue/cash-flow/current-bank KPI 対象外、estimator/billing 分離。 |
| AB-T16 | Synthetic replay+upgrade/backup-recovery rehearsal/cleanup/audit retention/owner data 保持。 |

これは scenario ID で実行済み test 数ではありません。今回は docs link/ID parity/source 不変のみを確認し、app tests/build/migration/browser/remote は0。[PLAN](PLAN.md)、最新 [DEVLOG](DEVLOG.md) が引継ぎです。次は FA-05-01 / AB-D05 finance MFA、その後 AB-D06…08、今は implementation/publication 承認を求めません。
