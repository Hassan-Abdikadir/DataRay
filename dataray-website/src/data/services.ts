import type { LocalizedText } from "@/types";

export interface ServiceItem {
  id: string;
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  deliverables: { en: string[]; so: string[] };
}

export const servicesData: ServiceItem[] = [
  {
    id: "software-engineering",
    slug: "software-engineering",
    title: {
      en: "Software Engineering",
      so: "Injineerinka Software-ka",
    },
    description: {
      en: "End-to-end architecture, TypeScript engineering, and maintainable production systems built to international standards.",
      so: "Naqshadeynta dhameystiran, injineerinka TypeScript, iyo nidaamyada wax-soo-saarka ee heer caalami ah.",
    },
    deliverables: {
      en: ["System architecture", "Clean modular codebases", "Automated testing & CI/CD"],
      so: ["Naqshadeynta nidaamka", "Koodh nadiif ah", "Tijaabooyin toos ah & CI/CD"],
    },
  },
  {
    id: "custom-software",
    slug: "custom-software-development",
    title: {
      en: "Custom Software Development",
      so: "Dhismaha Software-ka Gaarka ah",
    },
    description: {
      en: "Bespoke internal portals and operational platforms engineered to match your exact organizational workflows.",
      so: "Portals-ka gudaha iyo nidaamyada maamulka ee si gaar ah loogu naqshadeeyo hab-shaqeedka shirkaddaada.",
    },
    deliverables: {
      en: ["Workflow discovery", "Role-based access control", "Long-term maintenance"],
      so: ["Falanqaynta hab-shaqeedka", "Xakamaynta awoodaha (RBAC)", "Dayactir joogto ah"],
    },
  },
  {
    id: "web-development",
    slug: "web-development",
    title: {
      en: "Web Development",
      so: "Horumarinta Webka",
    },
    description: {
      en: "Fast, accessible, SEO-ready Next.js web applications and enterprise portals engineered for reliability.",
      so: "Codsiyo web oo degdeg ah, la heli karo, kuna dhisan Next.js oo loogu talagalay shirkadaha.",
    },
    deliverables: {
      en: ["Next.js App Router", "Responsive design systems", "Performance & SEO optimization"],
      so: ["Next.js App Router", "Design systems casri ah", "Xawaare iyo SEO wanaagsan"],
    },
  },
  {
    id: "mobile-development",
    slug: "mobile-application-development",
    title: {
      en: "Mobile Application Development",
      so: "Horumarinta Codsiyada Mobaylka",
    },
    description: {
      en: "Cross-platform mobile experiences connected securely to enterprise APIs and real-time notifications.",
      so: "Codsiyada mobaylka ee si ammaan ah ugu xidhma API-yada shirkadaha iyo ogeysiisyada tooska ah.",
    },
    deliverables: {
      en: ["iOS & Android builds", "Offline-ready sync", "Secure token authentication"],
      so: ["Codsiyada iOS & Android", "Wada-shaqeyn offline ah", "Aqoonsi amni leh"],
    },
  },
  {
    id: "enterprise-solutions",
    slug: "enterprise-solutions",
    title: {
      en: "Enterprise Solutions",
      so: "Xalalka Shirkadaha Waaweyn",
    },
    description: {
      en: "Multi-tenant SaaS platforms, ERP integrations, and organization-isolated architectures built for scale.",
      so: "Nidaamyo SaaS ah oo leh kala saarista shirkadaha, isku-xidhka ERP, iyo qaab-dhismeed ballaaran.",
    },
    deliverables: {
      en: ["Multi-tenant isolation", "Subscription & billing engines", "Audit logging"],
      so: ["Kala saarista xogta", "Maamulka rukhsadaha", "Diiwaanka baaritaanka"],
    },
  },
  {
    id: "ai-machine-learning",
    slug: "ai-machine-learning-solutions",
    title: {
      en: "AI & Machine Learning Solutions",
      so: "Xalalka AI & Machine Learning",
    },
    description: {
      en: "Permission-aware AI assistants, document intelligence, and workflow automation built safely on authorized data.",
      so: "Kaaliyeyaal AI ah oo ilaaliya awoodaha xogta, falanqaynta dukumiintiyada, iyo otomatiga.",
    },
    deliverables: {
      en: ["Authorized AI assistants", "Automated summaries", "Audit-logged AI actions"],
      so: ["Kaaliyeyaal AI oo la xakameeyay", "Soo koobidda warbixinada", "Diiwaangelinta hawlaha AI"],
    },
  },
  {
    id: "data-science-analytics",
    slug: "data-science-and-analytics",
    title: {
      en: "Data Science & Analytics",
      so: "Sayniska Xogta & Falanqaynta",
    },
    description: {
      en: "Structured data pipelines, executive KPIs, and operational reporting across business units.",
      so: "Marinnada xogta, tilmaamayaasha KPI ee maamulka, iyo warbixinada hawlaha shirkadda.",
    },
    deliverables: {
      en: ["Executive dashboards", "Data modeling", "Scheduled reporting"],
      so: ["Dashboards-ka maamulka", "Qaabaynta xogta", "Warbixino joogto ah"],
    },
  },
  {
    id: "cybersecurity-solutions",
    slug: "cybersecurity-solutions",
    title: {
      en: "Cybersecurity Solutions",
      so: "Xalalka Amniga Internetka",
    },
    description: {
      en: "Application diagnostics, API hardening, access control reviews, and proactive security monitoring.",
      so: "Baaritaanka codsiyada, adkeynta API-yada, dib-u-eegista awoodaha, iyo kormeerka amniga.",
    },
    deliverables: {
      en: ["Vulnerability scanning", "RBAC & tenant audits", "Backup & recovery readiness"],
      so: ["Baaritaanka nuglaanshaha", "Hubinta RBAC", "Diyaarinta kaydinta xogta"],
    },
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((s) => s.slug === slug);
}
