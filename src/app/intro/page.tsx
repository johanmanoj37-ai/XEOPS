import type { Metadata } from "next";
import { XeopsOpening } from "@/components/intro/XeopsOpening";

export const metadata: Metadata = {
  title: "Brand Introduction",
  description: "Interactive XEOPS brand reveal animation.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function IntroPage() {
  return <XeopsOpening mode="route" />;
}
