import type { NavItem } from "@/types";

export const navigationData: NavItem[] = [
  {
    title: { en: "Company", so: "Shirkadda" },
    href: "/about",
    children: [
      {
        title: { en: "About Us", so: "Nagu Saabsan" },
        href: "/about",
        description: {
          en: "Overview of DataRay Technologies and our mission.",
          so: "Guudmar ku saabsan DataRay Technologies iyo himiladeena.",
        },
      },
      {
        title: { en: "Our Story", so: "Sheekadeena" },
        href: "/about/our-story",
        description: {
          en: "How we started building enterprise software in Hargeisa.",
          so: "Sida aan u bilownay dhismaha software-ka ee Hargeysa.",
        },
      },
      {
        title: { en: "Vision & Mission", so: "Aragtida & Himilada" },
        href: "/about/vision-mission",
        description: {
          en: "Our long-term direction for intelligent technology.",
          so: "Jihada fog ee teknoolajiyadda casriga ah.",
        },
      },
      {
        title: { en: "Our Values", so: "Qiyamkeena" },
        href: "/about/values",
        description: {
          en: "The engineering and business principles we live by.",
          so: "Mabaadi'da injineerinka iyo ganacsiga aan ku shaqayno.",
        },
      },
      {
        title: { en: "Our Team", so: "Kooxdeena" },
        href: "/about/team",
        description: {
          en: "Leadership and engineering departments at DataRay.",
          so: "Hoggaanka iyo qaybaha injineerinka ee DataRay.",
        },
      },
    ],
  },
  {
    title: { en: "Products", so: "Badeecadaha" },
    href: "/products",
    children: [
      {
        title: { en: "SomBill ERP", so: "SomBill ERP" },
        href: "/products/sombill-erp",
        description: {
          en: "Unified billing, inventory, and operations ERP.",
          so: "Maamulka biilasha, kaydka, iyo hawlaha ganacsiga.",
        },
      },
      {
        title: { en: "SecureScan", so: "SecureScan" },
        href: "/products/securescan",
        description: {
          en: "Application & API security diagnostics.",
          so: "Baaritaanka amniga codsiyada iyo API-yada.",
        },
      },
      {
        title: { en: "SmartQueue", so: "SmartQueue" },
        href: "/products/smartqueue",
        description: {
          en: "Digital queue & customer flow orchestration.",
          so: "Maamulka safafka dhijitaalka ah ee macaamiisha.",
        },
      },
      {
        title: { en: "SmartLedger", so: "SmartLedger" },
        href: "/products/smartledger",
        description: {
          en: "Structured accounting and financial reporting.",
          so: "Xisaabaadka iyo warbixinada maaliyadeed.",
        },
      },
      {
        title: { en: "MaamulHR", so: "MaamulHR" },
        href: "/products/maamulhr",
        description: {
          en: "People operations, attendance & leave management.",
          so: "Maamulka shaqaalaha, imaanshaha iyo fasaxyada.",
        },
      },
      {
        title: { en: "All Products", so: "Dhammaan Badeecadaha" },
        href: "/products",
        description: {
          en: "Explore DataRay Core & FullStack Academy.",
          so: "Eeg DataRay Core iyo FullStack Academy.",
        },
      },
    ],
  },
  {
    title: { en: "Solutions", so: "Xalalka" },
    href: "/solutions",
    children: [
      {
        title: { en: "Enterprise Solutions", so: "Xalalka Shirkadaha" },
        href: "/solutions",
        description: {
          en: "End-to-end digital systems for organizations.",
          so: "Nidaamyo dhameystiran oo loogu talagalay hay'adaha.",
        },
      },
      {
        title: { en: "Engineering Services", so: "Adeegyada Injineerinka" },
        href: "/services",
        description: {
          en: "Custom software, cloud architecture & AI integration.",
          so: "Dhismaha software gaar ah, cloud iyo AI.",
        },
      },
      {
        title: { en: "Industries", so: "Qaybaha Ganacsiga" },
        href: "/industries",
        description: {
          en: "Finance, healthcare, retail, education & public sector.",
          so: "Maaliyadda, caafimaadka, ganacsiga, waxbarashada.",
        },
      },
      {
        title: { en: "Developers", so: "Horumariyayaasha" },
        href: "/developers",
        description: {
          en: "APIs, SDK boundaries, and technical architecture.",
          so: "API-yada iyo qaab-dhismeedka farsamada.",
        },
      },
    ],
  },
  {
    title: { en: "Resources", so: "Ilaha" },
    href: "/resources",
    children: [
      {
        title: { en: "Resource Center", so: "Xarunta Ilaha" },
        href: "/resources",
        description: {
          en: "Guides, architecture notes, and documentation.",
          so: "Hagayaal iyo qoraallo farsamo.",
        },
      },
      {
        title: { en: "Blog", so: "Blog-ga" },
        href: "/blog",
        description: {
          en: "Engineering insights and company updates.",
          so: "Falanqaynta injineerinka iyo wararka shirkadda.",
        },
      },
      {
        title: { en: "Case Studies", so: "Daraasadaha" },
        href: "/case-studies",
        description: {
          en: "Architecture deep-dives and system implementations.",
          so: "Faahfaahinta nidaamyada la dhisay.",
        },
      },
      {
        title: { en: "FAQ", so: "Su'aalaha Badan" },
        href: "/faq",
        description: {
          en: "Answers to common product and partnership questions.",
          so: "Jawaabaha su'aalaha inta badan la isweydiiyo.",
        },
      },
    ],
  },
  {
    title: { en: "Contact", so: "La Xidhiidh" },
    href: "/contact",
  },
];
