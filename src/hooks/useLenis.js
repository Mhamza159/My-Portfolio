import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const useLenis = () => {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    // Initialize Lenis for buttery-smooth scrolling
    const lenis = new Lenis({
      autoRaf: false,
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
      infinite: false,
    });

    window.__lenis = lenis;

    // Sync Lenis scroll with GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    // Sync animation frame with GSAP ticker
    const updateTicker = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);
};

/**
 * Universal smooth scroll helper to any section ID or coordinate
 * Seamlessly drives Lenis when available, falls back to native
 */
export const smoothScrollTo = (target) => {
  if (window.__lenis) {
    if (target === 0 || target === "top" || target === "hero" || target === "#hero") {
      window.__lenis.scrollTo(0, { duration: 1.2 });
      return;
    }
    const selector = typeof target === "string" && !target.startsWith("#") ? `#${target}` : target;
    window.__lenis.scrollTo(selector, { offset: -80, duration: 1.2 });
  } else {
    if (target === 0 || target === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const selector = typeof target === "string" && !target.startsWith("#") ? `#${target}` : target;
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }
};
