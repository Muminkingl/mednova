# MedNova Landing Page — Implementation Plan

Medical equipment distribution company (buys from suppliers → sells to hospitals). Professional healthcare aesthetic: **Clinical Teal palette on light backgrounds**, no black, no AI-hype styling.

## Setup (fresh scaffold — nothing installed yet)
- Next.js 16.3.1 + Tailwind v4 already present.
- Init **shadcn/ui** (`npx shadcn@latest init`) + add components: `button`, `card`, `badge`, `accordion`, `tabs`, `input`, `textarea`, `sheet` (mobile nav), `separator`.
- Install `lucide-react` (icons), `framer-motion` (subtle scroll reveals only — no flashy effects), `leaflet` + `react-leaflet` (map), `next-intl`-style light i18n (custom context-based — no routing complexity; see i18n below).

## Design System
- Colors (Tailwind v4 `@theme` tokens): primary teal `#0F766E` family, accents soft mint `#F0FDFA`, warm off-white background `#FAFAF8`, slate ink text. Rounded-2xl cards, soft shadows, generous whitespace, thin teal accent lines — "clinical premium" not "tech startup".
- Fonts: keep Geist Sans for EN/LTR; add a good Arabic web font (e.g. **IBM Plex Sans Arabic** or **Cairo** via `next/font/google`) for AR/KU.
- Logo: temporary custom mark — a teal rounded square with a subtle cross/pulse-line monogram "MN" (inline SVG, easily replaced later when you provide the real logo).

## i18n — EN / AR / KU toggle (user will self-translate)
- Custom `LanguageProvider` + `useTranslation()` hook with dictionaries in `src/dictionaries/en.ts`, `ar.ts`, `ku.ts` (I'll fill EN fully; AR/KU seeded with your provided/localized strings, structured so you edit one file to refine translations).
- Kurdish treated as RTL (Sorani) alongside Arabic. `dir` attribute switches on `<html>` dynamically; layout uses logical properties (`ps-`/`pe-`, `text-start`) so RTL flips cleanly.
- Language switcher in header (dropdown with flags/labels), persisted in `localStorage`.

## Page Sections (single landing page)
1. **Header** — sticky, white/blur, logo left, nav (Equipment, Why MedNova, Partners, Contact), language toggle, CTA "Request a Quote" button. Mobile: Sheet drawer menu.
2. **Hero** — light mint gradient + subtle medical-grid pattern background. Left: strong headline ("Advanced Medical Equipment for Modern Hospitals" / translated), sub-copy, two CTAs, small trust stats (e.g. 120+ hospitals served, 15 brands). Right: real photo of modern medical imaging/operating equipment in a rounded card with floating badge chips (delivery, installation, service). Framer-motion fade-in only.
3. **Brand/Supplier strip** — simple grayscale text logos of typical suppliers (Siemens, GE Healthcare, Philips, Mindray, Dräger…) — these are the brands being distributed, not testimonials.
4. **Equipment Categories** — shadcn Card grid (6 cards): Imaging (MRI/CT/X-ray), Ultrasound, Surgical & OR, Patient Monitoring, Lab & Diagnostics, ICU/Consumables. Each with icon, short copy, hover lift.
5. **How We Work** — 3-step process row: Sourcing & Procurement → Logistics & Installation → Training & After-sales Service, connected by a teal dotted line.
6. **Why MedNova** — split section: real photo + checklist of differentiators (authorized supplier channels, warranty & service engineers, competitive pricing, fast delivery).
7. **Stats band** — teal-tinted band with 4 counters (animated count-up on scroll).
8. **Map + Contact section** — Leaflet map with OpenStreetMap light tiles (`CartoDB Positron` for clean light look), custom teal marker on your HQ location (placeholder coords — tell me the city), next to a contact form (shadcn Input/Textarea/Button, name, hospital, email, message — mailto or dummy submit for now) and contact info.
9. **FAQ** — shadcn Accordion (5 questions: ordering, warranty, delivery, installation, regions served). NO testimonials section per your request.
10. **CTA banner** — soft teal panel: "Ready to equip your hospital?" + button.
11. **Footer** — dark-teal (not black) footer: logo, quick links, categories, contact, small copyright bar.

## Images — real photography, not AI
Since we can't legally hotlink Google Images results, I'll use **Unsplash real photographs** of actual medical equipment (MRI scanners, operating rooms, ultrasound machines) — downloaded into `/public/images/` so the site is self-contained. These are real photos shot by photographers, not AI-generated. You can swap in your own company photos anytime by replacing files in that folder.

## Files to be created/modified
- `src/app/layout.tsx` (fonts, metadata "MedNova — Medical Equipment Distribution", dir handling)
- `src/app/globals.css` (teal theme tokens, patterns)
- `src/app/page.tsx` (assembles sections)
- `src/components/`: `header.tsx`, `language-provider.tsx`, `hero.tsx`, `brand-strip.tsx`, `categories.tsx`, `process.tsx`, `why-us.tsx`, `stats.tsx`, `map-contact.tsx` (Leaflet, `dynamic` import, `ssr: false`), `faq.tsx`, `cta-banner.tsx`, `footer.tsx`, `logo.tsx`
- `src/dictionaries/`: `en.ts`, `ar.ts`, `ku.ts`
- `public/images/`: 3–4 Unsplash photos

## Verify
- `npm run build` passes, then run dev server and screenshot-check the page in all three languages (LTR/RTL flip, no layout breaks).