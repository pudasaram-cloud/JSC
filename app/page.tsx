import AboutExtendSection from "@/components/AboutExtendSection";
import AboutSection from "@/components/AboutSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ScrollStage from "@/components/ScrollStage";
import ServicesSection from "@/components/ServicesSection";
import SolarDetailsSection from "@/components/SolarDetailsSection";
import SolarSection from "@/components/SolarSection";

export default function Home() {
  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <Header />
      <main className="flex-1 flex flex-col">
        <ScrollStage>
          <HeroSection />
          <AboutSection />
        </ScrollStage>
        <AboutExtendSection />
        <ServicesSection />
        <SolarSection />
        <SolarDetailsSection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
