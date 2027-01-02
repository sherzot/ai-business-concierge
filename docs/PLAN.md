# AI Business Concierge — faol reja

> 2026-12-30: LP va rol dashboardlari productionda; PR18/Netlify6b34be2a17f35e9e3212f10e, smoke59/59 +16/16 +4 public variant PASS. [STATUS](STATUS.md).

## P0 — keyingi review

- [ ] FA-10: owner lokal Moliya → Hisobotlar va KPI va rol dashboard card’ini review qiladi; implementation/test/docs tugallangan. Push/deploy faqat alohida ruxsat; real-source/professional/retention gates saqlanadi.

- [ ] FA-09: owner production Moliya → Budjet va hisob davrlari UXni review qiladi; real-source/professional/Xalq CSV gates saqlanadi. Push/deploy/smoke yakunlangan.

- [ ] FA-08: owner production Moliya → Bank bilan solishtirish UX review; Xalq banki haqiqiy sanitized CSV mapping/coverage/privacy/source/pilot gates; real-bank acceptance alohida.

- [ ] FA-07: owner production Moliya → Qarzlar va to‘lovlar UXni review qiladi; real-pilot professional/source/cutover/checker gate ochiq.

- [ ] FA-06: owner production Operatsiyalar review; professional real-pilot/source/cutover/checker gate; FX/import/AR/AP/ledger alohida scope.

- [ ] Owner yangilangan nomlarni review qiladi; real pilot/professional review va FX/ledger alohida scope.

- [ ] Owner production LP va7 rol ekranlarini review qiladi; feedbackni keyingi aniq acceptancega aylantirish. Ushbu release push/deploy/smoke yakunlangan.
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
