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
    "/developers",
    "/resources",
    "/blog",
    "/case-studies",
    "/careers",
    "/partners",
    "/contact",
    "/faq",
    "/privacy",
    "/terms",
  ];

  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
