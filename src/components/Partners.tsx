import { site } from "@/content/site";

export function Partners() {
  return (
    <section id={site.partners.id} className="px-4 py-20 md:px-6 md:py-28">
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

        <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {site.partners.items.map((item) => (
            <li key={item.title} className="js-reveal text-center lg:text-left">
              <div
                className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full lg:mx-0"
                style={{
                  background: "color-mix(in srgb, var(--brand) 12%, white)",
                  color: "var(--brand)",
                }}
                aria-hidden
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 3l2.2 4.5 5 .7-3.6 3.5.9 5L12 14.8 7.5 16.7l.9-5L4.8 8.2l5-.7L12 3z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="font-display text-lg font-bold text-[var(--ink)]">{item.title}</h3>
              <p className="mt-2 text-sm text-[var(--muted)]">{item.description}</p>
            </li>
          ))}
        </ul>

        <p className="js-reveal mt-12 text-center font-display text-lg font-semibold text-[var(--brand)] md:text-xl">
          {site.partners.stat}
        </p>
      </div>
    </section>
  );
}
