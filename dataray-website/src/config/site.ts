export const siteConfig = {
  name: "DataRay Technologies",
  shortName: "DataRay",
  platformName: "DataRay Core",
  tagline: "Technology. Intelligence. Innovation.",
  primaryMessage: "Engineering the Future Through Intelligent Technology.",
  description:
    "DataRay Technologies is a software engineering and technology company headquartered in Hargeisa, Somaliland, building enterprise SaaS platforms, AI solutions, and digital business systems.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://dataray.so",
  headquarters: "Hargeisa, Somaliland",
  locales: ["en", "so"] as const,
  defaultLocale: "en" as const,
  brandColors: {
    deepMidnight: "#071B2B",
    emerald: "#087F68",
    digitalMint: "#35D6A0",
    limeSignal: "#C5F36B",
  },
} as const;

export type Locale = (typeof siteConfig.locales)[number];
