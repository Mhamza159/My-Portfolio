import { motion } from "framer-motion";
import { Download, Sparkles, User } from "lucide-react";
import { personalData } from "../data/personal";

export const About = () => {
  return (
    <section id="about" className="relative py-28 px-6 max-w-6xl mx-auto z-10">
      {/* Section Header */}
      <div className="flex flex-col items-center mb-16 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7c3aed]/10 border border-[#7c3aed]/20 text-[#06b6d4] text-xs font-mono uppercase tracking-wider mb-3">
          <User size={14} />
          <span>Biography</span>
        </div>
        <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
          About <span className="text-gradient">Me</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        {/* Left: Photo with Tilt / Hover Gradient Frame */}
        <div className="md:col-span-5 flex justify-center">
          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 350, damping: 22 }}
            className="relative group p-2 rounded-3xl bg-gradient-to-tr from-[#7c3aed] via-[#06b6d4] to-[#f97316] shadow-[0_0_50px_rgba(124,58,237,0.35)] will-change-transform"
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-[22px] overflow-hidden bg-[#05060f]">
              <img
                src={personalData.profileImage}
                alt={personalData.name}
                className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 transition duration-700 transform group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#05060f]/80 via-transparent to-transparent opacity-60 group-hover:opacity-20 transition" />
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-4 -right-4 px-4 py-2 rounded-xl bg-[#0d1023]/90 backdrop-blur-md border border-white/10 shadow-lg flex items-center gap-2">
              <Sparkles size={16} className="text-[#06b6d4]" />
              <span className="text-xs font-semibold text-white">Frontend Specialist</span>
            </div>
          </motion.div>
        </div>

        {/* Right: Bio & Key Highlights */}
        <div className="md:col-span-7 flex flex-col gap-6">
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
            Engineering seamless digital experiences with modern web technologies.
          </h3>

          <p className="text-base sm:text-lg text-[#8b92a8] leading-relaxed">
            {personalData.bio}
          </p>

          {/* Core Focus Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="glass-panel p-5 rounded-2xl border border-white/10 hover:border-[#7c3aed]/40 transition">
              <h4 className="font-display text-base font-semibold text-white mb-1">Architecture</h4>
              <p className="text-xs text-[#8b92a8] leading-relaxed">
                Scalable React single-page architectures with modular state management and performance tuning.
              </p>
            </div>

            <div className="glass-panel p-5 rounded-2xl border border-white/10 hover:border-[#06b6d4]/40 transition">
              <h4 className="font-display text-base font-semibold text-white mb-1">UI & Interaction</h4>
              <p className="text-xs text-[#8b92a8] leading-relaxed">
                Tailwind styling, smooth scroll choreography, and responsive components built with micro-interactions.
              </p>
            </div>
          </div>

          <div className="pt-4">
            <a
              href={personalData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white bg-white/5 border border-white/10 hover:bg-white/10 hover:border-[#7c3aed]/40 transition"
            >
              <Download size={16} />
              <span>Download Full CV</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
