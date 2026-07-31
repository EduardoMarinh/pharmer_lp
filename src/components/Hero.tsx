"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { site } from "@/content/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { initGsap, gsap } from "@/lib/gsap";

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const wa = buildWhatsAppUrl(
    site.whatsappE164,
    "Olá! Gostaria de falar com a Pharmer."
  );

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

          const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

          tl.from(".js-hero-img", {
            scale: 1.12,
            duration: isDesktop ? 1.6 : 1,
            ease: "power2.out",
          })
            .from(
              ".js-hero-brand",
              { y: 28, autoAlpha: 0, duration: 0.7 },
              "-=1"
            )
            .from(
              ".js-hero-rule",
              { scaleX: 0, duration: 0.55, transformOrigin: "left center" },
              "-=0.35"
            )
            .from(
              ".js-hero-title",
              { y: isDesktop ? 56 : 32, autoAlpha: 0, duration: 0.85 },
              "-=0.4"
            )
            .from(
              ".js-hero-sub",
              { y: 24, autoAlpha: 0, duration: 0.65 },
              "-=0.45"
            )
            .from(
              ".js-hero-ctas",
              { y: 20, autoAlpha: 0, duration: 0.55 },
              "-=0.35"
            )
            .from(
              ".js-hero-scroll",
              { autoAlpha: 0, y: -8, duration: 0.5 },
              "-=0.2"
            );

          if (isDesktop) {
            gsap.to(".js-hero-img", {
              scale: 1.06,
              xPercent: -1.5,
              duration: 18,
              ease: "none",
              delay: 1.4,
            });
            gsap.to(".js-hero-scroll-dot", {
              y: 10,
              autoAlpha: 0.35,
              duration: 1.1,
              repeat: -1,
              yoyo: true,
              ease: "power1.inOut",
            });
          }
        }
      );
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-24 pt-24 md:pb-28 md:pt-32"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="Centro cirúrgico preparado para procedimentos com OPMEs"
          fill
          priority
          sizes="100vw"
          className="js-hero-img object-cover will-change-transform"
        />
        {/* Neutral readability scrim — photo stays visible, purple only as accent */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              linear-gradient(
                100deg,
                rgba(12, 8, 18, 0.82) 0%,
                rgba(12, 8, 18, 0.62) 38%,
                rgba(12, 8, 18, 0.28) 68%,
                rgba(12, 8, 18, 0.18) 100%
              )
            `,
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-40"
          style={{
            background:
              "linear-gradient(to top, rgba(12, 8, 18, 0.55), transparent)",
          }}
        />
        {/* Thin brand accent — not a full purple wash */}
        <div
          className="absolute bottom-0 left-0 top-0 w-1 md:w-1.5"
          style={{
            background:
              "linear-gradient(to bottom, var(--whatsapp), var(--brand-bright), var(--brand))",
          }}
          aria-hidden
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 md:px-6">
        <div className="js-hero-copy max-w-2xl -translate-y-6 sm:-translate-y-4 md:translate-y-0">
          <div className="js-hero-brand flex items-center gap-3">
            <p
              className="font-display text-base font-bold tracking-[0.32em] text-white md:text-lg"
              style={{
                textShadow: "0 2px 24px rgba(0,0,0,0.55)",
              }}
            >
              {site.brand}
            </p>
          </div>
          <div
            className="js-hero-rule mt-4 h-0.5 w-16 origin-left md:w-20"
            style={{ background: "var(--brand-bright)" }}
            aria-hidden
          />
          <h1
            className="js-hero-title font-display mt-5 text-[clamp(2.35rem,8vw,4.75rem)] font-bold leading-[1.02] text-white"
            style={{
              textShadow:
                "0 2px 4px rgba(0,0,0,0.45), 0 12px 40px rgba(0,0,0,0.35)",
            }}
          >
            {site.hero.title}
          </h1>
          <p
            className="js-hero-sub mt-4 max-w-lg text-base font-medium leading-relaxed text-white md:mt-5 md:text-xl"
            style={{
              textShadow: "0 2px 16px rgba(0,0,0,0.55)",
            }}
          >
            {site.hero.subtitle}
          </p>
          <div className="js-hero-ctas mt-7 flex flex-col items-stretch gap-3 sm:mt-9 sm:flex-row sm:items-center sm:flex-wrap">
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 w-full shrink-0 items-center justify-center rounded-lg px-6 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.02] sm:w-auto sm:px-7"
              style={{ background: "var(--whatsapp)" }}
            >
              {site.hero.ctaPrimary}
            </a>
            <a
              href="#quem-somos"
              className="inline-flex h-12 w-full shrink-0 items-center justify-center box-border rounded-lg border-2 border-white bg-white px-6 text-sm font-semibold text-[var(--ink)] shadow-lg transition-colors hover:bg-white/90 sm:w-auto sm:px-7"
            >
              {site.hero.ctaSecondary}
            </a>
          </div>
        </div>
      </div>

      <a
        href="#quem-somos"
        className="js-hero-scroll absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-white/90 md:bottom-6"
        aria-label="Rolar para Quem Somos"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.25em]">
          Explorar
        </span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/50 p-1">
          <span
            className="js-hero-scroll-dot h-1.5 w-1.5 rounded-full bg-white"
            aria-hidden
          />
        </span>
      </a>
    </section>
  );
}
