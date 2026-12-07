import Image from "next/image";
import Link from "next/link";
import { XEOPS_WORDMARK } from "@/components/brand/xeops-paths";
import { TiedProductString } from "@/components/xeops/TiedProductString";
import {
  SCOPUS_REPO_URL,
  XEOPS_PRODUCTS,
  ZEON_APP_URL,
} from "@/lib/seo-config";
import { IconArrowRight, IconGithub } from "@/components/xeops/XeopsIcons";

export function HomeLanding() {
  return (
    <div className="w-full">
      {/* ── Above-the-Fold Hero: Preserved Statement, Signature & Product String ── */}
      <section className="mx-auto flex min-h-[calc(100dvh-74px)] w-full max-w-6xl flex-col justify-between px-6 pt-16 pb-12 sm:px-10 sm:pt-24 sm:pb-14 lg:px-16 lg:pt-28">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
          {/* Left Column: Preserved Tagline, Signature & Founder */}
          <div className="max-w-3xl flex-1 text-left">
            <h1 className="max-w-2xl text-xl font-light leading-snug tracking-tight text-[#0A0D0D] sm:text-2xl md:text-3xl lg:text-[2.25rem] lg:leading-[1.24]">
              no tagline because a sentence cant define what we at{" "}
              <span className="inline-block align-baseline font-semibold text-[#0A0D0D]">
                <svg
                  viewBox={XEOPS_WORDMARK.viewBox}
                  className="inline-block h-[0.74em] w-auto align-baseline overflow-visible"
                  role="img"
                  aria-label="XEOPS"
                >
                  {XEOPS_WORDMARK.glyphs.map((glyph) => (
                    <path
                      key={glyph.id}
                      d={glyph.d}
                      fill="currentColor"
                      fillRule="evenodd"
                    />
                  ))}
                </svg>
              </span>{" "}
              for
            </h1>

            <div className="mt-12 flex flex-col items-start sm:mt-16">
              <div className="relative">
                <Image
                  src="/signature.png"
                  alt="Johan P Manoj"
                  width={1449}
                  height={622}
                  priority
                  unoptimized
                  className="pointer-events-none h-auto w-44 select-none object-contain sm:w-52 md:w-60"
                />
              </div>

              <div className="mt-4 flex flex-col">
                <span className="text-base font-medium tracking-tight text-[#0A0D0D] sm:text-lg">
                  Johan P Manoj
                </span>
                <span className="text-xs font-normal uppercase tracking-[0.16em] text-[#6E7779] sm:text-[13px]">
                  Founder
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Tied Vertical String with Zeon & Scopus Logos */}
          <div className="flex justify-start pt-2 lg:justify-end lg:pr-4 lg:pt-0">
            <TiedProductString />
          </div>
        </div>

        {/* Quiet Corporate Baseline Strip */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-6 text-xs text-[#6E7779]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="font-mono uppercase tracking-[0.16em] text-[#0A0D0D]">
              Software Company
            </span>
            <span className="hidden h-3 w-px bg-black/15 sm:inline-block" aria-hidden="true" />
            <a
              href={ZEON_APP_URL}
              className="font-medium text-[#475052] transition-colors hover:text-[#0A0D0D]"
            >
              ZEON App
            </a>
            <a
              href={SCOPUS_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#475052] transition-colors hover:text-[#0A0D0D]"
            >
              SCOPUS GitHub
            </a>
          </div>

          <a
            href="#overview"
            className="inline-flex items-center gap-1.5 font-medium text-[#0A0D0D] transition-colors hover:text-[#0D7A77]"
          >
            Company &amp; Products
            <IconArrowRight className="h-3.5 w-3.5 rotate-90" />
          </a>
        </div>
      </section>

      {/* ── Band 1: Corporate Profile ───────────────────────────────────── */}
      <section
        id="overview"
        aria-labelledby="overview-heading"
        className="border-t border-black/10 bg-[#F7F8F8]/70"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 py-20 sm:px-10 lg:grid-cols-12 lg:gap-14 lg:px-16 lg:py-24">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0D7A77]">
              Corporate Profile
            </p>
            <h2
              id="overview-heading"
              className="mt-3 text-2xl font-semibold tracking-tight text-[#0A0D0D] sm:text-3xl"
            >
              An independent software company engineering practical digital products.
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[15px] leading-relaxed text-[#475052] sm:text-base">
              XEOPS is an independent software company building standalone software applications across business operations, student productivity, and everyday digital workflows. Each XEOPS product is architected around a concrete problem space and maintained as a dedicated, reliable system.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/products" className="xeops-btn-primary px-5 py-2.5 text-sm">
                Explore Products
                <IconArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/about" className="xeops-btn-secondary px-5 py-2.5 text-sm">
                About XEOPS
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Band 2: Flagship Software Portfolio (ZEON & SCOPUS) ─────────── */}
      <section
        id="products"
        aria-labelledby="products-heading"
        className="border-t border-black/10 bg-white"
      >
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-black/10 pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0D7A77]">
                Software Portfolio
              </p>
              <h2
                id="products-heading"
                className="mt-3 text-2xl font-semibold tracking-tight text-[#0A0D0D] sm:text-3xl"
              >
                Products engineered by XEOPS.
              </h2>
            </div>

            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0A0D0D] transition-colors hover:text-[#0D7A77]"
            >
              Full Product Directory
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {XEOPS_PRODUCTS.map((product) => {
              const isZeon = product.id === "zeon";

              return (
                <article
                  key={product.id}
                  className="flex flex-col justify-between rounded-2xl border border-black/12 bg-white p-7 transition-colors hover:border-black/30 sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 border-b border-black/[0.07] pb-4">
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E7779]">
                        {product.category}
                      </span>
                      <span className="shrink-0 rounded-full border border-black/10 bg-[#F7F8F8] px-3 py-1 font-mono text-[11px] font-medium text-[#475052]">
                        {product.status}
                      </span>
                    </div>

                    <div className="mt-6 flex items-center gap-3.5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-black/10 bg-[#F7F8F8] p-2">
                        <Image
                          src={product.image}
                          alt={`${product.name} mark`}
                          width={64}
                          height={64}
                          unoptimized
                          className="h-8 w-auto object-contain"
                        />
                      </div>
                      <h3 className="text-xl font-semibold tracking-tight text-[#0A0D0D]">
                        {product.fullName}
                      </h3>
                    </div>

                    <p className="mt-6 text-base font-medium text-[#0A0D0D]">
                      {product.headline}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#475052]">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-black/10 pt-6">
                    {isZeon ? (
                      <>
                        <a
                          href={product.externalHref}
                          className="xeops-btn-primary px-5 py-2.5 text-xs sm:text-sm"
                        >
                          {product.externalLabel}
                          <IconArrowRight className="h-3.5 w-3.5" />
                        </a>
                        <Link
                          href="/products/zeon"
                          className="xeops-btn-secondary px-5 py-2.5 text-xs sm:text-sm"
                        >
                          ZEON Overview
                        </Link>
                      </>
                    ) : (
                      <a
                        href={product.externalHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="xeops-btn-primary px-5 py-2.5 text-xs sm:text-sm"
                      >
                        <IconGithub className="h-4 w-4" />
                        {product.externalLabel}
                        <IconArrowRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
