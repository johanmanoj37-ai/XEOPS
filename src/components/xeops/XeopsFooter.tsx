import Link from "next/link";
import {
  SCOPUS_REPO_URL,
  XEOPS_COMPANY,
  ZEON_APP_URL,
} from "@/lib/seo-config";
import {
  IconGithub,
  IconLinkedin,
  XeopsMark,
} from "@/components/xeops/XeopsIcons";

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/xeops", Icon: IconLinkedin },
  { label: "GitHub", href: "https://github.com/XEOPS-in", Icon: IconGithub },
] as const;

export function XeopsFooter() {
  return (
    <footer className="relative z-10 border-t border-black/10 bg-white">
      <div className="mx-auto w-full max-w-6xl px-6 py-14 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-[#0A0D0D] transition-opacity hover:opacity-80"
              aria-label="XEOPS Home"
            >
              <XeopsMark className="h-4 w-auto" />
              <span className="text-base font-semibold tracking-tight">XEOPS</span>
            </Link>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#475052]">
              Independent software company building standalone applications across business operations and student productivity.
            </p>
            <p className="mt-2 font-mono text-[11px] text-[#6E7779]">
              MSME {XEOPS_COMPANY.udyam}
            </p>

            <div className="mt-5 flex items-center gap-3">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-black/12 bg-[#F7F8F8] text-[#475052] transition-colors hover:border-black/35 hover:text-[#0A0D0D]"
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* XEOPS Products Column */}
          <div className="md:col-span-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6E7779]">
              XEOPS Products
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#475052]">
              <li>
                <Link href="/products" className="transition-colors hover:text-[#0A0D0D]">
                  All Products
                </Link>
              </li>
              <li>
                <a href={ZEON_APP_URL} className="transition-colors hover:text-[#0A0D0D]">
                  ZEON (zeon.xeops.in)
                </a>
              </li>
              <li>
                <a
                  href={SCOPUS_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#0A0D0D]"
                >
                  SCOPUS (GitHub)
                </a>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div className="md:col-span-2">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6E7779]">
              Company
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#475052]">
              <li>
                <Link href="/" className="transition-colors hover:text-[#0A0D0D]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-[#0A0D0D]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-[#0A0D0D]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Support Column */}
          <div className="min-w-0 md:col-span-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6E7779]">
              Support
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#475052]">
              <li>
                <a
                  href={`mailto:${XEOPS_COMPANY.supportEmail}`}
                  className="break-words transition-colors hover:text-[#0A0D0D]"
                >
                  {XEOPS_COMPANY.supportEmail}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${XEOPS_COMPANY.zeonSupportEmail}`}
                  className="break-words transition-colors hover:text-[#0A0D0D]"
                >
                  {XEOPS_COMPANY.zeonSupportEmail}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${XEOPS_COMPANY.zeonsalesEmail}`}
                  className="break-words transition-colors hover:text-[#0A0D0D]"
                >
                  {XEOPS_COMPANY.zeonsalesEmail}
                </a>
              </li>
              <li>
                <a
                  href={XEOPS_COMPANY.phoneHref}
                  className="whitespace-nowrap transition-colors hover:text-[#0A0D0D]"
                >
                  {XEOPS_COMPANY.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Hairline Legal Row */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-black/10 pt-7 text-xs text-[#6E7779] sm:flex-row sm:items-center">
          <p>© 2026 XEOPS. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="transition-colors hover:text-[#0A0D0D]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-[#0A0D0D]">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
