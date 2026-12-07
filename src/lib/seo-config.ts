export const SITE_URL = "https://xeops.in";
export const ZEON_APP_URL = "https://zeon.xeops.in";
export const SCOPUS_REPO_URL = "https://github.com/XEOPS-in";

export const XEOPS_COMPANY = {
  name: "XEOPS",
  legalName: "XEOPS",
  tagline: "Independent software company building digital products.",
  udyam: "UDYAM-KL-03-0044323",
  phoneDisplay: "+91-9447141984",
  phoneHref: "tel:+919447141984",
  supportEmail: "support@xeops.in",
  zeonSupportEmail: "support.zeon@xeops.in",
  zeonsalesEmail: "zeon_sales@xeops.in",
  logoUrl: `${SITE_URL}/logo.png`,
  sameAs: [
    "https://www.linkedin.com/company/xeops",
    "https://github.com/XEOPS-in",
  ],
} as const;

export const CO_FOUNDERS = [
  {
    name: "Johan P Manoj",
    role: "Co-Founder",
    email: "johanpmanoj@xeops.in",
    initials: "JM",
    id: `${SITE_URL}/#johan-p-manoj`,
  },
  {
    name: "Goutham Krishna VV",
    role: "Co-Founder",
    email: "goutham.krishnavv@xeops.in",
    initials: "GK",
    id: `${SITE_URL}/#goutham-krishna-vv`,
  },
  {
    name: "Elsa Rose Jimmy",
    role: "Co-Founder",
    email: "elsarosejimmy@xeops.in",
    initials: "EJ",
    id: `${SITE_URL}/#elsa-rose-jimmy`,
  },
] as const;

export const ROUTE_LAST_MODIFIED = {
  home: "2026-11-28",
  products: "2026-11-28",
  zeon: "2026-11-28",
  about: "2026-11-28",
  contact: "2026-11-28",
  privacy: "2026-11-28",
  terms: "2026-11-28",
} as const;

export const XEOPS_PRODUCTS = [
  {
    id: "zeon",
    name: "ZEON",
    fullName: "ZEON by XEOPS",
    category: "Operations Software",
    schemaCategory: "BusinessApplication",
    operatingSystem: "Web, Android",
    headline: "Smart Warehouse Management, Simplified.",
    description:
      "Zeon is a modern warehouse management solution designed to simplify inventory, orders and business operations. Track inventory, manage orders and monitor your business with real-time insights.",
    status: "Live",
    internalHref: "/products/zeon",
    externalHref: ZEON_APP_URL,
    externalLabel: "Visit zeon.xeops.in",
    image: "/zeon-mark-clean.png",
  },
  {
    id: "scopus",
    name: "SCOPUS",
    fullName: "SCOPUS by XEOPS",
    category: "Education Software",
    schemaCategory: "EducationalApplication",
    operatingSystem: "Cross-platform (GitHub Source)",
    headline: "Your Academic World, Organized.",
    description:
      "SCOPUS is a smart educational document management platform designed for college students. Organize your academic documents, keep your study materials in one place, and access important resources whenever you need them.",
    status: "GitHub Repo",
    internalHref: null,
    externalHref: SCOPUS_REPO_URL,
    externalLabel: "View on GitHub",
    image: "/scopus-mark-clean.png",
  },
] as const;

export interface BreadcrumbEntry {
  readonly name: string;
  readonly item: string;
}

export function getOrganizationNode() {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: XEOPS_COMPANY.name,
    legalName: XEOPS_COMPANY.legalName,
    url: SITE_URL,
    description:
      "XEOPS is an independent software company building standalone software applications across business operations and education, including ZEON and SCOPUS.",
    logo: {
      "@type": "ImageObject",
      url: XEOPS_COMPANY.logoUrl,
    },
    identifier: {
      "@type": "PropertyValue",
      propertyID: "UDYAM",
      value: XEOPS_COMPANY.udyam,
    },
    founder: CO_FOUNDERS.map((person) => ({
      "@type": "Person",
      "@id": person.id,
      name: person.name,
      jobTitle: person.role,
      email: `mailto:${person.email}`,
      worksFor: { "@id": `${SITE_URL}/#organization` },
    })),
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: XEOPS_COMPANY.phoneDisplay,
        email: XEOPS_COMPANY.supportEmail,
        availableLanguage: ["en"],
      },
      {
        "@type": "ContactPoint",
        contactType: "technical support",
        email: XEOPS_COMPANY.zeonSupportEmail,
        availableLanguage: ["en"],
      },
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: XEOPS_COMPANY.zeonsalesEmail,
        availableLanguage: ["en"],
      },
    ],
    sameAs: [...XEOPS_COMPANY.sameAs],
  };
}

export function getWebSiteNode() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: XEOPS_COMPANY.name,
    description:
      "Official corporate and product directory of XEOPS, an independent software company building digital products including ZEON and SCOPUS.",
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en",
  };
}

export function getZeonApplicationNode() {
  return {
    "@type": "SoftwareApplication",
    "@id": `${ZEON_APP_URL}/#software`,
    name: "ZEON",
    alternateName: "ZEON by XEOPS",
    url: ZEON_APP_URL,
    mainEntityOfPage: `${SITE_URL}/products/zeon`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Android",
    description:
      "Zeon is a modern warehouse management solution designed to simplify inventory, orders and business operations.",
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function getScopusApplicationNode() {
  return {
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}/#scopus`,
    name: "SCOPUS",
    alternateName: "SCOPUS by XEOPS",
    url: SCOPUS_REPO_URL,
    sameAs: SCOPUS_REPO_URL,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Cross-platform",
    description:
      "SCOPUS is a smart educational document management platform designed for college students to keep study materials organized and accessible.",
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function getProductItemListNode() {
  return {
    "@type": "ItemList",
    "@id": `${SITE_URL}/products#list`,
    name: "XEOPS Software Products",
    numberOfItems: 2,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        item: getZeonApplicationNode(),
      },
      {
        "@type": "ListItem",
        position: 2,
        item: getScopusApplicationNode(),
      },
    ],
  };
}

export function getBreadcrumbNode(items: readonly BreadcrumbEntry[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: entry.name,
      item: entry.item,
    })),
  };
}
