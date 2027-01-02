# AI Business Concierge hujjatlari

> **2026-12-28 target:** Business OS + native Digital Workplace; Telegram to‘liq sunset, Finance A + ERP B va confidential tenant JIT/audit. [SPEC](SPEC.md), [REQUIREMENTS](REQUIREMENTS.md), [BUSINESS_OS_DESIGN](BUSINESS_OS_DESIGN.md) and accepted ADRs define future scope; STATUS/DEVLOG define recorded current state. Code/runtime evidence never implies permission to re-activate superseded work. Canonical target design/ADR Uzbek/English technical text is not duplicated in translations; EN/RU/JA SPEC, requirements, status and plans reflect the same decisions. No implementation without separate owner approval.

Bu papkadagi o'zbekcha hujjatlar loyiha uchun canonical manba hisoblanadi. Tarjimalar `English/`, `Russian/` va `日本語/` papkalarida saqlanadi.

> Repo darajasidagi majburiy agent qoidasi: [../AGENTS.md](../AGENTS.md). Har yangi agent sessiyasi startup va documentation closeout tartibiga amal qilishi shart.

## Qaysi hujjat nimaga xizmat qiladi

| Hujjat | Vazifasi | Yangilash vaqti |
|---|---|---|
| [STATUS.md](STATUS.md) | Joriy ishlaydigan holat, bloklar va eng yaqin handoff | Har sessiya yakunida |
| [DEVLOG.md](DEVLOG.md) | O'zgarmas xronologik tarix va verifikatsiya natijalari | Har material o'zgarishdan keyin |
| [PLAN.md](PLAN.md) | Faqat faol va navbatdagi bajariladigan ishlar | Prioritet o'zgarganda |
| [ROADMAP.md](ROADMAP.md) | Mahsulot bosqichlari va uzoqroq yo'nalish | Bosqich o'zgarganda |
| [REQUIREMENTS.md](REQUIREMENTS.md) | `R-XXX` talablar va ularning `done/partial/planned` holati | Talab yoki holat o'zgarganda |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Joriy texnik chegaralar va kod yozish qoidalari | Arxitektura o'zgarganda |
| [SPEC.md](SPEC.md) | Mahsulot, rol, UX va jarayon spetsifikatsiyasi | Mahsulot qarori o'zgarganda |
| [BUSINESS_OS_DESIGN.md](BUSINESS_OS_DESIGN.md) | Owner-confirmed target Business OS / Workspace / Finance / Security / Landing design (planned) | Target design review |
| [adr/ADR-001](adr/ADR-001-native-workplace.md) · [ADR-002](adr/ADR-002-privileged-access.md) · [ADR-003](adr/ADR-003-finance-erp.md) | Significant accepted decisions, not implementation | Qaror o‘zgarganda |
| [CONNECTIONS.md](CONNECTIONS.md) | Tashqi servislar holati va operatsion setup | Integratsiya o'zgarganda |
| [AUDIT_KPI_CONTRACT.md](AUDIT_KPI_CONTRACT.md) | Audit actor/redaction va KPI source/availability kontrakti | Audit yoki metric chegarasi o‘zgarganda |
| [FINANCE_A_POLICY.md](FINANCE_A_POLICY.md) | FA-01 Finance A scope, hisob siyosati loyihasi, qaror holatlari va sign-off | Owner/buxgalter qarori yoki policy versiyasi o‘zgarganda |
| [FINANCE_A_ACCOUNTS_OPENING.md](FINANCE_A_ACCOUNTS_OPENING.md) | FA-05 hisoblar/opening: tasdiqlangan siyosat, lokal API/DB/ruxsat va test kontrakti | Tegishli policy/acceptance qarori yoki keyingi lokal delivery scope’i o‘zgarganda |

`R001_*`, `R002_*` va `R015_*` fayllari tegishli requirement uchun operatsion qo'llanmalardir. `FIRST_PUSH.md` tarixiy Phase 0 qo'llanmasi; kundalik deploy uchun canonical manba emas.

## Source-of-truth ustuvorligi

Bir-biriga zid ma'lumot uchrasa, quyidagi tartib ishlatiladi:

1. Kod va oxirgi muvaffaqiyatli verifikatsiya natijasi.
2. `STATUS.md`.
3. `DEVLOG.md`ning eng yangi yozuvi.
4. `PLAN.md`, `ROADMAP.md` va `REQUIREMENTS.md`.
5. Eski setup, tahlil va arxiv hujjatlari.

`DEVLOG.md` tarixiy yozuv bo'lgani uchun eski entrylar qayta tahrirlanmaydi. Keyingi holat yangi entry bilan tepaga qo'shiladi.

## Sessiya yakuni protokoli

1. Test, build, deploy yoki platforma verifikatsiyasi natijasini `DEVLOG.md`ga yozing.
2. `STATUS.md`dagi snapshot, bloklar va next actionlarni yangilang.
3. Bajarilgan ishni `PLAN.md`dan olib tashlang yoki keyingi sprintga o'tkazing.
4. Requirement holati o'zgarsa `REQUIREMENTS.md`ni yangilang.
5. Phase o'zgarsa `ROADMAP.md`ni yangilang.
6. Canonical o'zbekcha matndan keyin uchta tarjimani sinxronlang.
7. Secret, token, parol yoki raw connection stringni hujjatga yozmang.

## Tarixiy hujjatlar

FIRST_PUSH (UZ/EN/RU/JA) va archive tarixiy reference, active startup/indexdan chiqarilgan; hech qanday fayl o‘chirilmaydi. CLAUDE delegatsiya qiluvchi pointer; AGENTS yagona agent startup qoidasi.

## Arxiv

Eski, katta va tarixiy rejalarning nusxalari [archive/](archive/README.md) ichida saqlanadi. Arxiv fayllaridagi ochiq checkboxlar joriy backlog hisoblanmaydi.

- [FA-06: kirim/chiqim/transfer](FINANCE_A_TRANSACTIONS.md): TX-D01…08 owner-approved; PR25 recorded production release, current evidence in STATUS.

- [FA-07: olinadigan/to‘lanadigan qarzlar va payment linking](FINANCE_A_AR_AP.md): AP-D01…08 tasdiqlangan; UZS AR/AP, reviewed payment binding/allocation/unlink PR26 orqali productionga chiqarilgan. Joriy dalillar STATUSda.

- [FA-08: bank ko‘chirmalari bilan solishtirish](FINANCE_A_RECONCILIATION.md): RC-D01…08 tasdiqlangan, Xalq banki tanlangan; synthetic CSV/reconciliation PR27 orqali productionda. Haqiqiy bank export format/source/privacy review ochiq; joriy dalillar STATUSda.

- [FA-09: budjet va hisob davrlari](FINANCE_A_BUDGET_PERIODS.md): BP-D01…08 tasdiqlangan; PR28 orqali productionda. Versioned budget/mapping, independent MFA, source-guarded close/scoped24h reopen; real-bank source/privacy/professional gates saqlanadi. Joriy dalillar STATUSda.

- [FA-10: moliyaviy hisobotlar va KPI](FINANCE_A_REPORTS_KPI.md): RP-D01…08 tasdiqlangan; PR29+30 orqali productionda. Migration54/bright-api89, source-backed readonly pack/CSV-MFA; smoke36+artifact24 PASS. Real-source/professional/retention gates saqlanadi; joriy dalillar STATUSda.
