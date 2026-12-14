import { Navbar } from "@/components/layout/Navbar";
import { Preloader } from "@/components/layout/Preloader";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { RaceCalendarSection } from "@/components/sections/RaceCalendarSection";
import { EcosystemBentoSection } from "@/components/sections/EcosystemBentoSection";
import { PartnersMarqueeSection } from "@/components/sections/PartnersMarqueeSection";
import { AftermoviesSection } from "@/components/sections/AftermoviesSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export default function HomePage() {
  return (
    <div id="inicio" className="min-h-[100dvh] bg-[#F8F9FA] text-[#0F172A]">
      <Preloader />
      <Navbar />

      <main id="conteudo-principal">
        <HeroSection />
        <RaceCalendarSection />
        <EcosystemBentoSection />
        <PartnersMarqueeSection />
        <AftermoviesSection />
        <FinalCtaSection />
      </main>

      <Footer />
    </div>
  );
}
