import type { Metadata } from "next";
import { ZeonProductClient } from "@/components/xeops/ZeonProductClient";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  SITE_URL,
  getBreadcrumbNode,
  getOrganizationNode,
  getProductItemListNode,
} from "@/lib/seo-config";

export const metadata: Metadata = {
  title: "Software Products — ZEON & SCOPUS",
  description:
    "Explore ZEON and SCOPUS by XEOPS: smart warehouse inventory management software and organized academic document management for students.",
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    title: "Software Products — ZEON & SCOPUS — XEOPS",
    description:
      "Explore ZEON and SCOPUS by XEOPS: smart warehouse inventory management software and organized academic document management for students.",
    url: `${SITE_URL}/products`,
  },
};

export default function ProductsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationNode(),
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/products#webpage`,
        url: `${SITE_URL}/products`,
        name: "Software Products — ZEON & SCOPUS — XEOPS",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        mainEntity: { "@id": `${SITE_URL}/products#list` },
      },
      getProductItemListNode(),
      getBreadcrumbNode([
        { name: "Home", item: SITE_URL },
        { name: "Products", item: `${SITE_URL}/products` },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <ZeonProductClient />
    </>
  );
}
