import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, Calendar, GraduationCap } from "lucide-react";
import { journeyData } from "../data/experience";

export const Journey = () => {
  const [filter, setFilter] = useState("All");

  const filterTabs = ["All", "Experience", "Education"];

  const filteredJourney = useMemo(() => {
    if (filter === "All") return journeyData;
    return journeyData.filter((item) => item.type === filter);
  }, [filter]);

  return (
    <section id="journey" className="relative py-28 px-6 z-10 max-w-5xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col items-center mb-16 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7c3aed]/10 border border-[#7c3aed]/20 text-[#7c3aed] text-xs font-mono uppercase tracking-wider mb-3">
          <Briefcase size={14} />
          <span>Milestones</span>
        </div>
        <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white mb-4">
          Experience & <span className="text-gradient">Journey</span>
        </h2>
        <p className="max-w-xl text-base text-[#8b92a8]">
          My full stack development career progression, real-world engineering roles, and academic foundations.
        </p>

        {/* Milestone Filter Tabs */}
        <div className="flex gap-2 mt-8">
          {filterTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition ${
                filter === tab
                  ? "bg-[#7c3aed] text-white shadow-[0_0_15px_rgba(124,58,237,0.4)]"
                  : "bg-white/5 border border-white/10 text-[#8b92a8] hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline Container */}
      <div className="relative">
        {/* Center Vertical Progress Line */}
        <div className="absolute left-6 md:left-1/2 -translate-x-1/2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-[#7c3aed] via-[#06b6d4] to-transparent opacity-40" />

        <div className="space-y-14">
          <AnimatePresence>
            {filteredJourney.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Icon Node */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[#05060f] border-2 border-[#7c3aed] p-1.5 flex items-center justify-center shadow-[0_0_20px_rgba(124,58,237,0.5)] z-20">
                    {item.logo ? (
                      <img
                        src={item.logo}
                        alt={item.organization}
                        className="w-full h-full object-cover rounded-full"
                      />
                    ) : (
                      <div className="w-full h-full rounded-full bg-gradient-to-tr from-[#7c3aed] to-[#06b6d4] flex items-center justify-center font-display font-bold text-xs text-white">
                        {item.badgeText || "MERN"}
                      </div>
                    )}
                  </div>

                  {/* Content Card */}
                  <div
                    className={`ml-16 md:ml-0 md:w-1/2 ${
                      isEven ? "md:pl-12" : "md:pr-12"
                    }`}
                  >
                    <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 hover:border-[#7c3aed]/40 transition group">
                      <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#06b6d4] bg-[#06b6d4]/10 px-2.5 py-1 rounded-md">
                          {item.type === "Experience" ? (
                            <Briefcase size={12} />
                          ) : (
                            <GraduationCap size={12} />
                          )}
                          {item.type}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-[#8b92a8]">
                          <Calendar size={12} />
                          {item.period}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-bold text-white mb-1 group-hover:text-[#06b6d4] transition">
                        {item.title}
                      </h3>
                      <h4 className="text-sm font-medium text-[#7c3aed] mb-4">
                        {item.organization}
                      </h4>

                      <p className="text-sm text-[#8b92a8] leading-relaxed mb-6">
                        {item.description}
                      </p>

                      {item.skills && (
                        <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
                          {item.skills.map((s) => (
                            <span
                              key={s}
                              className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-[#8b92a8]"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
