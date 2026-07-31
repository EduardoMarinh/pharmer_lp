"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { initGsap, gsap, ScrollTrigger } from "@/lib/gsap";

export function MotionRoot({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      initGsap();
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 1024px)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { isDesktop, reduce } = ctx.conditions!;
          if (reduce) return;

          gsap.set(".js-reveal", {
            autoAlpha: 0,
            y: isDesktop ? 48 : 24,
          });

          ScrollTrigger.batch(".js-reveal", {
            start: "top 85%",
            onEnter: (els) =>
              gsap.to(els, {
                y: 0,
                autoAlpha: 1,
                duration: isDesktop ? 0.8 : 0.45,
                stagger: 0.08,
                ease: "power2.out",
                overwrite: true,
                onStart: () => {
                  gsap.set(els, { willChange: "transform, opacity" });
                },
                onComplete: () => {
                  gsap.set(els, { clearProps: "willChange" });
                },
              }),
            once: true,
          });

          if (isDesktop) {
            ScrollTrigger.create({
              trigger: ".js-quality-pin",
              start: "top top",
              end: "+=40%",
              pin: true,
              pinSpacing: true,
            });
          }

          const refresh = () => ScrollTrigger.refresh();
          const t = window.setTimeout(refresh, 120);
          window.addEventListener("load", refresh);
          return () => {
            window.clearTimeout(t);
            window.removeEventListener("load", refresh);
          };
        }
      );

      return () => mm.revert();
    },
    { scope: root }
  );

  return <div ref={root}>{children}</div>;
}
