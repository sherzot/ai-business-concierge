# SPEC.md — AI Business Concierge

> 2026-12-28 JST · Business OS — целевой продукт · **target / planned**; [STATUS](STATUS.md) = runtime. [BUSINESS_OS_DESIGN.md](../BUSINESS_OS_DESIGN.md); [ADR-001](../adr/ADR-001-native-workplace.md) · [ADR-002](../adr/ADR-002-privileged-access.md) · [ADR-003](../adr/ADR-003-finance-erp.md).

## 1. Business OS — целевой продукт

AI-native Business OS и Digital Workplace для SMB с 50–200 сотрудниками. Ежедневная работа — в собственных role-based рабочих пространствах. Telegram: бот, канал, группа, webhook, API и connector полностью исключены из цели; функции заменят внутренние Messenger, Inbox, уведомления, AI Concierge, Tasks, Approvals, Docs и Reports. Другие согласованные data connectors возможны.

Finance A: проверенные внутренние финансы, поступления/расходы, счета, дебиторка/кредиторка, бюджет, сверка и интеграция с бухгалтерией. Finance B: ERP ledger, payroll, налоги по юрисдикции. SaaS billing отдельно. Только проверенные KPI; неизвестное — not_available. AI COO/CFO предлагают действия по доказательствам; чувствительные действия — с одобрением человека.

## 2. Roles & permissions

Super Admin полностью управляет платформой; конфиденциальные данные арендатора доступны только по одобренному, аудируемому, ограниченному по времени и области JIT grant с MFA (по умолчанию read-only). Sub Admin имеет делегированные, не равные права. Owner — своя компания; HR — разрешённые employee/case; Accountant — финансы/payroll; Head — своё подразделение; Employee — свои/назначенные/доступные записи; опционально Sales/Auditor и AI с правами актора. Default-deny на уровне action/object/field/tenant в API/DB/storage/realtime.

## 3. Native workplace / UX 3.0

Role-based workspaces: редактор документов, безопасные таблицы, отчёты, collaboration/calendar/workflow/approvals, CRM и AI. Landing UX 3.0: интерактивный командный центр и синтетическая role demo, честные available/planned, native onboarding, UZ/RU/EN/JA, адаптивность и доступность; без Telegram CTA. Не клон Office. Только целевой дизайн.

> Остальные разделы — прежний onboarding и техническая справка; при конфликте действуют решения выше и канонический дизайн. Цены/API/schema/provider/качество ниже — прежние предложения, не подтверждённый runtime и не новый утверждённый контракт.

## 4. ТЕХНИЧЕСКАЯ АРХИТЕКТУРА

### 4.1 Стек

| Уровень | Технология |
|---|---|
| Frontend | React 18 + TypeScript + Vite + Tailwind CSS + Radix UI |
| State | Zustand + React Query |
| Backend | Supabase Edge Functions (Deno) + Hono |
| База данных | Supabase PostgreSQL + pgvector |
| Авторизация | Supabase Auth (мультитенант) |
| AI (80%) | Claude Haiku 3.5 |
| AI (20%) | Claude Sonnet 4 |
| Генерация документов | pdf-lib + docx |
| Платежи | Click API + Payme API |
| Хостинг | Netlify + Supabase |
| Мониторинг | Sentry |

### 4.2 Логика LLM Router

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

## 5. СТАНДАРТЫ КАЧЕСТВА

| Критерий | Стандарт |
|---|---|
| Точность AI | 95%+ на простых вопросах |
| Галлюцинации | 0% на данных о ценах/датах |
| Время ответа | <3с (Haiku), <8с (Sonnet) |
| «Не знаю» | Уверенность <70% → дисклеймер |

---

## 6. SaaS billing / monetization

SaaS billing R-003: Click/Payme и lifecycle запланированы; цены/лимиты требуют согласования. Без bot-планов. Tenant finance R-026/R-027 отдельно.

---

## 7. СХЕМА БАЗЫ ДАННЫХ

```sql
subscriptions, payments, ai_conversations, ai_messages, ai_feedback,
doc_templates, doc_generated, sales_bots, catalogs, orders, knowledge_base (pgvector), audit_log, usage_tracking
-- Historical inventory/proposal: not an approved schema; sales_bots legacy retirement review, not target.
```

---

## 8. API ЭНДПОИНТЫ

| Группа | Эндпоинты |
|---|---|
| AI | POST /v1/ai/chat, GET /v1/ai/conversations, POST /v1/ai/feedback |
| Документы | GET /v1/doc-templates, POST /v1/docs/generate |
| Биллинг | GET/POST /v1/billing/subscription, POST /v1/billing/webhook/click |
| Admin | GET /v1/admin/stats, GET /v1/admin/tenants |

---

## 9. БЕЗОПАСНОСТЬ

Supabase Auth + JWT, RLS и policy каждого ресурса проверяются, Supabase Vault (API-ключи), валидация Zod, Rate limiting, CORS, Audit log, HTTPS.

---

## 10. ЯЗЫКИ

| Язык | Код | Использование |
|---|---|---|
| Узбекский (латиница) | `uz` | Основной язык |
| Русский | `ru` | Второй язык |
| English | `en` | Дашборд, admin |
| 日本語 | `ja` | Native UI/Docs, проверять покрытие |

---

## 11. ПРОЦЕСС РЕГИСТРАЦИИ КОМПАНИИ

### 11.1 Приём обращений

**Поля формы обращения:**
- ФИО / ответственное лицо
- Название компании
- ИНН (необязательно)
- Телефон *
- Email *
- Тип бизнеса (ИП / ООО / АО / Другое)
- Число сотрудников
- Основная проблема (необязательно)
- Откуда узнали

**Процесс:**
1. Форма отправлена → записывается в `contact_requests`
2. Email + уведомление super_admin/sub_admin
3. Admin просматривает → `contacted` → `invite_sent`
4. Система отправляет **одноразовый invite URL** на email компании (действует 48 часов)

### 11.2 Регистрация компании (Invite URL)

**Форма регистрации:**
- Компания: полное название, организационно-правовая форма, ИНН, адрес, банковские реквизиты
- Company Admin: имя, должность, телефон, email, пароль

**После регистрации:**
1. Аккаунт создаётся со `status: "pending_approval"`
2. Admin подтверждает → компания получает email «Аккаунт подтверждён!»
3. Если отказ → компания получает email + причину

### 11.3 Статусы аккаунта

```
contact_request → invite_sent → pending_approval → active → suspended / blocked
```

| Статус | Значение |
|---|---|
| `contact_request` | Форма отправлена |
| `invite_sent` | Invite URL отправлен |
| `pending_approval` | Зарегистрировался, ожидает подтверждения |
| `active` | Активен, полный доступ |
| `suspended` | Платёж не прошёл (3 дня grace) |
| `blocked` | Заблокирован администратором |

---

## 12. ПРОЦЕСС СОЗДАНИЯ АККАУНТА СОТРУДНИКА

### 12.1 Создание аккаунта HR-специалистом

**Форма нового сотрудника:**
- Личные данные: ФИО, дата рождения, пол, паспорт, ИНН, телефон, email, адрес
- Трудовые данные: должность, отдел, роль, дата приёма, зарплата, тип занятости
- Дополнительно: группа крови (необязательно), экстренный контакт

### 12.2 Автоматический процесс

```
1. HR отправляет форму
2. Система создаёт аккаунт (status: "password_pending")
3. На email сотрудника отправляется URL для установки пароля (24 часа)
4. Предупреждение HR: "Немедленно позвоните сотруднику"
5. Сотрудник устанавливает пароль
6. Предупреждение HR: "Ожидает вашего подтверждения"
7. HR подтверждает → сотрудник получает email «Аккаунт подтверждён!»
```

### 12.3 Статусы аккаунта сотрудника

```
password_pending → password_set → active → blocked
```

| Статус | Значение |
|---|---|
| `password_pending` | HR создал, сотрудник не установил пароль |
| `password_set` | Пароль установлен, ожидает подтверждения HR |
| `active` | HR подтвердил, полный доступ |
| `blocked` | Заблокирован HR или company_admin |

---

## 13. СТРАНИЦЫ ВХОДА И АВТОРИЗАЦИИ

### 13.1 Страница входа

```
- Вход по email и паролю
- Ссылка "Забыли пароль"
- Статусные сообщения (pending/suspended/blocked)
- "Не регистрировали компанию?" → форма обращения
- Выбор языка (uz/ru/en/ja)
```

### 13.2 Восстановление пароля

```
/login → "Забыли пароль"
→ /forgot-password → Введите email
→ На email отправляется ссылка (действует 15 минут)
→ /reset-password?token=... → Новый пароль
→ /login + "Пароль обновлён"
```

### 13.3 Страница обращения (`/contact`)

```
Аудитория: публичная (все)
Цель: Первый шаг для компаний, желающих попробовать систему

На странице:
  1. Краткое объяснение
  2. Форма обращения
  3. Время ожидания: "Ответ в течение 1 рабочего дня"
```

---

## 14. AI-СИСТЕМА ДЛЯ SUPER ADMIN

### 14.1 Admin AI-помощник (`/admin/ai-chat`)

**Типичные вопросы:**
- «Какое сегодня состояние системы?»
- «Какие компании чаще всего давали ошибки за последние 7 дней?»
- «Какие компании под риском оттока?»

**Специализированные агенты:**
1. **KB Agent** — Пробелы в базе знаний, предложения новых материалов
2. **Support Agent** — Анализ проблем компаний, быстрые решения
3. **Analytics Agent** — Изменения MRR, вероятность оттока, статистика использования
4. **Health Agent** — Мониторинг состояния системы в реальном времени

### 14.2 Мониторинг состояния системы (`/admin/health`)

```
Проверки в реальном времени:
  🟢/🔴 Supabase DB (задержка, подключения)
  🟢/🔴 Supabase Auth (время ответа)
  🟢/🔴 Anthropic API (пинг, квота)
  🟢/🔴 OpenAI API (эндпоинт embedding)
  🟢/🔴 Resend Email (доставляемость)
  🟢/🔴 Netlify (статус сборки)

Метрики (последние 24 часа):
  - Всего запросов, уровень ошибок, среднее время ответа
  - Потраченные AI-кредиты, количество активных компаний
```

---

*SPEC.md — AI Business Concierge v3.0*
*Обновлено: 2026-05-06 — Архитектура ролей, онбординг компании, онбординг сотрудника, Admin AI*
