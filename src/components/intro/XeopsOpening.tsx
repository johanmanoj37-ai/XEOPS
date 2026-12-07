"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  LOGO_SPOKE_BOTTOM_LEFT,
  LOGO_SPOKE_TOP_RIGHT,
  XEOPS_WORDMARK,
} from "@/components/brand/xeops-paths";

gsap.registerPlugin(useGSAP);

const LOGO_VIEW_W = 685;
const LOGO_VIEW_H = 322;
const EXIT_SCALE = 1.18;
const INTRO_SEEN_KEY = "xeops_intro_seen";

const SPOKE_BL_BOX = {
  leftRatio: 0,
  topRatio: 117 / LOGO_VIEW_H,
  widthRatio: 388 / LOGO_VIEW_W,
  heightRatio: 205 / LOGO_VIEW_H,
};

const SPOKE_TR_BOX = {
  leftRatio: 392 / LOGO_VIEW_W,
  topRatio: 0,
  widthRatio: 293 / LOGO_VIEW_W,
  heightRatio: 160 / LOGO_VIEW_H,
};

function computeOffscreenTargets(logoRect: DOMRect, vw: number, vh: number) {
  const blW = logoRect.width * SPOKE_BL_BOX.widthRatio;
  const blH = logoRect.height * SPOKE_BL_BOX.heightRatio;
  const blSrcCX = logoRect.left + logoRect.width * SPOKE_BL_BOX.leftRatio + blW / 2;
  const blSrcCY = logoRect.top + logoRect.height * SPOKE_BL_BOX.topRatio + blH / 2;

  const blScaledW = blW * EXIT_SCALE;
  const blScaledH = blH * EXIT_SCALE;
  const blDstCX = -(blScaledW * 0.65 + 48);
  const blDstCY = vh + blScaledH * 0.65 + 48;

  const trW = logoRect.width * SPOKE_TR_BOX.widthRatio;
  const trH = logoRect.height * SPOKE_TR_BOX.heightRatio;
  const trSrcCX = logoRect.left + logoRect.width * SPOKE_TR_BOX.leftRatio + trW / 2;
  const trSrcCY = logoRect.top + logoRect.height * SPOKE_TR_BOX.topRatio + trH / 2;

  const trScaledW = trW * EXIT_SCALE;
  const trScaledH = trH * EXIT_SCALE;
  const trDstCX = vw + trScaledW * 0.65 + 48;
  const trDstCY = -(trScaledH * 0.65 + 48);

  return {
    bl: { x: blDstCX - blSrcCX, y: blDstCY - blSrcCY, scale: EXIT_SCALE },
    tr: { x: trDstCX - trSrcCX, y: trDstCY - trSrcCY, scale: EXIT_SCALE },
  };
}

const TIMING_BY_MODE = {
  // Overlay completes in ~1.78s (interactive at ~1.42s) for unhurried first-visit reveal.
  overlay: {
    logoInAt: 0.04,
    logoInDuration: 0.44,
    splitAt: 0.54,
    splitDuration: 0.62,
    brandAfterSplit: 0.14,
    wordmarkInDuration: 0.48,
    glyphInitialY: 170,
    glyphDuration: 0.48,
    glyphStagger: 0.03,
    holdBeforeExit: "+=0.14",
    wordmarkOutDuration: 0.22,
    stageFadeDuration: 0.26,
    stageFadeOverlap: "-=0.12",
    skipDuration: 0.16,
  },
  route: {
    logoInAt: 0.06,
    logoInDuration: 0.56,
    splitAt: 0.72,
    splitDuration: 0.78,
    brandAfterSplit: 0.2,
    wordmarkInDuration: 0.62,
    glyphInitialY: 195,
    glyphDuration: 0.6,
    glyphStagger: 0.036,
    holdBeforeExit: "+=0.22",
    wordmarkOutDuration: 0.28,
    stageFadeDuration: 0.26,
    stageFadeOverlap: "-=0.14",
    skipDuration: 0.22,
  },
} as const;

function markIntroSeen() {
  try {
    localStorage.setItem(INTRO_SEEN_KEY, "1");
  } catch {
    // Ignore storage access errors in private browsing contexts
  }
  try {
    delete document.documentElement.dataset.xeopsIntro;
  } catch {
    // Ignore dataset cleanup errors
  }
}

export function XeopsOpening({
  mode = "route",
}: {
  mode?: "route" | "overlay";
}) {
  const router = useRouter();
  const stageRef = useRef<HTMLDivElement>(null);
  const centerLogoRef = useRef<HTMLDivElement>(null);
  const spokeBlRef = useRef<HTMLDivElement>(null);
  const spokeTrRef = useRef<HTMLDivElement>(null);
  const wordmarkWrapRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const skippingRef = useRef(false);

  const [dismissed, setDismissed] = useState(false);

  const finishIntro = useCallback(() => {
    skippingRef.current = true;
    markIntroSeen();
    if (mode === "route") {
      router.replace("/");
    } else {
      if (stageRef.current) {
        stageRef.current.style.pointerEvents = "none";
        stageRef.current.style.display = "none";
      }
      setDismissed(true);
    }
  }, [mode, router]);

  const handleSkip = useCallback(() => {
    if (skippingRef.current) return;
    skippingRef.current = true;
    tlRef.current?.kill();

    if (mode === "overlay" && stageRef.current) {
      stageRef.current.style.pointerEvents = "none";
      gsap.to(stageRef.current, {
        opacity: 0,
        duration: TIMING_BY_MODE.overlay.skipDuration,
        ease: "power2.out",
        onComplete: finishIntro,
      });
    } else {
      finishIntro();
    }
  }, [finishIntro, mode]);

  useEffect(() => {
    if (mode !== "overlay" || dismissed) return;
    if (document.documentElement.dataset.xeopsIntro !== "pending") return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "Escape" ||
        e.key === "ArrowDown" ||
        e.key === "PageDown"
      ) {
        handleSkip();
      }
    };
    const onDismissGesture = () => handleSkip();

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("wheel", onDismissGesture, { passive: true });
    window.addEventListener("touchmove", onDismissGesture, { passive: true });
    window.addEventListener("pointerdown", onDismissGesture, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("wheel", onDismissGesture);
      window.removeEventListener("touchmove", onDismissGesture);
      window.removeEventListener("pointerdown", onDismissGesture);
    };
  }, [dismissed, handleSkip, mode]);

  useGSAP(
    () => {
      if (dismissed) return;

      const stage = stageRef.current;
      const centerLogo = centerLogoRef.current;
      const spokeBl = spokeBlRef.current;
      const spokeTr = spokeTrRef.current;
      const wordmarkWrap = wordmarkWrapRef.current;

      if (!stage || !centerLogo || !spokeBl || !spokeTr || !wordmarkWrap) {
        return;
      }

      if (mode === "overlay") {
        const isPending = document.documentElement.dataset.xeopsIntro === "pending";
        if (!isPending) {
          return;
        }
        stage.style.display = "flex";
      }

      const glyphs = gsap.utils.toArray<SVGGElement>(
        ".xeops-glyph",
        wordmarkWrap
      );

      const getTargets = () =>
        computeOffscreenTargets(
          centerLogo.getBoundingClientRect(),
          window.innerWidth,
          window.innerHeight
        );

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) {
        if (mode === "overlay") {
          const timer = window.setTimeout(finishIntro, 0);
          return () => window.clearTimeout(timer);
        }
        gsap.set([spokeBl, spokeTr], { opacity: 0 });
        gsap.set(wordmarkWrap, { opacity: 1, scale: 1 });
        gsap.set(glyphs, { opacity: 1, y: 0 });
        const timer = window.setTimeout(finishIntro, 450);
        return () => window.clearTimeout(timer);
      }

      const tl = gsap.timeline({
        defaults: { overwrite: "auto" },
      });
      tlRef.current = tl;

      if (mode === "route") {
        tl.call(
          () => {
            router.prefetch("/");
          },
          undefined,
          0.3
        );
      }

      const timing = TIMING_BY_MODE[mode];

      tl.addLabel("logoIn", timing.logoInAt)
        .fromTo(
          spokeBl,
          {
            opacity: 0,
            x: -20,
            y: 10,
            scale: 0.94,
            clipPath: "inset(0% 100% 0% 0%)",
          },
          {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: timing.logoInDuration,
            ease: "expo.out",
          },
          "logoIn"
        )
        .fromTo(
          spokeTr,
          {
            opacity: 0,
            x: 20,
            y: -10,
            scale: 0.94,
            clipPath: "inset(0% 0% 0% 100%)",
          },
          {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: timing.logoInDuration,
            ease: "expo.out",
          },
          "logoIn"
        )
        .addLabel("split", timing.splitAt)
        .to(
          spokeBl,
          {
            x: () => getTargets().bl.x,
            y: () => getTargets().bl.y,
            scale: () => getTargets().bl.scale,
            duration: timing.splitDuration,
            ease: "power3.inOut",
          },
          "split"
        )
        .to(
          spokeTr,
          {
            x: () => getTargets().tr.x,
            y: () => getTargets().tr.y,
            scale: () => getTargets().tr.scale,
            duration: timing.splitDuration,
            ease: "power3.inOut",
          },
          "split"
        )
        .addLabel("brandUp", `split+=${timing.brandAfterSplit}`)
        .fromTo(
          wordmarkWrap,
          {
            opacity: 0,
            scale: 0.97,
          },
          {
            opacity: 1,
            scale: 1,
            duration: timing.wordmarkInDuration,
            ease: "power3.out",
          },
          "brandUp"
        )
        .fromTo(
          glyphs,
          {
            opacity: 0,
            y: timing.glyphInitialY,
          },
          {
            opacity: 1,
            y: 0,
            duration: timing.glyphDuration,
            stagger: timing.glyphStagger,
            ease: "power4.out",
          },
          "brandUp"
        )
        .to(
          wordmarkWrap,
          {
            opacity: 0,
            scale: 0.985,
            duration: timing.wordmarkOutDuration,
            ease: "power2.inOut",
            onStart: () => {
              if (mode === "overlay") {
                stage.style.pointerEvents = "none";
              }
            },
          },
          timing.holdBeforeExit
        )
        .to(
          stage,
          {
            opacity: 0,
            duration: timing.stageFadeDuration,
            ease: "power2.inOut",
            onComplete: finishIntro,
          },
          timing.stageFadeOverlap
        );

      const handleResize = () => {
        if (tl.progress() < 1) {
          tl.invalidate();
        }
      };

      window.addEventListener("resize", handleResize);
      return () => {
        window.removeEventListener("resize", handleResize);
        tl.kill();
      };
    },
    { scope: stageRef, dependencies: [dismissed, mode, router, finishIntro] }
  );

  if (mode === "overlay" && dismissed) {
    return null;
  }

  const containerClass =
    mode === "overlay"
      ? "xeops-intro-curtain fixed inset-0 z-[100] flex h-dvh w-full items-center justify-center overflow-hidden bg-black select-none"
      : "relative flex h-dvh w-full items-center justify-center overflow-hidden bg-black select-none";

  return (
    <div
      ref={stageRef}
      className={containerClass}
      role={mode === "overlay" ? "presentation" : "main"}
      aria-label="XEOPS brand introduction"
    >
      {/* Centered Logo Lockup */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 flex items-center justify-center"
      >
        <div
          ref={centerLogoRef}
          className="relative aspect-[685/322] w-[clamp(236px,38vw,460px)] overflow-visible"
        >
          <div
            ref={spokeBlRef}
            style={{
              opacity: 0,
              left: `${SPOKE_BL_BOX.leftRatio * 100}%`,
              top: `${SPOKE_BL_BOX.topRatio * 100}%`,
              width: `${SPOKE_BL_BOX.widthRatio * 100}%`,
              height: `${SPOKE_BL_BOX.heightRatio * 100}%`,
            }}
            className="absolute origin-center will-change-transform"
          >
            <svg
              viewBox={LOGO_SPOKE_BOTTOM_LEFT.viewBox}
              className="h-full w-full overflow-visible"
              fill="none"
            >
              <path d={LOGO_SPOKE_BOTTOM_LEFT.d} fill="#FFFFFF" />
            </svg>
          </div>

          <div
            ref={spokeTrRef}
            style={{
              opacity: 0,
              left: `${SPOKE_TR_BOX.leftRatio * 100}%`,
              top: `${SPOKE_TR_BOX.topRatio * 100}%`,
              width: `${SPOKE_TR_BOX.widthRatio * 100}%`,
              height: `${SPOKE_TR_BOX.heightRatio * 100}%`,
            }}
            className="absolute origin-center will-change-transform"
          >
            <svg
              viewBox={LOGO_SPOKE_TOP_RIGHT.viewBox}
              className="h-full w-full overflow-visible"
              fill="none"
            >
              <path d={LOGO_SPOKE_TOP_RIGHT.d} fill="#FFFFFF" />
            </svg>
          </div>
        </div>
      </div>

      {/* Centered XEOPS Wordmark */}
      <div className="relative z-10 flex items-center justify-center px-6">
        <div
          ref={wordmarkWrapRef}
          style={{ opacity: 0 }}
          className="w-[min(78vw,580px)] overflow-hidden pb-1 will-change-transform"
        >
          {mode === "route" ? <h1 className="sr-only">XEOPS</h1> : null}
          <svg
            viewBox={XEOPS_WORDMARK.viewBox}
            className="block h-auto w-full overflow-visible"
            role="img"
            aria-label="XEOPS"
          >
            {XEOPS_WORDMARK.glyphs.map((glyph) => (
              <g key={glyph.id} className="xeops-glyph will-change-transform">
                <path
                  d={glyph.d}
                  fill="#FFFFFF"
                  fillRule="evenodd"
                />
              </g>
            ))}
          </svg>
        </div>
      </div>

      {/* Discreet Skip Control */}
      <button
        type="button"
        onClick={handleSkip}
        className="fixed right-6 bottom-6 z-20 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-white/75 transition-colors hover:border-white/50 hover:text-white focus-visible:outline-2 focus-visible:outline-white sm:right-10 sm:bottom-8"
      >
        Skip
      </button>
    </div>
  );
}
