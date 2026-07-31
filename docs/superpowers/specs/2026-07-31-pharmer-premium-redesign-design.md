# Pharmer Landing — Premium Editorial Redesign

**Date:** 2026-07-31  
**Status:** Approved for planning  
**Live reference:** https://pharmer.com.br/  
**Repo:** empty rebuild (Next.js from scratch)

## Goal

Rebuild the Pharmer OPME distributor landing page so it no longer feels like a generic AI/template site. Deliver a bold editorial/cinematic one-pager with brand-faithful purple, GSAP scroll motion, premium stock photography, and a desktop-only glowing purple cursor trail — while remaining fully responsive and performance-safe.

## Decisions (locked)

| Topic | Choice |
|---|---|
| Source | Rebuild from scratch in Next.js (App Router) |
| Imagery | Premium real stock (Unsplash/Pexels), medical/surgical context |
| Visual scope | Bold redesign — same information, different composition (less cards, more editorial) |
| Contact | UI form builds message → opens WhatsApp (`wa.me`), no backend |
| Approach | Landing editorial cinematográfica |
| Responsiveness | Mandatory, all breakpoints |
| Performance | Animations constrained to GPU-friendly patterns; mobile simplified |

## Content (preserve from live site)

- Brand: PHARMER  
- Tagline hero: “Sua Saúde em Primeiro Lugar” / “Distribuidora Nacional de OPMEs e Materiais Cirúrgicos.”  
- Quem Somos copy (two paragraphs + “Compromisso com a saúde”)  
- Serviços: OPMEs Ortopédicas, Correlatos Cirúrgicos, Logística Especializada, Suporte Técnico (+ bullets)  
- Qualidade Certificada: ANVISA, ISO 13485, rastreabilidade  
- Parceiros: Hospitais Públicos, Clínicas Especializadas, Cirurgiões Ortopedistas, Rede Privada + “Mais de 500 parceiros…”  
- Contato: (96) 99178-8432, pharmer.ap@gmail.com, Nacional; horários; form fields Nome/E-mail/Telefone/Empresa/Mensagem  
- Nav anchors: Home, Quem Somos, Serviços, Parceiros, Contato  
- WhatsApp FAB retained  

## 1. Visual system

### Color

- Brand base: `#80009E` (current `theme-color`)  
- Bright accent: `#A855F7`  
- Deep: `#4A0060`  
- Surfaces: soft warm white + cool light gray (avoid generic cream `#F4F1EA` look)  
- WhatsApp CTA only: `#25D366`  
- Brilliance via gradients and restrained hover glow — not neon overload  

### Typography

- Display: Syne or Outfit (expressive, brand-forward)  
- Body: DM Sans (clean, clinical readability)  
- Strong hierarchy; short copy blocks; fluid type via `clamp()`  

### Atmosphere

- Soft gradient backgrounds + subtle texture (not flat white slabs)  
- Real stock photos, full-bleed or half-bleed editorial crops  
- Custom SVG icons (no emoji placeholders)  
- Custom cursor: purple glowing trail — desktop pointer only  

## 2. Page structure (one-pager)

1. **Nav** — logo + anchors; subtle glass on scroll; WhatsApp CTA  
2. **Hero** — full-bleed photo; Pharmer as hero-level brand signal; one headline; one support line; one CTA group (WhatsApp + Quem somos). No cards, badges, or stats in first viewport  
3. **Quem somos** — editorial split (text + large image); commitment line as typographic detail  
4. **Serviços** — four stacked full-width blocks (not 2×2 cards); title, one sentence, short bullets, SVG icon  
5. **Qualidade** — full-bleed band; checklist as typography; short pin on desktop only  
6. **Parceiros** — four partner types as typographic/icon row (no identical cards); “500+” woven into narrative  
7. **Contato** — purple gradient; info + hours; form UI → WhatsApp deep link  
8. **Footer** minimal + WhatsApp FAB  

### Motion intent (GSAP)

- Hero load: typography fade/slide + light ken-burns on photo  
- ScrollTrigger reveals per section; stagger on services/partners  
- One short Quality pin (desktop)  
- Always honor `prefers-reduced-motion`  

## 3. Technical architecture

### Stack

- Next.js App Router + TypeScript  
- Tailwind CSS (utility) + CSS variables for brand tokens  
- GSAP + ScrollTrigger via `@gsap/react` (`useGSAP`)  
- `next/image` (AVIF/WebP)  
- No backend; WhatsApp: `https://wa.me/5596991788432?text=...`  
- No Lenis (extra cost on mobile; native scroll + GSAP scrub only where needed)  

### Modules

- `CustomCursor` — trail via `gsap.quickTo` + small particle pool  
- Section components: `Hero`, `About`, `Services`, `Quality`, `Partners`, `Contact`, `Footer`, `Nav`  
- `lib/gsap.ts` — single client-side plugin registration  
- Tokens: `--brand`, `--brand-bright`, `--brand-deep`, type, spacing  

### Assets

- Logo downloaded from pharmer.com.br  
- 3–4 Unsplash/Pexels medical/ortho photos (real)  
- Custom SVG icons: ortho, surgical, logistics, support  

## 4. Responsiveness contract

Breakpoints:

| Name | Width |
|---|---|
| Mobile | `< 768px` |
| Tablet | `768–1023px` |
| Desktop | `≥ 1024px` |

Rules:

- Mobile-first fluid layout; editorial splits stack to single column  
- Services become vertical list on mobile  
- Hamburger nav on mobile; touch targets ≥ 44px  
- Fluid type with `clamp()`  
- Custom cursor **off** on touch / coarse pointer  
- Quality pin **desktop only**  
- Images: correct `sizes`; hero `priority`; others lazy  

Implemented with `gsap.matchMedia()` for animation variants per breakpoint (see refs below).

## 5. Performance contract

### Targets

- LCP &lt; 2.5s  
- CLS &lt; 0.1  
- Healthy INP under scroll/interaction  
- GSAP outside critical path (dynamic client import)  

### Animation rules (mandatory)

1. Animate only `x` / `y` / `scale` / `rotation` / `autoAlpha` (opacity) — never width/height/top/left/margin for motion  
2. Prefer `ScrollTrigger.batch` for similar list items  
3. `useGSAP({ scope })` — auto cleanup / kill on unmount  
4. `ScrollTrigger.config({ ignoreMobileResize: true })`  
5. `will-change` only while actively animating, then clear  
6. Cursor: `gsap.quickTo` for x/y; small trail pool; disable on touch + reduced-motion  
7. Mobile / low-end: shorter fades only; no pin, no ken-burns, no trail  
8. `prefers-reduced-motion: reduce` → static final states, no ScrollTriggers  
9. Phased init: hero critical first; below-fold after layout settle + one `ScrollTrigger.refresh()`  
10. Markers only in development  

### Reference projects / docs used for this contract

| Source | Applied practices |
|---|---|
| [gsap-performance skill](https://github.com/calesthio/OpenMontage/blob/9066dcb2/.agents/skills/gsap-performance/SKILL.md) | transform/opacity only; `quickTo` for followers; cleanup; sparse `will-change` |
| [awwwards-animations-skill / performance.md](https://github.com/devmartinese/awwwards-animations-skill/blob/HEAD/references/performance.md) | `ScrollTrigger.batch`; mobile simplify; lazy ST creation patterns; kill on unmount |
| [awesome-copilot GSAP references](https://github.com/github/awesome-copilot/blob/main/skills/gsap-framer-scroll-animation/references/gsap.md) | `gsap.matchMedia` for breakpoints + reduced-motion |
| [m90khan/07-meridian-advisory](https://github.com/m90khan/07-meridian-advisory) | Dynamic GSAP import; `next/image` AVIF/WebP + priority hero; GPU transforms; reduced-motion CSS |
| Next.js 15 GSAP guidance (Augot / Build With Umar) | Central plugin registration; `@gsap/react`; phased animation scheduling; SSR-safe client boundaries |

## 6. Error handling & edge cases

- WhatsApp link always works even if form partially filled (required fields validated client-side before open)  
- Images: explicit width/height or aspect-ratio wrappers to protect CLS and ScrollTrigger measurements  
- Fonts: `display: swap`; refresh ScrollTrigger after load if needed (debounced)  
- No cursor / no heavy motion if `matchMedia('(pointer: coarse)')` or reduced-motion  

## 7. Out of scope

- Backend / e-mail delivery  
- CMS  
- Multi-page marketing site  
- Replacing photography with client shoot (stock only for now)  
- Smooth-scroll library (Lenis)  

## 8. Success criteria

- Feels bespoke and premium, not template/AI  
- Brand purple readable and “brighter” via gradients/depth without abandoning `#80009E`  
- GSAP scroll motion present on desktop; graceful on mobile  
- Glowing purple cursor trail on desktop pointer devices  
- Fully responsive; performance targets above met on mid-range mobile and desktop  
- Content and contact channels match live site  

## Approval

Visual system, page structure, technical architecture, and performance/responsiveness contracts approved by stakeholder on 2026-07-31.
