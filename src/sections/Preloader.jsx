import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const Preloader = ({ onComplete }) => {
  const [count, setCount] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsDone(true);
            if (onComplete) onComplete();
          }, 400);
          return 100;
        }
        // Increment smoothly
        const step = Math.floor(Math.random() * 8) + 3;
        return Math.min(100, prev + step);
      });
    }, 45);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#05060f] text-[#e6e8f0]"
        >
          {/* Ambient center glow */}
          <div className="absolute w-96 h-96 rounded-full bg-[#7c3aed]/15 blur-[120px] pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center">
            {/* Monogram */}
            <span className="font-display font-bold text-2xl tracking-tight text-[#06b6d4] mb-4">
              &lt;HH /&gt;
            </span>

            {/* Counter */}
            <div className="overflow-hidden h-20 flex items-center">
              <span className="font-display text-6xl md:text-8xl font-bold tracking-tighter text-gradient">
                {count}%
              </span>
            </div>

            {/* Subtle progress bar */}
            <div className="w-48 h-[2px] bg-white/10 rounded-full mt-6 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#7c3aed] to-[#06b6d4]"
                style={{ width: `${count}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
