import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { personalData } from "../data/personal";
import { heroMarqueeStack } from "../data/skills";
import { smoothScrollTo } from "../hooks/useLenis";
import { LocalTime } from "../components/LocalTime";
import { Button } from "../components/Button";
import { Marquee } from "../components/Marquee";

export const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalData.taglines.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="pt-28 md:pt-36 pb-10 border-b border-line theme-surface"
    >
      <div className="editorial-container">
        {/* Top meta bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[12px] uppercase tracking-[0.08em] text-ink-muted mb-10 md:mb-14">
          <p>
            {personalData.roleLabel} · Based in {personalData.country} ·{" "}
            <LocalTime className="text-ink" />
          </p>
        </div>

        {/* Display Name */}
        <h1
          id="hero-heading"
          className="font-serif font-normal text-ink tracking-[-0.02em] mb-10 md:mb-14"
          style={{
            fontSize: "clamp(3.5rem, 10vw, 8.5rem)",
            lineHeight: 0.95,
          }}
        >
          <span className="block">{personalData.firstName}</span>
          <span className="block">
            {personalData.lastName}
            <span className="text-accent">*</span>
          </span>
        </h1>

        {/* 12-column editorial split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start pb-14 md:pb-16">
          {/* Left: Intro + Rotating role + CTAs */}
          <div className="lg:col-span-7">
            <p className="font-sans text-[18px] sm:text-[20px] leading-[1.6] text-ink-soft max-w-[52ch] mb-5">
              {personalData.heroIntro}
            </p>

            {/* Rotating role line */}
            <div className="font-sans text-base sm:text-lg text-ink-muted mb-8 flex flex-wrap items-baseline gap-x-2">
              <span>Currently working as a</span>
              <span className="relative inline-flex h-[1.5em] overflow-hidden align-bottom">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={personalData.taglines[roleIndex]}
                    initial={prefersReduced ? false : { y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={prefersReduced ? undefined : { y: -20, opacity: 0 }}
                    transition={{ duration: prefersReduced ? 0.01 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block font-serif italic text-[1.35em] leading-[1.15] text-accent whitespace-nowrap"
                  >
                    {personalData.taglines[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3">
              <Button
                variant="primary"
                arrow="right"
                onClick={() => smoothScrollTo("projects")}
              >
                View work
              </Button>
              <Button
                as="a"
                href={personalData.resumeUrl}
                download={personalData.resumeFilename}
                variant="secondary"
                arrow="down"
              >
                Download CV
              </Button>
            </div>
          </div>

          {/* Right: Bordered availability status card */}
          <aside className="lg:col-span-4 lg:col-start-9 bg-paper-raised border border-line rounded-[4px] p-5 theme-surface">
            <div className="flex items-center gap-2.5 pb-4 mb-4 border-b border-line">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-ok shrink-0"
              />
              <p className="font-sans text-sm font-medium text-ink">
                {personalData.availability.status}
              </p>
            </div>
            <dl className="space-y-2 font-mono text-[12px] text-ink-muted">
              <div className="flex items-baseline justify-between gap-3">
                <dt>Response time</dt>
                <dd className="text-ink-soft text-right">
                  {personalData.availability.responseTime}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <dt>Stack</dt>
                <dd className="text-ink-soft text-right">
                  {personalData.availability.stack}
                </dd>
              </div>
            </dl>
          </aside>
        </div>

        {/* Thin rule + Scroll indicator */}
        <div className="pt-5 border-t border-line flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => smoothScrollTo("about")}
            className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted hover:text-ink cursor-pointer min-h-[44px]"
          >
            <span className="relative w-px h-6 bg-line overflow-hidden">
              {!prefersReduced && (
                <motion.span
                  aria-hidden="true"
                  animate={{ y: ["-100%", "100%"] }}
                  transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                  className="absolute inset-x-0 top-0 h-1/2 bg-ink"
                />
              )}
            </span>
            <span>Scroll</span>
          </button>

          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
            Selected Works ↓
          </span>
        </div>
      </div>

      {/* Subtle bottom tech-stack marquee strip */}
      <div className="mt-6 border-t border-line pt-4">
        <Marquee
          items={heroMarqueeStack}
          renderItem={(tech, key) => (
            <span
              key={key}
              className="inline-flex items-center font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted"
            >
              <span className="px-4">{tech}</span>
              <span aria-hidden="true" className="text-line-strong">
                ✳
              </span>
            </span>
          )}
        />
      </div>
    </section>
  );
};
