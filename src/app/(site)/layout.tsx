import type { ReactNode } from "react";
import "@/components/xeops/xeops-theme.css";
import { XeopsShell } from "@/components/xeops/XeopsShell";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return <XeopsShell>{children}</XeopsShell>;
}
