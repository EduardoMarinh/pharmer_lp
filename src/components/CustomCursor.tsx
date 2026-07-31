"use client";

import { useEffect, useRef } from "react";
import { useMediaFlags } from "@/hooks/useMediaFlags";
import { initGsap, gsap } from "@/lib/gsap";

const TRAIL = 8;

export function CustomCursor() {
  const { isCoarsePointer, prefersReducedMotion } = useMediaFlags();
  const dotRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<(HTMLDivElement | null)[]>([]);
  const enabled = !isCoarsePointer && !prefersReducedMotion;

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove("has-custom-cursor");
      return;
    }

    initGsap();
    document.documentElement.classList.add("has-custom-cursor");
    const dot = dotRef.current;
    if (!dot) return;

    gsap.set(dot, { xPercent: -50, yPercent: -50 });
    trailRefs.current.forEach((node) => {
      if (node) gsap.set(node, { xPercent: -50, yPercent: -50, autoAlpha: 0 });
    });

    const xTo = gsap.quickTo(dot, "x", { duration: 0.18, ease: "power3" });
    const yTo = gsap.quickTo(dot, "y", { duration: 0.18, ease: "power3" });
    let i = 0;

    const onMove = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);

      const node = trailRefs.current[i % TRAIL];
      i += 1;
      if (!node) return;
      gsap.killTweensOf(node);
      gsap.set(node, {
        x: e.clientX,
        y: e.clientY,
        autoAlpha: 0.55,
        scale: 1,
      });
      gsap.to(node, {
        autoAlpha: 0,
        scale: 0.2,
        duration: 0.55,
        ease: "power2.out",
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.classList.remove("has-custom-cursor");
      gsap.killTweensOf(dot);
      trailRefs.current.forEach((n) => n && gsap.killTweensOf(n));
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100]" aria-hidden>
      {Array.from({ length: TRAIL }).map((_, idx) => (
        <div
          key={idx}
          ref={(el) => {
            trailRefs.current[idx] = el;
          }}
          className="absolute left-0 top-0 h-3 w-3 rounded-full opacity-0"
          style={{
            background: "var(--brand-bright)",
            boxShadow:
              "0 0 12px 4px color-mix(in srgb, var(--brand-bright) 70%, transparent)",
          }}
        />
      ))}
      <div
        ref={dotRef}
        className="absolute left-0 top-0 h-3.5 w-3.5 rounded-full"
        style={{
          background: "var(--brand)",
          boxShadow: "0 0 18px 6px color-mix(in srgb, var(--brand) 55%, transparent)",
        }}
      />
    </div>
  );
}
