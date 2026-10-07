import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, Eye, Sparkles } from "lucide-react";
import { personalData } from "../data/personal";
import { SceneContainer } from "../three/SceneContainer";
import { MagneticButton } from "../components/MagneticButton";

export const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalData.taglines.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-28 pb-16 overflow-hidden"
    >
      {/* Interactive 3D Centerpiece in Background */}
      <SceneContainer />

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        {/* Subtle pill tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-6 shadow-[0_0_20px_rgba(6,182,212,0.15)]"
        >
          <span className="w-2 h-2 rounded-full bg-[#06b6d4] animate-pulse" />
          <span className="text-xs uppercase tracking-wider text-[#8b92a8] font-medium flex items-center gap-1.5">
            <Sparkles size={13} className="text-[#06b6d4]" />
            <span>Open for Full-Time & Freelance Projects</span>
          </span>
        </motion.div>

        {/* Name with fluid clamp typography */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight text-white mb-3"
          style={{ fontSize: "clamp(2.75rem, 8vw, 5.5rem)" }}
        >
          {personalData.name}
        </motion.h1>

        {/* Animated Dynamic Role */}
        <div className="h-12 flex items-center justify-center mb-6 overflow-hidden">
          <motion.div
            key={roleIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="text-2xl sm:text-3xl md:text-4xl font-display font-semibold text-gradient-violet"
          >
            {personalData.taglines[roleIndex]}
          </motion.div>
        </div>

        {/* Verbatim Bio */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-2xl text-base sm:text-lg text-[#8b92a8] leading-relaxed mb-10"
        >
          {personalData.bio}
        </motion.p>

        {/* CTA Buttons with Magnetic Hover */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton>
            <button
              onClick={() => scrollTo("projects")}
              className="flex items-center gap-2 px-8 py-3.5 rounded-full font-medium text-white bg-gradient-to-r from-[#7c3aed] to-[#06b6d4] hover:opacity-90 transition shadow-[0_0_30px_rgba(124,58,237,0.4)]"
            >
              <Eye size={18} />
              <span>View Projects</span>
            </button>
          </MagneticButton>

          <MagneticButton>
            <a
              href={personalData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-3.5 rounded-full font-medium text-white bg-white/5 border border-white/10 hover:bg-white/10 hover:border-[#7c3aed]/40 transition backdrop-blur-md"
            >
              <Download size={18} />
              <span>Download CV</span>
            </a>
          </MagneticButton>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.button
        onClick={() => scrollTo("about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#8b92a8] hover:text-white transition z-10"
        aria-label="Scroll to about section"
      >
        <span className="text-xs uppercase tracking-widest font-mono">Explore</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.button>
    </section>
  );
};
