import type { MetadataRoute } from "next";
import { ROUTE_LAST_MODIFIED, SITE_URL } from "@/lib/seo-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: ROUTE_LAST_MODIFIED.home,
    },
    {
      url: `${SITE_URL}/products`,
      lastModified: ROUTE_LAST_MODIFIED.products,
    },
    {
      url: `${SITE_URL}/products/zeon`,
      lastModified: ROUTE_LAST_MODIFIED.zeon,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: ROUTE_LAST_MODIFIED.about,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: ROUTE_LAST_MODIFIED.contact,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: ROUTE_LAST_MODIFIED.privacy,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: ROUTE_LAST_MODIFIED.terms,
    },
  ];
}
