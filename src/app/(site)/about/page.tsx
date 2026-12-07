import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  CO_FOUNDERS,
  SCOPUS_REPO_URL,
  SITE_URL,
  XEOPS_COMPANY,
  ZEON_APP_URL,
  getBreadcrumbNode,
  getOrganizationNode,
} from "@/lib/seo-config";
import { IconArrowRight } from "@/components/xeops/XeopsIcons";

export const metadata: Metadata = {
  title: "About — Independent Software Company",
  description:
    "Meet co-founders Johan P Manoj, Goutham Krishna VV, and Elsa Rose Jimmy and learn how XEOPS builds reliable software products.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About — Independent Software Company — XEOPS",
    description:
      "Meet co-founders Johan P Manoj, Goutham Krishna VV, and Elsa Rose Jimmy and learn how XEOPS builds reliable software products.",
    url: `${SITE_URL}/about`,
  },
};

function MailIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.5" y="4" width="15" height="12" rx="2" />
      <path d="m3.5 5.5 6.5 5 6.5-5" />
    </svg>
  );
}

const COMPANY_PILLARS = [
  {
    title: "Independent Software Company",
    body: "XEOPS builds software across varied real-world domains rather than confining itself to a single category. From business warehouse systems to student document workflows, each product starts from firsthand problem observation.",
  },
  {
    title: "Registered Software Enterprise",
    body: "Registered under UDYAM (UDYAM-KL-03-0044323), XEOPS focuses on clean software architecture, straightforward interfaces, and dependable performance.",
  },
] as const;

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationNode(),
      {
        "@type": "AboutPage",
        "@id": `${SITE_URL}/about#webpage`,
        url: `${SITE_URL}/about`,
        name: "About XEOPS — Independent Software Company",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#organization` },
      },
      getBreadcrumbNode([
        { name: "Home", item: SITE_URL },
        { name: "About Us", item: `${SITE_URL}/about` },
      ]),
    ],
  };

  return (
    <div className="w-full">
      <JsonLd data={jsonLd} />

      <section className="min-h-[calc(100dvh-74px-140px)] w-full px-6 pt-16 pb-24 sm:px-10 sm:pt-24 sm:pb-32 lg:px-16">
        <div className="mx-auto max-w-6xl">
          {/* Header Block */}
          <div className="grid grid-cols-1 gap-10 border-b border-black/10 pb-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[#0D7A77]">
                About XEOPS
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#0A0D0D] sm:text-4xl lg:text-5xl">
                Independent Software Engineering
              </h1>
            <p className="mt-5 text-sm leading-relaxed text-[#475052] sm:text-base">
                XEOPS is a software company building focused applications across business operations, student productivity, and everyday digital workflows. Founded by engineers who value calm, durable design, we build standalone products including{" "}
                <a
                  href={ZEON_APP_URL}
                  className="font-medium text-[#0A0D0D] underline decoration-black/25 underline-offset-4"
                >
                  ZEON
                </a>{" "}
                (warehouse management) and{" "}
                <a
                  href={SCOPUS_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#0A0D0D] underline decoration-black/25 underline-offset-4"
                >
                  SCOPUS
                </a>{" "}
                (academic document organization).
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-black/10 bg-[#F7F8F8] p-6">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6E7779]">
                  Official Registration &amp; Identity
                </p>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex items-center justify-between gap-4 border-b border-black/[0.07] pb-2.5">
                    <dt className="text-[#6E7779]">Legal Entity</dt>
                    <dd className="font-medium text-[#0A0D0D]">{XEOPS_COMPANY.legalName}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-b border-black/[0.07] pb-2.5">
                    <dt className="text-[#6E7779]">UDYAM MSME ID</dt>
                    <dd className="font-mono text-xs font-medium text-[#0A0D0D]">
                      {XEOPS_COMPANY.udyam}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-b border-black/[0.07] pb-2.5">
                    <dt className="text-[#6E7779]">Primary Focus</dt>
                    <dd className="font-medium text-[#0A0D0D]">Standalone Software</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#6E7779]">General Support</dt>
                    <dd className="font-medium text-[#0A0D0D]">
                      <a
                        href={`mailto:${XEOPS_COMPANY.supportEmail}`}
                        className="hover:underline"
                      >
                        {XEOPS_COMPANY.supportEmail}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          {/* Co-Founders Section */}
          <div className="mt-16">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[#6E7779]">
              Leadership
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#0A0D0D] sm:text-3xl">
              Meet our Co-Founders
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475052] sm:text-base">
              The founding team leading product vision, software architecture, and execution at XEOPS.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {CO_FOUNDERS.map((founder) => (
                <div
                  key={founder.email}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-black/15 bg-white p-7 sm:p-8"
                >
                  <div>
                    <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-black/15 bg-[#F7F8F8]">
                      <span className="font-mono text-base font-semibold tracking-wide text-[#0A0D0D]">
                        {founder.initials}
                      </span>
                    </div>

                    <h3 className="mt-7 text-xl font-semibold tracking-tight text-[#0A0D0D]">
                      {founder.name}
                    </h3>
                    <p className="mt-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#727B7B]">
                      {founder.role}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-black/10 pt-5">
                    <a
                      href={`mailto:${founder.email}`}
                      className="group/btn flex items-center justify-between rounded-xl border border-black/12 bg-[#F7F8F8] px-4 py-3 text-xs font-medium text-[#475052] transition-all duration-200 hover:border-black hover:bg-[#0A0D0D] hover:text-white sm:text-sm"
                      aria-label={`Email ${founder.name} at ${founder.email}`}
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <MailIcon className="h-4 w-4 shrink-0 text-[#6E7779] transition-colors duration-200 group-hover/btn:text-white" />
                        <span className="truncate">{founder.email}</span>
                      </div>
                      <IconArrowRight className="h-3.5 w-3.5 shrink-0 text-[#6E7779] transition-all duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:text-white" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Links Row */}
          <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-8">
            <p className="text-sm text-[#475052]">
              Explore active products or reach our support team directly.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/products" className="xeops-btn-primary px-5 py-2.5 text-sm">
                View Products
                <IconArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/contact" className="xeops-btn-secondary px-5 py-2.5 text-sm">
                Contact XEOPS
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
