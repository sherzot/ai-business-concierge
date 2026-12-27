# SPEC.md — AI Business Concierge

> 2026-12-28 JST · Business OS — maqsadli mahsulot · **target / planned**; [STATUS](STATUS.md) = runtime. [BUSINESS_OS_DESIGN.md](BUSINESS_OS_DESIGN.md); [ADR-001](adr/ADR-001-native-workplace.md) · [ADR-002](adr/ADR-002-privileged-access.md) · [ADR-003](adr/ADR-003-finance-erp.md).

## 1. Business OS — maqsadli mahsulot

50–200 xodimli SMB uchun AI-native Business OS va Digital Workplace. Barcha xodimlar kundalik ishini role-based workspace ichida bajaradi. Telegram bot/kanal/guruh/webhook/API/connector to‘liq targetdan chiqarilgan. Native Messenger, Inbox, bildirishnoma, AI Concierge, Tasks, Approvals, Docs va Reports uning biznes vazifalarini qoplaydi. Boshqa zarur business data connectorlar alohida review bilan qolishi mumkin.

Finance A: haqiqiy ichki moliya, kirim/chiqim, hisoblar, qarzdorlik, budget/reconciliation, accounting integratsiyasi. Finance B: ERP ledger, payroll va mamlakatga xos soliq. SaaS billing alohida. Moliyaviy KPI faqat ishonchli manbadan; data yo‘q bo‘lsa not_available. AI COO/CFO dalilli taklif beradi; sensitive harakatlar inson tasdig‘i bilan.

## 2. Roles & permissions

Super Admin platformani to‘liq boshqaradi, lekin maxfiy tenant ma’lumotlariga faqat tasdiqlangan, auditlangan, vaqt/scope-cheklangan JIT ruxsat va MFA orqali (default read-only). Sub Admin delegatsiya qilingan vakolat; teng emas. Company Owner o‘z kompaniyasi; HR ruxsatli employee/case; Accountant moliya/payroll; Department Head o‘z bo‘limi; Employee self/assigned/shared; optional Sales/Auditor va actor-delegated AI. API/DB/storage/realtime action/object/field policy default-deny.

## 3. Native workplace / UX 3.0

Role-based workspaces: native docs/editor, safe spreadsheet, report builder, collaboration/calendar/workflow/approvals, CRM va AI. Landing UX 3.0: interaktiv business command center va role demo (synthetic), truthful available/planned, native onboarding, UZ/RU/EN/JA, responsive/accessibility; Telegram CTA yo‘q. Word/Excel clone emas. Maqsadli dizayn, implementatsiya emas.

> Qolgan bo‘limlar avvalgi onboarding va texnik reference; yuqoridagi qarorlar va canonical design ziddiyat bo‘lsa ustun. Tarif, API/schema, provider va sifat ko‘rsatkichlari oldingi proposal; runtime dalili yoki tasdiqlangan yangi kontrakt emas.

## 4. TEXNIK ARXITEKTURA

### 4.1 Stack

| Qatlam | Texnologiya |
|---|---|
| Frontend | React 18 + TypeScript + Vite + Tailwind CSS + Radix UI |
| State | Zustand + React Query |
| Backend | Supabase Edge Functions (Deno) + Hono |
| Database | Supabase PostgreSQL + pgvector |
| Auth | Supabase Auth (multi-tenant) |
| AI (asosiy, 80%) | Claude Haiku 3.5 |
| AI (murakkab, 20%) | Claude Sonnet 4 |
| Hujjat gen | pdf-lib + docx |
| To'lov | Click API + Payme API |
| Hosting | Netlify + Supabase |
| Monitoring | Sentry |

### 4.2 LLM Router Logic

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

## 5. SIFAT STANDARTLARI

| Mezon | Standart |
|---|---|
| AI aniqlik | 95%+ oddiy savollar |
| Hallucination | 0% narx/sana ma'lumotlarda |
| Javob vaqti | <3s (Haiku), <8s (Sonnet) |
| "Bilmayman" | Ishonch <70% → disclaimer |

---

## 6. SaaS billing / monetization

SaaS billing R-003: Click/Payme va subscription lifecycle rejalashtirilgan. Yangi tarifi/limitlar owner review; Telegram yoki botga bog‘liq tariflar yo‘q. Tenant finance alohida R-026/R-027.

---

## 7. DATABASE SCHEMA (yangi jadvallar)

```sql
subscriptions, payments, ai_conversations, ai_messages, ai_feedback,
doc_templates, doc_generated, sales_bots, catalogs, orders, knowledge_base (pgvector), audit_log, usage_tracking
-- Historical inventory/proposal: not an approved schema; sales_bots legacy retirement review, not target.
```
_(To'liq SQL schema avvalgi versiyadan saqlanadi)_

---

## 8. API ENDPOINTLAR

| Guruh | Endpointlar |
|---|---|
| AI | POST /v1/ai/chat, GET /v1/ai/conversations, POST /v1/ai/feedback |
| Hujjat | GET /v1/doc-templates, POST /v1/docs/generate, GET /v1/docs/generated |
| Billing | GET/POST /v1/billing/subscription, POST /v1/billing/webhook/click, POST /v1/billing/webhook/payme |
| Admin | GET /v1/admin/stats, GET /v1/admin/tenants, GET /v1/admin/ai/monitoring |

---

## 9. XAVFSIZLIK

Supabase Auth + JWT, RLS va har bir resource policy alohida verifikatsiya qilinadi, Supabase Vault (API keys), Zod validation, Rate limiting, CORS, Audit log, HTTPS.

---

## 10. TILLAR

| Til | Kod | Qo'llanish |
|---|---|---|
| O'zbekcha (lotin) | `uz` | Asosiy til |
| Русский | `ru` | Ikkinchi til |
| English | `en` | Dashboard, admin, docs |
| 日本語 | `ja` | Native UI/Docs, actual coverage verify |

---

## 11. KOMPANIYA RO'YXATDAN O'TISH JARAYONI

### 11.1 Murojaat qabul qilish

Kompaniya landing page dagi **Murojaat formasi** orqali ma'lumot yuboradi:
```
Murojaat formasi maydonlari:
  - To'liq ism yoki mas'ul shaxs ismi
  - Kompaniya nomi
  - STIR (ixtiyoriy)
  - Telefon raqami *
  - Email *
  - Biznes turi (YaTT / MChJ / AJ / Boshqa)
  - Xodimlar soni (1-10 / 11-50 / 51-200 / 200+)
  - Asosiy muammo (ixtiyoriy matn)
```

**Jarayon:**
1. Forma yuboriladi → `contact_requests` jadvaliga yoziladi
2. super_admin/sub_admin ga email + tizim bildirishnomasi
3. Admin `/admin/contacts` da yangi murojaatni ko'radi
4. Admin `status: "contacted"` → telefon/email orqali kompaniya bilan bog'lanadi
5. Kelishuvga erishilsa → admin "Invite yuborish" tugmasini bosadi
6. Tizim kompaniya emailiga **bir martalik invite URL** yuboradi (48 soat amal qiladi)
7. Admin `status: "invite_sent"` ga o'tadi

### 11.2 Kompaniya ro'yxatdan o'tishi (Invite URL)

Kompaniya invite URL'ni ochganda:
```
Ro'yxatdan o'tish formasi:
  Kompaniya ma'lumotlari:
    - Kompaniya to'liq nomi *
    - Yuridik shakl (YaTT / MChJ / AJ) *
    - STIR *
    - Yuridik manzil *
    - Faoliyat turi *
    - Ro'yxatdan o'tish sanasi *
    - Bank rekvizitlari (bank, hisob raqam)
    - Telefon *
    - Email *
    - Web-sayt (ixtiyoriy)
    - Xodimlar soni *
    - Oylik aylanma (taxminan, ixtiyoriy)
  
  Company Admin ma'lumotlari:
    - To'liq ism *
    - Lavozim *
    - Telefon *
    - Email (invite yuborilgan email — o'zgartirib bo'lmaydi)
    - Parol (min 8 belgi, katta+kichik harf+raqam) *
    - Parolni tasdiqlash *
```

**Ro'yxatdan o'tgandan keyin:**
1. Account `status: "pending_approval"` bilan yaratiladi
2. Kompaniyaga tizimda xabar: "Accountingiz muvaffaqiyatli yaratildi. Tasdiqlash uchun kutilmoqda. Biz siz bilan bog'lanamiz yoki [telefon] raqamiga qo'ng'iroq qiling."
3. super_admin/sub_admin ga email + tizim bildirishnomasi: "Yangi kompaniya ro'yxatdan o'tdi: [Kompaniya nomi]. Tasdiqlash kerak."
4. Admin `/admin/companies` da `pending_approval` kompaniyalarni ko'radi
5. Admin kompaniya ma'lumotlarini tekshirib → "Tasdiqlash" yoki "Rad etish"
6. Tasdiqlanganda: kompaniyaga email "Accountingiz tasdiqlandi! Kiring: [URL]"
7. Rad etilganda: kompaniyaga email + sabab ko'rsatiladi

### 11.3 Account holatlari (Company)

```
contact_request → invite_sent → pending_registration → pending_approval → active
                                                                          ↓
                                                                       blocked
                                                                       suspended
```

| Holat | Ma'no |
|---|---|
| `contact_request` | Murojaat formasi yuborildi, admin hali bog'lanmagan |
| `invite_sent` | Admin invite URL yubordi, kompaniya hali ro'yxatdan o'tmagan |
| `pending_registration` | URL ochildi lekin forma to'ldirilmadi (24 soatdan keyin expire) |
| `pending_approval` | Ro'yxatdan o'tdi, admin tasdiqlashini kutmoqda |
| `active` | Faol, to'liq kirish |
| `suspended` | To'lov o'tmagan, vaqtincha to'xtatilgan (3 kun grace) |
| `blocked` | Admin tomonidan bloklangan |

---

## 12. XODIM ACCOUNT YARATISH JARAYONI

### 12.1 HR tomonidan account yaratish

HR `/app/employees/new` sahifasida xodim uchun account yaratadi:
```
Yangi xodim formasi (HR to'ldiradi):
  Shaxsiy ma'lumotlar:
    - To'liq ism (familiya, ism, otasining ismi) *
    - Tug'ilgan sana *
    - Jins *
    - Fuqarolik *
    - Pasport/ID raqami *
    - JSHSHIR (INN) *
    - Telefon raqami *
    - Email manzili * (parol yuboriladi shu yerga)
    - Yashash manzili *
  
  Mehnat ma'lumotlari:
    - Lavozim *
    - Bo'lim *
    - Rol (hr / accountant / manager / employee) *
    - Ishga qabul sanasi *
    - Ish vaqti (to'liq / yarim kunlik) *
    - Oylik maosh *
    - Band ish turi (asosiy / yarim stavka / shartnoma)
    - Ishlash joyi (ofis / masofaviy / gibrid)
  
  Qo'shimcha:
    - Qon guruhi (ixtiyoriy)
    - Favqulodda aloqa: ism, telefon, munosabat
    - Izoh (ixtiyoriy)
```

### 12.2 Account yaratilgandan keyin avtomatik jarayon

```
1. HR forma yuboradi
2. Tizim xodim accountini yaratadi (status: "password_pending")
3. Tizim xodimning emailiga parol o'rnatish URL yuboradi (24 soat amal qiladi)
4. DARHOL: HR ga tizim ogohlantirishi:
   ┌────────────────────────────────────────────────────────┐
   │ ✅ [Ism Familiya] accounti yaratildi                   │
   │ 📧 Parol o'rnatish URL: [email]@... ga yuborildi       │
   │ ⚠️  MUHIM: Darhol xodimga qo'ng'iroq qiling va        │
   │    emailni tekshirishini, URL ni bosishini aytib qo'ying│
   │    📞 Telefon: [xodim telefoni]                        │
   └────────────────────────────────────────────────────────┘
5. Xodim URL ni bosib parol o'rnatish sahifasiga o'tadi
6. Xodim login (email) va parolni o'zi yaratadi
7. Parol o'rnatilgandan keyin:
   - Xodimga: "Parolingiz muvaffaqiyatli o'rnatildi. HR tasdiqlashini kuting."
   - HR ga DARHOL tizim ogohlantirishi:
     ┌─────────────────────────────────────────────────────┐
     │ 🔔 [Ism Familiya] parolini o'rnatdi                 │
     │ ✅ Account tasdiqlashingizni kutmoqda               │
     │ → Tasdiqlash uchun: /app/employees/[id]/confirm    │
     └─────────────────────────────────────────────────────┘
8. HR xodim ma'lumotlarini tekshirib → "Tasdiqlash" bosadi
9. Xodimga email: "Accountingiz tasdiqlandi! Tizimga kirishingiz mumkin: [URL]"
10. Xodim login/parol bilan tizimga kiradi
```

### 12.3 Xodim account holatlari

```
created → password_pending → password_set → active
                                             ↓
                                         blocked
```

| Holat | Ma'no |
|---|---|
| `password_pending` | HR yaratdi, email yuborildi, xodim hali parol o'rnatmagan |
| `password_set` | Xodim parol o'rnatdi, HR tasdiqlashini kutmoqda |
| `active` | HR tasdiqladi, xodim to'liq kirish huquqiga ega |
| `blocked` | HR yoki company_admin tomonidan bloklangan |

### 12.4 URL va token xavfsizligi

- Invite URL: `JWT` token, 24 soat TTL (xodim) / 48 soat (kompaniya)
- Bir martalik: token ishlatilgandan keyin invalid
- Resend: agar expire bo'lsa HR qayta yuborishi mumkin (yangi token)
- Hammasi HTTPS orqali

---

## 13. LOGIN VA AUTH SAHIFALARI

### 13.1 Login sahifasi (`/login`)

```
Login sahifasi:
  - Email va parol bilan kirish
  - "Parolni unutdim" havolasi
  - Status xabarlari:
    * "Accountingiz tasdiqlash kutilmoqda — administrator bilan bog'laning"  (pending)
    * "Accountingiz vaqtincha to'xtatildi — [telefon]"                       (suspended)
    * "Accountingiz bloklandi — [telefon]"                                   (blocked)
  - "Kompaniyangizni ro'yxatdan o'tkazmadingizmi?" → murojaat formasi
  - Til tanlash (uz/ru/en/ja)
```

### 13.2 Parolni tiklash

```
1. /login → "Parolni unutdim" havolasi
2. /forgot-password → Email kiritish
3. Emailga tiklash URL (15 daqiqa amal qiladi)
4. /reset-password?token=... → Yangi parol kiritish
5. Muvaffaqiyat → /login ga yo'naltirish + "Parolingiz yangilandi, kiring"
```

### 13.3 Murojaat sahifasi (`/contact`)

Landing page dagi alohida sahifa yoki modal:
```
Kim ko'radi: public (hamma)
Maqsad: Kompaniyalar tizimni sinab ko'rishni istasa birinchi qadam

Sahifada:
  1. Qisqa tushuntirish: "Biz siz bilan bog'lanib, tizimni ko'rsatib, kelishuvga erishgandan
     keyin accountingizni ochamiz"
  2. Murojaat formasi (Section 11.1 dagi maydonlar)
  3. Kutish vaqti: "Odatda 1 ish kuni ichida javob beramiz"

Yuborilgandan keyin:
  "Murojaatingiz qabul qilindi! Siz bilan 24 soat ichida bog'lanamiz.
```

---

## 14. SUPER ADMIN AI TIZIMI

### 14.1 Admin AI Yordamchisi

`/admin/ai-chat` — super_admin/sub_admin uchun maxsus AI chat:

**Standart savollar:**
- "Bugungi tizim holati qanday?"
- "Oxirgi 7 kunda qaysi kompaniyalar ko'p xato berdi?"
- "Knowledge Base dagi eng ko'p so'raladigan savol nima?"
- "Qaysi kompaniyalar obunadan chiqib ketish xavfida?"

**Maxsus Agentlar:**
```
1. KB Agent (Knowledge Base Agent)
   - KB bo'shliqlari: "Qaysi savollar javobsiz qoldi?"
   - Yangi kontent taklif: "Bu savolga qo'shish kerak"
   - KB sifat tahlili: "Qaysi javoblar outdated?"

2. Support Agent
   - Kompaniya muammolarini tahlil qilish
   - "Nima uchun [kompaniya] ko'p xato bermoqda?"
   - Tezkor yechim taklif

3. Analytics Agent
   - MRR o'zgarishi sabablarini tushuntirish
   - Churn ehtimoli yuqori kompaniyalarni aniqlash
   - Foydalanish statistikasini tahlil

4. Health Agent
   - Tizim holati real vaqt monitoring
   - Anomaliyalarni aniqlash
   - "Oxirgi 1 soatda nimalar noto'g'ri bo'ldi?"
```

### 14.2 Tizim Health Monitoring (`/admin/health`)

```
Real vaqt tekshiruvlar:
  🟢/🔴 Supabase DB (latency, connections)
  🟢/🔴 Supabase Auth (response time)
  🟢/🔴 Anthropic API (ping, quota)
  🟢/🔴 OpenAI API (embedding endpoint)
  🟢/🔴 Resend Email (delivery rate)
  🟢/🔴 Netlify (build status)

Metrikalar (oxirgi 24 soat):
  - Jami so'rovlar: X
  - Xatolik darajasi: X%
  - O'rtacha javob vaqti: Xms
  - AI sarflagan kredit: $X
  - Faol kompaniyalar: X
```

---

*SPEC.md — AI Business Concierge v3.0*
*Yangilandi: 2026-05-06 — Rol arxitekturasi, kompaniya onboarding, xodim onboarding, admin AI tizimi*
*Avvalgi: v2.0 (2026-04-16) — Raqobat tahlili + kuchli pozitsiyalash*
