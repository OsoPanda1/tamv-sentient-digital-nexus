import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import CinematicIntro from "@/components/CinematicIntro";
import Hero from "@/components/Hero";
import KorimaCodex from "@/components/KorimaCodex";
import Philosophy from "@/components/Philosophy";
import EcosystemModules from "@/components/EcosystemModules";
import TechnicalArchitecture from "@/components/TechnicalArchitecture";
import TechStack from "@/components/TechStack";
import SecurityInfrastructure from "@/components/SecurityInfrastructure";
import ComplianceCertifications from "@/components/ComplianceCertifications";
import GlobalUseCases from "@/components/GlobalUseCases";
import BlogIntegration from "@/components/BlogIntegration";
import Roadmap from "@/components/Roadmap";
import Footer from "@/components/Footer";

const Index = () => {
  const [showIntro, setShowIntro] = useState(true);
  const [hasSeenIntro, setHasSeenIntro] = useState(false);

  useEffect(() => {
    const seen = localStorage.getItem("tamv_intro_seen");
    if (seen === "true") {
      setShowIntro(false);
      setHasSeenIntro(true);
    }
  }, []);

  const handleIntroComplete = () => {
    localStorage.setItem("tamv_intro_seen", "true");
    setShowIntro(false);
    setHasSeenIntro(true);
  };

  if (showIntro && !hasSeenIntro) {
    return <CinematicIntro onComplete={handleIntroComplete} />;
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      <div id="hero">
        <Hero />
      </div>
      <div id="korima">
        <KorimaCodex />
      </div>
      <div id="philosophy">
        <Philosophy />
      </div>
      <div id="modules">
        <EcosystemModules />
      </div>
      <div id="arquitectura-tecnica">
        <TechnicalArchitecture />
      </div>
      <div id="tech">
        <TechStack />
      </div>
      <div id="seguridad">
        <SecurityInfrastructure />
      </div>
      <div id="cumplimiento">
        <ComplianceCertifications />
      </div>
      <div id="casos-uso">
        <GlobalUseCases />
      </div>
      <div id="resources">
        <BlogIntegration />
      </div>
      <div id="roadmap">
        <Roadmap />
      </div>
      <Footer />
    </div>
  );
};

export default Index;
