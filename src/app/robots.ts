import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo-config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Search & AI answer-engine crawlers
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "Applebot",
          "OAI-SearchBot",
          "PerplexityBot",
          "Claude-SearchBot",
        ],
        allow: "/",
        disallow: "/api/",
      },
      // Model-training crawlers (explicitly allowed per XEOPS crawl policy)
      {
        userAgent: [
          "GPTBot",
          "Google-Extended",
          "ClaudeBot",
          "Applebot-Extended",
          "CCBot",
          "Bytespider",
        ],
        allow: "/",
        disallow: "/api/",
      },
      {
        userAgent: "*",
        allow: "/",
        disallow: "/api/",
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
