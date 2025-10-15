import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

interface CinematicIntroProps {
  onComplete: () => void;
}

const CinematicIntro = ({ onComplete }: CinematicIntroProps) => {
  const [stage, setStage] = useState(0);
  const [showSkip, setShowSkip] = useState(true);
  const [particlesVisible, setParticlesVisible] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    // Auto play audio on mount
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.play().catch(() => {
        // autoplay may be blocked until user interaction
      });
    }
  }, []);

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
    if (audioRef.current) {
      audioRef.current.pause();
    }
    onComplete();
  };

  const toggleMute = () => {
    setMuted(!muted);
    if (audioRef.current) {
      audioRef.current.muted = !audioRef.current.muted;
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] bg-black select-none"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      >
        {/* Audio Element */}
        <audio
          ref={audioRef}
          src="https://jumpshare.com/download/j37YZ8U2DRFiOMyVeG2"
          loop
          muted={muted}
          preload="auto"
        />

        {/* Mute Toggle Button */}
        <motion.button
          onClick={toggleMute}
          className="absolute bottom-8 right-8 z-50 p-3 rounded-full bg-black/60 text-white shadow-lg hover:bg-black/80"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          aria-label={muted ? "Activar audio" : "Silenciar audio"}
        >
          {muted ? "🔈" : "🔇"}
        </motion.button>

        {/* Background layered fog with 3D depth */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgba(100, 200, 255, 0.14) 0%, transparent 60%)," +
                "radial-gradient(circle at 30% 70%, rgba(190, 210, 255, 0.09) 0%, transparent 70%)",
              backgroundSize: "180% 180%",
            }}
            animate={{
              backgroundPosition: ["0% 0%", "75% 75%", "0% 0%"],
            }}
            transition={{
              duration: 40,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                "radial-gradient(ellipse at 40% 50%, rgba(255,255,255,0.07) 0%, transparent 60%)",
              backgroundSize: "200% 200%",
            }}
            animate={{
              backgroundPosition: ["75% 75%", "25% 25%", "75% 75%"],
            }}
            transition={{
              duration: 50,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        {/* Quantum grid overlay */}
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <motion.div
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(0deg, transparent 24%, rgba(140, 80, 255, 0.3) 25%, rgba(140, 80, 255, 0.3) 26%, transparent 27%, transparent 74%, rgba(140, 80, 255, 0.3) 75%, rgba(140, 80, 255, 0.3) 76%, transparent 77%, transparent),
                linear-gradient(90deg, transparent 24%, rgba(140, 80, 255, 0.3) 25%, rgba(140, 80, 255, 0.3) 26%, transparent 27%, transparent 74%, rgba(140, 80, 255, 0.3) 75%, rgba(140, 80, 255, 0.3) 76%, transparent 77%, transparent)
              `,
              backgroundSize: "65px 65px",
              filter: "drop-shadow(0 0 2px rgba(180, 120, 255,0.5))",
            }}
            animate={{
              backgroundPosition: ["0 0", "65px 65px", "0 0"],
            }}
            transition={{
              duration: 25,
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
              className="border-white/40 text-white hover:bg-white/15 shadow-lg"
            >
              Saltar Intro
            </Button>
          </motion.div>
        )}

        {/* Stage 0 */}
        {stage === 0 && (
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center gap-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="relative w-36 h-36"
              animate={{ rotate: 360 }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              style={{ perspective: 800 }}
            >
              <div className="absolute inset-0 border-4 border-quantum/30 rounded-full drop-shadow-lg" />
              <div className="absolute inset-4 border-8 border-primary/60 rounded-full animate-pulse" />
              <div className="absolute inset-10 border-4 border-quantum/70 rounded-full shadow-[0_0_20px_rgba(130,90,255,0.8)]" />
              <motion.div
                className="absolute inset-14 bg-quantum rounded-full blur-[36px] opacity-60"
                animate={{ opacity: [0.2, 1, 0.2], scale: [0.75, 1.2, 0.75] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>
            <motion.div
              className="text-quantum text-2xl tracking-widest font-extrabold select-none"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              [ INICIALIZANDO CONEXIÓN CUÁNTICA ]
            </motion.div>
            <motion.div
              className="flex gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-3 h-3 bg-quantum rounded-full"
                  animate={{ opacity: [0.3, 1, 0.3], scale: [0.7, 1.3, 0.7] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.18,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </motion.div>
          </motion.div>
        )}

        {/* Additional stages with desired animations can be inserted here */}

        {/* Enhanced particles */}
        {particlesVisible && (
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(70)].map((_, i) => {
              const size = Math.random() * 5 + 2;
              const isLarge = i % 6 === 0;
              return (
                <motion.div
                  key={i}
                  className={`absolute rounded-full blur-sm ${isLarge ? "bg-primary" : "bg-quantum"}`}
                  style={{
                    width: size,
                    height: size,
                    filter: isLarge ? "blur(1.2px)" : "blur(0.5px)",
                  }}
                  initial={{
                    x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1920),
                    y: typeof window !== "undefined" ? window.innerHeight + 100 : 1080,
                    opacity: 0,
                    scale: 0,
                  }}
                  animate={{
                    y: -100,
                    opacity: [0, 0.9, 0],
                    scale: [0, 1, 0],
                    x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1920),
                  }}
                  transition={{
                    duration: Math.random() * 6 + 4,
                    repeat: Infinity,
                    delay: Math.random() * 4,
                    ease: "easeInOut",
                  }}
                />
              );
            })}
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={`star-${i}`}
                className="absolute h-0.5 w-28 rounded-full bg-gradient-to-r from-transparent via-quantum to-transparent shadow-[0_0_12px_rgba(170,125,255,0.9)]"
                initial={{
                  x: -120,
                  y: Math.random() * (typeof window !== "undefined" ? window.innerHeight : 1080),
                  opacity: 0,
                }}
                animate={{
                  x: typeof window !== "undefined" ? window.innerWidth + 120 : 1920,
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  delay: i * 4.5,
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
