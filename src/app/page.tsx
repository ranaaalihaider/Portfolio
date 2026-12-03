import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProductsShowcaseSection from "@/components/ProductsShowcaseSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import ExperienceSection from "@/components/ExperienceSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import ParticlesBackground from "@/components/ParticlesBackground";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col">
      <ParticlesBackground />
      <Navbar />
      <main className="container mx-auto px-4 sm:px-6 md:px-8 relative z-10 flex-1 space-y-12 pb-16">
        <HeroSection />
        <ProductsShowcaseSection />
        <AboutSection />
        <ServicesSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
