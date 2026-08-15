"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { CheckCircle2, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Reveal, SectionHeading } from "@/components/reveal";
import { useLanguage } from "@/components/language-provider";
import { siteConfig } from "@/config";

// Leaflet touches window at import time — client-only.
const MapView = dynamic(() => import("@/components/map-view"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-muted text-muted-foreground">
      <Loader2 className="size-5 animate-spin" />
    </div>
  ),
});

export function MapContact() {
  const { t } = useLanguage();
  const [sent, setSent] = React.useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = [
      `${data.get("name")} — ${data.get("hospital")}`,
      data.get("email"),
      "",
      data.get("message"),
    ].join("\n");
    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      "MedNova — Equipment request"
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-border/70 bg-gradient-to-b from-white/70 to-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          kicker={t.contact.kicker}
          title={t.contact.title}
          subtitle={t.contact.subtitle}
        />

        <div className="grid gap-6 lg:grid-cols-5">
          {/* form + info */}
          <Reveal className="lg:col-span-2">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-border/80 bg-white/80 p-6 shadow-sm sm:p-7"
            >
              <div className="grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-1.5 text-sm font-medium">
                    {t.contact.form.name}
                    <Input name="name" required autoComplete="name" />
                  </label>
                  <label className="grid gap-1.5 text-sm font-medium">
                    {t.contact.form.hospital}
                    <Input name="hospital" required />
                  </label>
                </div>
                <label className="grid gap-1.5 text-sm font-medium">
                  {t.contact.form.email}
                  <Input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                  />
                </label>
                <label className="grid gap-1.5 text-sm font-medium">
                  {t.contact.form.message}
                  <Textarea name="message" rows={4} required />
                </label>
                <Button type="submit" size="lg" className="h-11">
                  {t.contact.form.submit}
                </Button>
                {sent ? (
                  <p className="flex items-center gap-2 text-sm font-medium text-primary">
                    <CheckCircle2 className="size-4" />
                    {t.contact.form.success}
                  </p>
                ) : null}
              </div>
            </form>

            <div className="mt-6 space-y-3 rounded-3xl border border-border/80 bg-white/60 p-6">
              <h3 className="text-sm font-semibold">{t.contact.infoTitle}</h3>
              <p className="flex items-start gap-2.5 text-sm text-muted-foreground">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                {siteConfig.address}
              </p>
              <p className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <Phone className="size-4 shrink-0 text-primary" />
                <a
                  href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                  dir="ltr"
                  className="hover:text-foreground"
                >
                  {siteConfig.phone}
                </a>
              </p>
              <p className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <Mail className="size-4 shrink-0 text-primary" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-foreground"
                >
                  {siteConfig.email}
                </a>
              </p>
            </div>
          </Reveal>

          {/* map */}
          <Reveal delay={0.1} className="lg:col-span-3">
            <div className="relative h-full min-h-[380px] overflow-hidden rounded-3xl border border-border/80 shadow-sm">
              <MapView />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-teal-500/0 via-teal-500/60 to-teal-500/0" />
              <p className="absolute bottom-3 start-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-primary shadow-sm backdrop-blur">
                {t.contact.mapHint}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
