"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { site } from "@/content/site";
import { initGsap, gsap, ScrollTrigger } from "@/lib/gsap";

const partnerIcons = [
  // hospital
  (props: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" className={props.className} aria-hidden>
      <path d="M4 20V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14" stroke="currentColor" strokeWidth="1.7" />
      <path d="M9 20v-6h6v6M12 4v4M10 6h4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  ),
  // clinic
  (props: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" className={props.className} aria-hidden>
      <circle cx="12" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.7" />
      <path d="M5 20c1.5-4 4-6 7-6s5.5 2 7 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M17 4.5v4M15 6.5h4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  ),
  // surgeon
  (props: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" className={props.className} aria-hidden>
      <path d="M8 15l-3 5M16 15l3 5M9 8l6 3M15 8l-6 3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="12" cy="6" r="2.4" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  ),
  // private network
  (props: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" className={props.className} aria-hidden>
      <circle cx="7" cy="8" r="2.2" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="17" cy="8" r="2.2" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="17" r="2.2" stroke="currentColor" strokeWidth="1.7" />
      <path d="M9 9.2l6 0M8.2 9.8l2.8 5M15.8 9.8l-2.8 5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
];

export function Partners() {
  const root = useRef<HTMLElement>(null);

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

          const rail = root.current?.querySelector(".js-partners-rail");
          const fillH = root.current?.querySelector(".js-partners-rail-fill-h");
          const fillV = root.current?.querySelector(".js-partners-rail-fill-v");
          const items = gsap.utils.toArray<HTMLElement>(
            ".js-partner-item",
            root.current
          );
          const nodes = gsap.utils.toArray<HTMLElement>(
            ".js-partner-node",
            root.current
          );
          const stat = root.current?.querySelector(".js-partner-stat");

          if (isDesktop && fillH && rail) {
            gsap.set(fillH, { scaleX: 0, transformOrigin: "left center" });
            gsap.to(fillH, {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: rail,
                start: "top 75%",
                end: "bottom 55%",
                scrub: 0.5,
              },
            });
          }

          if (!isDesktop && fillV && rail) {
            gsap.set(fillV, { scaleY: 0, transformOrigin: "top center" });
            gsap.to(fillV, {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: rail,
                start: "top 75%",
                end: "bottom 55%",
                scrub: 0.3,
              },
            });
          }

          items.forEach((item, index) => {
            gsap.set(item, {
              autoAlpha: 0,
              y: isDesktop ? 56 : 32,
              rotate: isDesktop ? (index % 2 === 0 ? -2.5 : 2.5) : 0,
            });

            gsap.to(item, {
              autoAlpha: 1,
              y: 0,
              rotate: 0,
              duration: isDesktop ? 0.75 : 0.5,
              ease: "power3.out",
              delay: isDesktop ? index * 0.06 : 0,
              scrollTrigger: {
                trigger: item,
                start: "top 88%",
                once: true,
              },
              onStart: () => gsap.set(item, { willChange: "transform, opacity" }),
              onComplete: () => gsap.set(item, { clearProps: "willChange" }),
            });
          });

          nodes.forEach((node) => {
            gsap.fromTo(
              node,
              { scale: 0.3, autoAlpha: 0 },
              {
                scale: 1,
                autoAlpha: 1,
                duration: 0.4,
                ease: "back.out(1.8)",
                scrollTrigger: {
                  trigger: node,
                  start: "top 90%",
                  once: true,
                },
              }
            );
          });

          if (stat) {
            gsap.fromTo(
              stat,
              { autoAlpha: 0, y: 24, scale: 0.96 },
              {
                autoAlpha: 1,
                y: 0,
                scale: 1,
                duration: 0.7,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: stat,
                  start: "top 90%",
                  once: true,
                },
              }
            );
          }

          const refresh = () => ScrollTrigger.refresh();
          const t = window.setTimeout(refresh, 150);
          return () => window.clearTimeout(t);
        }
      );

      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      id={site.partners.id}
      className="relative overflow-hidden px-4 py-20 md:px-6 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="js-reveal mx-auto max-w-2xl text-center">
          <h2
            className="font-display text-[clamp(1.75rem,4vw,2.75rem)] font-bold"
            style={{ color: "var(--brand)" }}
          >
            {site.partners.title}
          </h2>
          <p className="mt-4 text-[var(--muted)]">{site.partners.intro}</p>
        </div>

        <div className="js-partners-rail relative mt-16 lg:mt-20">
          {/* Desktop: horizontal network rail */}
          <div
            className="pointer-events-none absolute left-0 right-0 top-[1.65rem] hidden h-px lg:block"
            aria-hidden
          >
            <div
              className="absolute inset-0"
              style={{
                background: "color-mix(in srgb, var(--brand) 16%, transparent)",
              }}
            />
            <div
              className="js-partners-rail-fill-h absolute inset-0 origin-left"
              style={{
                background:
                  "linear-gradient(90deg, var(--brand-bright), var(--brand), var(--brand-deep))",
                boxShadow: "0 0 10px color-mix(in srgb, var(--brand-bright) 40%, transparent)",
              }}
            />
          </div>

          {/* Mobile: vertical accent rail */}
          <div
            className="pointer-events-none absolute bottom-0 left-4 top-0 w-px lg:hidden"
            aria-hidden
          >
            <div
              className="absolute inset-0"
              style={{
                background: "color-mix(in srgb, var(--brand) 16%, transparent)",
              }}
            />
            <div
              className="js-partners-rail-fill-v absolute inset-0 origin-top"
              style={{
                background:
                  "linear-gradient(to bottom, var(--brand-bright), var(--brand))",
              }}
            />
          </div>

          <ul className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {site.partners.items.map((item, index) => {
              const Icon = partnerIcons[index] ?? partnerIcons[0];
              return (
                <li
                  key={item.title}
                  className="js-partner-item relative pl-8 text-left lg:pl-0 lg:pt-14 lg:text-center"
                >
                  <span
                    className="js-partner-node absolute left-4 top-3 z-10 h-3 w-3 -translate-x-1/2 rounded-full lg:left-1/2 lg:top-[1.4rem]"
                    style={{
                      background: "var(--brand)",
                      boxShadow:
                        "0 0 0 4px color-mix(in srgb, var(--brand-bright) 22%, white), 0 0 14px color-mix(in srgb, var(--brand) 35%, transparent)",
                    }}
                    aria-hidden
                  />

                  <div
                    className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full text-[var(--brand)] lg:mx-auto"
                    style={{
                      background: "color-mix(in srgb, var(--brand) 12%, white)",
                    }}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--muted)]">{item.description}</p>
                </li>
              );
            })}
          </ul>

          <div className="js-partner-stat mt-14 flex justify-center">
            <p
              className="inline-flex max-w-xl items-center gap-3 rounded-full border border-[var(--brand)]/15 bg-white/80 px-6 py-3 text-center font-display text-base font-semibold text-[var(--brand)] shadow-sm backdrop-blur-sm md:text-lg"
            >
              <span
                className="hidden h-2 w-2 shrink-0 rounded-full sm:block"
                style={{
                  background: "var(--brand-bright)",
                  boxShadow: "0 0 10px var(--brand-bright)",
                }}
                aria-hidden
              />
              {site.partners.stat}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
