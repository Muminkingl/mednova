"use client";

import { PackageSearch, Truck, GraduationCap } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/reveal";
import { useLanguage } from "@/components/language-provider";

const stepIcons = [PackageSearch, Truck, GraduationCap];

export function Process() {
  const { t } = useLanguage();

  return (
    <section
      id="how"
      className="scroll-mt-20 border-y border-border/70 bg-gradient-to-b from-white/70 to-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          kicker={t.process.kicker}
          title={t.process.title}
        />

        <div className="relative grid gap-10 md:grid-cols-3 md:gap-6">
          {/* connector line (hidden on mobile, hidden in print) */}
          <div
            aria-hidden="true"
            className="absolute top-7 hidden w-full border-t-2 border-dashed border-primary/25 md:block"
          />

          {t.process.steps.map((step, i) => {
            const Icon = stepIcons[i];
            return (
              <Reveal key={step.title} delay={i * 0.12} className="relative">
                <div className="flex flex-col items-start">
                  <span className="relative z-10 flex size-14 items-center justify-center rounded-2xl border border-primary/20 bg-white text-primary shadow-sm">
                    <Icon className="size-6" />
                    <span className="absolute -top-2 -end-2 flex size-6 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                      {i + 1}
                    </span>
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
