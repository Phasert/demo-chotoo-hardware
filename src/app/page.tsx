import { BlockCalculator } from "@/components/BlockCalculator";
import { BrandStrip } from "@/components/BrandStrip";
import { Catalogue } from "@/components/Catalogue";
import { ContactSection } from "@/components/ContactSection";
import { FloatingWhatsApp, PhoneActionBar } from "@/components/FloatingActions";
import { Hero } from "@/components/Hero";
import { LogoIntro } from "@/components/LogoIntro";
import { PaintPreview } from "@/components/PaintPreview";
import { QuoteList } from "@/components/QuoteList";
import { SeasonalStrip } from "@/components/SeasonalStrip";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Specials } from "@/components/Specials";
import { HazardDivider } from "@/components/ui";

export default function Home() {
  return (
    <>
      <LogoIntro />
      <SeasonalStrip />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <HazardDivider />
        <Specials />
        <Catalogue />
        <HazardDivider />
        <BrandStrip />
        <HazardDivider />
        <BlockCalculator />
        <HazardDivider />
        <PaintPreview />
        <HazardDivider />
        <QuoteList />
        <HazardDivider />
        <ContactSection />
      </main>
      <SiteFooter />
      <PhoneActionBar />
      <FloatingWhatsApp />
    </>
  );
}
