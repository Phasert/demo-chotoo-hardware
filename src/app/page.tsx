import { BrandMarquee } from "@/components/BrandMarquee";
import { Catalogue } from "@/components/Catalogue";
import { ContactSection } from "@/components/ContactSection";
import { Hero } from "@/components/Hero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <Catalogue />
        <BrandMarquee />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
