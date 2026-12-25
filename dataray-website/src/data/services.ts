import type { LocalizedText } from "@/types";

export interface ServiceItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  deliverables: { en: string[]; so: string[] };
}

export const servicesData: ServiceItem[] = [
  {
    id: "custom-software",
    title: {
      en: "Custom Enterprise Software",
      so: "Dhismaha Software-ka Shirkadaha",
    },
    description: {
      en: "Bespoke web applications, internal portals, and operational platforms engineered to match your exact business workflows.",
      so: "Codsiyada webka iyo nidaamyada maamulka ee si gaar ah loogu naqshadeeyo hab-shaqeedka shirkaddaada.",
    },
    deliverables: {
      en: ["System architecture", "Full-stack TypeScript apps", "Role-based access control"],
      so: ["Naqshadeynta nidaamka", "Codsiyada TypeScript", "Xakamaynta awoodaha (RBAC)"],
    },
  },
  {
    id: "saas-platforms",
    title: {
      en: "Multi-Tenant SaaS Engineering",
      so: "Dhismaha Nidaamyada SaaS",
    },
    description: {
      en: "Scalable SaaS architectures with organization isolation, subscription billing, and API ecosystems.",
      so: "Nidaamyo SaaS ah oo leh kala saarista shirkadaha, maamulka rukhsadaha, iyo API-yo.",
    },
    deliverables: {
      en: ["Tenant data isolation", "Subscription engines", "Admin & customer portals"],
      so: ["Kala saarista xogta", "Maamulka rukhsadaha", "Portals-ka maamulka iyo macaamiisha"],
    },
  },
  {
    id: "ai-data",
    title: {
      en: "AI & Data Intelligence",
      so: "Xalalka AI & Falanqaynta Xogta",
    },
    description: {
      en: "Practical AI assistants, automated reporting, and analytics pipelines built safely on authorized enterprise data.",
      so: "Kaaliyeyaal AI ah, warbixino toos ah, iyo falanqaynta xogta iyadoo la ilaalinayo amniga.",
    },
    deliverables: {
      en: ["AI workflow integration", "Executive analytics", "Data pipelines"],
      so: ["Ku xidhista AI", "Falanqaynta maamulka", "Marinnada xogta"],
    },
  },
  {
    id: "security-cloud",
    title: {
      en: "Cloud Infrastructure & Security",
      so: "Kaabayaasha Cloud & Amniga",
    },
    description: {
      en: "Hardened cloud deployments, CI/CD pipelines, monitoring, and security diagnostics for mission-critical systems.",
      so: "Dejinta cloud-ka ee amniga leh, CI/CD, kormeerka, iyo baaritaanka amniga nidaamyada muhiimka ah.",
    },
    deliverables: {
      en: ["CI/CD automation", "Security auditing", "Observability & backups"],
      so: ["Is-wadaadka CI/CD", "Baaritaanka amniga", "Kormeerka iyo kaydinta xogta"],
    },
  },
];
