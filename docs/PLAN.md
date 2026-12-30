# AI Business Concierge — faol reja

> 2026-12-30: LP va rol ish stollari lokalda amalga oshirildi; push/deploy yo‘q. [STATUS](STATUS.md), [BUSINESS_OS_DESIGN](BUSINESS_OS_DESIGN.md).

## P0 — keyingi review

- [ ] Owner localhost:5173 da LP va7 rol ko‘rinishini review qiladi; feedbackdan aniq acceptance tuziladi. Lokal implementatsiya/testlar bajarilgan, release uchun alohida ruxsat kerak.
- [ ] G1 follow-up: haqiqiy legacy owner mappingini owner bilan review, factor recovery/removal, kengroq browser regression, historical retention va umumiy atomic human actor/outcome design. Oldingi JIT/MFA/ownership rollout tugallangan.
- [ ] G0: target/ADR va documentation review bo‘yicha qolgan owner qarorlari.

## P1 — alohida scope va tasdiq talab etadi

- [ ] G2: Finance A/ERP B mutaxassis bilan basic/detailed design, reconciliation misollari va country/payroll qoidalari.
- [ ] G3 qolgan: to‘liq native onboarding, Messenger/approvals/editors/decisions; joriy LP va rol stollarini qaytadan maketlash talab qilinmaydi.
- [ ] G4: yangi backendlar uchun API/DB/invariant/migration/rollback/test kontrakti va coding ruxsati.
- [ ] R-031: native replacement acceptance va keyin alohida tasdiqlangan Telegram dependency retirement; eski bot/webhook/secretni aktivlashtirmaslik.

## P2 — kechiktirilgan ishlar

- [ ] R-022: staging provider secret va authenticated acceptance/backend rollout.
- [ ] R-016: HR Candidate staging provider, full quota/route acceptance; shundan keyin501ni olib tashlash.
- [ ] R-001: Resend domain/signature/mapping/redelivery smoke, Netlify preview protection.
- [ ] R-012: Supabase Pro+ leaked-password protection uchun paid-plan ruxsati; rate limit/cost/RAG review.
- [ ] Development dependency audit triage: oldingi install26 vulnerabilities; production audit0 high/critical. Alohida remediation, automatic audit fix yo‘q.
- [ ] Oldingi owner diagrammasi va * 2.* nusxalarni review; ownerning alohida cleanup ruxsatisiz o‘chirmaslik. Ushbu batchning21 keraksiz maketi allaqachon olib tashlangan.
