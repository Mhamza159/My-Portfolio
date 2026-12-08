import { RevealText } from "./RevealText";

/**
 * Renders a title string with at most one emphasized word in italic accent serif.
 */
const renderTitleWithEmphasis = (title, emphasis) => {
  if (!emphasis) return title;
  const idx = title.indexOf(emphasis);
  if (idx === -1) return title;

  const before = title.slice(0, idx);
  const after = title.slice(idx + emphasis.length);

  return (
    <>
      {before}
      <em className="italic text-accent font-normal">{emphasis}</em>
      {after}
    </>
  );
};

export const SectionHeader = ({
  number,
  label,
  title,
  emphasis,
  subtitle,
  headingId,
}) => {
  return (
    <header className="mb-14 md:mb-16">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-6 border-b border-line theme-surface">
        <div>
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-ink-muted mb-3">
            ({number}) — {label}
          </p>
          <RevealText>
            <h2
              id={headingId}
              className="font-serif font-normal text-ink tracking-[-0.02em]"
              style={{
                fontSize: "clamp(2.25rem, 5vw, 4rem)",
                lineHeight: 1.05,
              }}
            >
              {renderTitleWithEmphasis(title, emphasis)}
            </h2>
          </RevealText>
        </div>

        {subtitle && (
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-ink-muted md:pb-1">
            {subtitle}
          </p>
        )}
      </div>
    </header>
  );
};
