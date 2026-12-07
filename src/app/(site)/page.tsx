import type { Metadata } from "next";
import { XeopsOpening } from "@/components/intro/XeopsOpening";
import { HomeLanding } from "@/components/xeops/HomeLanding";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  SITE_URL,
  getOrganizationNode,
  getProductItemListNode,
  getWebSiteNode,
} from "@/lib/seo-config";

export const metadata: Metadata = {
  title: {
    absolute: "XEOPS — Software Company Building Digital Products",
  },
  description:
    "XEOPS is an independent software company engineering focused products like ZEON for warehouse operations and SCOPUS for student learning.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "XEOPS — Software Company Building Digital Products",
    description:
      "XEOPS is an independent software company engineering focused products like ZEON for warehouse operations and SCOPUS for student learning.",
    url: SITE_URL,
  },
};

export default function RootHomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationNode(),
      getWebSiteNode(),
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: "XEOPS — Software Company Building Digital Products",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        mainEntity: { "@id": `${SITE_URL}/products#list` },
      },
      getProductItemListNode(),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <XeopsOpening mode="overlay" />
      <HomeLanding />
    </>
  );
}
