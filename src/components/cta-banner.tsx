"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { useLanguage } from "@/components/language-provider";

export function CtaBanner() {
  const { t } = useLanguage();

  return (
    <section className="pb-20 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-primary/15 bg-gradient-to-br from-teal-600 to-teal-800 px-6 py-14 text-center shadow-xl shadow-teal-900/15 sm:px-12">
            <div
              aria-hidden="true"
              className="bg-medical-grid-light absolute inset-0"
            />
            <div
              aria-hidden="true"
              className="absolute -top-16 -end-16 size-56 rounded-full bg-white/10 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-20 -start-12 size-64 rounded-full bg-teal-400/20 blur-3xl"
            />
            <h2 className="relative text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">
              {t.cta.title}
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-sm leading-relaxed text-teal-50/90 sm:text-base">
              {t.cta.subtitle}
            </p>
            <div className="relative mt-8">
              <Button
                size="lg"
                className="h-11 bg-white px-6 text-teal-800 hover:bg-teal-50"
                asChild
              >
                <a href="#contact">
                  {t.cta.button}
                  <ArrowRight />
                </a>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
