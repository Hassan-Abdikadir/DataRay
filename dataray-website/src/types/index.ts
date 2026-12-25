export type Locale = "en" | "so";

export interface LocalizedText {
  en: string;
  so: string;
}

export interface Product {
  slug: string;
  name: string;
  category: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  features: {
    en: string[];
    so: string[];
  };
  benefits: {
    en: string[];
    so: string[];
  };
  status: "active" | "beta" | "coming-soon";
  ctaLabel: LocalizedText;
  ctaHref: string;
}

export interface NavItem {
  title: LocalizedText;
  href: string;
  description?: LocalizedText;
  children?: NavItem[];
}
