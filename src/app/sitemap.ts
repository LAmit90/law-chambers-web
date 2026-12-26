import type { MetadataRoute } from "next";
import { FIRM_CONFIG } from "@/config/firm";
import { PRACTICE_AREAS } from "@/data/practiceAreas";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = FIRM_CONFIG.siteUrl.replace(/\/$/, "");
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/about/`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/practice-areas/`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/expertise/`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/contact/`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/privacy-policy/`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];

  const practiceRoutes: MetadataRoute.Sitemap = PRACTICE_AREAS.map((area) => ({
    url: `${base}/practice-areas/${area.slug}/`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...practiceRoutes];
}
