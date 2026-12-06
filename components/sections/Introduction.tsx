"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

import { Eyebrow, revealUp, stagger } from "@/components/home/primitives";
import { Orb, Orbit, Stars } from "@/components/home/shapes";

const heading = "Beyond the typical digital agency — your growth partner.";

const blocks = [
  {
    title: "Founder-Touched, Not Outsourced",
    description:
      "At Vertexa Marketing, every project is touched by our founders — not handed off to junior teams hiding behind status reports. Every decision is grounded in performance data, every deliverable built to compete on the global stage.",
  },
  {
    title: "Built for Ambitious Brands",
    description:
      "Our clients are ambitious SaaS founders, D2C brands, B2B companies, and high-growth startups across the US, UK, EU, and Australia — companies that came to us tired of agencies that promised growth and delivered excuses.",
  },
  {
    title: "No Outsourced Labor. No Middlemen.",
    description:
      "Whether it's a single high-impact engagement or a long-term growth partnership, we operate as an extension of your team. No surprises. Just senior-led execution, transparent communication, and measurable outcomes.",
  },
];

function ScrollWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const opacity = useTransform(progress, [start, start + 1 / total], [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {word}
    </motion.span>
  );
}

/** Planet with two tilted orbits, each carrying a small moon. */
function Planet() {
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-md perspective-[1200px]">
      <div className="absolute top-1/2 left-1/2 size-[55%] -translate-1/2 rounded-full bg-(--fig-glow) opacity-20 blur-[80px]" />
      <Orb className="absolute top-1/2 left-1/2 size-[46%] -translate-1/2" />

      <Orbit size="88%" tilt="-18deg" moon="size-[9%]" />
      <Orbit size="70%" tilt="24deg" moon="size-[7%]" slow />
    </div>
  );
}

const drawLine = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Introduction() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({
    target: headingRef,
    offset: ["start 0.85", "end 0.45"],
  });
  const words = heading.split(" ");

  return (
    <section
      aria-labelledby="intro-heading"
      className="relative isolate px-6 py-24 sm:py-32"
    >
      <Stars count={10} seed={21} />
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: -8 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <Planet />
        </motion.div>

        <div className="lg:col-span-7">
          <Eyebrow>Who We Are</Eyebrow>
          <h2
            ref={headingRef}
            id="intro-heading"
            className="mt-6 text-4xl leading-[1.1] font-light tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            {words.map((word, i) => (
              <span key={`${word}-${i}`}>
                {i > 0 && " "}
                <ScrollWord
                  word={word}
                  index={i}
                  total={words.length}
                  progress={scrollYProgress}
                />
              </span>
            ))}
          </h2>

          <motion.ol
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="mt-12"
          >
            {blocks.map((block, i) => (
              <motion.li key={block.title} variants={revealUp} className="relative py-7">
                <motion.span
                  aria-hidden="true"
                  variants={drawLine}
                  className="absolute inset-x-0 top-0 h-px origin-left bg-white/15"
                />
                <div className="flex gap-6">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/25 text-xs text-neutral-300">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="text-xl font-light text-white sm:text-2xl">{block.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-400">{block.description}</p>
                  </div>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
