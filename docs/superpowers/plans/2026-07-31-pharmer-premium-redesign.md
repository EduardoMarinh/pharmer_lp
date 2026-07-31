# Pharmer Premium Editorial Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild pharmer.com.br as a premium editorial Next.js one-pager with GSAP scroll motion, brighter brand purple, stock photography, WhatsApp contact, and a desktop purple cursor trail — fully responsive and performance-safe.

**Architecture:** Greenfield Next.js App Router app. Static content in `src/content/site.ts`. Presentational section components under `src/components/`. Client-only GSAP via `src/lib/gsap.ts` + `@gsap/react` `useGSAP` with `matchMedia` for desktop/mobile/reduced-motion. Contact form builds a `wa.me` URL (no backend). Custom cursor is a separate client component gated by pointer/motion media queries.

**Tech Stack:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4, GSAP 3 + ScrollTrigger, `@gsap/react`, `next/image`, Vitest + Testing Library for utils/components.

## Global Constraints

- Brand purple base `#80009E`; bright `#A855F7`; deep `#4A0060`; WhatsApp `#25D366` only on conversion CTAs
- Preserve all live-site copy and contact: phone `(96) 99178-8432`, email `pharmer.ap@gmail.com`, WhatsApp `5596991788432`
- Animate only `x` / `y` / `scale` / `rotation` / `autoAlpha` — never layout properties for motion
- Breakpoints: mobile `<768`, tablet `768–1023`, desktop `≥1024`
- Cursor trail and Quality pin: desktop fine pointer only; off on coarse pointer / reduced-motion
- No Lenis, no backend, no CMS, no emoji icons
- Hero first viewport: brand + one headline + one support line + one CTA group + full-bleed image only
- Portuguese (pt-BR) UI throughout
- Targets: LCP &lt; 2.5s, CLS &lt; 0.1; GSAP dynamically imported on client

---

## File Structure

```
pharmer_lp/
├── package.json
├── next.config.ts
├── tsconfig.json
├── postcss.config.mjs
├── vitest.config.ts
├── public/
│   ├── logo-pharmer.png
│   └── images/
│       ├── hero.jpg
│       ├── about.jpg
│       └── quality.jpg
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── content/
│   │   └── site.ts
│   ├── lib/
│   │   ├── gsap.ts
│   │   ├── whatsapp.ts
│   │   └── whatsapp.test.ts
│   ├── components/
│   │   ├── Nav.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Services.tsx
│   │   ├── Quality.tsx
│   │   ├── Partners.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   ├── WhatsAppFab.tsx
│   │   ├── CustomCursor.tsx
│   │   ├── SectionReveal.tsx
│   │   └── icons/
│   │       ├── OrthoIcon.tsx
│   │       ├── SurgicalIcon.tsx
│   │       ├── LogisticsIcon.tsx
│   │       └── SupportIcon.tsx
│   └── hooks/
│       └── useMediaFlags.ts
└── docs/superpowers/...
```

---

### Task 1: Scaffold Next.js app and dependencies

**Files:**
- Create: `package.json`, `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `vitest.config.ts`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`
- Test: manual `npm run build`

**Interfaces:**
- Consumes: none
- Produces: runnable Next.js app on `npm run dev`; scripts `dev`, `build`, `start`, `test`

- [ ] **Step 1: Scaffold the app in the repo root**

Run from repo root (docs already committed — scaffold around them):

```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --turbopack --yes
```

If create-next-app refuses non-empty dir, scaffold in a temp folder and move `src`, config files, and `package.json` into root (keep `docs/` and `.git`).

- [ ] **Step 2: Install animation and test deps**

```bash
npm install gsap @gsap/react
npm install -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom
```

- [ ] **Step 3: Add Vitest config**

Create `vitest.config.ts`:

```ts
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: [],
    globals: true,
  },
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
});
```

Add to `package.json` scripts: `"test": "vitest run"`.

- [ ] **Step 4: Configure `next.config.ts` for remote images (if using Unsplash URLs) and local public assets**

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "images.pexels.com" },
    ],
  },
};

export default nextConfig;
```

Prefer downloading stock into `public/images/` (Task 4) so production does not depend on remote CDNs; keep remotePatterns as fallback during development.

- [ ] **Step 5: Verify scaffold**

Run: `npm run build`  
Expected: success, no type errors.

- [ ] **Step 6: Commit**

```bash
git add package.json package-lock.json next.config.ts tsconfig.json postcss.config.mjs vitest.config.ts src eslint.config.mjs next-env.d.ts
git commit -m "chore: scaffold Next.js app with GSAP and Vitest"
```

---

### Task 2: Design tokens, fonts, and global styles

**Files:**
- Modify: `src/app/layout.tsx`, `src/app/globals.css`
- Test: visual — tokens visible in DevTools on `/`

**Interfaces:**
- Consumes: Next font loaders
- Produces: CSS variables `--brand`, `--brand-bright`, `--brand-deep`, `--whatsapp`, `--surface`, `--ink`, `--muted`; fonts Syne (display) + DM Sans (body)

- [ ] **Step 1: Load fonts in `layout.tsx`**

```tsx
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  title: "Pharmer - Distribuidora de OPMEs e Correlatos Cirúrgicos",
  description:
    "Distribuidora Nacional de OPMEs e Materiais Cirúrgicos. Excelência, inovação e confiança para médicos, clínicas e hospitais.",
  themeColor: "#80009E",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${syne.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```

- [ ] **Step 2: Write `globals.css` tokens and base**

```css
@import "tailwindcss";

:root {
  --brand: #80009e;
  --brand-bright: #a855f7;
  --brand-deep: #4a0060;
  --whatsapp: #25d366;
  --surface: #f7f5fa;
  --surface-2: #efeaf5;
  --ink: #1a1224;
  --muted: #5c5368;
  --white: #ffffff;
}

html {
  scroll-behavior: smooth;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

body {
  margin: 0;
  font-family: var(--font-body), system-ui, sans-serif;
  color: var(--ink);
  background:
    radial-gradient(1200px 600px at 10% -10%, color-mix(in srgb, var(--brand-bright) 18%, transparent), transparent),
    radial-gradient(900px 500px at 100% 0%, color-mix(in srgb, var(--brand) 12%, transparent), transparent),
    var(--surface);
}

h1, h2, h3, .font-display {
  font-family: var(--font-display), system-ui, sans-serif;
}

::selection {
  background: color-mix(in srgb, var(--brand) 35%, white);
}
```

- [ ] **Step 3: Placeholder page confirms fonts/tokens**

Temporary `page.tsx`:

```tsx
export default function Home() {
  return (
    <main className="p-8">
      <h1 className="font-display text-4xl" style={{ color: "var(--brand)" }}>
        PHARMER
      </h1>
      <p style={{ color: "var(--muted)" }}>Tokens OK</p>
    </main>
  );
}
```

Run: `npm run dev` — verify purple heading and gradient background.

- [ ] **Step 4: Commit**

```bash
git add src/app/layout.tsx src/app/globals.css src/app/page.tsx
git commit -m "style: add brand tokens, Syne and DM Sans fonts"
```

---

### Task 3: Site content module + WhatsApp URL builder (TDD)

**Files:**
- Create: `src/content/site.ts`, `src/lib/whatsapp.ts`, `src/lib/whatsapp.test.ts`
- Test: `src/lib/whatsapp.test.ts`

**Interfaces:**
- Consumes: none
- Produces:
  - `site` object with nav, hero, about, services, quality, partners, contact, footer
  - `buildWhatsAppUrl(phoneE164: string, message: string): string`
  - `buildContactMessage(fields: ContactFields): string`
  - `type ContactFields = { name: string; email: string; phone?: string; company?: string; message: string }`

- [ ] **Step 1: Write failing tests**

Create `src/lib/whatsapp.test.ts`:

```ts
import { describe, it, expect } from "vitest";
import { buildWhatsAppUrl, buildContactMessage } from "./whatsapp";

describe("buildWhatsAppUrl", () => {
  it("builds wa.me link with encoded text", () => {
    const url = buildWhatsAppUrl("5596991788432", "Olá Pharmer");
    expect(url).toBe(
      "https://wa.me/5596991788432?text=" + encodeURIComponent("Olá Pharmer")
    );
  });
});

describe("buildContactMessage", () => {
  it("includes required fields and optional ones when present", () => {
    const msg = buildContactMessage({
      name: "Ana",
      email: "ana@clinic.com",
      phone: "96991788432",
      company: "Clínica X",
      message: "Preciso de OPMEs",
    });
    expect(msg).toContain("Ana");
    expect(msg).toContain("ana@clinic.com");
    expect(msg).toContain("96991788432");
    expect(msg).toContain("Clínica X");
    expect(msg).toContain("Preciso de OPMEs");
  });

  it("omits empty optional fields", () => {
    const msg = buildContactMessage({
      name: "Ana",
      email: "ana@clinic.com",
      message: "Oi",
    });
    expect(msg).not.toMatch(/Telefone:/);
    expect(msg).not.toMatch(/Empresa:/);
  });
});
```

- [ ] **Step 2: Run tests — expect FAIL**

Run: `npm test`  
Expected: FAIL — module not found / exports missing.

- [ ] **Step 3: Implement `whatsapp.ts`**

```ts
export type ContactFields = {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
};

export function buildWhatsAppUrl(phoneE164: string, message: string): string {
  return `https://wa.me/${phoneE164}?text=${encodeURIComponent(message)}`;
}

export function buildContactMessage(fields: ContactFields): string {
  const lines = [
    "Olá, vim pelo site da Pharmer.",
    `Nome: ${fields.name}`,
    `E-mail: ${fields.email}`,
  ];
  if (fields.phone?.trim()) lines.push(`Telefone: ${fields.phone.trim()}`);
  if (fields.company?.trim()) lines.push(`Empresa: ${fields.company.trim()}`);
  lines.push(`Mensagem: ${fields.message}`);
  return lines.join("\n");
}
```

- [ ] **Step 4: Create `src/content/site.ts` with live copy**

```ts
export const site = {
  brand: "PHARMER",
  whatsappE164: "5596991788432",
  phoneDisplay: "(96) 99178-8432",
  email: "pharmer.ap@gmail.com",
  nav: [
    { href: "#home", label: "Home" },
    { href: "#quem-somos", label: "Quem Somos" },
    { href: "#servicos", label: "Serviços" },
    { href: "#parceiros", label: "Parceiros" },
    { href: "#contato", label: "Contato" },
  ],
  hero: {
    title: "Sua Saúde em Primeiro Lugar",
    subtitle: "Distribuidora Nacional de OPMEs e Materiais Cirúrgicos.",
    ctaPrimary: "Falar no WhatsApp",
    ctaSecondary: "Quem somos",
  },
  about: {
    id: "quem-somos",
    title: "Quem Somos",
    paragraphs: [
      "A PHARMER é uma distribuidora nacional de OPMEs e correlatos cirúrgicos, comprometida com a excelência, inovação e confiança no atendimento a médicos, clínicas e hospitais em todo o Brasil.",
      "Nossa empresa se destaca pela qualidade dos produtos oferecidos e pela rapidez no atendimento, garantindo que profissionais da saúde tenham acesso aos melhores equipamentos e materiais para seus procedimentos.",
    ],
    commitment: "Compromisso com a saúde",
  },
  services: {
    id: "servicos",
    title: "Nossos Serviços",
    intro:
      "Oferecemos soluções completas em OPMEs e correlatos cirúrgicos com excelência e confiabilidade",
    items: [
      {
        key: "ortho",
        title: "OPMEs Ortopédicas",
        description:
          "Órteses, Próteses e Materiais Especiais para cirurgias ortopédicas de alta complexidade",
        bullets: [
          "Implantes de joelho",
          "Implantes de quadril",
          "Placas e parafusos",
          "Materiais de coluna",
        ],
      },
      {
        key: "surgical",
        title: "Correlatos Cirúrgicos",
        description:
          "Instrumentais e materiais auxiliares para procedimentos cirúrgicos diversos",
        bullets: [
          "Instrumentais cirúrgicos",
          "Fios de sutura",
          "Materiais descartáveis",
          "Equipamentos auxiliares",
        ],
      },
      {
        key: "logistics",
        title: "Logística Especializada",
        description:
          "Distribuição nacional com armazenamento controlado e rastreabilidade total",
        bullets: [
          "Entrega em todo Brasil",
          "Armazenamento controlado",
          "Rastreamento em tempo real",
          "Gestão de estoque",
        ],
      },
      {
        key: "support",
        title: "Suporte Técnico",
        description:
          "Assessoria técnica especializada e treinamentos para profissionais da saúde",
        bullets: [
          "Consultoria técnica",
          "Treinamentos",
          "Suporte 24h",
          "Acompanhamento pós-venda",
        ],
      },
    ],
  },
  quality: {
    title: "Qualidade Certificada",
    body: "Todos os nossos produtos possuem certificação ANVISA e seguem os mais rigorosos padrões de qualidade e segurança.",
    points: [
      "Certificação ANVISA",
      "ISO 13485 - Qualidade em Dispositivos Médicos",
      "Rastreabilidade completa dos produtos",
    ],
  },
  partners: {
    id: "parceiros",
    title: "Nossos Parceiros",
    intro:
      "Trabalhamos com uma ampla rede de parceiros para garantir o melhor atendimento em todo o Brasil",
    stat: "Mais de 500 parceiros ativos em todo o Brasil",
    items: [
      {
        title: "Hospitais Públicos",
        description: "Parcerias com hospitais da rede pública",
      },
      {
        title: "Clínicas Especializadas",
        description: "Atendimento a clínicas ortopédicas",
      },
      {
        title: "Cirurgiões Ortopedistas",
        description: "Fornecimento direto para especialistas",
      },
      {
        title: "Rede Privada",
        description: "Hospitais e clínicas da rede privada",
      },
    ],
  },
  contact: {
    id: "contato",
    title: "Entre em Contato",
    intro:
      "Estamos prontos para atender suas necessidades em OPMEs e correlatos cirúrgicos",
    hours: {
      title: "Horário de Atendimento",
      weekdays: "Segunda à Sexta: 8h às 18h",
      saturday: "Sábado: 8h às 12h",
      emergency: "Emergências: 24h via WhatsApp",
    },
  },
} as const;
```

- [ ] **Step 5: Run tests — expect PASS**

Run: `npm test`  
Expected: all WhatsApp tests PASS.

- [ ] **Step 6: Commit**

```bash
git add src/content/site.ts src/lib/whatsapp.ts src/lib/whatsapp.test.ts
git commit -m "feat: add site content and WhatsApp URL helpers"
```

---

### Task 4: Assets — logo, stock photos, SVG icons

**Files:**
- Create: `public/logo-pharmer.png`, `public/images/hero.jpg`, `public/images/about.jpg`, `public/images/quality.jpg`, `src/components/icons/*.tsx`
- Test: files exist; icons render in a temporary smoke page or Story-less import

**Interfaces:**
- Consumes: none
- Produces: local image paths `/logo-pharmer.png`, `/images/hero.jpg`, `/images/about.jpg`, `/images/quality.jpg`; icon components `OrthoIcon`, `SurgicalIcon`, `LogisticsIcon`, `SupportIcon` each accepting `className?: string`

- [ ] **Step 1: Download logo from live site**

```bash
curl.exe -L "https://pharmer.com.br/img/LOGO%20PHARMER%20fundo%20branco_retangular.png" -o public/logo-pharmer.png
```

- [ ] **Step 2: Download 3 real medical stock photos (Unsplash Source or curated URLs)**

Use real surgical/ortho/hospital photos (not AI). Example approach — pick specific Unsplash photo IDs and download:

```bash
mkdir public\images
curl.exe -L "https://images.unsplash.com/photo-1551076805-e1869033e561?w=1920&q=80" -o public/images/hero.jpg
curl.exe -L "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1600&q=80" -o public/images/about.jpg
curl.exe -L "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?w=1600&q=80" -o public/images/quality.jpg
```

If a URL 404s, replace with another Unsplash medical/hospital photo that is photographic (people, OR, instruments) — verify visually not AI-looking.

- [ ] **Step 3: Create SVG icon components**

Example `src/components/icons/OrthoIcon.tsx`:

```tsx
export function OrthoIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden>
      <path
        d="M14 34c4-10 8-18 10-22 2 4 6 12 10 22"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="24" cy="12" r="3" fill="currentColor" />
      <path d="M18 28h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
```

Create similarly intentional (non-emoji) SVGs for `SurgicalIcon`, `LogisticsIcon`, `SupportIcon`.

- [ ] **Step 4: Commit**

```bash
git add public src/components/icons
git commit -m "assets: add logo, stock photos, and service SVG icons"
```

---

### Task 5: Media flags hook + GSAP bootstrap

**Files:**
- Create: `src/hooks/useMediaFlags.ts`, `src/lib/gsap.ts`
- Test: manual — import `initGsap` only in client components without SSR crash

**Interfaces:**
- Consumes: `window.matchMedia`
- Produces:
  - `useMediaFlags(): { isDesktop: boolean; isCoarsePointer: boolean; prefersReducedMotion: boolean }`
  - `initGsap(): typeof gsap` — registers ScrollTrigger once on client; exports `gsap`, `ScrollTrigger`

- [ ] **Step 1: Implement `useMediaFlags.ts`**

```ts
"use client";

import { useEffect, useState } from "react";

export function useMediaFlags() {
  const [flags, setFlags] = useState({
    isDesktop: false,
    isCoarsePointer: true,
    prefersReducedMotion: false,
  });

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const coarse = window.matchMedia("(pointer: coarse)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () =>
      setFlags({
        isDesktop: desktop.matches,
        isCoarsePointer: coarse.matches,
        prefersReducedMotion: motion.matches,
      });

    update();
    desktop.addEventListener("change", update);
    coarse.addEventListener("change", update);
    motion.addEventListener("change", update);
    return () => {
      desktop.removeEventListener("change", update);
      coarse.removeEventListener("change", update);
      motion.removeEventListener("change", update);
    };
  }, []);

  return flags;
}
```

- [ ] **Step 2: Implement `src/lib/gsap.ts`**

```ts
"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function initGsap() {
  if (typeof window === "undefined") return gsap;
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    registered = true;
  }
  return gsap;
}

export { gsap, ScrollTrigger };
```

- [ ] **Step 3: Commit**

```bash
git add src/hooks/useMediaFlags.ts src/lib/gsap.ts
git commit -m "feat: add media flags hook and GSAP client bootstrap"
```

---

### Task 6: Nav + WhatsApp FAB shell

**Files:**
- Create: `src/components/Nav.tsx`, `src/components/WhatsAppFab.tsx`
- Modify: `src/app/page.tsx` (temporary shell)
- Test: manual resize — hamburger &lt;768, desktop links ≥768; FAB opens WhatsApp

**Interfaces:**
- Consumes: `site.nav`, `site.whatsappE164`, `buildWhatsAppUrl`
- Produces: sticky glass nav; mobile menu with ≥44px targets; fixed FAB

- [ ] **Step 1: Implement `WhatsAppFab.tsx`**

```tsx
"use client";

import { site } from "@/content/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function WhatsAppFab() {
  const href = buildWhatsAppUrl(
    site.whatsappE164,
    "Olá! Gostaria de falar com a Pharmer."
  );
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full shadow-lg"
      style={{ background: "var(--whatsapp)" }}
    >
      {/* inline WhatsApp glyph SVG */}
      <svg viewBox="0 0 24 24" width="28" height="28" fill="white" aria-hidden>
        <path d="M20.5 3.5A10 10 0 0 0 3.2 17.4L2 22l4.7-1.2A10 10 0 1 0 20.5 3.5zm-8.5 15a8 8 0 0 1-4.1-1.1l-.3-.2-2.8.7.7-2.7-.2-.3A8 8 0 1 1 12 18.5zm4.4-5.9c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.7.9-.3.2-.5.1a6.5 6.5 0 0 1-1.9-1.2 7 7 0 0 1-1.3-1.6c-.1-.2 0-.4.1-.5l.4-.4.1-.3c0-.1 0-.3-.1-.4s-.5-1.2-.7-1.6-.4-.4-.5-.4h-.4c-.1 0-.4.1-.6.3s-.8.8-.8 1.9.8 2.2.9 2.3a9.3 9.3 0 0 0 3.5 3.1c1.3.6 1.8.6 2.4.5.4-.1 1.4-.6 1.6-1.1s.2-1 .1-1.1-.2-.2-.4-.3z" />
      </svg>
    </a>
  );
}
```

- [ ] **Step 2: Implement `Nav.tsx` with scroll glass + mobile menu**

Requirements:
- Logo image `/logo-pharmer.png` + text fallback “PHARMER”
- Links from `site.nav`
- Desktop WhatsApp CTA button using `buildWhatsAppUrl`
- `position: sticky; top: 0`; on scroll add backdrop blur + translucent white
- Mobile: button toggles panel; links close menu; min height/width 44px

- [ ] **Step 3: Mount Nav + FAB on page**

```tsx
import { Nav } from "@/components/Nav";
import { WhatsAppFab } from "@/components/WhatsAppFab";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="home" className="min-h-[50vh]" />
      <WhatsAppFab />
    </>
  );
}
```

- [ ] **Step 4: Manual test**

- Desktop: links + CTA visible  
- Mobile width: hamburger opens/closes  
- FAB opens WhatsApp with prefilled greeting  

- [ ] **Step 5: Commit**

```bash
git add src/components/Nav.tsx src/components/WhatsAppFab.tsx src/app/page.tsx
git commit -m "feat: add sticky nav and WhatsApp FAB"
```

---

### Task 7: Hero section

**Files:**
- Create: `src/components/Hero.tsx`
- Modify: `src/app/page.tsx`
- Test: manual — first viewport brand-forward; no cards/stats; LCP image `priority`

**Interfaces:**
- Consumes: `site.hero`, `/images/hero.jpg`, WhatsApp helpers
- Produces: full-bleed hero with brand wordmark, title, subtitle, CTA group

- [ ] **Step 1: Implement editorial Hero**

Rules from spec:
- Full-bleed background image via `next/image` `fill` + `priority` + `sizes="100vw"`
- Dark gradient overlay using brand-deep → transparent
- Large “PHARMER” brand signal (must remain if nav removed)
- One H1 from `site.hero.title`
- One support sentence
- CTAs: primary WhatsApp (green), secondary anchor `#quem-somos`
- No badges, stats, or cards

- [ ] **Step 2: Wire into `page.tsx`**

- [ ] **Step 3: Manual check mobile + desktop**

- [ ] **Step 4: Commit**

```bash
git add src/components/Hero.tsx src/app/page.tsx
git commit -m "feat: add full-bleed editorial hero"
```

---

### Task 8: About + Services sections

**Files:**
- Create: `src/components/About.tsx`, `src/components/Services.tsx`
- Modify: `src/app/page.tsx`
- Test: manual — about stacks on mobile; services are stacked blocks not 2×2 cards

**Interfaces:**
- Consumes: `site.about`, `site.services`, icons, `/images/about.jpg`
- Produces: `#quem-somos`, `#servicos` sections

- [ ] **Step 1: `About.tsx`** — two-column editorial (image right on desktop); commitment line with purple rule; `id={site.about.id}`

- [ ] **Step 2: `Services.tsx`** — map `site.services.items` to full-width rows alternating subtle surface; map `key` → icon component; bullets as simple list (no card chrome)

- [ ] **Step 3: Mount both on page; verify responsive stack**

- [ ] **Step 4: Commit**

```bash
git add src/components/About.tsx src/components/Services.tsx src/app/page.tsx
git commit -m "feat: add about and services editorial sections"
```

---

### Task 9: Quality + Partners sections

**Files:**
- Create: `src/components/Quality.tsx`, `src/components/Partners.tsx`
- Modify: `src/app/page.tsx`
- Test: manual — quality full-bleed band; partners not card grid; 500+ in narrative

**Interfaces:**
- Consumes: `site.quality`, `site.partners`, `/images/quality.jpg`
- Produces: quality band (pin hook class `js-quality-pin`); partners `#parceiros`

- [ ] **Step 1: `Quality.tsx`** — split purple panel + photo; checklist as text with check marks (SVG), not boxed cards; wrapper `className="js-quality-pin"` for later ScrollTrigger pin

- [ ] **Step 2: `Partners.tsx`** — intro + horizontal/wrapping typographic list of 4 types with small icons; integrate `site.partners.stat` as a sentence under the list (not floating pill badge)

- [ ] **Step 3: Mount; responsive check**

- [ ] **Step 4: Commit**

```bash
git add src/components/Quality.tsx src/components/Partners.tsx src/app/page.tsx
git commit -m "feat: add quality band and partners section"
```

---

### Task 10: Contact form → WhatsApp + Footer

**Files:**
- Create: `src/components/Contact.tsx`, `src/components/Footer.tsx`
- Modify: `src/app/page.tsx`
- Test: `npm test` still green; manual — invalid submit blocked; valid opens WhatsApp

**Interfaces:**
- Consumes: `site.contact`, `buildContactMessage`, `buildWhatsAppUrl`
- Produces: `#contato` form; footer with copyright

- [ ] **Step 1: Implement `Contact.tsx` as client component**

- Controlled fields: name*, email*, phone, company, message*
- On submit: if missing required, set inline errors and `preventDefault`
- Else `window.open(buildWhatsAppUrl(site.whatsappE164, buildContactMessage(fields)), "_blank")`
- Left column: phone, email, atendimento Nacional, hours card
- Purple gradient background using brand tokens

- [ ] **Step 2: `Footer.tsx`** — brand + year + email/phone links

- [ ] **Step 3: Mount Contact + Footer; manual form test**

- [ ] **Step 4: Commit**

```bash
git add src/components/Contact.tsx src/components/Footer.tsx src/app/page.tsx
git commit -m "feat: add WhatsApp contact form and footer"
```

---

### Task 11: Custom purple glowing cursor

**Files:**
- Create: `src/components/CustomCursor.tsx`
- Modify: `src/app/layout.tsx` or `page.tsx` to mount cursor
- Test: manual desktop trail; no cursor on touch / reduced-motion; default cursor restored when disabled

**Interfaces:**
- Consumes: `useMediaFlags`, `initGsap` / `gsap.quickTo`
- Produces: fixed dot + ≤8 trail nodes; `pointer-events: none`; hides native cursor on `html` when active via class `has-custom-cursor`

- [ ] **Step 1: Implement `CustomCursor.tsx`**

Logic:
- If `isCoarsePointer || prefersReducedMotion` → render null, remove class
- Else: listen `pointermove` on `window`
- `const xTo = gsap.quickTo(dot, "x", { duration: 0.2, ease: "power3" })` (same for y)
- Trail: on move, cycle pool; set position; tween `autoAlpha`/`scale` out
- Colors: `var(--brand-bright)` with CSS `box-shadow` glow (static CSS, not animated filter every frame)
- Cleanup listeners + kill tweens on unmount

- [ ] **Step 2: Add CSS for `.has-custom-cursor, .has-custom-cursor * { cursor: none }` except inputs/textarea (`cursor: text`)**

- [ ] **Step 3: Manual verify desktop vs mobile emulator**

- [ ] **Step 4: Commit**

```bash
git add src/components/CustomCursor.tsx src/app/globals.css src/app/layout.tsx src/app/page.tsx
git commit -m "feat: add desktop purple glowing cursor trail"
```

---

### Task 12: GSAP section reveals + hero + quality pin

**Files:**
- Create: `src/components/SectionReveal.tsx` (optional shared helper)
- Modify: `Hero.tsx`, `Quality.tsx`, `Services.tsx`, `Partners.tsx`, `About.tsx` (or one `Animations.tsx` client orchestrator)
- Test: manual — desktop animations; mobile simplified; reduced-motion static

**Interfaces:**
- Consumes: `initGsap`, `useGSAP` from `@gsap/react`, `ScrollTrigger`
- Produces: matchMedia-scoped animations that cleanup on unmount

**Preferred pattern — one client `MotionRoot.tsx` wrapping children OR per-section `useGSAP`:**

- [ ] **Step 1: Hero load animation (desktop)**

Inside Hero client effect / `useGSAP`:
- `gsap.from(titleEls, { y: 40, autoAlpha: 0, duration: 0.9, stagger: 0.08, ease: "power3.out" })`
- Ken-burns only if desktop && !reducedMotion: `gsap.to(img, { scale: 1.08, duration: 12, ease: "none" })`
- Mobile: short `autoAlpha` only or CSS

- [ ] **Step 2: Scroll reveals with matchMedia**

```ts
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

    ScrollTrigger.batch(".js-reveal", {
      start: "top 85%",
      onEnter: (els) =>
        gsap.fromTo(
          els,
          { y: isDesktop ? 48 : 24, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: isDesktop ? 0.8 : 0.45,
            stagger: 0.08,
            ease: "power2.out",
            overwrite: true,
          }
        ),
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
  }
);
```

Add `js-reveal` class to about blocks, service rows, partner items, contact columns.

- [ ] **Step 3: After fonts/images, debounce `ScrollTrigger.refresh()` once**

- [ ] **Step 4: Verify performance rules**

- No width/height/top/left tweens  
- Markers off in production  
- Kill/revert via `useGSAP` return / `mm.revert()`  

- [ ] **Step 5: Commit**

```bash
git add src/components
git commit -m "feat: add GSAP scroll reveals and desktop quality pin"
```

---

### Task 13: Compose final page + accessibility polish

**Files:**
- Modify: `src/app/page.tsx`, section components as needed
- Test: keyboard nav, focus states, `npm run build`

**Interfaces:**
- Consumes: all section components
- Produces: final one-pager composition matching spec section order

- [ ] **Step 1: Final `page.tsx` order**

```tsx
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Quality } from "@/components/Quality";
import { Partners } from "@/components/Partners";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { CustomCursor } from "@/components/CustomCursor";

export default function Home() {
  return (
    <>
      <CustomCursor />
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
        <Quality />
        <Partners />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
```

- [ ] **Step 2: A11y pass** — landmark `main`, section headings, alt text on images, visible focus rings on links/buttons, form labels associated with inputs

- [ ] **Step 3: `npm run build` + `npm test`**

Expected: both pass.

- [ ] **Step 4: Commit**

```bash
git add src
git commit -m "feat: compose final Pharmer landing page"
```

---

### Task 14: Responsive + performance verification checklist

**Files:**
- Modify: only if checklist finds gaps
- Test: browser DevTools + Lighthouse (mobile + desktop)

**Interfaces:**
- Consumes: finished app
- Produces: checklist signed off in commit message / short note in PR description

- [ ] **Step 1: Responsive checklist**

- [ ] 320 / 375 / 768 / 1024 / 1440 widths — no horizontal scroll  
- [ ] Nav hamburger &lt;768; desktop nav ≥768  
- [ ] About/Quality stack on mobile  
- [ ] Services vertical on mobile  
- [ ] Touch targets ≥44px  
- [ ] Cursor absent on coarse pointer  
- [ ] Quality pin only ≥1024 and no reduced-motion  

- [ ] **Step 2: Performance checklist**

- [ ] Hero image `priority`; others lazy  
- [ ] Animations transform/opacity only  
- [ ] Lighthouse mobile: LCP &lt; 2.5s aim, CLS &lt; 0.1  
- [ ] Reduced-motion: no scroll jank / no trail  
- [ ] `npm run build` production preview feels smooth scroll  

- [ ] **Step 3: Fix any failures found, then commit**

```bash
git add -A
git commit -m "fix: polish responsive and performance gaps"
```

---

## Spec coverage self-review

| Spec requirement | Task |
|---|---|
| Rebuild Next.js from scratch | 1 |
| Brand tokens / brighter purple / fonts | 2 |
| Preserve copy + WhatsApp no-backend | 3, 10 |
| Stock photos + SVG icons + logo | 4 |
| matchMedia / media flags / GSAP bootstrap | 5, 12 |
| Nav + FAB | 6 |
| Hero editorial full-bleed | 7 |
| About + Services non-card | 8 |
| Quality + Partners editorial | 9 |
| Contact → wa.me + Footer | 10 |
| Custom purple cursor trail | 11 |
| GSAP scroll / pin / reduced-motion | 12 |
| Full page compose + a11y | 13 |
| Responsive + perf contracts | 14 |

No Lenis, no backend, no CMS — intentionally absent.

## Placeholder scan

No TBD/TODO left in task steps. WhatsApp phone and all section copy are concrete.

## Type consistency

- `ContactFields`, `buildWhatsAppUrl`, `buildContactMessage` defined in Task 3 and reused in Tasks 6, 10, 11  
- `site.whatsappE164` is the single phone source  
- CSS vars `--brand*` consistent across style and cursor  
- Breakpoint `1024px` aligned between CSS, `useMediaFlags`, and `gsap.matchMedia`
