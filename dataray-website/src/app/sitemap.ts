import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/about/our-story",
    "/about/vision-mission",
    "/about/values",
    "/about/team",
    "/products",
    "/solutions",
    "/services",
    "/industries",
    "/technology",
    "/portfolio",
    "/developers",
    "/resources",
    "/blog",
    "/case-studies",
    "/careers",
    "/partners",
    "/contact",
    "/consultation",
    "/faq",
    "/privacy",
    "/terms",
    "/cookies-policy",
  ];

  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
