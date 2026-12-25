import type { LocalizedText } from "@/types";

export interface IndustryItem {
  id: string;
  name: LocalizedText;
  summary: LocalizedText;
}

export const industriesData: IndustryItem[] = [
  {
    id: "financial-services",
    name: { en: "Financial Services & Banking", so: "Adeegyada Maaliyadda & Bangiyada" },
    summary: {
      en: "Queue orchestration, secure ledgers, and compliance-ready operational software.",
      so: "Maamulka safafka, xisaabaadka sugan, iyo nidaamyada u hoggaansan shuruucda.",
    },
  },
  {
    id: "retail-distribution",
    name: { en: "Retail & Distribution", so: "Ganacsiga & Qaybinta Alaabta" },
    summary: {
      en: "Multi-branch billing, warehouse inventory tracking, and supplier management.",
      so: "Biilasha laamaha badan, la socodka kaydka, iyo maamulka alaab-qeybiyeyaasha.",
    },
  },
  {
    id: "healthcare",
    name: { en: "Healthcare & Clinics", so: "Caafimaadka & Rugaha Caafimaadka" },
    summary: {
      en: "Patient queue flow, staff scheduling, and administrative billing systems.",
      so: "Habaynta safafka bukaanka, jadwalka shaqaalaha, iyo nidaamka biilasha.",
    },
  },
  {
    id: "education",
    name: { en: "Education & Training", so: "Waxbarashada & Tababarka" },
    summary: {
      en: "Practical full-stack engineering programs and institutional administration tools.",
      so: "Barnaamijyada injineerinka software-ka iyo qalabka maamulka waxbarashada.",
    },
  },
  {
    id: "public-sector",
    name: { en: "Public & Civic Institutions", so: "Hay'adaha Dawladda & Adeegga Guud" },
    summary: {
      en: "High-reliability service desks, document workflows, and transparent reporting.",
      so: "Miisaska adeegga bulshada, maamulka dukumiintiyada, iyo warbixino hufan.",
    },
  },
  {
    id: "telecom-tech",
    name: { en: "Telecom & Technology", so: "Isgaadhsiinta & Teknoolajiyadda" },
    summary: {
      en: "API diagnostics, customer service centers, and scalable SaaS integrations.",
      so: "Baaritaanka API-yada, xarumaha adeegga macaamiisha, iyo isku-xidhka SaaS.",
    },
  },
];
