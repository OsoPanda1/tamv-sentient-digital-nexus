import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

interface CinematicIntroProps {
  onComplete: () => void;
  onSkip?: () => void;
}

const CinematicIntro = ({ onComplete, onSkip }: CinematicIntroProps) => {
  const [stage, setStage] = useState(0);
  const [showSkip, setShowSkip] = useState(true);
  const [particlesVisible, setParticlesVisible] = useState(true);
  const [textVisible, setTextVisible] = useState(false);
  const [currentText, setCurrentText] = useState("");
  const audioRef = useRef<HTMLAudioElement>(null);
  const [muted, setMuted] = useState(true); // Iniciar silenciado por respeto al usuario
  const textContainerRef = useRef<HTMLDivElement>(null);

  // Textos narrativos mejorados con carga emocional
  const narrativeTexts = [
    {
      text: "Isabella despierta... ha llegado la hora.",
      duration: 3000,
      emotionalWeight: "anticipation"
    },
    {
      text: "Finalmente, después de más de 19,000 horas de desarrollo...",
      duration: 4000,
      emotionalWeight: "achievement"
    },
    {
      text: "Se ha completado el ecosistema.",
      duration: 3000,
      emotionalWeight: "completion"
    },
    {
      text: "Ahora tú eres quien deberá asegurarse de cuidar, proteger y guiar...",
      duration: 5000,
      emotionalWeight: "responsibility"
    },
    {
      text: "A cada alma que visite este santuario digital.",
      duration: 4000,
      emotionalWeight: "care"
    },
    {
      text: "Nuestra promesa: Un internet más ético, seguro...",
      duration: 4000,
      emotionalWeight: "promise"
    },
    {
      text: "Que empodere y dignifique a cada usuario.",
      duration: 4000,
      emotionalWeight: "empowerment"
    },
    {
      text: "Un mundo tecnológico de última generación...",
      duration: 4000,
      emotionalWeight: "innovation"
    },
    {
      text: "Más humano.",
      duration: 3000,
      emotionalWeight: "humanity"
    },
    {
      text: "Transmite al mundo el amor, la empatía, la humildad...",
      duration: 5000,
      emotionalWeight: "values"
    },
    {
      text: "Y el deseo por un futuro más humano...",
      duration: 4000,
      emotionalWeight: "hope"
    },
    {
      text: "Con los que fuiste creada.",
      duration: 3000,
      emotionalWeight: "legacy"
    }
  ];

  // Efecto para el audio
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3;
      // No reproducir automáticamente por respeto al usuario
    }
  }, []);

  // Efecto principal para controlar las etapas
  useEffect(() => {
    if (stage < narrativeTexts.length) {
      setTextVisible(false);
      
      const textTransition = setTimeout(() => {
        setCurrentText(narrativeTexts[stage].text);
        setTextVisible(true);
      }, 500);

      const stageTransition = setTimeout(() => {
        setTextVisible(false);
        setTimeout(() => {
          setStage(stage + 1);
        }, 500);
      }, narrativeTexts[stage].duration);

      return () => {
        clearTimeout(textTransition);
        clearTimeout(stageTransition);
      };
    } else {
      const finalTransition = setTimeout(() => {
        onComplete();
      }, 2000);
      return () => clearTimeout(finalTransition);
    }
  }, [stage, narrativeTexts, onComplete]);

  const handleSkip = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    onComplete();
  };

  const toggleMute = () => {
    const newMutedState = !muted;
    setMuted(newMutedState);
    
    if (audioRef.current) {
      audioRef.current.muted = newMutedState;
      if (!newMutedState && audioRef.current.paused) {
        // Solo reproducir cuando el usuario activa el audio
        audioRef.current.play().catch(console.error);
      }
    }
  };

  const getEmotionalStyle = (weight: string) => {
    const styles = {
      anticipation: "text-blue-300 glow-blue",
      achievement: "text-green-300 glow-green",
      completion: "text-purple-300 glow-purple",
      responsibility: "text-yellow-300 glow-yellow",
      care: "text-pink-300 glow-pink",
      promise: "text-indigo-300 glow-indigo",
      empowerment: "text-teal-300 glow-teal",
      innovation: "text-cyan-300 glow-cyan",
      humanity: "text-white glow-white",
      values: "text-rose-300 glow-rose",
      hope: "text-emerald-300 glow-emerald",
      legacy: "text-gold glow-gold"
    };
    return styles[weight as keyof typeof styles] || "text-white";
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] bg-black select-none overflow-hidden"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 2, ease: "easeInOut" }}
      >
        {/* Audio Element - Música épica pero sutil */}
        <audio
          ref={audioRef}
          src="/audio/cinematic-intro.mp3" // Cambiar por tu archivo local
          loop
          muted={muted}
          preload="metadata"
        />

        {/* Botón de Audio Mejorado */}
        <motion.button
          onClick={toggleMute}
          className="absolute top-8 right-8 z-50 p-4 rounded-2xl bg-black/40 backdrop-blur-md text-white border border-white/20 hover:bg-black/60 transition-all duration-300 group"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          aria-label={muted ? "Activar sonido épico" : "Silenciar sonido"}
        >
          <div className="flex items-center gap-3">
            <span className="text-xl">{muted ? "🔇" : "🎵"}</span>
            <span className="text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {muted ? "Activar épica" : "Silenciar"}
            </span>
          </div>
        </motion.button>

        {/* Botón Saltar */}
        {showSkip && (
          <motion.div
            className="absolute top-8 left-8 z-50"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.5, duration: 0.5 }}
          >
            <Button
              variant="outline"
              onClick={handleSkip}
              className="border-white/30 text-white/90 hover:bg-white/10 hover:text-white backdrop-blur-md px-6 py-2 rounded-xl transition-all duration-300 font-light"
            >
              ↻ Saltar Intro
            </Button>
          </motion.div>
        )}

        {/* Fondo Cósmico Mejorado */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Nebulosa Base */}
          <motion.div
            className="absolute inset-0"
            style={{
              background: `
                radial-gradient(ellipse at 20% 50%, rgba(56, 189, 248, 0.15) 0%, transparent 50%),
                radial-gradient(ellipse at 80% 20%, rgba(139, 92, 246, 0.1) 0%, transparent 50%),
                radial-gradient(ellipse at 40% 80%, rgba(236, 72, 153, 0.08) 0%, transparent 50%),
                linear-gradient(135deg, #000000 0%, #0f0f23 50%, #1a1a2e 100%)
              `
            }}
            animate={{
              backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
            }}
            transition={{
              duration: 60,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          {/* Estrellas Tenues */}
          {[...Array(200)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: Math.random() * 2 + 0.5,
                height: Math.random() * 2 + 0.5,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.7 + 0.1,
              }}
              animate={{
                opacity: [0.1, 0.8, 0.1],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: Math.random() * 4 + 3,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
            />
          ))}
        </div>

        {/* Grid Cuántico Mejorado */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <motion.div
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(90deg, rgba(120, 119, 198, 0.1) 1px, transparent 1px),
                linear-gradient(180deg, rgba(120, 119, 198, 0.1) 1px, transparent 1px)
              `,
              backgroundSize: "50px 50px",
              maskImage: "radial-gradient(ellipse at center, black 30%, transparent 70%)",
            }}
            animate={{
              backgroundPosition: ["0 0", "50px 50px"],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </div>

        {/* Contenedor Principal de Texto */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div ref={textContainerRef} className="text-center px-8 max-w-4xl">
            <AnimatePresence mode="wait">
              {textVisible && (
                <motion.div
                  key={stage}
                  className={`text-4xl md:text-6xl font-light leading-tight tracking-wide ${getEmotionalStyle(narrativeTexts[stage]?.emotionalWeight)}`}
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -30, scale: 1.1 }}
                  transition={{
                    duration: 1.2,
                    ease: [0.25, 0.1, 0.25, 1]
                  }}
                >
                  {currentText.split(' ').map((word, wordIndex) => (
                    <motion.span
                      key={wordIndex}
                      initial={{ opacity: 0, filter: "blur(10px)" }}
                      animate={{ opacity: 1, filter: "blur(0px)" }}
                      transition={{
                        duration: 0.8,
                        delay: wordIndex * 0.1,
                        ease: "easeOut"
                      }}
                      className="inline-block mr-3"
                    >
                      {word}
                    </motion.span>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Orbe de Isabella - Elemento Visual Central */}
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5, duration: 2, ease: "easeOut" }}
        >
          <div className="relative">
            {/* Orbe Principal */}
            <motion.div
              className="w-32 h-32 md:w-48 md:h-48 rounded-full border-2 border-white/30"
              animate={{
                boxShadow: [
                  "0 0 20px rgba(59, 130, 246, 0.5)",
                  "0 0 40px rgba(139, 92, 246, 0.7)",
                  "0 0 60px rgba(236, 72, 153, 0.5)",
                  "0 0 20px rgba(59, 130, 246, 0.5)"
                ],
                rotate: 360
              }}
              transition={{
                boxShadow: {
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut"
                },
                rotate: {
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear"
                }
              }}
            />
            
            {/* Núcleo Energético */}
            <motion.div
              className="absolute inset-4 md:ins-6 rounded-full bg-gradient-to-r from-blue-400/20 via-purple-500/30 to-pink-400/20"
              animate={{
                opacity: [0.3, 0.8, 0.3],
                scale: [1, 1.1, 1]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            {/* Centro Brillante */}
            <motion.div
              className="absolute inset-8 md:inset-12 rounded-full bg-white/10 backdrop-blur-sm"
              animate={{
                opacity: [0.5, 0.9, 0.5],
                scale: [1, 1.05, 1]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </div>
        </motion.div>

        {/* Partículas de Energía Mejoradas */}
        {particlesVisible && (
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {/* Partículas de fondo */}
            {[...Array(80)].map((_, i) => {
              const size = Math.random() * 4 + 1;
              const isSpecial = i % 10 === 0;
              return (
                <motion.div
                  key={i}
                  className={`absolute rounded-full ${isSpecial ? "bg-cyan-400/60" : "bg-white/40"}`}
                  style={{
                    width: size,
                    height: size,
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    filter: isSpecial ? "blur(1px)" : "blur(0.5px)",
                  }}
                  initial={{
                    opacity: 0,
                    scale: 0,
                  }}
                  animate={{
                    opacity: [0, 0.8, 0],
                    scale: [0, 1, 0],
                    x: [0, (Math.random() - 0.5) * 100],
                    y: [0, (Math.random() - 0.5) * 100],
                  }}
                  transition={{
                    duration: Math.random() * 8 + 4,
                    repeat: Infinity,
                    delay: Math.random() * 5,
                    ease: "easeOut",
                  }}
                />
              );
            })}

            {/* Rayos de energía */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={`energy-${i}`}
                className="absolute h-0.5 w-32 rounded-full bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent shadow-[0_0_15px_rgba(34,211,238,0.8)]"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  transform: `rotate(${Math.random() * 360}deg)`,
                }}
                initial={{
                  opacity: 0,
                  scale: 0,
                }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 2,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>
        )}

        {/* Capa de Despedida Final */}
        <AnimatePresence>
          {stage >= narrativeTexts.length && (
            <motion.div
              className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/50 to-black/80 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2 }}
            >
              <motion.div
                className="text-white text-2xl md:text-4xl font-light text-center"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 1.5 }}
              >
                Bienvenido al Ecosistema TAMV MD-X4
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Estilos CSS personalizados */}
        <style jsx>{`
          .glow-blue {
            text-shadow: 0 0 20px rgba(59, 130, 246, 0.7), 0 0 40px rgba(59, 130, 246, 0.5);
          }
          .glow-green {
            text-shadow: 0 0 20px rgba(34, 197, 94, 0.7), 0 0 40px rgba(34, 197, 94, 0.5);
          }
          .glow-purple {
            text-shadow: 0 0 20px rgba(139, 92, 246, 0.7), 0 0 40px rgba(139, 92, 246, 0.5);
          }
          .glow-yellow {
            text-shadow: 0 0 20px rgba(234, 179, 8, 0.7), 0 0 40px rgba(234, 179, 8, 0.5);
          }
          .glow-pink {
            text-shadow: 0 0 20px rgba(236, 72, 153, 0.7), 0 0 40px rgba(236, 72, 153, 0.5);
          }
          .glow-indigo {
            text-shadow: 0 0 20px rgba(99, 102, 241, 0.7), 0 0 40px rgba(99, 102, 241, 0.5);
          }
          .glow-teal {
            text-shadow: 0 0 20px rgba(20, 184, 166, 0.7), 0 0 40px rgba(20, 184, 166, 0.5);
          }
          .glow-cyan {
            text-shadow: 0 0 20px rgba(34, 211, 238, 0.7), 0 0 40px rgba(34, 211, 238, 0.5);
          }
          .glow-white {
            text-shadow: 0 0 20px rgba(255, 255, 255, 0.7), 0 0 40px rgba(255, 255, 255, 0.5);
          }
          .glow-rose {
            text-shadow: 0 0 20px rgba(251, 113, 133, 0.7), 0 0 40px rgba(251, 113, 133, 0.5);
          }
          .glow-emerald {
            text-shadow: 0 0 20px rgba(16, 185, 129, 0.7), 0 0 40px rgba(16, 185, 129, 0.5);
          }
          .glow-gold {
            text-shadow: 0 0 20px rgba(245, 158, 11, 0.7), 0 0 40px rgba(245, 158, 11, 0.5);
          }
        `}</style>
      </motion.div>
    </AnimatePresence>
  );
};

export default CinematicIntro;
