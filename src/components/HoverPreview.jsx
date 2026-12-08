import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion, AnimatePresence } from "framer-motion";
import { useMediaQuery } from "../hooks/useMediaQuery";

export const HoverPreview = ({ project, cursorPos }) => {
  const isCoarse = useMediaQuery("(pointer: coarse)");
  const prefersReduced = useReducedMotion();

  const x = useMotionValue(cursorPos.x + 24);
  const y = useMotionValue(cursorPos.y - 75);

  const springX = useSpring(x, { stiffness: 300, damping: 30 });
  const springY = useSpring(y, { stiffness: 300, damping: 30 });

  useEffect(() => {
    x.set(cursorPos.x + 24);
    y.set(cursorPos.y - 75);
  }, [cursorPos.x, cursorPos.y, x, y]);

  if (isCoarse || prefersReduced) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden="true">
      <AnimatePresence>
        {project && project.image && (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            style={{ x: springX, y: springY }}
            className="fixed top-0 left-0 w-[240px] h-[150px] rounded-[4px] border border-line bg-paper-raised overflow-hidden will-change-transform"
          >
            <img
              src={project.image}
              alt=""
              className="w-full h-full object-cover object-top"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
