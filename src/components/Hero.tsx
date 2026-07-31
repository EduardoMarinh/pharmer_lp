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

          gsap.from(".js-hero-copy > *", {
            y: isDesktop ? 40 : 20,
            autoAlpha: 0,
            duration: isDesktop ? 0.9 : 0.5,
            stagger: 0.08,
            ease: "power3.out",
          });

          if (isDesktop) {
            gsap.to(".js-hero-img", {
              scale: 1.08,
              duration: 12,
              ease: "none",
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
      className="relative flex min-h-[100svh] items-end overflow-hidden pb-16 pt-28 md:items-center md:pb-24 md:pt-32"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="Ambiente hospitalar e cuidados cirúrgicos"
          fill
          priority
          sizes="100vw"
          className="js-hero-img object-cover will-change-transform"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, color-mix(in srgb, var(--brand-deep) 88%, transparent) 0%, color-mix(in srgb, var(--brand) 55%, transparent) 45%, color-mix(in srgb, var(--brand-deep) 35%, transparent) 100%)",
          }}
        />
      </div>

      <div className="js-hero-copy relative z-10 mx-auto w-full max-w-6xl px-4 md:px-6">
        <p className="font-display text-sm font-semibold tracking-[0.28em] text-white/90 md:text-base">
          {site.brand}
        </p>
        <h1 className="font-display mt-3 max-w-3xl text-[clamp(2.25rem,6vw,4.5rem)] font-bold leading-[1.05] text-white">
          {site.hero.title}
        </h1>
        <p className="mt-4 max-w-xl text-base text-white/90 md:text-lg">
          {site.hero.subtitle}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center rounded-lg px-6 text-sm font-semibold text-white"
            style={{ background: "var(--whatsapp)" }}
          >
            {site.hero.ctaPrimary}
          </a>
          <a
            href="#quem-somos"
            className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/40 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
          >
            {site.hero.ctaSecondary}
          </a>
        </div>
      </div>
    </section>
  );
}
