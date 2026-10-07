import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export const CustomCursor = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const isHoveredRef = useRef(false);

  // Raw instantaneous position for zero-latency dot (no rubber-banding or lag)
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Responsive spring follower for the outer trailing glow ring
  const ringX = useSpring(mouseX, { stiffness: 450, damping: 28, mass: 0.1 });
  const ringY = useSpring(mouseY, { stiffness: 450, damping: 28, mass: 0.1 });

  useEffect(() => {
    // Only enable on desktop pointer devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let hasMoved = false;

    const onMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!hasMoved) {
        hasMoved = true;
        setIsVisible(true);
      }
    };

    const onMouseOver = (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      const isInteractive = Boolean(
        target.closest("button, a, input, textarea, select, [data-hover='true'], .cursor-pointer")
      );
      if (isHoveredRef.current !== isInteractive) {
        isHoveredRef.current = isInteractive;
        setIsHovered(isInteractive);
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseover", onMouseOver, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
    };
  }, [mouseX, mouseY]);

  if (!isVisible) return null;

  return (
    <div className="hidden md:block pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Zero-latency Center Dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        className="w-2 h-2 bg-[#06b6d4] rounded-full fixed top-0 left-0 shadow-[0_0_8px_#06b6d4] will-change-transform"
      />

      {/* Smooth Trailing Glow Ring (No heavy backdrop-filter to ensure fluid 120 FPS) */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isHovered ? 44 : 26,
          height: isHovered ? 44 : 26,
          borderColor: isHovered ? "#7c3aed" : "rgba(6, 182, 212, 0.45)",
          backgroundColor: isHovered ? "rgba(124, 58, 237, 0.12)" : "rgba(6, 182, 212, 0.02)",
          scale: isHovered ? 1.15 : 1,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className="border rounded-full fixed top-0 left-0 will-change-transform"
      />
    </div>
  );
};
