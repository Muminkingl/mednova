"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, Truck, Wrench, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/language-provider";

const chipIcons = [Truck, BadgeCheck, Wrench];

// hero-analyzer.jpg: "Sysmex XT-4000i" by Ptrump16 (Wikimedia Commons), CC BY-SA 4.0.
// hero-ultrasound.jpg: "Ultrasound machine setup" by Shixart1985 (Wikimedia Commons), CC BY 2.0.
const heroImages = [
  { src: "/images/hero-or.jpg", alt: "Modern hospital operating room with surgical lights and monitoring devices" },
  { src: "/images/hero-ultrasound.jpg", alt: "Ultrasound machine control panel in a clean medical room" },
  { src: "/images/hero-mri.jpg", alt: "Advanced MRI scanner in a modern imaging suite" },
  { src: "/images/hero-analyzer.jpg", alt: "Sysmex XT-4000i hematology analyzer with sample rack" },
  { src: "/images/hero-monitors.jpg", alt: "Patient monitoring equipment in an ICU" },
  { src: "/images/hero-ct.jpg", alt: "CT scanner room in a hospital radiology department" },
];

export function Hero() {
  const { t } = useLanguage();
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % heroImages.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section id="top" className="relative overflow-hidden">
      {/* light mint wash + clinical grid, fading out downward */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-teal-50/90 via-background to-background"
      />
      <div
        aria-hidden="true"
        className="bg-medical-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black_20%,transparent_75%)]"
      />
      {/* soft glow blob */}
      <div
        aria-hidden="true"
        className="absolute -top-24 end-[-8%] size-[420px] rounded-full bg-teal-200/30 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:py-24">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="text-4xl leading-[1.12] font-semibold tracking-tight text-balance sm:text-5xl"
          >
            {t.hero.titleA}{" "}
            <span className="text-primary">{t.hero.titleB}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Button size="lg" className="h-11 px-5" asChild>
              <a href="#contact">
                {t.hero.ctaPrimary}
                <ArrowRight />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-11 px-5 bg-white/70 backdrop-blur"
              asChild
            >
              <a href="#equipment">
                <Play className="size-3.5" />
                {t.hero.ctaSecondary}
              </a>
            </Button>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-10 flex flex-wrap gap-x-10 gap-y-4"
          >
            {t.hero.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-2xl font-semibold text-primary">
                  {stat.value}
                </dd>
                <dd className="mt-0.5 text-xs text-muted-foreground">
                  {stat.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative mx-auto w-full max-w-lg lg:max-w-none"
        >
          <div className="relative overflow-hidden rounded-3xl border border-white/60 shadow-xl shadow-teal-900/10">
            <div className="relative aspect-[4/3] w-full">
              {/* stacked crossfading images — all stay mounted so
                  switches are smooth with no loading flash */}
              {heroImages.map((img, i) => (
                <motion.div
                  key={img.src}
                  initial={false}
                  animate={{ opacity: i === current ? 1 : 0 }}
                  transition={{ duration: 1.1, ease: "easeInOut" }}
                  className="absolute inset-0"
                  aria-hidden={i !== current}
                >
                  {/* slow cinematic zoom on the active image */}
                  <motion.div
                    initial={false}
                    animate={{ scale: i === current ? 1.08 : 1 }}
                    transition={{ duration: 10, ease: "linear" }}
                    className="absolute inset-0 will-change-transform"
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      priority={i === 0}
                      className="object-cover"
                      sizes="(max-width: 1024px) 90vw, 50vw"
                    />
                  </motion.div>
                </motion.div>
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-teal-950/25 via-transparent to-transparent" />
            </div>
          </div>

          {/* floating capability chips */}
          {t.hero.chips.map((chip, i) => {
            const Icon = chipIcons[i];
            return (
              <motion.div
                key={chip.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.15 }}
                className={`absolute flex items-center gap-3 rounded-2xl border border-white/70 bg-white/90 px-4 py-3 shadow-lg shadow-teal-900/10 backdrop-blur ${
                  i === 0
                    ? "-top-4 start-4"
                    : i === 1
                      ? "top-1/2 -end-3"
                      : "-bottom-5 start-8"
                }`}
              >
                <span className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-4.5" />
                </span>
                <span className="leading-tight">
                  <span className="block text-sm font-semibold">
                    {chip.title}
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    {chip.sub}
                  </span>
                </span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
