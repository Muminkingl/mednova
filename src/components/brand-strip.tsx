"use client";

import { useLanguage } from "@/components/language-provider";

// Wordmarks of manufacturers we source from — rendered as clean text logos.
const brands = [
  { name: "Siemens Healthineers", style: "font-semibold tracking-tight" },
  { name: "GE HealthCare", style: "font-semibold tracking-tight" },
  { name: "Philips", style: "font-semibold tracking-tight" },
  { name: "Mindray", style: "font-semibold italic" },
  { name: "Dräger", style: "font-semibold" },
  { name: "Canon Medical", style: "font-medium tracking-wide" },
];

export function BrandStrip() {
  const { t } = useLanguage();

  return (
    <section className="border-y border-border/70 bg-white/60">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <p className="mb-7 text-center text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
          {t.brands.title}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {brands.map((brand) => (
            <span
              key={brand.name}
              className={`text-lg text-slate-400 transition-colors hover:text-teal-700 ${brand.style}`}
            >
              {brand.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
