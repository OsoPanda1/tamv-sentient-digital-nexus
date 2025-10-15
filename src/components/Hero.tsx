import { Button } from "@/components/ui/button";
import { Brain, Shield, Sparkles, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import heroBackground from "@/assets/hero-background.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
      
      {/* Background Effects */}
      <div className="absolute inset-0" style={{ background: "var(--gradient-glow)" }} />
      
      {/* Animated Grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(hsl(270 80% 60% / 0.1) 1px, transparent 1px), linear-gradient(90deg, hsl(270 80% 60% / 0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Floating Orbs */}
      <div className="absolute top-20 left-20 w-64 h-64 rounded-full opacity-30 blur-3xl gradient-quantum animate-float" />
      <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full opacity-20 blur-3xl bg-secondary animate-float" style={{ animationDelay: '2s' }} />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 glass-effect px-4 py-2 rounded-full text-sm animate-pulse-glow">
            <Sparkles className="w-4 h-4 text-quantum" />
            <span className="text-gradient font-semibold">Web 4.0 · Soberanía Digital Mexicana</span>
          </div>

          {/* Main Title */}
          <h1 className="text-gradient leading-tight">
            TAMV MD-X4™
          </h1>
          
          <p className="text-2xl md:text-3xl font-light text-muted-foreground max-w-3xl mx-auto">
            Arquitectura de Civilización Digital
          </p>

          <p className="text-lg md:text-xl text-muted-foreground/80 max-w-2xl mx-auto">
            Del Real del Monte al Mundo: Transformando adversidad en legitimidad digital
          </p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Button variant="hero" size="lg" className="text-lg px-8 py-6" asChild>
              <Link to="/ecosystem">
                <Globe className="w-5 h-5" />
                Explorar Ecosistema
              </Link>
            </Button>
            <Button variant="neural" size="lg" className="text-lg px-8 py-6" asChild>
              <Link to="/architecture">
                Documentación Técnica
              </Link>
            </Button>
          </motion.div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6 pt-12">
            <div className="glass-effect p-6 rounded-2xl space-y-3 hover:glow-quantum transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                <Brain className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Isabella AI</h3>
              <p className="text-muted-foreground text-sm">
                Inteligencia artificial con comprensión emocional y marco ético integrado
              </p>
            </div>

            <div className="glass-effect p-6 rounded-2xl space-y-3 hover:glow-quantum transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center">
                <Shield className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-xl font-bold">ID-NVIDA</h3>
              <p className="text-muted-foreground text-sm">
                Identidad digital soberana con protección biométrica cancelable y resistencia cuántica
              </p>
            </div>

            <div className="glass-effect p-6 rounded-2xl space-y-3 hover:glow-quantum transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-quantum/20 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-quantum" />
              </div>
              <h3 className="text-xl font-bold">HyperRender 4D</h3>
              <p className="text-muted-foreground text-sm">
                Motor de renderizado con extensión cuántica para estandarización de entornos
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;
