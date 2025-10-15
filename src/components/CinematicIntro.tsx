import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

interface CinematicIntroProps {
  onComplete: () => void;
}

const CinematicIntro = ({ onComplete }: CinematicIntroProps) => {
  const [stage, setStage] = useState(0);
  const [showSkip, setShowSkip] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (stage < 5) {
        setStage(stage + 1);
      } else {
        onComplete();
      }
    }, stage === 0 ? 2000 : stage === 4 ? 4000 : 3500);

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
        {/* Mountain fog background */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800 to-black" />
          <motion.div
            className="absolute inset-0"
            animate={{
              backgroundPosition: ["0% 0%", "100% 100%"],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              repeatType: "reverse",
            }}
            style={{
              backgroundImage: "radial-gradient(circle at 50% 50%, rgba(100, 200, 255, 0.1) 0%, transparent 50%)",
              backgroundSize: "200% 200%",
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

        {/* Stage 0: Darkness with sound effect suggestion */}
        {stage === 0 && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="text-quantum text-sm tracking-widest"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              [ INICIANDO CONEXIÓN CUÁNTICA ]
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

        {/* Particle effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-quantum rounded-full"
              initial={{
                x: Math.random() * window.innerWidth,
                y: window.innerHeight + 100,
                opacity: 0,
              }}
              animate={{
                y: -100,
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
            />
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default CinematicIntro;