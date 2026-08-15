"use client";

import {
  Scan,
  Waves,
  Syringe,
  Activity,
  Microscope,
  HeartPulse,
  ArrowUpRight,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Reveal, SectionHeading } from "@/components/reveal";
import { useLanguage } from "@/components/language-provider";

const icons = [Scan, Waves, Syringe, Activity, Microscope, HeartPulse];

export function Categories() {
  const { t } = useLanguage();

  return (
    <section id="equipment" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          kicker={t.categories.kicker}
          title={t.categories.title}
          subtitle={t.categories.subtitle}
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.categories.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={item.title} delay={(i % 3) * 0.08}>
                <Card className="group relative h-full border-border/80 bg-white/80 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-teal-900/8">
                  <CardHeader>
                    <span className="mb-2 flex size-11 items-center justify-center rounded-xl bg-primary/8 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="size-5.5" />
                    </span>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                    <CardDescription className="leading-relaxed">
                      {item.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
                    >
                      {t.categories.cta}
                      <ArrowUpRight className="size-4" />
                    </a>
                  </CardContent>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
