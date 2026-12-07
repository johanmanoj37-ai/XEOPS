"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { XeopsHeader } from "@/components/xeops/XeopsHeader";
import { XeopsFooter } from "@/components/xeops/XeopsFooter";

export function XeopsShell({
  children,
  fontVariableClass = "",
}: {
  children: ReactNode;
  fontVariableClass?: string;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`${fontVariableClass} xeops-site flex min-h-dvh flex-col bg-white text-[#0A0D0D]`}
      >
        <XeopsHeader />
        <main className="relative z-10 flex-1">{children}</main>
        <XeopsFooter />
      </div>
    </MotionConfig>
  );
}
