import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { setScrollLocked } from "../hooks/useLenis";
import { Button } from "./Button";

export const CaseStudyDrawer = ({
  project,
  totalCount,
  onClose,
  onPrev,
  onNext,
}) => {
  const drawerRef = useRef(null);
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!project) return;

    previousFocusRef.current = document.activeElement;
    setScrollLocked(true);

    const timer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 50);

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
      setScrollLocked(false);
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus();
      }
    };
  }, [project, onClose]);

  const paddedTotal = String(totalCount).padStart(2, "0");

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0.01 : 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#161513]/35"
          />

          {/* Slide-over drawer panel */}
          <motion.aside
            ref={drawerRef}
            data-lenis-prevent
            initial={prefersReduced ? { opacity: 0 } : { x: "100%" }}
            animate={prefersReduced ? { opacity: 1 } : { x: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: prefersReduced ? 0.01 : 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 h-full overflow-y-auto bg-paper-raised border-l border-line text-ink shadow-[-16px_0_48px_rgba(22,21,19,0.12)] theme-surface"
            style={{ width: "min(720px, 100vw)" }}
          >
            <div className="p-6 sm:p-10 flex flex-col min-h-full">
              {/* Top Meta & Close */}
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-line">
                <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-ink-muted">
                  <span className="text-accent">{project.index}</span> / {paddedTotal}
                  <span className="mx-2">·</span>
                  <span>{project.category}</span>
                </p>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  className="font-mono text-[12px] uppercase tracking-[0.08em] text-ink-muted hover:text-ink min-h-[44px] px-2 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Close</span>
                  <span aria-hidden="true">✕</span>
                </button>
              </div>

              {/* Title & Summary */}
              <div className="pt-8 pb-6">
                <h2
                  id="drawer-project-title"
                  className="font-serif font-normal text-ink tracking-[-0.02em] mb-3"
                  style={{ fontSize: "clamp(2.25rem, 4vw, 3rem)", lineHeight: 1.05 }}
                >
                  {project.title}
                </h2>
                <p className="font-sans text-base sm:text-lg text-ink-soft leading-relaxed max-w-[62ch]">
                  {project.summary}
                </p>
              </div>

              {/* Screenshot */}
              {project.image && (
                <div className="mb-8">
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-line bg-paper-sunk">
                    <img
                      src={project.image}
                      alt={`${project.title} interface preview`}
                      width={1280}
                      height={800}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  {project.gallery && project.gallery.length > 0 && (
                    <div className="mt-3 flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2">
                      {project.gallery.map((src, i) => (
                        <div
                          key={src}
                          className="snap-start shrink-0 w-64 aspect-[16/10] rounded-[4px] border border-line bg-paper-sunk overflow-hidden"
                        >
                          <img
                            src={src}
                            alt={`${project.title} detail ${i + 1}`}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* 2-Column Facts Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 border-y border-line divide-y sm:divide-y-0 sm:divide-x divide-line mb-8">
                <div className="py-4 sm:pr-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted mb-1">
                    Role
                  </p>
                  <p className="font-sans text-sm text-ink">{project.role}</p>
                </div>
                <div className="py-4 sm:pl-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted mb-1">
                    Stack
                  </p>
                  <p className="font-sans text-sm text-ink">{project.tags.join(", ")}</p>
                </div>
              </div>

              {/* Editorial Case Study Narrative */}
              <div className="space-y-7 mb-10 max-w-[62ch]">
                <div>
                  <h3 className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-ink-muted mb-2">
                    Overview
                  </h3>
                  <p className="font-sans text-[15px] text-ink-soft leading-[1.7]">
                    {project.description}
                  </p>
                </div>

                <div>
                  <h3 className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-ink-muted mb-2">
                    The problem
                  </h3>
                  <p className="font-sans text-[15px] text-ink-soft leading-[1.7]">
                    {project.problem}
                  </p>
                </div>

                <div>
                  <h3 className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-ink-muted mb-2">
                    What I built
                  </h3>
                  <ul className="space-y-2 font-sans text-[15px] text-ink-soft leading-[1.7]">
                    {project.built.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span aria-hidden="true" className="text-ink-muted shrink-0">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-ink-muted mb-2">
                    What I learned
                  </h3>
                  <p className="font-sans text-[15px] text-ink-soft leading-[1.7]">
                    {project.learned}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pb-8">
                {project.live && (
                  <Button
                    as="a"
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    arrow="upRight"
                  >
                    Visit live site
                  </Button>
                )}
                <Button
                  as="a"
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant={project.live ? "secondary" : "primary"}
                  arrow="upRight"
                >
                  View source
                </Button>
              </div>

              {/* Bottom Previous / Next Navigation */}
              <div className="mt-auto pt-5 border-t border-line flex items-center justify-between gap-4 font-mono text-[12px]">
                <button
                  type="button"
                  onClick={onPrev}
                  className="text-ink-muted hover:text-ink min-h-[44px] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <span aria-hidden="true">←</span>
                  <span>Previous project</span>
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  className="text-ink-muted hover:text-ink min-h-[44px] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <span>Next project</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
