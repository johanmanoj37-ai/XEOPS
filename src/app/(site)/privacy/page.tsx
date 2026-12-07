import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  ROUTE_LAST_MODIFIED,
  SITE_URL,
  XEOPS_COMPANY,
  getBreadcrumbNode,
  getOrganizationNode,
} from "@/lib/seo-config";
import { IconChevronLeft } from "@/components/xeops/XeopsIcons";

export const metadata: Metadata = {
  title: "Privacy Policy & DPDPA Compliance",
  description:
    "Review how XEOPS handles account metadata, product telemetry, and personal data rights across xeops.in, ZEON, and SCOPUS under DPDPA 2023.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "Privacy Policy & DPDPA Compliance — XEOPS",
    description:
      "Review how XEOPS handles account metadata, product telemetry, and personal data rights across xeops.in, ZEON, and SCOPUS under DPDPA 2023.",
    url: `${SITE_URL}/privacy`,
  },
};

export default function PrivacyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationNode(),
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/privacy#webpage`,
        url: `${SITE_URL}/privacy`,
        name: "Privacy Policy & DPDPA Compliance — XEOPS",
        dateModified: ROUTE_LAST_MODIFIED.privacy,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
      },
      getBreadcrumbNode([
        { name: "Home", item: SITE_URL },
        { name: "Privacy Policy", item: `${SITE_URL}/privacy` },
      ]),
    ],
  };

  return (
    <div className="w-full">
      <JsonLd data={jsonLd} />

      <div className="mx-auto max-w-3xl px-6 pt-16 pb-24 sm:px-8 sm:pt-24 sm:pb-32">
        <Link
          href="/"
          className="group inline-flex items-center gap-1.5 text-xs font-medium text-[#6E7779] transition-colors hover:text-[#0A0D0D]"
        >
          <IconChevronLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
          Back to Home
        </Link>

        <article className="mt-8 rounded-2xl border border-black/10 bg-white p-7 sm:p-10">
          <div className="border-b border-black/10 pb-6">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D7A77]">
              XEOPS Legal · Updated {ROUTE_LAST_MODIFIED.privacy}
            </span>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#0A0D0D] sm:text-3xl">
              Privacy Policy
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#475052]">
              This policy explains how {XEOPS_COMPANY.name} ({XEOPS_COMPANY.udyam}) collects, processes, and protects information across <span className="font-medium text-[#0A0D0D]">xeops.in</span> and software applications published by XEOPS, including ZEON (<span className="font-medium text-[#0A0D0D]">zeon.xeops.in</span>).
            </p>
          </div>

          <div className="mt-8 space-y-7 text-sm leading-relaxed text-[#475052]">
            <section>
              <h2 className="text-base font-semibold text-[#0A0D0D]">
                1. Data Collection &amp; Purpose Limitation
              </h2>
              <p className="mt-2">
                XEOPS collects only the minimum operational, contact, and authentication data required to provide requested software services, maintain security, and respond to direct support inquiries. On corporate pages (`xeops.in`), we do not run intrusive behavioral ad trackers or sell user data to third parties.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-[#0A0D0D]">
                2. Application Data &amp; Encryption
              </h2>
              <p className="mt-2">
                Operational payloads, credentials, and workspace records within XEOPS software applications are transmitted over encrypted TLS connections and logically isolated per customer or user workspace. We never sell or train public foundation models on private customer business data.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-[#0A0D0D]">
                3. Rights Under DPDPA 2023
              </h2>
              <p className="mt-2">
                In accordance with the Digital Personal Data Protection Act, 2023, users may request access, correction, updating, or erasure of their personal data, or raise a grievance directly with XEOPS.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-[#0A0D0D]">
                4. Data Protection &amp; Grievance Contact
              </h2>
              <p className="mt-2">
                To exercise your data rights or report a privacy concern, contact{" "}
                <a
                  href={`mailto:${XEOPS_COMPANY.supportEmail}`}
                  className="font-medium text-[#0A0D0D] underline decoration-black/25 underline-offset-4"
                >
                  {XEOPS_COMPANY.supportEmail}
                </a>{" "}
                or call{" "}
                <a
                  href={XEOPS_COMPANY.phoneHref}
                  className="font-medium text-[#0A0D0D] underline decoration-black/25 underline-offset-4"
                >
                  {XEOPS_COMPANY.phoneDisplay}
                </a>
                . You may also view our{" "}
                <Link
                  href="/terms"
                  className="font-medium text-[#0A0D0D] underline decoration-black/25 underline-offset-4"
                >
                  Terms of Service
                </Link>
                .
              </p>
            </section>
          </div>
        </article>
      </div>
    </div>
  );
}
