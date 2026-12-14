import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProblemSection } from "@/components/ProblemSection";
import { AboutSection } from "@/components/AboutSection";
import { InteractivePreviewSection } from "@/components/InteractivePreviewSection";
import { ServicesSection } from "@/components/ServicesSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { MobileExperienceSection } from "@/components/MobileExperienceSection";
import { WhoWeServeSection } from "@/components/WhoWeServeSection";
import { WhyCamAISection } from "@/components/WhyCamAISection";
import { VisionSection } from "@/components/VisionSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#526579]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ProblemSection />
        <AboutSection />
        <InteractivePreviewSection />
        <ServicesSection />
        <HowItWorksSection />
        <MobileExperienceSection />
        <WhoWeServeSection />
        <WhyCamAISection />
        <VisionSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
