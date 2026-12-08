import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { personalData } from "../data/personal";
import { smoothScrollTo, setScrollLocked } from "../hooks/useLenis";
import { useActiveSection } from "../hooks/useActiveSection";
import { ThemeToggle } from "../components/ThemeToggle";
import { Button } from "../components/Button";

const NAV_ITEMS = [
  { id: "projects", label: "Work", num: "01" },
  { id: "about", label: "About", num: "02" },
  { id: "skills", label: "Skills", num: "03" },
  { id: "journey", label: "Journey", num: "04" },
  { id: "contact", label: "Contact", num: "05" },
];

const SECTION_IDS = ["hero", ...NAV_ITEMS.map((item) => item.id)];

export const Navbar = ({ theme, onToggleTheme }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const lastScrollYRef = useRef(0);
  const mobileMenuOpenRef = useRef(false);
  const prefersReduced = useReducedMotion();

  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    mobileMenuOpenRef.current = mobileMenuOpen;
    setScrollLocked(mobileMenuOpen);
    return () => setScrollLocked(false);
  }, [mobileMenuOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    let rafId = null;

    const updateNav = () => {
      rafId = null;
      const y = window.scrollY;
      const past24 = y > 24;
      setHasScrolled((prev) => (prev === past24 ? prev : past24));

      const shouldHide =
        y > 120 && y > lastScrollYRef.current && !mobileMenuOpenRef.current;
      setIsVisible((prev) => (prev === !shouldHide ? prev : !shouldHide));

      lastScrollYRef.current = y;
    };

    const onScroll = () => {
      if (rafId === null) rafId = requestAnimationFrame(updateNav);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
    smoothScrollTo(id);
  };

  return (
    <>
      <header
        style={{
          backgroundColor: "color-mix(in srgb, var(--paper) 92%, transparent)",
          transform: isVisible ? "translateY(0)" : "translateY(-100%)",
        }}
        className={`fixed top-0 left-0 right-0 z-40 h-16 transition-transform duration-300 ease-out theme-surface ${
          hasScrolled ? "border-b border-line" : "border-b border-transparent"
        }`}
      >
        <div className="editorial-container h-full flex items-center justify-between gap-4">
          {/* Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick("hero")}
            className="font-serif text-[22px] leading-none text-ink tracking-[-0.01em] min-h-[44px] flex items-center cursor-pointer"
          >
            {personalData.name}
          </button>

          {/* Center desktop links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-2 min-h-[44px] font-sans text-[14px] transition-colors duration-200 cursor-pointer ${
                    isActive ? "text-ink" : "text-ink-muted hover:text-ink"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="navUnderline"
                      transition={{ duration: prefersReduced ? 0.01 : 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute left-0 right-0 bottom-2 h-px bg-ink"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <Button
              variant="secondary"
              arrow="right"
              onClick={() => handleNavClick("contact")}
              className="px-4 py-1.5 text-[13px]"
            >
              Let&apos;s talk
            </Button>
          </div>

          {/* Mobile controls */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              className="font-mono text-[12px] uppercase tracking-[0.08em] text-ink min-h-[44px] px-2 cursor-pointer"
            >
              {mobileMenuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0.01 : 0.25 }}
            className="fixed inset-0 z-30 bg-paper text-ink pt-24 pb-10 px-6 flex flex-col justify-between md:hidden overflow-y-auto theme-surface"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-line border-y border-line">
              {NAV_ITEMS.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: prefersReduced ? 0.01 : 0.4,
                    delay: prefersReduced ? 0 : idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={() => handleNavClick(item.id)}
                  className="py-4 flex items-baseline justify-between text-left cursor-pointer"
                >
                  <span className="font-serif text-4xl text-ink">{item.label}</span>
                  <span className="font-mono text-[12px] text-ink-muted">{item.num}</span>
                </motion.button>
              ))}
            </nav>

            <div className="pt-8 space-y-4">
              <a
                href={`mailto:${personalData.email}`}
                className="block font-serif text-2xl text-ink editorial-link w-fit"
              >
                {personalData.email}
              </a>
              <div className="flex items-center gap-6 font-mono text-[12px] uppercase tracking-[0.08em] text-ink-muted">
                <a
                  href={personalData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link hover:text-ink py-2"
                >
                  GitHub ↗
                </a>
                <a
                  href={personalData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link hover:text-ink py-2"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
