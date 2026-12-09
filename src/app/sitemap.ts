import type { MetadataRoute } from "next";
import { NEWS_ARTICLES } from "@/data/news";

const BASE_URL = "https://arthaadikaragroup.example";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/businesses",
    "/investments",
    "/roadmap",
    "/partner-with-us",
    "/leadership",
    "/governance",
    "/social-impact",
    "/news",
    "/contact",
    "/privacy-policy",
    "/terms",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date("2026-12-08"),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const newsRoutes = NEWS_ARTICLES.map((article) => ({
    url: `${BASE_URL}/news/${article.slug}`,
    lastModified: new Date("2026-12-08"),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...newsRoutes];
}
