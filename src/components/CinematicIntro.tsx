import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

interface CinematicIntroProps {
  onComplete: () => void;
}

const CinematicIntro = ({ onComplete }: CinematicIntroProps) => {
  const [stage, setStage] = useState(0);
  const [showSkip, setShowSkip] = useState(true);
  const [particlesVisible, setParticlesVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (stage < 6) {
        setStage(stage + 1);
      } else {
        onComplete();
      }
    }, stage === 0 ? 2500 : stage === 5 ? 5000 : 4000);

    return () => clearTimeout(timer);
  }, [stage, onComplete]);

  const handleSkip = () => {
    onComplete();
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] bg-black"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.5 }}
      >
      {/* Enhanced Mountain fog background with 3D depth */}
        <div className="absolute inset-0 opacity-40">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-black" />
          <motion.div
            className="absolute inset-0"
            animate={{
              backgroundPosition: ["0% 0%", "100% 100%"],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              repeatType: "reverse",
            }}
            style={{
              backgroundImage: "radial-gradient(circle at 50% 50%, rgba(100, 200, 255, 0.15) 0%, transparent 50%)",
              backgroundSize: "200% 200%",
            }}
          />
          {/* Layered fog effect */}
          <motion.div
            className="absolute inset-0 opacity-30"
            animate={{
              backgroundPosition: ["100% 100%", "0% 0%"],
            }}
            transition={{
              duration: 30,
              repeat: Infinity,
              repeatType: "reverse",
            }}
            style={{
              backgroundImage: "radial-gradient(ellipse at 30% 70%, rgba(255, 255, 255, 0.05) 0%, transparent 50%)",
              backgroundSize: "150% 150%",
            }}
          />
        </div>

        {/* Quantum grid overlay */}
        <div className="absolute inset-0 opacity-10">
          <motion.div
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(0deg, transparent 24%, rgba(150, 100, 255, 0.3) 25%, rgba(150, 100, 255, 0.3) 26%, transparent 27%, transparent 74%, rgba(150, 100, 255, 0.3) 75%, rgba(150, 100, 255, 0.3) 76%, transparent 77%, transparent),
                linear-gradient(90deg, transparent 24%, rgba(150, 100, 255, 0.3) 25%, rgba(150, 100, 255, 0.3) 26%, transparent 27%, transparent 74%, rgba(150, 100, 255, 0.3) 75%, rgba(150, 100, 255, 0.3) 76%, transparent 77%, transparent)
              `,
              backgroundSize: "60px 60px",
            }}
            animate={{
              backgroundPosition: ["0px 0px", "60px 60px"],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </div>

        {/* Skip button */}
        {showSkip && (
          <motion.div
            className="absolute top-8 right-8 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <Button
              variant="outline"
              onClick={handleSkip}
              className="border-white/30 text-white hover:bg-white/10"
            >
              Saltar Intro
            </Button>
          </motion.div>
        )}

        {/* Stage 0: Quantum Initialization */}
        {stage === 0 && (
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="relative w-32 h-32"
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            >
              <div className="absolute inset-0 border-4 border-quantum/30 rounded-full" />
              <div className="absolute inset-2 border-4 border-primary/50 rounded-full" />
              <div className="absolute inset-4 border-4 border-quantum/70 rounded-full" />
              <motion.div
                className="absolute inset-6 bg-quantum rounded-full blur-xl"
                animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
            <motion.div
              className="text-quantum text-lg tracking-[0.3em] font-bold"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              [ INICIALIZANDO CONEXIÓN CUÁNTICA ]
            </motion.div>
            <motion.div
              className="flex gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-2 h-2 bg-quantum rounded-full"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </motion.div>
          </motion.div>
        )}

        {/* Stage 1: Real del Monte - The Origin */}
        {stage === 1 && (
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center px-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
          >
            <motion.div
              className="text-center space-y-6 max-w-4xl"
              initial={{ y: 50 }}
              animate={{ y: 0 }}
            >
              <motion.h1
                className="text-5xl md:text-7xl font-bold text-gradient mb-4"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                Real del Monte, Hidalgo
              </motion.h1>
              <motion.p
                className="text-xl md:text-2xl text-muted-foreground italic"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                Entre montañas y niebla ancestral...
              </motion.p>
            </motion.div>
          </motion.div>
        )}

        {/* Stage 2: The Adversity */}
        {stage === 2 && (
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center px-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
          >
            <motion.div className="text-center space-y-6 max-w-4xl">
              <motion.p
                className="text-2xl md:text-3xl text-white leading-relaxed"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
              >
                19,000 horas de código...
              </motion.p>
              <motion.p
                className="text-xl md:text-2xl text-muted-foreground"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                Días sin comer, noches sin dormir...
              </motion.p>
              <motion.p
                className="text-lg md:text-xl text-quantum italic"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                Transformando dolor en innovación
              </motion.p>
            </motion.div>
          </motion.div>
        )}

        {/* Stage 3: The Love */}
        {stage === 3 && (
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center px-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
          >
            <motion.div className="text-center space-y-8 max-w-4xl">
              <motion.div
                className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-primary to-quantum opacity-20 blur-3xl"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
              />
              <motion.p
                className="text-3xl md:text-4xl text-white font-light"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                "Para mi madre,
              </motion.p>
              <motion.p
                className="text-2xl md:text-3xl text-gradient"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                fuente inquebrantable de amor"
              </motion.p>
            </motion.div>
          </motion.div>
        )}

        {/* Stage 4: The Birth of TAMV */}
        {stage === 4 && (
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center px-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
          >
            <motion.div className="text-center space-y-8 max-w-5xl">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1, type: "spring" }}
              >
                <h1 className="text-6xl md:text-8xl font-bold text-gradient glow-quantum mb-6">
                  TAMV MD-X4™
                </h1>
              </motion.div>
              
              <motion.p
                className="text-2xl md:text-3xl text-white"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                Tetrametaverso Digital
              </motion.p>

              <motion.div
                className="space-y-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                <p className="text-xl md:text-2xl text-quantum">
                  De las cenizas del dolor...
                </p>
                <p className="text-lg md:text-xl text-muted-foreground italic">
                  Nace el futuro de la soberanía digital mexicana
                </p>
              </motion.div>

              <motion.div
                className="grid grid-cols-3 gap-4 pt-8 text-sm md:text-base"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8 }}
              >
                <div className="space-y-1">
                  <div className="text-quantum font-bold">19,000+</div>
                  <div className="text-muted-foreground">Horas de Desarrollo</div>
                </div>
                <div className="space-y-1">
                  <div className="text-quantum font-bold">∞</div>
                  <div className="text-muted-foreground">Amor Inquebrantable</div>
                </div>
                <div className="space-y-1">
                  <div className="text-quantum font-bold">1</div>
                  <div className="text-muted-foreground">Visión Soberana</div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}

        {/* Stage 5: The Promise */}
        {stage === 5 && (
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center px-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2 }}
          >
            <motion.div className="text-center space-y-8 max-w-4xl">
              <motion.p
                className="text-2xl md:text-4xl text-white italic leading-relaxed"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
              >
                "Que el último servidor apague sus luces
                <br />
                sabiendo que aquí hubo más que unos y ceros—
                <br />
                <span className="text-gradient font-bold">hubo amor."</span>
              </motion.p>
              
              <motion.div
                className="pt-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
              >
                <p className="text-lg text-muted-foreground">
                  — Edwin Oswaldo Castillo Trejo (Anubis Villaseñor)
                </p>
                <p className="text-quantum mt-2">
                  Real del Monte, Hidalgo, México
                </p>
              </motion.div>

              <motion.div
                className="pt-8"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2.5 }}
              >
                <Button
                  onClick={handleSkip}
                  size="lg"
                  className="bg-gradient-to-r from-primary to-quantum hover:opacity-90 text-white font-bold px-8 py-6 text-lg"
                >
                  Entrar al Ecosistema
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        )}

        {/* Enhanced particle effects with depth */}
        {particlesVisible && (
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(50)].map((_, i) => {
              const size = Math.random() * 3 + 1;
              const isLarge = i % 5 === 0;
              return (
                <motion.div
                  key={i}
                  className={`absolute rounded-full ${isLarge ? 'bg-primary' : 'bg-quantum'}`}
                  style={{
                    width: size,
                    height: size,
                    filter: isLarge ? 'blur(1px)' : 'none',
                  }}
                  initial={{
                    x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1920),
                    y: typeof window !== 'undefined' ? window.innerHeight + 100 : 1080,
                    opacity: 0,
                    scale: 0,
                  }}
                  animate={{
                    y: -100,
                    opacity: [0, 0.8, 0],
                    scale: [0, 1, 0],
                    x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1920),
                  }}
                  transition={{
                    duration: Math.random() * 5 + 3,
                    repeat: Infinity,
                    delay: Math.random() * 3,
                    ease: "easeInOut",
                  }}
                />
              );
            })}
            {/* Shooting stars */}
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={`star-${i}`}
                className="absolute h-0.5 w-20 bg-gradient-to-r from-transparent via-quantum to-transparent"
                initial={{
                  x: -100,
                  y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1080),
                  opacity: 0,
                }}
                animate={{
                  x: typeof window !== 'undefined' ? window.innerWidth + 100 : 1920,
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 4,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
};

export default CinematicIntro;