"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

import { Eyebrow } from "@/components/home/primitives";
import { CAPSULE_FILL, Orb, Stars } from "@/components/home/shapes";

type Step = {
  number: string;
  title: string;
  description: string;
};

const steps: Step[] = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We start by understanding your business deeply — your goals, customers, competition, technical constraints, and what success looks like. We ask the hard questions other agencies skip and document everything that matters.",
  },
  {
    number: "02",
    title: "Strategy",
    description:
      "We translate insights into a clear, actionable plan: scope, timeline, key milestones, success metrics, and risk areas. You see the entire roadmap before we touch a single line of code or design.",
  },
  {
    number: "03",
    title: "Execution",
    description:
      "Our team builds, designs, optimizes, and iterates with founder-level attention. Weekly demos, transparent project boards, and direct Slack/Loom access mean you always know exactly where things stand.",
  },
  {
    number: "04",
    title: "Growth",
    description:
      "Launch is the start, not the finish. We track every metric, identify what's working, double down on wins, and continuously optimize — turning your initial investment into long-term competitive advantage.",
  },
];

// Capsules per card, growing step by step: 1 → 4.
function GrowthBars({ count }: { count: number }) {
  return (
    <div aria-hidden="true" className="flex h-28 items-end gap-3">
      {Array.from({ length: 4 }, (_, i) => (
        <span
          key={i}
          className="w-7 rounded-full transition-opacity"
          style={{
            height: `${30 + i * 22}%`,
            background: i < count ? CAPSULE_FILL : "rgba(255,255,255,0.08)",
          }}
        />
      ))}
    </div>
  );
}

// Desktop: the section pins for a few screens while vertical scroll
// slides the step cards sideways. Mobile: a plain vertical stack.
export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    function measure() {
      const track = trackRef.current;
      if (!track || !desktop.matches) return setDistance(0);
      setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    }
    measure();
    window.addEventListener("resize", measure);
    desktop.addEventListener("change", measure);
    return () => {
      window.removeEventListener("resize", measure);
      desktop.removeEventListener("change", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });
  const x = useTransform(smooth, (p) => -p * distance);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="process-heading"
      className="relative isolate lg:h-[320vh]"
    >
      <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:overflow-hidden">
        <Stars count={16} seed={44} />

        <motion.div
          ref={trackRef}
          style={{ x }}
          className="flex flex-col gap-5 px-6 py-24 lg:w-max lg:flex-row lg:items-stretch lg:gap-6 lg:px-[8vw] lg:py-0"
        >
          {/* Intro panel */}
          <div className="flex flex-col justify-center lg:w-[34rem] lg:pr-10">
            <Eyebrow>How We Work</Eyebrow>
            <h2
              id="process-heading"
              className="mt-6 text-4xl leading-[1.05] font-light tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              A clear process. No guesswork.
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-neutral-400 sm:text-base">
              Great work doesn&apos;t happen by accident. We follow a tested
              four-stage process that turns ambitious goals into shipped results
              — built around clarity, collaboration, and measurable outcomes.
              It&apos;s the same operating rhythm we use for every client, from
              a single landing page to a multi-market growth program.
            </p>
            <p aria-hidden="true" className="mt-10 hidden items-center gap-3 text-xs tracking-[0.3em] text-neutral-500 uppercase lg:flex">
              Keep scrolling <span className="inline-block h-px w-16 bg-white/30" />
            </p>
          </div>

          {steps.map((step, i) => (
            <motion.article
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="group relative isolate flex flex-col justify-between overflow-hidden rounded-[2rem] border border-white/12 bg-white/2 p-8 transition-colors duration-500 hover:border-white/30 sm:p-10 lg:h-[58vh] lg:max-h-[34rem] lg:w-[30rem]"
            >
              {i === steps.length - 1 && (
                <Orb className="absolute -top-20 -right-20 -z-10 size-64 opacity-90" />
              )}
              <div className="flex items-start justify-between">
                <span className="text-8xl leading-none font-light text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.5)] sm:text-9xl">
                  {step.number}
                </span>
                <GrowthBars count={i + 1} />
              </div>
              <div className="mt-10">
                <h3 className="text-3xl font-light text-white">{step.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400">{step.description}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Scroll progress (desktop) */}
        <div aria-hidden="true" className="absolute inset-x-[8vw] bottom-10 hidden h-px bg-white/10 lg:block">
          <motion.div className="h-full origin-left bg-white" style={{ scaleX: smooth }} />
        </div>
      </div>
    </section>
  );
}
