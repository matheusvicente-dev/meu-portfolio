import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import TechStackSection from "@/components/TechStackSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Navbar />

      <main id="conteudo" className="flex-1">
        <HeroSection />
        <ProjectsSection />
        <TechStackSection />
        <AboutSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
