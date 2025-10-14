import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import EcosystemModules from "@/components/EcosystemModules";
import TechStack from "@/components/TechStack";
import BlogIntegration from "@/components/BlogIntegration";
import Roadmap from "@/components/Roadmap";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <div id="hero">
        <Hero />
      </div>
      <div id="philosophy">
        <Philosophy />
      </div>
      <div id="modules">
        <EcosystemModules />
      </div>
      <div id="tech">
        <TechStack />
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
