# SPEC.md — AI Business Concierge

> 2026-12-28 JST · Business OS — 目標製品 · **target / planned**; [STATUS](STATUS.md) = runtime. [BUSINESS_OS_DESIGN.md](../BUSINESS_OS_DESIGN.md); [ADR-001](../adr/ADR-001-native-workplace.md) · [ADR-002](../adr/ADR-002-privileged-access.md) · [ADR-003](../adr/ADR-003-finance-erp.md).

## 1. Business OS — 目標製品

50–200名のSMB向けAI-native Business OS / Digital Workplace。日常業務はロール別の自社ワークスペース内で実施。Telegramのbot/channel/group/webhook/API/connectorをすべて対象外にし、内製Messenger、Inbox、通知、AI Concierge、Tasks、Approvals、Docs、Reportsに置換する。他の業務データ連携は個別審査で残せる。

Finance A: 実データに基づく入出金、口座、債権債務、予算、照合、会計連携。Finance B: ERP仕訳、給与、国別税務。SaaS課金とは別。未取得データはnot_available、架空のKPIは禁止。AI COO/CFOは根拠付き提案のみ、機微な操作は人が承認する。

## 2. Roles & permissions

Super Adminはプラットフォーム全体を管理。ただし機密テナントデータへのアクセスは承認・監査・期限/範囲付きJIT grantとMFA（原則read-only）。Sub Adminは委任範囲のみで同等ではない。Ownerは自社、HRは許可された従業員/case、Accountantは財務/給与、Headは自部門、Employeeは本人/担当/共有、任意のSales/Auditorと委任されたAI。API/DB/storage/realtimeでaction/object/field/tenant単位default-deny。

## 3. Native workplace / UX 3.0

ロール別ワークスペースに文書エディタ、安全な表計算、レポート、共同作業/予定/workflow/承認、CRM、AI。Landing UX 3.0はインタラクティブなcommand centerと合成データrole demo、available/plannedを明示、native onboarding、UZ/RU/EN/JA、レスポンシブ/アクセシビリティ。Telegram CTAなし。Officeの完全コピーではない。目標設計のみ。

> 以降は旧onboarding/技術参考。矛盾時は上記決定と正本設計を優先。価格、API/schema、provider、品質値は旧提案であり、稼働証拠でも新規承認契約でもない。

## 4. 技術アーキテクチャ

### 4.1 スタック

| レイヤー | 技術 |
|---|---|
| フロントエンド | React 18 + TypeScript + Vite + Tailwind CSS + Radix UI |
| 状態管理 | Zustand + React Query |
| バックエンド | Supabase Edge Functions（Deno）+ Hono |
| データベース | Supabase PostgreSQL + pgvector |
| 認証 | Supabase Auth（マルチテナント）|
| AI（80%）| Claude Haiku 3.5 |
| AI（20%）| Claude Sonnet 4 |
| 書類生成 | pdf-lib + docx |
| 決済 | Click API + Payme API |
| ホスティング | Netlify + Supabase |
| モニタリング | Sentry |

### 4.2 LLMルーターロジック

```typescript
function routeToLLM(query: string): LLMChoice {
  if (cache.has(query.normalized)) return cache.get(query);
  const complexity = classifyQuery(query);
  if (complexity === 'simple')   return { model: 'claude-haiku-3-5', maxTokens: 500 };
  if (complexity === 'document') return { model: 'claude-sonnet-4',  maxTokens: 2000 };
  if (complexity === 'analysis') return { model: 'claude-sonnet-4',  maxTokens: 1500 };
  return { model: 'claude-haiku-3-5', maxTokens: 800 };
}
```

---

## 5. 品質基準

| 基準 | 標準 |
|---|---|
| AI精度 | 単純な質問で95%以上 |
| ハルシネーション | 価格/日付データで0% |
| 応答時間 | <3秒（Haiku）、<8秒（Sonnet）|
| 「わかりません」| 信頼度<70% → 免責事項 |

---

## 6. SaaS billing / monetization

SaaS billing R-003: Click/Paymeとsubscription lifecycleは計画。新料金/制限はオーナー審査。bot課金なし。企業財務はR-026/R-027。

---

## 7. データベーススキーマ

```sql
subscriptions, payments, ai_conversations, ai_messages, ai_feedback,
doc_templates, doc_generated, sales_bots, catalogs, orders, knowledge_base (pgvector), audit_log, usage_tracking
-- Historical inventory/proposal: not an approved schema; sales_bots legacy retirement review, not target.
```

---

## 8. APIエンドポイント

| グループ | エンドポイント |
|---|---|
| AI | POST /v1/ai/chat、GET /v1/ai/conversations、POST /v1/ai/feedback |
| 書類 | GET /v1/doc-templates、POST /v1/docs/generate |
| ビリング | GET/POST /v1/billing/subscription、POST /v1/billing/webhook/click |
| Admin | GET /v1/admin/stats、GET /v1/admin/tenants |

---

## 9. セキュリティ

Supabase Auth + JWT、RLSとリソース単位policyの検証、Supabase Vault（APIキー）、Zodバリデーション、レート制限、CORS、監査ログ、HTTPS。

---

## 10. 言語

| 言語 | コード | 用途 |
|---|---|---|
| ウズベク語（ラテン文字）| `uz` | 主要言語 |
| ロシア語 | `ru` | 第二言語 |
| English | `en` | ダッシュボード、admin |
| 日本語 | `ja` | Native UI/Docs、実対応を確認 |

---

## 11. 企業登録プロセス

### 11.1 問い合わせの受付

**問い合わせフォームのフィールド:**
- フルネーム / 担当者名
- 会社名
- 納税者番号（任意）
- 電話番号 *
- メール *
- 事業形態（個人 / 合同会社 / 株式会社 / その他）
- 従業員数
- 主な課題（任意）
- 知ったきっかけ

**プロセス:**
1. フォーム送信 → `contact_requests`テーブルに記録
2. super_admin/sub_adminへメール + システム通知
3. Adminが確認 → `contacted` → `invite_sent`
4. システムが会社メールに**一回限りのinvite URL**を送信（48時間有効）

### 11.2 企業登録（Invite URL）

**登録フォーム:**
- 会社: 正式名称、法的形態、納税者番号、住所、銀行口座情報
- Company Admin: 氏名、役職、電話、メール、パスワード

**登録後:**
1. アカウントが`status: "pending_approval"`で作成される
2. Adminが承認 → 会社へ「アカウントが承認されました！」メール
3. 却下の場合 → 会社へメール + 理由

### 11.3 アカウントステータス

```
contact_request → invite_sent → pending_approval → active → suspended / blocked
```

| ステータス | 意味 |
|---|---|
| `contact_request` | フォーム送信済み |
| `invite_sent` | Invite URL送信済み |
| `pending_approval` | 登録済み、承認待ち |
| `active` | アクティブ、フルアクセス |
| `suspended` | 支払い失敗（3日間の猶予）|
| `blocked` | 管理者によるブロック |

---

## 12. 従業員アカウント作成プロセス

### 12.1 HRによるアカウント作成

**新規従業員フォーム:**
- 個人情報: 氏名、生年月日、性別、パスポート、JSHSHIR、電話、メール、住所
- 勤務情報: 役職、部署、ロール、入社日、給与、雇用形態
- 追加情報: 血液型（任意）、緊急連絡先

### 12.2 自動プロセス

```
1. HRがフォームを送信
2. システムがアカウントを作成（status: "password_pending"）
3. 従業員メールにパスワード設定URLを送信（24時間有効）
4. HRへ警告: 「すぐに従業員に電話してください」
5. 従業員がパスワードを設定
6. HRへ警告: 「承認を待っています」
7. HRが承認 → 従業員へ「アカウントが承認されました！」メール
```

### 12.3 従業員アカウントステータス

```
password_pending → password_set → active → blocked
```

| ステータス | 意味 |
|---|---|
| `password_pending` | HRが作成、従業員未設定 |
| `password_set` | パスワード設定済み、HR承認待ち |
| `active` | HR承認済み、フルアクセス |
| `blocked` | HRまたはcompany_adminによるブロック |

---

## 13. ログインと認証ページ

### 13.1 ログインページ

```
- メールとパスワードでログイン
- 「パスワードを忘れた」リンク
- ステータスメッセージ（pending/suspended/blocked）
- 「会社を登録していませんか？」→ 問い合わせフォーム
- 言語セレクター（uz/ru/en/ja）
```

### 13.2 パスワードリセット

```
/login → 「パスワードを忘れた」
→ /forgot-password → メール入力
→ リセットURLをメールに送信（15分有効）
→ /reset-password?token=... → 新しいパスワード
→ /login + 「パスワードが更新されました」
```

### 13.3 お問い合わせページ（`/contact`）

```
対象: 公開（誰でも）
目的: システムを試したい企業の最初のステップ

ページ内容:
  1. 簡単な説明
  2. お問い合わせフォーム
  3. 待機時間: 「1営業日以内に回答」
```

---

## 14. SUPER ADMIN AIシステム

### 14.1 Admin AIアシスタント（`/admin/ai-chat`）

**定型質問:**
- 「今日のシステム状態は？」
- 「過去7日間で最もエラーが多かった企業は？」
- 「チャーンリスクが高い企業はどこ？」

**専門エージェント:**
1. **KBエージェント** — KB不足箇所、新コンテンツ提案、品質分析
2. **サポートエージェント** — 企業問題の分析、迅速な解決策
3. **アナリティクスエージェント** — MRR変化、チャーン確率、利用統計
4. **ヘルスエージェント** — リアルタイムシステム状態監視、異常検知

### 14.2 システムヘルスモニタリング（`/admin/health`）

```
リアルタイムチェック:
  🟢/🔴 Supabase DB（レイテンシ、接続数）
  🟢/🔴 Supabase Auth（応答時間）
  🟢/🔴 Anthropic API（ping、クォータ）
  🟢/🔴 OpenAI API（埋め込みエンドポイント）
  🟢/🔴 Resend Email（配信率）
  🟢/🔴 Netlify（ビルドステータス）

メトリクス（過去24時間）:
  - 総リクエスト数、エラー率、平均応答時間
  - AI使用クレジット、アクティブ企業数
```

---

*SPEC.md — AI Business Concierge v3.0*
*更新: 2026-05-06 — ロールアーキテクチャ、企業オンボーディング、従業員オンボーディング、Admin AI*
