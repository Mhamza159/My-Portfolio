import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Layers, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projectsData } from "../data/projects";

export const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const categories = ["All", "React", "JavaScript"];

  const filteredProjects =
    activeFilter === "All"
      ? projectsData
      : projectsData.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="relative py-28 px-6 z-10 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col items-center mb-16 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f97316]/10 border border-[#f97316]/20 text-[#f97316] text-xs font-mono uppercase tracking-wider mb-3">
          <Layers size={14} />
          <span>Selected Work</span>
        </div>
        <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white mb-4">
          Featured <span className="text-gradient">Projects</span>
        </h2>
        <p className="max-w-xl text-base text-[#8b92a8]">
          Showcasing real-world web applications built with React, modern state management, and external API integrations.
        </p>

        {/* Filter Pills */}
        <div className="flex gap-2 mt-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition ${
                activeFilter === cat
                  ? "bg-[#7c3aed] text-white shadow-[0_0_15px_rgba(124,58,237,0.4)]"
                  : "bg-white/5 border border-white/10 text-[#8b92a8] hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            whileHover={{ y: -6 }}
            className="glass-panel group rounded-3xl overflow-hidden border border-white/10 hover:border-[#7c3aed]/40 hover:shadow-[0_20px_40px_-15px_rgba(124,58,237,0.3)] transition flex flex-col justify-between"
          >
            {/* Project Image Banner */}
            <div
              onClick={() => setSelectedProject(project)}
              className="relative h-52 w-full overflow-hidden bg-black/40 cursor-pointer"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d1023] via-transparent to-transparent opacity-80" />
            </div>

            {/* Project Content */}
            <div className="p-6 flex flex-col flex-1 justify-between">
              <div>
                <h3
                  onClick={() => setSelectedProject(project)}
                  className="font-display text-xl font-bold text-white group-hover:text-[#06b6d4] transition cursor-pointer mb-2"
                >
                  {project.title}
                </h3>
                <p className="text-sm text-[#8b92a8] line-clamp-3 leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-white/5 text-[#8b92a8] border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-3 border-t border-white/5">
                <a
                  href={project.webapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#7c3aed] to-[#06b6d4] hover:opacity-90 transition shadow-[0_0_15px_rgba(124,58,237,0.3)]"
                >
                  <ExternalLink size={14} />
                  <span>Live Demo</span>
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} Source Code`}
                  className="p-2 rounded-xl bg-white/5 border border-white/10 text-[#8b92a8] hover:text-white hover:bg-white/10 transition"
                >
                  <FaGithub size={16} />
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel max-w-2xl w-full rounded-3xl overflow-hidden border border-white/20 p-6 md:p-8"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-display text-2xl font-bold text-white">
                  {selectedProject.title}
                </h3>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1 rounded-full text-[#8b92a8] hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="h-64 rounded-2xl overflow-hidden mb-6 bg-black/50">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <p className="text-sm text-[#8b92a8] leading-relaxed mb-6">
                {selectedProject.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {selectedProject.tags.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full text-xs font-mono bg-white/5 text-[#06b6d4] border border-[#06b6d4]/20"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <a
                  href={selectedProject.webapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#7c3aed] to-[#06b6d4] hover:opacity-90 transition"
                >
                  <ExternalLink size={16} />
                  <span>Launch Live Demo</span>
                </a>
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white bg-white/5 border border-white/10 hover:bg-white/10 transition"
                >
                  <FaGithub size={16} />
                  <span>Repository</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
