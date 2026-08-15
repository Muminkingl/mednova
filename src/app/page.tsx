import { LanguageProvider } from "@/components/language-provider";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { BrandStrip } from "@/components/brand-strip";
import { Categories } from "@/components/categories";
import { Process } from "@/components/process";
import { WhyUs } from "@/components/why-us";
import { Stats } from "@/components/stats";
import { MapContact } from "@/components/map-contact";
import { Faq } from "@/components/faq";
import { CtaBanner } from "@/components/cta-banner";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <LanguageProvider>
      <Header />
      <main className="flex-1">
        <Hero />
        <BrandStrip />
        <Categories />
        <Process />
        <WhyUs />
        <Stats />
        <MapContact />
        <Faq />
        <CtaBanner />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
