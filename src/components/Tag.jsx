export const Tag = ({ children, className = "" }) => {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-ink-muted theme-surface ${className}`}
    >
      {children}
    </span>
  );
};
