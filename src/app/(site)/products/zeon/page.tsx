import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  SITE_URL,
  XEOPS_COMPANY,
  ZEON_APP_URL,
  getBreadcrumbNode,
  getOrganizationNode,
  getZeonApplicationNode,
} from "@/lib/seo-config";
import { IconArrowRight, IconCheck, IconChevronLeft } from "@/components/xeops/XeopsIcons";

export const metadata: Metadata = {
  title: "ZEON — Warehouse & Inventory Software",
  description:
    "Manage stock levels, orders, and daily warehouse operations with ZEON, a dedicated inventory management system engineered by XEOPS.",
  alternates: {
    canonical: "/products/zeon",
  },
  openGraph: {
    title: "ZEON — Warehouse & Inventory Software — XEOPS",
    description:
      "Manage stock levels, orders, and daily warehouse operations with ZEON, a dedicated inventory management system engineered by XEOPS.",
    url: `${SITE_URL}/products/zeon`,
  },
};

const ZEON_CAPABILITIES = [
  {
    title: "Real-Time Inventory Visibility",
    description:
      "Monitor stock counts, SKU quantities, incoming batches, and storage balances continuously so warehouse operators and managers work from one live ledger instead of delayed manual spreadsheets.",
  },
  {
    title: "Structured Order Lifecycle Tracking",
    description:
      "Coordinate inbound stock receipts, picking queues, fulfillment status, and outbound dispatches in a single operational sequence engineered to reduce packing errors and fulfillment delays.",
  },
  {
    title: "Operational Insights & Reporting",
    description:
      "Surface stock movement trends, fast-moving items, low-stock alerts, and daily throughput summaries clearly without forcing teams through cluttered legacy ERP screens.",
  },
  {
    title: "Dedicated Platform & Direct Support",
    description:
      "ZEON runs on its dedicated zeon.xeops.in environment with a clean separation between marketing documentation and active workspaces, backed directly by support.zeon@xeops.in.",
  },
] as const;

const ZEON_WORKFLOW_STEPS = [
  {
    stage: "Inbound & Stock Registration",
    detail:
      "Log incoming inventory shipments, verify received SKU counts against purchase records, and assign items cleanly into active warehouse stock.",
  },
  {
    stage: "Order Processing & Dispatch",
    detail:
      "Track active customer or fulfillment orders from confirmation through picking, packing, and dispatch with immediate stock reconciliation.",
  },
  {
    stage: "Live Business Oversight",
    detail:
      "Review real-time stock positions, order velocity, and operational alerts across your business without waiting for end-of-day spreadsheet reconciliation.",
  },
] as const;

const ZEON_QA = [
  {
    question: "What is ZEON by XEOPS?",
    answer:
      "ZEON is a modern warehouse and inventory management software application built by XEOPS to help businesses track stock, manage orders, and oversee daily operational workflows with real-time clarity.",
  },
  {
    question: "Who is ZEON designed for?",
    answer:
      "ZEON serves warehouses, wholesale distributors, retail stockrooms, and growing operations teams that need reliable inventory tracking and order execution without heavy enterprise software complexity.",
  },
  {
    question: "Where do teams access and sign in to ZEON?",
    answer:
      "ZEON is hosted directly on its dedicated subdomain at https://zeon.xeops.in, connecting users directly to the product experience, platform documentation, and onboarding resources.",
  },
  {
    question: "How do I reach technical support for ZEON?",
    answer:
      "For ZEON setup help, account assistance, or operational support, email support.zeon@xeops.in or call +91-9447141984 during business hours.",
  },
] as const;

export default function ZeonProductPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationNode(),
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/products/zeon#webpage`,
        url: `${SITE_URL}/products/zeon`,
        name: "ZEON by XEOPS — Warehouse & Inventory Software",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${ZEON_APP_URL}/#software` },
      },
      getZeonApplicationNode(),
      getBreadcrumbNode([
        { name: "Home", item: SITE_URL },
        { name: "Products", item: `${SITE_URL}/products` },
        { name: "ZEON", item: `${SITE_URL}/products/zeon` },
      ]),
    ],
  };

  return (
    <div className="w-full">
      <JsonLd data={jsonLd} />

      <section className="mx-auto max-w-6xl px-6 pt-12 pb-24 sm:px-10 sm:pt-16 lg:px-16">
        {/* Breadcrumb */}
        <Link
          href="/products"
          className="group inline-flex items-center gap-1.5 text-xs font-medium text-[#6E7779] transition-colors hover:text-[#0A0D0D]"
        >
          <IconChevronLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
          All XEOPS Products
        </Link>

        {/* Hero Summary */}
        <div className="mt-8 grid grid-cols-1 items-center gap-10 border-b border-black/10 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0D7A77]">
              Flagship Operations Software
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#0A0D0D] sm:text-4xl lg:text-5xl">
              ZEON by XEOPS — Smart Warehouse Management
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#475052]">
              ZEON is a modern warehouse management solution engineered by XEOPS to simplify inventory, orders, and business operations. Designed around operational clarity, ZEON helps teams track stock accurately, coordinate order fulfillment, and monitor performance with real-time visibility.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={ZEON_APP_URL}
                className="xeops-btn-primary px-6 py-3 text-sm"
              >
                Open zeon.xeops.in
                <IconArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/contact"
                className="xeops-btn-secondary px-6 py-3 text-sm"
              >
                Contact ZEON Support
              </Link>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center rounded-2xl border border-black/10 bg-[#F7F8F8] p-10 lg:col-span-5">
            <Image
              src="/zeon-script.png"
              alt="ZEON by XEOPS wordmark"
              width={494}
              height={113}
              priority
              unoptimized
              className="h-16 w-auto object-contain sm:h-20"
            />
            <div className="mt-6 flex items-center gap-3 text-xs text-[#475052]">
              <span className="font-mono uppercase tracking-[0.14em]">
                Subdomain: zeon.xeops.in
              </span>
              <span aria-hidden="true">·</span>
              <span>Status: Live</span>
            </div>
          </div>
        </div>

        {/* Capabilities Grid */}
        <section aria-labelledby="zeon-capabilities-heading" className="mt-14">
          <h2
            id="zeon-capabilities-heading"
            className="text-2xl font-semibold tracking-tight text-[#0A0D0D]"
          >
            Core Operational Capabilities
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#475052]">
            Built so warehouse staff and business operators spend less time reconciling spreadsheets and more time fulfilling orders accurately.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {ZEON_CAPABILITIES.map((cap) => (
              <div
                key={cap.title}
                className="rounded-2xl border border-black/10 bg-white p-7"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-black/10 bg-[#F7F8F8] text-[#0D7A77]">
                    <IconCheck className="h-3.5 w-3.5" />
                  </span>
                  <h3 className="text-base font-semibold text-[#0A0D0D]">
                    {cap.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#475052]">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Operational Workflow */}
        <section
          aria-labelledby="zeon-workflow-heading"
          className="mt-16 border-t border-black/10 pt-14"
        >
          <h2
            id="zeon-workflow-heading"
            className="text-2xl font-semibold tracking-tight text-[#0A0D0D]"
          >
            Built Around Daily Warehouse Workflows
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#475052]">
            ZEON streamlines every stage between stock arrival and outbound delivery so teams maintain accurate counts throughout busy fulfillment cycles.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-black/10 bg-black/10 md:grid-cols-3">
            {ZEON_WORKFLOW_STEPS.map((item) => (
              <div key={item.stage} className="bg-white p-7">
                <h3 className="text-base font-semibold text-[#0A0D0D]">
                  {item.stage}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475052]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Common Questions (Semantic HTML without deprecated/retired FAQPage rich-result claims) */}
        <section
          aria-labelledby="zeon-qa-heading"
          className="mt-16 border-t border-black/10 pt-14"
        >
          <h2
            id="zeon-qa-heading"
            className="text-2xl font-semibold tracking-tight text-[#0A0D0D]"
          >
            Frequently Asked Questions
          </h2>

          <div className="mt-8 divide-y divide-black/10 rounded-2xl border border-black/10 bg-white">
            {ZEON_QA.map((item) => (
              <div key={item.question} className="p-6 sm:p-7">
                <h3 className="text-base font-semibold text-[#0A0D0D]">
                  {item.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475052]">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Support Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-black/12 bg-[#F7F8F8] px-7 py-7 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-[#0A0D0D]">
              Ready to explore ZEON directly?
            </p>
            <p className="mt-1 text-xs text-[#475052]">
              Product portal:{" "}
              <a
                href={ZEON_APP_URL}
                className="font-medium text-[#0A0D0D] underline decoration-black/25 underline-offset-4"
              >
                https://zeon.xeops.in
              </a>{" "}
              · Sales:{" "}
              <a
                href={`mailto:${XEOPS_COMPANY.zeonsalesEmail}`}
                className="font-medium text-[#0A0D0D] underline decoration-black/25 underline-offset-4"
              >
                {XEOPS_COMPANY.zeonsalesEmail}
              </a>{" "}
              · Support:{" "}
              <a
                href={`mailto:${XEOPS_COMPANY.zeonSupportEmail}`}
                className="font-medium text-[#0A0D0D] underline decoration-black/25 underline-offset-4"
              >
                {XEOPS_COMPANY.zeonSupportEmail}
              </a>
            </p>
          </div>
          <a
            href={ZEON_APP_URL}
            className="xeops-btn-primary shrink-0 px-5 py-2.5 text-sm"
          >
            Launch zeon.xeops.in
            <IconArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
