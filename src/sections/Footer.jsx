import { personalData } from "../data/personal";
import { smoothScrollTo } from "../hooks/useLenis";
import { LocalTime } from "../components/LocalTime";

export const Footer = () => {
  return (
    <footer className="border-t border-line pt-12 overflow-hidden theme-surface">
      <div className="editorial-container">
        {/* Bottom metadata bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-4 pb-8 border-b border-line font-mono text-[12px] text-ink-muted">
          <p>
            © {personalData.copyrightYear} {personalData.name} — Built with React &amp; care
          </p>

          <div className="flex items-center md:justify-center gap-4">
            <a
              href={personalData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link hover:text-ink"
            >
              GitHub
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={personalData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link hover:text-ink"
            >
              LinkedIn
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={`mailto:${personalData.email}`}
              className="editorial-link hover:text-ink"
            >
              Email
            </a>
          </div>

          <div className="flex items-center md:justify-end gap-4">
            <span>
              {personalData.location} — <LocalTime />
            </span>
            <button
              type="button"
              onClick={() => smoothScrollTo(0)}
              className="editorial-link text-ink hover:text-accent cursor-pointer min-h-[32px]"
            >
              Back to top ↑
            </button>
          </div>
        </div>

        {/* Full-width serif display wordmark, subtly cropped at bottom edge */}
        <div className="pt-8 -mb-4 sm:-mb-7 select-none overflow-hidden" aria-hidden="true">
          <p
            className="font-serif font-normal text-ink tracking-[-0.03em] whitespace-nowrap text-center leading-[0.82]"
            style={{ fontSize: "clamp(3.25rem, 15.2vw, 12.25rem)" }}
          >
            {personalData.name}
          </p>
        </div>
      </div>
    </footer>
  );
};
