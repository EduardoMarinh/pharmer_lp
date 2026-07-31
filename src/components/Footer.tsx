import { site } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[var(--brand)]/10 bg-white/60 px-4 py-10 md:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-bold text-[var(--brand)]">{site.brand}</p>
          <p className="mt-1 text-sm text-[var(--muted)]">
            © {year} Pharmer. Distribuidora de OPMEs e correlatos cirúrgicos.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm">
          <a
            href={`tel:+${site.whatsappE164}`}
            className="min-h-11 inline-flex items-center text-[var(--brand)] underline-offset-4 hover:underline"
          >
            {site.phoneDisplay}
          </a>
          <a
            href={`mailto:${site.email}`}
            className="min-h-11 inline-flex items-center text-[var(--brand)] underline-offset-4 hover:underline"
          >
            {site.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
