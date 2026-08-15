"use client";

import Image from "next/image";
import { CircleCheck } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { useLanguage } from "@/components/language-provider";

export function WhyUs() {
  const { t } = useLanguage();

  return (
    <section id="why-us" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative">
            <div className="overflow-hidden rounded-3xl border border-white/60 shadow-lg shadow-teal-900/8">
              <Image
                src="/images/why-scan.jpg"
                alt="MedNova specialist reviewing medical imaging results with a clinician"
                width={1200}
                height={900}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            {/* small secondary photo, offset */}
            <div className="absolute -bottom-8 -end-4 hidden w-48 overflow-hidden rounded-2xl border-4 border-background shadow-lg sm:block">
              <Image
                src="/images/surgeons.jpg"
                alt="Surgeons working in an equipped operating room"
                width={400}
                height={300}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            {/* founding badge */}
            <div className="absolute -top-6 start-6 rounded-2xl bg-primary px-5 py-4 text-primary-foreground shadow-lg shadow-teal-900/20">
              <p className="text-2xl font-semibold">{t.whyUs.badge.value}</p>
              <p className="text-xs opacity-80">{t.whyUs.badge.label}</p>
            </div>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold tracking-wide text-primary uppercase">
              <span className="size-1.5 rounded-full bg-primary" />
              {t.whyUs.kicker}
            </span>
            <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              {t.whyUs.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {t.whyUs.subtitle}
            </p>
          </Reveal>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {t.whyUs.points.map((point, i) => (
              <Reveal key={point.title} delay={0.08 + i * 0.07}>
                <li className="flex h-full gap-3 rounded-2xl border border-border/70 bg-white/70 p-4">
                  <CircleCheck className="mt-0.5 size-5 shrink-0 text-primary" />
                  <div>
                    <h3 className="text-sm font-semibold">{point.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {point.description}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
