"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { site } from "@/content/site";
import { OrthoIcon } from "@/components/icons/OrthoIcon";
import { SurgicalIcon } from "@/components/icons/SurgicalIcon";
import { LogisticsIcon } from "@/components/icons/LogisticsIcon";
import { SupportIcon } from "@/components/icons/SupportIcon";
import { initGsap, gsap, ScrollTrigger } from "@/lib/gsap";

const icons = {
  ortho: OrthoIcon,
  surgical: SurgicalIcon,
  logistics: LogisticsIcon,
  support: SupportIcon,
} as const;

export function Services() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      initGsap();
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 1024px)",
          isMobile: "(max-width: 1023px)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { isDesktop, reduce } = ctx.conditions!;
          if (reduce) return;

          const track = root.current?.querySelector(".js-services-track");
          const wire = root.current?.querySelector(".js-services-wire");
          const items = gsap.utils.toArray<HTMLElement>(".js-service-item", root.current);

          if (wire && track) {
            gsap.set(wire, { scaleY: 0, transformOrigin: "top center" });
            gsap.to(wire, {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: track,
                start: "top 70%",
                end: "bottom 65%",
                scrub: isDesktop ? 0.6 : 0.35,
              },
            });
          }

          items.forEach((item, index) => {
            const fromLeft = index % 2 === 0;
            const x = isDesktop ? (fromLeft ? -72 : 72) : 0;
            const y = isDesktop ? 0 : 28;

            gsap.set(item, { autoAlpha: 0, x, y });

            gsap.to(item, {
              autoAlpha: 1,
              x: 0,
              y: 0,
              duration: isDesktop ? 0.85 : 0.5,
              ease: "power3.out",
              scrollTrigger: {
                trigger: item,
                start: "top 82%",
                toggleActions: "play none none none",
                once: true,
              },
              onStart: () => {
                gsap.set(item, { willChange: "transform, opacity" });
              },
              onComplete: () => {
                gsap.set(item, { clearProps: "willChange" });
              },
            });

            const node = item.querySelector(".js-service-node");
            if (node && isDesktop) {
              gsap.fromTo(
                node,
                { scale: 0.4, autoAlpha: 0 },
                {
                  scale: 1,
                  autoAlpha: 1,
                  duration: 0.45,
                  ease: "back.out(1.6)",
                  scrollTrigger: {
                    trigger: item,
                    start: "top 82%",
                    once: true,
                  },
                }
              );
            }
          });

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
      id={site.services.id}
      className="relative overflow-hidden bg-[var(--surface-2)] px-4 py-20 md:px-6 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="js-reveal mx-auto max-w-2xl text-center">
          <h2
            className="font-display text-[clamp(1.75rem,4vw,2.75rem)] font-bold"
            style={{ color: "var(--brand)" }}
          >
            {site.services.title}
          </h2>
          <p className="mt-4 text-[var(--muted)]">{site.services.intro}</p>
        </div>

        <div className="js-services-track relative mt-16 lg:mt-20">
          {/* Central wire track */}
          <div
            className="pointer-events-none absolute bottom-0 left-4 top-0 w-px lg:left-1/2 lg:-translate-x-1/2"
            aria-hidden
          >
            <div
              className="absolute inset-0"
              style={{
                background: "color-mix(in srgb, var(--brand) 18%, transparent)",
              }}
            />
            <div
              className="js-services-wire absolute inset-0 origin-top"
              style={{
                background:
                  "linear-gradient(to bottom, var(--brand-bright), var(--brand), var(--brand-deep))",
                boxShadow: "0 0 12px color-mix(in srgb, var(--brand-bright) 45%, transparent)",
              }}
            />
          </div>

          <ul className="relative space-y-10 lg:space-y-16">
            {site.services.items.map((item, index) => {
              const Icon = icons[item.key];
              const fromLeft = index % 2 === 0;

              return (
                <li
                  key={item.key}
                  className={`js-service-item relative flex ${
                    fromLeft ? "lg:justify-start" : "lg:justify-end"
                  }`}
                >
                  {/* Node on the wire */}
                  <span
                    className="js-service-node absolute left-4 top-6 z-10 flex h-3.5 w-3.5 -translate-x-1/2 items-center justify-center rounded-full lg:left-1/2 lg:top-8"
                    style={{
                      background: "var(--brand)",
                      boxShadow:
                        "0 0 0 4px color-mix(in srgb, var(--brand-bright) 25%, white), 0 0 16px color-mix(in srgb, var(--brand) 40%, transparent)",
                    }}
                    aria-hidden
                  />

                  <article
                    className={`ml-8 w-full rounded-sm border border-[var(--brand)]/10 bg-white/70 p-6 shadow-sm backdrop-blur-sm lg:ml-0 lg:w-[calc(50%-2.25rem)] lg:p-8 ${
                      fromLeft ? "lg:mr-auto" : "lg:ml-auto"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-[var(--brand)] md:h-14 md:w-14"
                        style={{
                          background: "color-mix(in srgb, var(--brand-bright) 16%, white)",
                        }}
                      >
                        <Icon className="h-7 w-7 md:h-8 md:w-8" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-xl font-bold text-[var(--ink)] md:text-2xl">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-[var(--muted)]">{item.description}</p>
                        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                          {item.bullets.map((b) => (
                            <li
                              key={b}
                              className="flex items-start gap-2 text-sm text-[var(--ink)]"
                            >
                              <span
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                                style={{ background: "var(--brand)" }}
                                aria-hidden
                              />
                              {b}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
