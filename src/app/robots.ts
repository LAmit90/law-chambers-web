import type { MetadataRoute } from "next";
import { FIRM_CONFIG } from "@/config/firm";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const base = FIRM_CONFIG.siteUrl.replace(/\/$/, "");
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
