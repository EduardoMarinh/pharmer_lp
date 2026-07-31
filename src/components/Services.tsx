import { site } from "@/content/site";
import { OrthoIcon } from "@/components/icons/OrthoIcon";
import { SurgicalIcon } from "@/components/icons/SurgicalIcon";
import { LogisticsIcon } from "@/components/icons/LogisticsIcon";
import { SupportIcon } from "@/components/icons/SupportIcon";

const icons = {
  ortho: OrthoIcon,
  surgical: SurgicalIcon,
  logistics: LogisticsIcon,
  support: SupportIcon,
} as const;

export function Services() {
  return (
    <section id={site.services.id} className="bg-[var(--surface-2)] px-4 py-20 md:px-6 md:py-28">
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

        <ul className="mt-14 space-y-0">
          {site.services.items.map((item, index) => {
            const Icon = icons[item.key];
            return (
              <li
                key={item.key}
                className={`js-reveal grid gap-6 border-t border-[var(--brand)]/10 py-10 md:grid-cols-[auto_1fr] md:gap-10 ${
                  index === site.services.items.length - 1 ? "border-b" : ""
                }`}
              >
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-full text-[var(--brand)]"
                  style={{
                    background: "color-mix(in srgb, var(--brand-bright) 16%, white)",
                  }}
                >
                  <Icon className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-[var(--ink)] md:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-[var(--muted)]">{item.description}</p>
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {item.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-[var(--ink)]">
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
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
