"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Logo } from "@/components/logo";
import { useLanguage } from "@/components/language-provider";
import { siteConfig } from "@/config";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  const links = [
    { href: "#equipment", label: t.nav.equipment },
    { href: "#how", label: t.nav.how },
    { href: "#why-us", label: t.nav.whyUs },
    { href: "#faq", label: t.nav.faq },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <footer className="bg-teal-950/95 text-teal-100/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <div className="[&_span.text-foreground]:text-white [&_span.text-muted-foreground]:text-teal-200/60">
            <Logo />
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            {t.footer.description}
          </p>
        </div>

        <nav aria-label={t.footer.linksTitle}>
          <h3 className="mb-4 text-sm font-semibold text-white">
            {t.footer.linksTitle}
          </h3>
          <ul className="space-y-2.5">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="mb-4 text-sm font-semibold text-white">
            {t.footer.contactTitle}
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-teal-300/70" />
              <span>{siteConfig.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="size-4 shrink-0 text-teal-300/70" />
              <a
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                dir="ltr"
                className="transition-colors hover:text-white"
              >
                {siteConfig.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="size-4 shrink-0 text-teal-300/70" />
              <a
                href={`mailto:${siteConfig.email}`}
                className="transition-colors hover:text-white"
              >
                {siteConfig.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <Separator className="bg-white/10" />

      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-teal-200/50 sm:flex-row sm:px-6">
        <p>
          © {year} {siteConfig.name}. {t.footer.rights}
        </p>
        <p>{siteConfig.tagline}</p>
      </div>
    </footer>
  );
}
