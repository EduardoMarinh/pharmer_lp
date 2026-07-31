import Image from "next/image";
import { site } from "@/content/site";

export function About() {
  return (
    <section id={site.about.id} className="px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="js-reveal">
          <h2
            className="font-display text-[clamp(1.75rem,4vw,2.75rem)] font-bold"
            style={{ color: "var(--brand)" }}
          >
            {site.about.title}
          </h2>
          <div className="mt-6 space-y-4 text-[var(--muted)] leading-relaxed">
            {site.about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <div className="mt-8 flex items-center gap-4">
            <span className="h-px w-12 bg-[var(--brand)]" aria-hidden />
            <p className="font-display text-sm font-semibold tracking-wide text-[var(--brand)]">
              {site.about.commitment}
            </p>
          </div>
        </div>

        <div className="js-reveal relative aspect-[4/3] overflow-hidden rounded-sm">
          <Image
            src="/images/about.jpg"
            alt="Equipe e ambiente clínico da Pharmer"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
