import type { Product } from "@/types";

export const productsData: Product[] = [
  {
    slug: "sombill-erp",
    name: "SomBill ERP",
    category: { en: "Enterprise Resource Planning", so: "Maamulka Khayraadka Shirkadda" },
    tagline: {
      en: "Unified billing, inventory, and operations management for growing businesses.",
      so: "Nidaam mideysan oo biilasha, kaydka alaabta, iyo hawlaha ganacsiga loogu talagalay.",
    },
    description: {
      en: "SomBill ERP brings invoicing, stock control, supplier tracking, and multi-branch reporting into one reliable platform built for regional and international commerce.",
      so: "SomBill ERP wuxuu isku keenaa biil-qorista, maamulka kaydka, la socodka alaab-qeybiyeyaasha, iyo warbixinada laamaha kala duwan.",
    },
    features: {
      en: [
        "Multi-branch inventory and stock movement tracking",
        "Automated invoicing, receipts, and tax-ready summaries",
        "Role-based staff access and branch permissions",
        "Real-time sales and procurement reporting",
      ],
      so: [
        "La socodka kaydka iyo dhaqdhaqaaqa alaabta ee laamaha badan",
        "Soo saarista biilasha iyo rasiidhada si toos ah",
        "Xakamaynta awoodaha shaqaalaha iyo laamaha",
        "Warbixino degdeg ah oo ku saabsan iibka iyo iibsiga",
      ],
    },
    benefits: {
      en: [
        "Eliminates disconnected spreadsheets across branches",
        "Improves billing accuracy and stock visibility",
        "Scales smoothly as new locations open",
      ],
      so: [
        "Wuxuu meesha ka saaraa faylasha kala firirsan ee laamaha",
        "Wuxuu kordhiyaa saxnaanta biilasha iyo aragtida kaydka",
        "Si fudud ayuu ula koraa furitaanka laamo cusub",
      ],
    },
    status: "active",
    ctaLabel: { en: "Request Demo", so: "Codso Demo" },
    ctaHref: "/contact?product=sombill-erp",
  },
  {
    slug: "securescan",
    name: "SecureScan",
    category: { en: "Cybersecurity & Diagnostics", so: "Amniga & Baaritaanka" },
    tagline: {
      en: "Proactive security scanning and vulnerability visibility for modern applications.",
      so: "Baaritaanka amniga iyo ogaanshaha nuglaanshaha codsiyada casriga ah.",
    },
    description: {
      en: "SecureScan helps engineering and security teams inspect web applications, APIs, and configurations to identify misconfigurations and harden production systems.",
      so: "SecureScan wuxuu ka caawiyaa kooxaha injineerinka inay baaraan codsiyada webka, API-yada, iyo dejinta nidaamka si loo adkeeyo amniga.",
    },
    features: {
      en: [
        "Automated web and API surface checks",
        "Structured severity classification and remediation guidance",
        "Continuous monitoring schedules and audit exports",
        "Integration-ready webhook alerts for engineering teams",
      ],
      so: [
        "Baaritaan toos ah oo ku saabsan webka iyo API-yada",
        "Kala soocidda halista iyo tilmaamaha xallinta",
        "Kormeer joogto ah iyo dhoofinta warbixinada baaritaanka",
        "Digniino webhook ah oo loogu talagalay kooxaha farsamada",
      ],
    },
    benefits: {
      en: [
        "Detects common security gaps before deployment",
        "Supports compliance and internal security reviews",
        "Gives engineering teams clear, actionable findings",
      ],
      so: [
        "Wuxuu ogaadaa daldaloolada amniga ka hor inta aan la daabicin",
        "Wuxuu taageeraa dib-u-eegista amniga gudaha",
        "Wuxuu siiyaa kooxaha tilmaamo cad oo wax laga qaban karo",
      ],
    },
    status: "active",
    ctaLabel: { en: "Explore SecureScan", so: "Eeg SecureScan" },
    ctaHref: "/contact?product=securescan",
  },
  {
    slug: "smartqueue",
    name: "SmartQueue",
    category: { en: "Customer Flow & Operations", so: "Maamulka Safafka & Adeegga" },
    tagline: {
      en: "Digital queue management and service desk orchestration for high-traffic centers.",
      so: "Maamulka safafka dhijitaalka ah iyo habaynta adeegga macaamiisha.",
    },
    description: {
      en: "SmartQueue streamlines visitor check-ins, ticket routing, and counter displays for banks, clinics, telecom centers, and public service offices.",
      so: "SmartQueue wuxuu fududeeyaa is-diiwaangelinta booqdayaasha, qaybinta tigidhada, iyo shaashadaha adeegga ee bangiyada, rugaha caafimaadka, iyo xafiisyada adeegga.",
    },
    features: {
      en: [
        "Digital ticket issuance and service category routing",
        "Live counter displays and audio-visual announcements",
        "Wait-time and service duration tracking",
        "Multi-branch central oversight",
      ],
      so: [
        "Bixinta tigidhada dhijitaalka ah iyo u gudbinta qaybaha adeegga",
        "Shaashadaha tooska ah ee miisaska adeegga",
        "La socodka waqtiga sugitaanka iyo muddada adeegga",
        "Kormeer guud oo laamaha oo dhan ah",
      ],
    },
    benefits: {
      en: [
        "Reduces lobby congestion and visitor frustration",
        "Balances workload across service agents",
        "Provides clear visibility into peak service hours",
      ],
      so: [
        "Wuxuu yareeyaa cidhiidhiga iyo sugitaanka aan nidaamsanayn",
        "Wuxuu dheellitiraa shaqada shaqaalaha adeegga",
        "Wuxuu muujiyaa saacadaha ugu mashquulka badan adeegga",
      ],
    },
    status: "active",
    ctaLabel: { en: "Request Demo", so: "Codso Demo" },
    ctaHref: "/contact?product=smartqueue",
  },
  {
    slug: "smartledger",
    name: "SmartLedger",
    category: { en: "Financial Accounting", so: "Xisaabaadka Maaliyadda" },
    tagline: {
      en: "Structured double-entry accounting, ledgers, and financial reporting.",
      so: "Nidaamka xisaabaadka saxda ah, buugaagta xisaabta, iyo warbixinada maaliyadeed.",
    },
    description: {
      en: "SmartLedger gives finance teams clean control over chart of accounts, journal entries, payables, receivables, and audit-ready financial statements.",
      so: "SmartLedger wuxuu siiyaa kooxaha maaliyadda maamul nadiif ah oo ku saabsan xisaabaadka, diiwaanka maalinlaha ah, deymaha, iyo warbixinada maaliyadeed.",
    },
    features: {
      en: [
        "Configurable chart of accounts and general ledger",
        "Accounts payable and accounts receivable workflows",
        "Income statement, balance sheet, and cash flow reports",
        "Strict audit trail for every posted transaction",
      ],
      so: [
        "Shaxda xisaabaadka la habeyn karo iyo buugga guud",
        "Maamulka lacagaha la bixinayo iyo kuwa la sugayo",
        "Warbixinada dakhliga, miisaaniyadda, iyo socodka lacagta",
        "Raad-raac sugan oo dhaqdhaqaaq kasta leh",
      ],
    },
    benefits: {
      en: [
        "Strengthens financial accuracy and accountability",
        "Shortens month-end and year-end closing",
        "Integrates cleanly with billing and ERP workflows",
      ],
      so: [
        "Wuxuu xoojiyaa saxnaanta iyo isla xisaabtanka maaliyadeed",
        "Wuxuu soo gaabiyaa xiritaanka xisaabaadka bilaha iyo sanadka",
        "Si fudud ayuu ula shaqeeyaa nidaamyada biilasha iyo ERP",
      ],
    },
    status: "active",
    ctaLabel: { en: "Request Demo", so: "Codso Demo" },
    ctaHref: "/contact?product=smartledger",
  },
  {
    slug: "maamulhr",
    name: "MaamulHR",
    category: { en: "Human Resources & People Ops", so: "Maamulka Shaqaalaha (HR)" },
    tagline: {
      en: "Modern people operations, attendance, leave, and employee lifecycle management.",
      so: "Maamulka shaqaalaha, imaanshaha, fasaxyada, iyo hawlaha HR ee casriga ah.",
    },
    description: {
      en: "MaamulHR centralizes employee records, department structures, attendance tracking, leave approvals, and onboarding workflows for growing organizations.",
      so: "MaamulHR wuxuu mideeyaa diiwaanka shaqaalaha, qaybaha shirkadda, la socodka imaanshaha, codsiyada fasaxa, iyo soo-dhaweynta shaqaalaha cusub.",
    },
    features: {
      en: [
        "Centralized employee directory and department hierarchy",
        "Attendance logs and structured leave request approvals",
        "Onboarding checklists and document storage",
        "Role-separated HR and payroll visibility",
      ],
      so: [
        "Diiwaanka shaqaalaha iyo qaab-dhismeedka qaybaha",
        "Diiwaanka imaanshaha iyo ansixinta fasaxyada",
        "Liisaska soo-dhaweynta shaqaalaha iyo kaydinta dukumiintiyada",
        "Kala soocidda xogta HR iyo mushaharka",
      ],
    },
    benefits: {
      en: [
        "Keeps employee records organized and accessible",
        "Streamlines leave and attendance administration",
        "Protects sensitive personnel data with strict permissions",
      ],
      so: [
        "Wuxuu habaysanaadaa diiwaanka shaqaalaha",
        "Wuxuu fududeeyaa maamulka fasaxyada iyo imaanshaha",
        "Wuxuu ilaaliyaa xogta gaarka ah ee shaqaalaha",
      ],
    },
    status: "active",
    ctaLabel: { en: "Explore MaamulHR", so: "Eeg MaamulHR" },
    ctaHref: "/contact?product=maamulhr",
  },
  {
    slug: "dataray",
    name: "DataRay",
    category: { en: "Core Intelligence & Platform", so: "Platform-ka Dhexe & Xogta" },
    tagline: {
      en: "Unified data intelligence, analytics, and operational visibility across your ecosystem.",
      so: "Falanqaynta xogta iyo aragtida guud ee nidaamka DataRay Core.",
    },
    description: {
      en: "DataRay serves as the intelligence and orchestration layer connecting applications, telemetry, and operational analytics inside the DataRay Core ecosystem.",
      so: "DataRay waa lakabka xogta iyo isku-xidhka ee mideeya codsiyada, cabbirrada, iyo falanqaynta hawlaha gudaha DataRay Core.",
    },
    features: {
      en: [
        "Unified identity and organization-aware telemetry",
        "Cross-product analytics and operational reporting",
        "API key, webhook, and integration management",
        "AI-assisted insights on authorized workspace data",
      ],
      so: [
        "Aqoonsi mideysan iyo cabbirro ku xidhan hay'adaha",
        "Falanqayn isku dhafan oo badeecadaha oo dhan ah",
        "Maamulka API keys, webhooks, iyo isku-xidhka",
        "Falanqayn AI ah oo ku salaysan xogta la oggolaaday",
      ],
    },
    benefits: {
      en: [
        "Provides a single source of truth across products",
        "Accelerates integration between DataRay modules",
        "Establishes strict multi-organization isolation",
      ],
      so: [
        "Wuxuu bixiyaa hal il oo xog sugan ah",
        "Wuxuu dedejiyaa isku-xidhka qaybaha DataRay",
        "Wuxuu xaqiijiyaa kala saarista xogta shirkadaha kala duwan",
      ],
    },
    status: "beta",
    ctaLabel: { en: "Learn More", so: "Faahfaahin Dheeraad ah" },
    ctaHref: "/developers",
  },
  {
    slug: "fullstack-academy",
    name: "FullStack Academy",
    category: { en: "Engineering Education", so: "Waxbarashada Injineerinka" },
    tagline: {
      en: "Practical software engineering training built for real-world production teams.",
      so: "Tababar injineernimo software oo dhab ah oo loogu talagalay suuqa shaqada.",
    },
    description: {
      en: "FullStack Academy equips aspiring and practicing developers with modern web, backend, database, and cloud engineering skills through structured cohorts and hands-on projects.",
      so: "FullStack Academy wuxuu barayaa horumariyayaasha xirfadaha casriga ah ee webka, backend-ka, database-ka, iyo cloud-ka iyadoo loo marayo mashaariic dhab ah.",
    },
    features: {
      en: [
        "Structured full-stack TypeScript, React, and backend tracks",
        "Project-based assessments and code reviews",
        "Mentorship from practicing software engineers",
        "Career readiness and engineering workflow training",
      ],
      so: [
        "Manhaj habaysan oo TypeScript, React, iyo backend ah",
        "Qiimayn ku salaysan mashaariic iyo dib-u-eegis koodh",
        "Hagitaan ka imanaya injineero shaqeeya",
        "Diyaarinta shaqada iyo hababka kooxaha injineerinka",
      ],
    },
    benefits: {
      en: [
        "Builds local and regional software engineering talent",
        "Bridges academic theory and production engineering",
        "Prepares graduates for modern engineering teams",
      ],
      so: [
        "Wuxuu dhisaa xirfadlayaal software oo tayo leh",
        "Wuxuu isku xidhaa aqoonta aragtida iyo shaqada dhabta ah",
        "Wuxuu ardayda u diyaariyaa kooxaha casriga ah",
      ],
    },
    status: "active",
    ctaLabel: { en: "Join Academy", so: "Ku Biir Akademiyada" },
    ctaHref: "/contact?product=fullstack-academy",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return productsData.find((p) => p.slug === slug);
}
