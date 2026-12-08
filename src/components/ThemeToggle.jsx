export const ThemeToggle = ({ theme, onToggle, className = "" }) => {
  const isInk = theme === "ink";

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${isInk ? "Paper" : "Ink"} theme`}
      aria-pressed={isInk}
      className={`inline-flex items-center gap-1.5 font-mono text-[12px] min-h-[44px] px-2 text-ink-muted hover:text-ink transition-colors duration-200 ${className}`}
    >
      <span className={!isInk ? "text-ink underline underline-offset-4" : ""}>Paper</span>
      <span aria-hidden="true">/</span>
      <span className={isInk ? "text-ink underline underline-offset-4" : ""}>Ink</span>
    </button>
  );
};
