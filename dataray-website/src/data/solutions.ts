import type { LocalizedText } from "@/types";

export interface SolutionItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  products: string[];
}

export const solutionsData: SolutionItem[] = [
  {
    id: "commerce-operations",
    title: {
      en: "Commerce & Retail Operations",
      so: "Ganacsiga & Maamulka Iibka",
    },
    description: {
      en: "Connect billing, multi-branch stock, and financial accounting in one coherent operational stack.",
      so: "Isku xidh biilasha, kaydka laamaha badan, iyo xisaabaadka maaliyadeed hal meel.",
    },
    products: ["SomBill ERP", "SmartLedger"],
  },
  {
    id: "workforce-service",
    title: {
      en: "Workforce & Service Delivery",
      so: "Shaqaalaha & Adeegga Macaamiisha",
    },
    description: {
      en: "Coordinate employee records, attendance, and high-volume customer service queues effortlessly.",
      so: "Habee diiwaanka shaqaalaha, imaanshaha, iyo safafka adeegga macaamiisha.",
    },
    products: ["MaamulHR", "SmartQueue"],
  },
  {
    id: "security-intelligence",
    title: {
      en: "Security & Platform Intelligence",
      so: "Amniga & Sirdoonka Nidaamka",
    },
    description: {
      en: "Protect digital infrastructure and unify cross-product analytics with DataRay Core and SecureScan.",
      so: "Ilaali kaabayaasha dhijitaalka ah isla markaana midee xogta iyadoo la adeegsanayo DataRay Core iyo SecureScan.",
    },
    products: ["SecureScan", "DataRay"],
  },
];
