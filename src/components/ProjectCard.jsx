import { forwardRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Tag } from "./Tag";

export const ProjectCard = forwardRef(({ project, onOpen, index = 0 }, ref) => {
  const prefersReduced = useReducedMotion();

  const handleCardKeyDown = (e) => {
    if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      onOpen(project);
    }
  };

  return (
    <motion.article
      ref={ref}
      layout={!prefersReduced}
      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReduced ? undefined : { opacity: 0, y: 12 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2), ease: [0.22, 1, 0.36, 1] }}
      tabIndex={0}
      onKeyDown={handleCardKeyDown}
      aria-label={`${project.title} case study`}
      className="group flex flex-col justify-between rounded-[4px]"
    >
      <div>
        {/* Image plate (or typographic architectural plate when no screenshot yet) */}
        <button
          type="button"
          onClick={() => onOpen(project)}
          className="relative block w-full aspect-[16/10] overflow-hidden rounded-[4px] border border-line bg-paper-sunk mb-4 text-left cursor-pointer theme-surface"
        >
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} screenshot`}
              loading="lazy"
              decoding="async"
              width={1280}
              height={800}
              className="w-full h-full object-cover object-top transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full p-5 flex flex-col justify-between transition-colors duration-200 group-hover:bg-paper-raised">
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                <span>Case {project.index}</span>
                <span>{project.category}</span>
              </div>
              <div>
                <p className="font-serif text-[2rem] leading-[1.02] text-ink mb-1.5">
                  {project.title}
                </p>
                <p className="font-mono text-[11px] text-ink-muted truncate">
                  {project.tags.slice(0, 3).join(" · ")}
                </p>
              </div>
            </div>
          )}

          <span
            aria-hidden="true"
            className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-ink text-paper px-3 py-1 font-mono text-[11px] opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0"
          >
            View case study →
          </span>
        </button>

        {/* Meta row */}
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted mb-2">
          <span className="text-accent">{project.index}</span>
          <span className="mx-2">·</span>
          <span>{project.category}</span>
        </p>

        {/* Title */}
        <h3 className="mb-2">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="inline-flex items-baseline gap-1.5 font-serif font-normal text-[1.6rem] leading-[1.15] text-ink text-left cursor-pointer"
          >
            <span>{project.title}</span>
            <span
              aria-hidden="true"
              className="inline-block text-[1.1rem] text-ink-muted transition-transform duration-200 ease-out group-hover:translate-x-[3px] group-hover:-translate-y-[3px] group-hover:text-accent"
            >
              ↗
            </span>
          </button>
        </h3>

        {/* Summary */}
        <p className="font-sans text-[14px] text-ink-soft leading-relaxed line-clamp-2 mb-4">
          {project.summary}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.slice(0, 4).map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      </div>

      {/* Footer links */}
      <div className="flex items-center gap-3 pt-3 border-t border-line theme-surface font-mono text-[12px]">
        {project.live && (
          <>
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link text-ink hover:text-accent inline-flex items-center gap-1 min-h-[32px]"
            >
              <span>Live</span>
              <span aria-hidden="true">↗</span>
            </a>
            <span aria-hidden="true" className="h-3 w-px bg-line" />
          </>
        )}
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="editorial-link text-ink-muted hover:text-ink inline-flex items-center gap-1 min-h-[32px]"
        >
          <span>Code</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </motion.article>
  );
});

ProjectCard.displayName = "ProjectCard";
