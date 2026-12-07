import type { Metadata, Viewport } from "next";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_URL, XEOPS_COMPANY } from "@/lib/seo-config";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-xeops-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0d0d" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "XEOPS — Software Company Building Digital Products",
    template: "%s — XEOPS",
  },
  description:
    "XEOPS is an independent software company engineering focused products like ZEON for warehouse operations and SCOPUS for student learning.",
  applicationName: XEOPS_COMPANY.name,
  authors: [{ name: "Johan P Manoj", url: `${SITE_URL}/about` }],
  creator: XEOPS_COMPANY.name,
  publisher: XEOPS_COMPANY.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: XEOPS_COMPANY.name,
    title: "XEOPS — Software Company Building Digital Products",
    description:
      "XEOPS is an independent software company engineering focused products like ZEON for warehouse operations and SCOPUS for student learning.",
  },
  twitter: {
    card: "summary_large_image",
    title: "XEOPS — Software Company Building Digital Products",
    description:
      "XEOPS is an independent software company engineering focused products like ZEON for warehouse operations and SCOPUS for student learning.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "any" },
      { url: "/icon.png?v=2", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png?v=2", type: "image/png" }],
  },
};

const INTRO_BOOTSTRAP_SCRIPT = `(function(){try{if(window.location.pathname==="/"&&!localStorage.getItem("xeops_intro_seen")&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.dataset.xeopsIntro="pending";}}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_BOOTSTRAP_SCRIPT }} />
      </head>
      <body className="min-h-full bg-white text-[#0A0D0D] flex flex-col">
        {children}
      </body>
    </html>
  );
}
