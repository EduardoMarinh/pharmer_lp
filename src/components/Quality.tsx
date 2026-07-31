import Image from "next/image";
import { site } from "@/content/site";

export function Quality() {
  return (
    <section className="js-quality-pin px-4 py-16 md:px-6 md:py-20">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-sm lg:grid-cols-2">
        <div
          className="js-reveal flex flex-col justify-center px-8 py-12 text-white md:px-12 md:py-16"
          style={{
            background:
              "linear-gradient(145deg, var(--brand-deep), var(--brand) 55%, var(--brand-bright))",
          }}
        >
          <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold">
            {site.quality.title}
          </h2>
          <p className="mt-4 text-white/90 leading-relaxed">{site.quality.body}</p>
          <ul className="mt-8 space-y-4">
            {site.quality.points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm md:text-base">
                <span
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/20"
                  aria-hidden
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M5 12l5 5L20 7"
                      stroke="white"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative min-h-[240px] lg:min-h-full">
          <Image
            src="/images/quality.jpg"
            alt="Instrumentação e qualidade em dispositivos médicos"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
