import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { journeyData } from "../data/experience";
import { SectionHeader } from "../components/SectionHeader";
import { Tag } from "../components/Tag";

gsap.registerPlugin(ScrollTrigger);

const FILTER_TABS = ["All", "Experience", "Education"];

const YEAR_RANGE_BY_FILTER = {
  All: "2018 — Now",
  Experience: "2025 — Now",
  Education: "2018 — 2023",
};

export const Journey = () => {
  const [filter, setFilter] = useState("All");
  const ledgerRef = useRef(null);
  const progressLineRef = useRef(null);

  const filteredJourney = useMemo(() => {
    if (filter === "All") return journeyData;
    return journeyData.filter((item) => item.type === filter);
  }, [filter]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !ledgerRef.current || !progressLineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ledgerRef.current,
            start: "top 75%",
            end: "bottom 75%",
            scrub: true,
          },
        }
      );
    }, ledgerRef);

    return () => ctx.revert();
  }, [filteredJourney.length]);

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="py-28 md:py-36 border-b border-line theme-surface"
    >
      <div className="editorial-container">
        <SectionHeader
          number="04"
          label="Journey"
          title="Where I've learned and worked."
          emphasis="worked."
          headingId="journey-heading"
        />

        {/* Filter text tabs */}
        <div className="flex flex-wrap items-center gap-6 mb-12">
          {FILTER_TABS.map((tab) => {
            const isActive = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`font-mono text-[13px] min-h-[44px] cursor-pointer transition-colors duration-150 ${
                  isActive
                    ? "text-ink underline underline-offset-8 decoration-1"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Two-column ledger with left GSAP scrubbed progress rule */}
        <div ref={ledgerRef} className="relative pl-6 sm:pl-8">
          {/* Base 1px line */}
          <div
            aria-hidden="true"
            className="absolute left-0 top-0 bottom-0 w-px bg-line"
          />
          {/* Scrubbed 1px ink fill */}
          <div
            ref={progressLineRef}
            aria-hidden="true"
            className="absolute left-0 top-0 bottom-0 w-px bg-ink origin-top will-change-transform"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left sticky year range */}
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted mb-2">
                Timeline
              </p>
              <p
                className="font-serif font-normal text-ink tracking-[-0.02em]"
                style={{ fontSize: "clamp(2.25rem, 4vw, 3.25rem)", lineHeight: 1.05 }}
              >
                {YEAR_RANGE_BY_FILTER[filter]}
              </p>
            </div>

            {/* Right stacked entries */}
            <div className="lg:col-span-8 divide-y divide-line border-t border-b border-line">
              {filteredJourney.map((item) => (
                <article key={item.id} className="py-8 first:pt-6 last:pb-6">
                  <div className="flex items-start gap-4 sm:gap-5">
                    {/* Small square logo / monogram box */}
                    <div className="w-11 h-11 rounded-[4px] border border-line bg-paper-raised shrink-0 flex items-center justify-center overflow-hidden theme-surface">
                      {item.logo ? (
                        <img
                          src={item.logo}
                          alt={item.organization}
                          loading="lazy"
                          decoding="async"
                          width={44}
                          height={44}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="font-mono text-[11px] font-medium text-ink">
                          {item.badgeText}
                        </span>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                        <h3 className="font-serif font-normal text-[1.5rem] leading-tight text-ink">
                          {item.title}
                        </h3>
                        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                          {item.type}
                        </span>
                      </div>

                      <p className="font-mono text-[12px] text-ink-muted mb-3">
                        {item.organization} · {item.location} · {item.period}
                      </p>

                      <p className="font-sans text-[15px] text-ink-soft leading-[1.7] max-w-[62ch] mb-4">
                        {item.description}
                      </p>

                      {item.skills && item.skills.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {item.skills.map((skill) => (
                            <Tag key={skill}>{skill}</Tag>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
