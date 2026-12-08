export const ProjectIndexRow = ({
  project,
  onOpen,
  onHoverStart,
  onHoverMove,
  onHoverEnd,
}) => {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onOpen(project)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(project);
        }
      }}
      onMouseEnter={(e) => onHoverStart?.(project, e)}
      onMouseMove={(e) => onHoverMove?.(e)}
      onMouseLeave={() => onHoverEnd?.()}
      className="group grid grid-cols-12 items-center gap-4 py-4 px-3 -mx-3 border-b border-line hover:bg-paper-sunk transition-colors duration-150 cursor-pointer theme-surface"
    >
      <span className="col-span-2 md:col-span-1 font-mono text-[12px] text-accent">
        {project.index}
      </span>

      <span className="col-span-8 md:col-span-5 font-serif text-[1.5rem] md:text-[1.75rem] leading-tight text-ink">
        {project.title}
      </span>

      <span className="hidden md:block md:col-span-5 font-mono text-[12px] text-ink-muted truncate">
        {project.tags.slice(0, 3).join(" · ")}
      </span>

      <span
        aria-hidden="true"
        className="col-span-2 md:col-span-1 text-right font-mono text-sm text-ink-muted group-hover:text-ink transition-transform duration-200 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
      >
        ↗
      </span>
    </div>
  );
};
