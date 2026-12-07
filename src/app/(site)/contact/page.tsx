import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  CO_FOUNDERS,
  SITE_URL,
  XEOPS_COMPANY,
  getBreadcrumbNode,
  getOrganizationNode,
} from "@/lib/seo-config";
import { IconArrowRight } from "@/components/xeops/XeopsIcons";

export const metadata: Metadata = {
  title: "Contact — Support & Product Inquiries",
  description:
    "Reach the XEOPS engineering and support team via support@xeops.in, support.zeon@xeops.in, or +91-9447141984 for product help and inquiries.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact — Support & Product Inquiries — XEOPS",
    description:
      "Reach the XEOPS engineering and support team via support@xeops.in, support.zeon@xeops.in, or +91-9447141984 for product help and inquiries.",
    url: `${SITE_URL}/contact`,
  },
};

const CONTACT_CHANNELS = [
  {
    label: "General Inquiries & Support",
    value: XEOPS_COMPANY.supportEmail,
    href: `mailto:${XEOPS_COMPANY.supportEmail}`,
    note: "Company partnerships, software inquiries, and general assistance.",
  },
  {
    label: "ZEON Sales & Contact",
    value: XEOPS_COMPANY.zeonsalesEmail,
    href: `mailto:${XEOPS_COMPANY.zeonsalesEmail}`,
    note: "Product inquiries, demos, onboarding, and commercial requests for ZEON.",
  },
  {
    label: "ZEON Technical Support",
    value: XEOPS_COMPANY.zeonSupportEmail,
    href: `mailto:${XEOPS_COMPANY.zeonSupportEmail}`,
    note: "Technical help, troubleshooting, and warehouse workspace support for ZEON.",
  },
  {
    label: "Direct Telephone",
    value: XEOPS_COMPANY.phoneDisplay,
    href: XEOPS_COMPANY.phoneHref,
    note: "Direct support line (IST business hours).",
  },
] as const;

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationNode(),
      {
        "@type": "ContactPage",
        "@id": `${SITE_URL}/contact#webpage`,
        url: `${SITE_URL}/contact`,
        name: "Contact XEOPS — Support & Product Inquiries",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#organization` },
      },
      getBreadcrumbNode([
        { name: "Home", item: SITE_URL },
        { name: "Contact", item: `${SITE_URL}/contact` },
      ]),
    ],
  };

  return (
    <div className="w-full">
      <JsonLd data={jsonLd} />

      <section className="mx-auto max-w-6xl px-6 pt-16 pb-24 sm:px-10 sm:pt-24 lg:px-16">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0D7A77]">
            Contact &amp; Grievance Redressal
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#0A0D0D] sm:text-4xl lg:text-5xl">
            Contact XEOPS
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#475052]">
            Connect directly with our software engineering and support team regarding XEOPS corporate matters, ZEON warehouse software, SCOPUS, or privacy and compliance requests.
          </p>
        </div>

        {/* Contact Channels */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {CONTACT_CHANNELS.map((channel) => (
            <div
              key={channel.label}
              className="flex flex-col justify-between rounded-2xl border border-black/12 bg-white p-7"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E7779]">
                  {channel.label}
                </p>
                <a
                  href={channel.href}
                  className="mt-3 block text-lg font-semibold tracking-tight text-[#0A0D0D] underline decoration-black/20 underline-offset-4 hover:text-[#0D7A77] hover:decoration-[#0D7A77]"
                >
                  {channel.value}
                </a>
                <p className="mt-3 text-sm leading-relaxed text-[#475052]">
                  {channel.note}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Corporate & Grievance Details */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-black/10 bg-[#F7F8F8] p-7 lg:col-span-7">
            <h2 className="text-lg font-semibold tracking-tight text-[#0A0D0D]">
              Registered Corporate Information &amp; DPDPA Contact
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475052]">
              XEOPS is registered under MSME UDYAM registration{" "}
              <span className="font-mono text-xs font-medium text-[#0A0D0D]">
                {XEOPS_COMPANY.udyam}
              </span>
              . For data access, correction, erasure requests under DPDPA 2023, or legal notices, email{" "}
              <a
                href={`mailto:${XEOPS_COMPANY.supportEmail}`}
                className="font-medium text-[#0A0D0D] underline decoration-black/25 underline-offset-4"
              >
                {XEOPS_COMPANY.supportEmail}
              </a>
              .
            </p>
            <div className="mt-5 flex flex-wrap gap-4 text-xs font-medium text-[#0A0D0D]">
              <Link
                href="/privacy"
                className="underline decoration-black/25 underline-offset-4 hover:text-[#0D7A77]"
              >
                Privacy Policy →
              </Link>
              <Link
                href="/terms"
                className="underline decoration-black/25 underline-offset-4 hover:text-[#0D7A77]"
              >
                Terms of Service →
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-black/10 bg-white p-7 lg:col-span-5">
            <h2 className="text-lg font-semibold tracking-tight text-[#0A0D0D]">
              Leadership Contacts
            </h2>
            <ul className="mt-4 divide-y divide-black/[0.07] text-sm">
              {CO_FOUNDERS.map((person) => (
                <li
                  key={person.email}
                  className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <div>
                    <p className="font-medium text-[#0A0D0D]">{person.name}</p>
                    <p className="text-xs text-[#6E7779]">{person.role}</p>
                  </div>
                  <a
                    href={`mailto:${person.email}`}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#475052] hover:text-[#0A0D0D]"
                  >
                    Email
                    <IconArrowRight className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
