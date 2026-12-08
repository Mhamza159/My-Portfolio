import { motion, useReducedMotion } from "framer-motion";
import { personalData } from "../data/personal";
import { SectionHeader } from "../components/SectionHeader";
import { Button } from "../components/Button";
import { RevealText } from "../components/RevealText";

export const About = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-28 md:py-36 border-b border-line theme-surface"
    >
      <div className="editorial-container">
        <SectionHeader
          number="01"
          label="About"
          title="Engineer by training, builder by habit."
          emphasis="habit."
          headingId="about-heading"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Portrait */}
          <figure className="lg:col-span-5">
            <motion.div
              initial={
                prefersReduced
                  ? false
                  : { clipPath: "inset(100% 0 0 0)" }
              }
              whileInView={{ clipPath: "inset(0% 0 0 0)" }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: prefersReduced ? 0.01 : 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="aspect-[4/5] w-full overflow-hidden rounded-[4px] border border-line bg-paper-sunk group"
            >
              <img
                src={personalData.profileImage}
                alt={`${personalData.name} portrait`}
                loading="lazy"
                decoding="async"
                width={800}
                height={1000}
                className="w-full h-full object-cover object-top [filter:sepia(0.15)_contrast(1.02)] group-hover:[filter:none] transition-[filter] duration-500"
              />
            </motion.div>
            <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              {personalData.profileCaption}
            </figcaption>
          </figure>

          {/* Right: Bio + Facts + Principles */}
          <div className="lg:col-span-7">
            <div className="space-y-5 max-w-[62ch] mb-10">
              {personalData.bioParagraphs.map((para, idx) => (
                <RevealText key={idx} delay={idx * 0.06}>
                  <p className="font-sans text-base leading-[1.7] text-ink-soft">
                    {para}
                  </p>
                </RevealText>
              ))}
            </div>

            {/* Facts ledger */}
            <dl className="border-t border-line mb-10">
              {personalData.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="py-3.5 border-b border-line flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
                >
                  <dt className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-ink-muted">
                    {fact.label}
                  </dt>
                  <dd className="font-sans text-[15px] text-ink sm:text-right">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Two numbered principle blocks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 border-y border-line divide-y sm:divide-y-0 sm:divide-x divide-line mb-10">
              {personalData.principles.map((item, idx) => (
                <div
                  key={item.number}
                  className={`py-6 ${idx === 0 ? "sm:pr-6" : "sm:pl-6"}`}
                >
                  <p className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-accent mb-2">
                    {item.number}
                  </p>
                  <h3 className="font-serif text-2xl font-normal text-ink mb-2">
                    {item.title}
                  </h3>
                  <p className="font-sans text-sm leading-[1.65] text-ink-soft">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <Button
              as="a"
              href={personalData.resumeUrl}
              download={personalData.resumeFilename}
              variant="secondary"
              arrow="down"
            >
              Download full CV
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
