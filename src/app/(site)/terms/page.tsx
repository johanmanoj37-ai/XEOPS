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
  title: "Terms of Service & Software Licensing",
  description:
    "Read the commercial and user terms governing access to XEOPS websites, ZEON operational software, SCOPUS student tools, and support channels.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "Terms of Service & Software Licensing — XEOPS",
    description:
      "Read the commercial and user terms governing access to XEOPS websites, ZEON operational software, SCOPUS student tools, and support channels.",
    url: `${SITE_URL}/terms`,
  },
};

export default function TermsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationNode(),
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/terms#webpage`,
        url: `${SITE_URL}/terms`,
        name: "Terms of Service & Software Licensing — XEOPS",
        dateModified: ROUTE_LAST_MODIFIED.terms,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
      },
      getBreadcrumbNode([
        { name: "Home", item: SITE_URL },
        { name: "Terms of Service", item: `${SITE_URL}/terms` },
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
              XEOPS Legal · Updated {ROUTE_LAST_MODIFIED.terms}
            </span>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#0A0D0D] sm:text-3xl">
              Terms of Service
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#475052]">
              These terms govern your access to the corporate website <span className="font-medium text-[#0A0D0D]">xeops.in</span> and software applications developed by {XEOPS_COMPANY.name} ({XEOPS_COMPANY.udyam}).
            </p>
          </div>

          <div className="mt-8 space-y-7 text-sm leading-relaxed text-[#475052]">
            <section>
              <h2 className="text-base font-semibold text-[#0A0D0D]">
                1. Acceptable Use &amp; Platform Integrity
              </h2>
              <p className="mt-2">
                Use of XEOPS websites and software products is subject to lawful conduct, fair resource usage, and adherence to system security standards. Automated abuse, unauthorized scraping of authenticated environments, or attempts to bypass tenant isolation are prohibited.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-[#0A0D0D]">
                2. Ownership of User &amp; Business Data
              </h2>
              <p className="mt-2">
                Customers and users retain full ownership of their uploaded records, inventory catalogs, academic documents, and operational artifacts at all times. Open-source components published via GitHub remain governed by their respective repository licenses.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-[#0A0D0D]">
                3. Product-Specific Commercial Terms
              </h2>
              <p className="mt-2">
                Commercial products such as ZEON (<span className="font-medium text-[#0A0D0D]">zeon.xeops.in</span>) may carry additional subscription, SLA, or operational guidelines presented during workspace onboarding.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-[#0A0D0D]">
                4. Applicable Law &amp; Contact
              </h2>
              <p className="mt-2">
                For questions regarding licensing, commercial engagements, or compliance under applicable law, contact{" "}
                <a
                  href={`mailto:${XEOPS_COMPANY.supportEmail}`}
                  className="font-medium text-[#0A0D0D] underline decoration-black/25 underline-offset-4"
                >
                  {XEOPS_COMPANY.supportEmail}
                </a>{" "}
                or review our{" "}
                <Link
                  href="/privacy"
                  className="font-medium text-[#0A0D0D] underline decoration-black/25 underline-offset-4"
                >
                  Privacy Policy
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
