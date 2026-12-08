import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { personalData } from "../data/personal";

const SESSION_KEY = "hh-preloader-seen";

export const Preloader = () => {
  const prefersReduced = useReducedMotion();
  const [shouldShow, setShouldShow] = useState(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) !== "1";
    } catch {
      return true;
    }
  });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!shouldShow) return;

    if (prefersReduced) {
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // Ignore storage errors
      }
      setShouldShow(false);
      return;
    }

    const start = performance.now();
    const totalDuration = 1150;
    let frameId = null;

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / totalDuration);
      setCount(Math.round(progress * 100));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          try {
            sessionStorage.setItem(SESSION_KEY, "1");
          } catch {
            // Ignore storage errors
          }
          setShouldShow(false);
        }, 250);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, [shouldShow, prefersReduced]);

  const letters = personalData.name.split("");

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
          key="editorial-preloader"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
          }}
          aria-hidden="true"
          className="fixed inset-0 z-50 bg-paper text-ink flex flex-col justify-between px-6 sm:px-10 py-8"
        >
          <div />

          {/* Center name with staggered letter reveal */}
          <div className="flex justify-center">
            <p className="font-serif text-4xl sm:text-6xl tracking-[-0.02em] text-ink overflow-hidden">
              {letters.map((char, idx) => (
                <motion.span
                  key={`${char}-${idx}`}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.03,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block"
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </p>
          </div>

          {/* Bottom meta + 1px ink rule */}
          <div>
            <div className="flex items-center justify-between font-mono text-[12px] uppercase tracking-[0.08em] text-ink-muted mb-3">
              <span>{String(count).padStart(3, "0")}</span>
              <span>
                {personalData.location} — Portfolio {personalData.copyrightYear}
              </span>
            </div>
            <div className="w-full h-px bg-line overflow-hidden">
              <div
                className="h-full bg-ink transition-[width] duration-75 ease-linear"
                style={{ width: `${count}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
