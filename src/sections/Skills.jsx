import { useState } from "react";
import { motion } from "framer-motion";
import { Cpu } from "lucide-react";
import { skillCategories, marqueeSkills } from "../data/skills";

export const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("MERN & Backend");

  return (
    <section id="skills" className="relative py-28 px-6 z-10 overflow-hidden">
      {/* Background ambient accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#7c3aed]/10 blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#06b6d4]/10 border border-[#06b6d4]/20 text-[#06b6d4] text-xs font-mono uppercase tracking-wider mb-3">
            <Cpu size={14} />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Skills & <span className="text-gradient">Tech Stack</span>
          </h2>
          <p className="max-w-xl text-base text-[#8b92a8]">
            Full stack proficiency spanning MERN server architecture, RESTful API design, database schemas, and modern responsive frontends.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center gap-3 mb-12 flex-wrap">
          {skillCategories.map((cat) => (
            <button
              key={cat.title}
              onClick={() => setActiveCategory(cat.title)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition duration-200 ${
                activeCategory === cat.title
                  ? "bg-gradient-to-r from-[#7c3aed] to-[#06b6d4] text-white shadow-[0_0_20px_rgba(124,58,237,0.35)]"
                  : "bg-white/5 border border-white/10 text-[#8b92a8] hover:text-white hover:border-white/20"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Selected Category Skill Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-20">
          {skillCategories
            .find((c) => c.title === activeCategory)
            ?.skills.map((skill) => (
              <motion.div
                key={skill.name}
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 350, damping: 22 }}
                className="glass-panel p-5 rounded-2xl flex items-center gap-4 group cursor-pointer border border-white/10 hover:border-[#7c3aed]/40 hover:shadow-[0_10px_25px_-5px_rgba(124,58,237,0.25)] transition-all duration-200 will-change-transform"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 p-2 flex items-center justify-center group-hover:scale-110 transition-transform duration-200 will-change-transform">
                  <img
                    src={skill.logo}
                    alt={skill.name}
                    className="w-full h-full object-contain filter drop-shadow"
                  />
                </div>
                <div>
                  <h4 className="font-display text-sm font-semibold text-white group-hover:text-[#06b6d4] transition">
                    {skill.name}
                  </h4>
                  <span className="text-[11px] text-[#8b92a8] font-mono">
                    {skill.level}
                  </span>
                </div>
              </motion.div>
            ))}
        </div>

        {/* Infinite Horizontal Logo Marquee (Pause on Hover) */}
        <div className="relative border-y border-white/5 py-8 overflow-hidden group">
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#05060f] to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#05060f] to-transparent z-10 pointer-events-none" />

          <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] space-x-12 cursor-pointer">
            {[...marqueeSkills, ...marqueeSkills].map((item, idx) => (
              <div
                key={`${item.name}-${idx}`}
                className="flex items-center gap-3 px-4 py-2 rounded-xl bg-white/5 border border-white/5 backdrop-blur-sm hover:border-[#7c3aed]/40 transition"
              >
                <img src={item.logo} alt={item.name} className="w-6 h-6 object-contain" />
                <span className="text-sm font-medium text-[#8b92a8] whitespace-nowrap">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
