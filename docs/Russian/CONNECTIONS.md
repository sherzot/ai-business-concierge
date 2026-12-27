# CONNECTIONS.md — Внешние сервисы и интеграции

> 2026-12-28 JST: Telegram sunset is the target; no new bot provision or activation. [BUSINESS_OS_DESIGN.md](../BUSINESS_OS_DESIGN.md); [STATUS](STATUS.md) records actual runtime. Other setup sections remain reference, verify environment and owner approval before any production operation.

> AI Business Concierge — руководство по настройке всех внешних соединений
> Версия: 1.1 · Обновлено: 2026-07-24 (production audit)
> Владелец: Sher (PM/PL)

---

## Содержание

1. [Матрица статусов](#1-матрица-статусов)
2. [Supabase](#2-supabase)
3. [Anthropic Claude](#3-anthropic-claude)
4. [OpenAI](#4-openai)
5. [Telegram — retired target / legacy only](#5-telegram--retired-target--legacy-only)
6. [Click & Payme](#6-click--payme)
7. [Resend](#7-resend)
8. [Sentry](#8-sentry)
9. [Netlify](#9-netlify)
10. [Проверка соединений](#10-проверка-соединений)

---

## 1. Матрица статусов

| Сервис | Фаза | Статус (2026-07-24) | Необходимые секреты |
|---|---|---|---|
| Supabase | 0 | ✅ ACTIVE_HEALTHY | `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `JWT_SECRET` |
| Anthropic Claude | 0 | ✅ Secret есть; smoke test не выполнен | `ANTHROPIC_API_KEY` |
| OpenAI (embedding) | 0 | ✅ Secret есть; KB smoke test не выполнен | `OPENAI_API_KEY` |
| Sentry | 0 | ⚠️ опционально | `SENTRY_DSN` |
| Resend | 1 | ⚠️ Secrets есть; delivery не подтверждён | `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `RESEND_WEBHOOK_SECRET` |
| Click | 3 | ❌ позже | `CLICK_MERCHANT_ID`, `CLICK_SERVICE_ID`, `CLICK_SECRET_KEY` |
| Payme | 3 | ❌ позже | `PAYME_MERCHANT_ID`, `PAYME_KEY` |
| Netlify | 0 | ✅ уже настроен | — |

---

## 2. Supabase

### 2.1 Получение данных проекта

1. https://supabase.com → Dashboard → Projects → ваш проект
2. Страница **Settings → API Keys / Connect**:
   - `Project URL` → `SUPABASE_URL`
   - Publishable key (`sb_publishable_...`) → frontend `VITE_SUPABASE_PUBLISHABLE_KEY`
   - Legacy `anon` → `SUPABASE_ANON_KEY` только для переходной JWT compatibility backend/Edge Functions
   - Ключ `service_role` → `SUPABASE_SERVICE_ROLE_KEY` (**секретный!**)
   - `JWT Secret` → `JWT_SECRET`

### 2.2 Push миграций

```bash
supabase link --project-ref <your-project-ref>
supabase db push
supabase db remote sql --query "select * from phase0_rls_health;"
```

### 2.3 Деплой Edge Functions

```bash
supabase functions deploy server --project-ref <ref>
```

### 2.4 Установка секретов

```bash
supabase secrets set ANTHROPIC_API_KEY=sk-ant-... --project-ref <ref>
supabase secrets set OPENAI_API_KEY=sk-... --project-ref <ref>
supabase secrets set JWT_SECRET=... --project-ref <ref>
```

---

## 3. Anthropic Claude

### 3.1 Создание ключа

1. https://console.anthropic.com → регистрация
2. **Settings → API Keys → Create Key**
3. Тип ключа: `Production`
4. Имя ключа: `ai-business-concierge-prod`
5. Скопируйте `sk-ant-api03-...` — он больше не будет показан!

### 3.2 Настройка

```bash
ANTHROPIC_API_KEY=sk-ant-api03-...
supabase secrets set ANTHROPIC_API_KEY=sk-ant-api03-... --project-ref <ref>
```

### 3.3 Smoke test

```bash
curl -X POST "https://<your-project>.supabase.co/functions/v1/server/v1/ai/chat" \
  -H "Authorization: Bearer <user-jwt>" \
  -H "X-Tenant-Id: <tenant-id>" \
  -H "Content-Type: application/json" \
  -d '{"message": "Привет! Кто ты?", "locale": "ru"}'
```

---

## 4. OpenAI

Нужен только для **эмбеддингов** (text-embedding-3-small). Не используется для инференса Claude.

### 4.1 Ключ

1. https://platform.openai.com/api-keys → **Create new secret key**
2. Права: `Restricted` → только embeddings
3. Название: `aibc-embedding-only`

### 4.2 Настройка

```bash
supabase secrets set OPENAI_API_KEY=sk-... --project-ref <ref>
```

---

## 5. Telegram — RETIRED TARGET / legacy only

AI-native Business OS и Digital Workplace для SMB с 50–200 сотрудниками. Ежедневная работа — в собственных role-based рабочих пространствах. Telegram: бот, канал, группа, webhook, API и connector полностью исключены из цели; функции заменят внутренние Messenger, Inbox, уведомления, AI Concierge, Tasks, Approvals, Docs и Reports. Другие согласованные data connectors возможны.

> Do not provision keys, set webhook, deploy or activate this connector. Runtime is unchanged; future decommission only via R-031 and owner-approved transition. [BUSINESS_OS_DESIGN.md](../BUSINESS_OS_DESIGN.md).

---

## 6. Click & Payme

> ⚠️ Фаза 3 (Неделя 10-13). Настройка сейчас не обязательна, но аккаунт лучше открыть заранее (KYC занимает время).

### 6.1 Click

1. https://merchant.click.uz → регистрация
2. Prepare URL: `.../billing/webhook/click/prepare`
3. Complete URL: `.../billing/webhook/click/complete`

### 6.2 Payme

1. https://merchant.payme.uz → заявка
2. Webhook URL: `.../billing/webhook/payme`

---

## 7. Resend

> Фаза 1 (Неделя 3-5). Email-уведомления через Resend.

1. https://resend.com → Sign up
2. **API Keys → Create API Key** → `aibc-prod`

```bash
supabase secrets set RESEND_API_KEY=re_... --project-ref <ref>
supabase secrets set RESEND_WEBHOOK_SECRET=whsec_... --project-ref <ref>
```

---

## 8. Sentry

### 8.1 Создание проекта

1. https://sentry.io → New Project
2. Для **Browser/React**: `ai-business-concierge-frontend` → DSN → `VITE_SENTRY_DSN`
3. Для **Node/Deno**: `ai-business-concierge-backend` → DSN → `SENTRY_DSN`

### 8.2 Настройка

```bash
# Frontend (.env)
VITE_SENTRY_DSN=https://...@o123.ingest.sentry.io/456
VITE_SENTRY_ENVIRONMENT=production

# Backend
supabase secrets set SENTRY_DSN=https://...@o123.ingest.sentry.io/789 --project-ref <ref>
```

---

## 9. Netlify

### 9.1 Деплой фронтенда

1. https://app.netlify.com → New site from Git
2. Build settings:
   - Base directory: `frontend`
   - Build command: `npm run validate:deploy-env && npm run build`
   - Publish directory: `frontend/dist`

### 9.2 Redirect (SPA fallback)

В `frontend/public/_redirects`:
```
/*    /index.html   200
```

### 9.3 Branch previews

Netlify автоматически создаёт preview для каждого PR. Контексты preview/branch/dev подключаются только к отдельному staging-проекту Supabase. Не назначайте production project ref или publishable key контексту `All`; `validate:deploy-env` блокирует неправильную пару context/project во время build. Реальные production data в staging не копируются.

---

## 10. Проверка соединений

```bash
# Health
curl https://<project>.supabase.co/functions/v1/server/health
# → { "status": "ok" }

# AI чат
curl -X POST https://<project>.supabase.co/functions/v1/server/v1/ai/chat \
  -H "Authorization: Bearer <jwt>" \
  -H "X-Tenant-Id: <tid>" \
  -H "Content-Type: application/json" \
  -d '{"message":"Какой НДС в 2026 году?","locale":"ru"}'
# → ответ, llm_model: claude-..., kb_found: true
```

---

## Примечания

- **Никогда** не вписывайте реальные секреты в `.env.example`
- Ротация production секретов: обновляйте токены каждые 90 дней

---

*CONNECTIONS.md v1.0 — все интеграции в одном месте*
