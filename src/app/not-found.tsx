import Link from "next/link";
import "@/components/xeops/xeops-theme.css";
import { XeopsShell } from "@/components/xeops/XeopsShell";
import { IconArrowRight } from "@/components/xeops/XeopsIcons";

export default function NotFound() {
  return (
    <XeopsShell>
      <section className="mx-auto flex min-h-[calc(100dvh-74px-240px)] max-w-6xl flex-col justify-center px-6 py-24 sm:px-10 lg:px-16">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#6E7779]">
          404 · Page Not Found
        </p>
        <h1 className="mt-4 max-w-xl text-3xl font-semibold tracking-tight text-[#0A0D0D] sm:text-4xl">
          The page you requested does not exist on XEOPS.
        </h1>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#475052] sm:text-base">
          It may have moved to a consolidated corporate or product URL. Use the links below to reach our home hub, software products, or contact channels.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link href="/" className="xeops-btn-primary px-5 py-2.5 text-sm">
            Return Home
            <IconArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/products" className="xeops-btn-secondary px-5 py-2.5 text-sm">
            Browse Products
          </Link>
          <Link href="/contact" className="xeops-btn-secondary px-5 py-2.5 text-sm">
            Contact XEOPS
          </Link>
        </div>
      </section>
    </XeopsShell>
  );
}
