import type { Locale } from "../../app/i18n";
type Copy = {
  nav: [string, string, string];
  login: string;
  open: string;
  demo: string;
  preview: string;
  kicker: string;
  heading: string;
  intro: string;
  audience: string;
  roleKicker: string;
  roleHeading: string;
  roleBody: string;
  roleNote: string;
  officeKicker: string;
  officeHeading: string;
  officeBody: string;
  officeDoc: string;
  officeSub: string;
  officeText: string;
  statusKicker: string;
  statusHeading: string;
  statusBody: string;
  capabilityNames: string[];
  capabilityNotes: string[];
  securityKicker: string;
  securityHeading: string;
  securityItems: [string, string][];
  finalHeading: string;
  finalBody: string;
  footer: string;
  menu: string;
};
export const v3Content: Record<Locale, Copy> = {
  uz: {
    nav: ["Mahsulot", "Rollar", "Xavfsizlik"],
    login: "Kirish",
    open: "Ish muhitini ochish",
    demo: "Demo so‘rash",
    preview: "Ish muhitini ko‘rish",
    kicker: "NATIVE BUSINESS OS",
    heading: "Butun biznesingiz.\nBitta platformada.",
    intro:
      "Jamoa ishlari, hujjatlar va nazoratni bir ish muhitida birlashtiring.",
    audience: "50–200 xodimli kompaniyalar uchun",
    roleKicker: "HAR BIR ROL UCHUN",
    roleHeading: "Bir kompaniya.\nTurli ish vazifalari.",
    roleBody:
      "Rolga mos ish stoli kerakli ishni oldinga chiqaradi. Har bir yozuv o‘z ruxsat doirasida qoladi.",
    roleNote:
      "Demo yangi ish muhiti g‘oyasini ko‘rsatadi. Moliyaviy modul va yangi workflowlar bosqichma-bosqich qo‘shiladi.",
    officeKicker: "DIGITAL OFFICE",
    officeHeading: "Fikrdan hujjatgacha.",
    officeBody:
      "Shablonlar va PDF/DOCX eksport mavjud. Birgalikda tahrirlash, versiyalar va spreadsheet rejalashtirilgan.",
    officeDoc: "Ichki ish tartibi",
    officeSub: "Maqsad va qo‘llanish doirasi",
    officeText:
      "Jamoaning kundalik ish jarayonini bir xil tartibda olib borish uchun namuna hujjat.",
    statusKicker: "OCHIQ MAHSULOT HOLATI",
    statusHeading: "Bugun mavjud.\nKeyingi bosqich aniq.",
    statusBody:
      "Hozir ishlaydigan imkoniyatlar va rejadagi modullarni ajratib ko‘rsatamiz.",
    capabilityNames: [
      "Vazifalar va hujjatlar",
      "MFA va JIT support",
      "Inbox va AI yordamchi",
      "Finance A",
      "Payroll / ERP B",
      "Messenger, Approvals va office versiyalar",
    ],
    capabilityNotes: [
      "Rol va obyektga mos ruxsatlar; PDF/DOCX eksport.",
      "MFA, sabab, mustaqil tasdiq, muddat va audit.",
      "Native interfeys mavjud; provider va kengroq integratsiya acceptance’i qisman.",
      "Haqiqiy moliya manbalari, hisob siyosati va reconciliation kerak.",
      "Mamlakat qoidalari va mutaxassis tekshiruvi bilan alohida bosqich.",
      "Native hamkorlik va yangi workflowlar keyingi bosqichda.",
    ],
    securityKicker: "RUXSAT VA ISHONCH",
    securityHeading: "Har bir ma’lumotning\no‘z chegarasi bor.",
    securityItems: [
      [
        "Rol va obyekt doirasi",
        "Shaxsiy, bo‘lim yoki kompaniya vakolati har so‘rovda tekshiriladi.",
      ],
      [
        "Vaqtinchalik support",
        "Maxfiy kontent uchun sabab, MFA, mustaqil tenant tasdig‘i va expiry.",
      ],
      [
        "Dalilli raqamlar",
        "Manba yo‘q bo‘lsa, uydirma daromad yoki health score ko‘rsatilmaydi.",
      ],
    ],
    finalHeading: "Kompaniyangiz uchun\nyagona ish muhiti.",
    finalBody:
      "Joriy imkoniyatlar, tarif va joriy etish bo‘yicha birgalikda kelishamiz.",
    footer: "AI Business Concierge · Native Business OS",
    menu: "Menyuni ochish",
  },
  en: {
    nav: ["Product", "Workspaces", "Security"],
    login: "Sign in",
    open: "Open workspace",
    demo: "Request a demo",
    preview: "Explore the workspace",
    kicker: "NATIVE BUSINESS OS",
    heading: "Your whole business.\nOne platform.",
    intro: "Bring team operations, documents and oversight into one workspace.",
    audience: "For companies with 50–200 employees",
    roleKicker: "FOR EVERY ROLE",
    roleHeading: "One company.\nDifferent responsibilities.",
    roleBody:
      "A role-specific work desk puts the right work first. Every record stays within its authorized scope.",
    roleNote:
      "The demo illustrates the workspace direction. Financial modules and new workflows will arrive in stages.",
    officeKicker: "DIGITAL OFFICE",
    officeHeading: "From idea to document.",
    officeBody:
      "Templates and PDF/DOCX export are available. Collaborative editing, versions and spreadsheets are planned.",
    officeDoc: "Internal operating guide",
    officeSub: "Purpose and scope",
    officeText:
      "An example document that helps a team follow a consistent daily workflow.",
    statusKicker: "TRANSPARENT PRODUCT STATUS",
    statusHeading: "Available today.\nA clear path ahead.",
    statusBody: "We distinguish current capabilities from planned modules.",
    capabilityNames: [
      "Tasks and documents",
      "MFA and JIT support",
      "Inbox and AI assistant",
      "Finance A",
      "Payroll / ERP B",
      "Messenger, Approvals and office versions",
    ],
    capabilityNotes: [
      "Role and resource permissions; PDF/DOCX export.",
      "MFA, reason, independent approval, expiry and audit.",
      "Native interface available; provider and broader integration acceptance are partial.",
      "Verified financial sources, accounting policy and reconciliation required.",
      "A separate stage with jurisdiction rules and specialist review.",
      "Native collaboration and new workflows are next-stage work.",
    ],
    securityKicker: "ACCESS AND TRUST",
    securityHeading: "Every record has\nits own boundary.",
    securityItems: [
      [
        "Role and resource scope",
        "Personal, department or company authority is checked for every request.",
      ],
      [
        "Temporary support",
        "Confidential content requires a reason, MFA, independent tenant approval and expiry.",
      ],
      [
        "Source-backed figures",
        "Missing sources never become invented revenue or a health score.",
      ],
    ],
    finalHeading: "One workspace\nfor your company.",
    finalBody:
      "Let’s discuss current capabilities, pricing and implementation together.",
    footer: "AI Business Concierge · Native Business OS",
    menu: "Open menu",
  },
  ru: {
    nav: ["Продукт", "Рабочие столы", "Безопасность"],
    login: "Войти",
    open: "Открыть рабочее место",
    demo: "Запросить демо",
    preview: "Посмотреть рабочую среду",
    kicker: "NATIVE BUSINESS OS",
    heading: "Весь ваш бизнес.\nОдна платформа.",
    intro: "Задачи команды, документы и контроль в одной рабочей среде.",
    audience: "Для компаний с 50–200 сотрудниками",
    roleKicker: "ДЛЯ КАЖДОЙ РОЛИ",
    roleHeading: "Одна компания.\nРазные обязанности.",
    roleBody:
      "Рабочий стол по роли выводит нужные задачи вперёд. Каждая запись остаётся в пределах разрешений.",
    roleNote:
      "Демо показывает направление продукта. Финансовые модули и новые процессы добавляются поэтапно.",
    officeKicker: "DIGITAL OFFICE",
    officeHeading: "От идеи к документу.",
    officeBody:
      "Шаблоны и экспорт PDF/DOCX доступны. Совместное редактирование, версии и таблицы запланированы.",
    officeDoc: "Внутренний рабочий регламент",
    officeSub: "Цель и область применения",
    officeText:
      "Пример документа для единого порядка повседневной работы команды.",
    statusKicker: "ОТКРЫТЫЙ СТАТУС ПРОДУКТА",
    statusHeading: "Доступно сегодня.\nПонятный следующий шаг.",
    statusBody: "Разделяем работающие возможности и будущие модули.",
    capabilityNames: [
      "Задачи и документы",
      "MFA и JIT поддержки",
      "Входящие и AI-помощник",
      "Finance A",
      "Payroll / ERP B",
      "Messenger, Approvals и версии документов",
    ],
    capabilityNotes: [
      "Ролевые и объектные права; экспорт PDF/DOCX.",
      "MFA, причина, независимое подтверждение, срок и аудит.",
      "Native UI доступен; provider и полная проверка интеграций частично завершены.",
      "Нужны достоверные источники, учётная политика и сверка.",
      "Отдельный этап с правилами страны и проверкой специалиста.",
      "Встроенная совместная работа и новые процессы — следующий этап.",
    ],
    securityKicker: "ДОСТУП И ДОВЕРИЕ",
    securityHeading: "У каждой записи\nсвоя граница доступа.",
    securityItems: [
      [
        "Роль и объект",
        "Личная, отделовая или общая область проверяется при каждом запросе.",
      ],
      [
        "Временная поддержка",
        "Для конфиденциального контента нужны причина, MFA, независимое согласование и срок.",
      ],
      [
        "Цифры с источником",
        "Отсутствие данных не превращается в выдуманную выручку или health score.",
      ],
    ],
    finalHeading: "Одна рабочая среда\nдля вашей компании.",
    finalBody: "Обсудим текущие возможности, стоимость и внедрение.",
    footer: "AI Business Concierge · Native Business OS",
    menu: "Открыть меню",
  },
  ja: {
    nav: ["製品", "ワークスペース", "セキュリティ"],
    login: "ログイン",
    open: "業務画面を開く",
    demo: "デモを依頼",
    preview: "ワークスペースを見る",
    kicker: "NATIVE BUSINESS OS",
    heading: "ビジネス全体を。\nひとつのプラットフォームで。",
    intro: "チームの業務、文書、管理をひとつのワークスペースに。",
    audience: "従業員50～200名の企業向け",
    roleKicker: "すべてのロールに",
    roleHeading: "ひとつの会社。\nそれぞれの責任。",
    roleBody:
      "ロール別のワークデスクで必要な業務を優先。記録は許可された範囲に保たれます。",
    roleNote:
      "デモは製品の方向性を示します。財務モジュールと新しい手順は段階的に追加します。",
    officeKicker: "DIGITAL OFFICE",
    officeHeading: "アイデアから文書へ。",
    officeBody:
      "テンプレートとPDF/DOCX出力は利用可能。共同編集、版管理、表計算は予定段階です。",
    officeDoc: "社内業務ガイド",
    officeSub: "目的と適用範囲",
    officeText: "チームの日常業務を統一するための文書の例です。",
    statusKicker: "製品の状態を明確に",
    statusHeading: "今できること。\n次の段階も明確に。",
    statusBody: "利用可能な機能と今後のモジュールを区別します。",
    capabilityNames: [
      "タスクと文書",
      "MFAとJITサポート",
      "受信箱とAIアシスタント",
      "Finance A",
      "給与 / ERP B",
      "Messenger、Approvals、文書版管理",
    ],
    capabilityNotes: [
      "ロール・リソース権限とPDF/DOCX出力。",
      "MFA、理由、独立承認、期限、監査。",
      "Native UIは提供済み。Providerと広範な連携検証は一部完了。",
      "信頼できるデータ元、会計方針、照合が必要。",
      "国別ルールと専門家検証を伴う別段階。",
      "内蔵の共同作業と新しいワークフローは次の段階。",
    ],
    securityKicker: "アクセスと信頼",
    securityHeading: "すべての記録に\n適切なアクセス範囲。",
    securityItems: [
      ["ロールとリソース", "個人・部門・会社の権限を要求ごとに確認します。"],
      [
        "一時サポート",
        "機密情報には理由、MFA、独立した承認、有効期限が必要です。",
      ],
      [
        "根拠のある数値",
        "データ元がなければ架空の売上やヘルス評価を表示しません。",
      ],
    ],
    finalHeading: "会社のための\nひとつの業務空間。",
    finalBody: "現在の機能、料金、導入方法について一緒に検討します。",
    footer: "AI Business Concierge · Native Business OS",
    menu: "メニューを開く",
  },
};
