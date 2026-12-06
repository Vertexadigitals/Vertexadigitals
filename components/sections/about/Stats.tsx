"use client";

import { motion } from "framer-motion";

import { founders } from "@/lib/about-content";
import { siteConfig } from "@/lib/site-config";
import { revealUp, stagger } from "@/components/home/primitives";

export function Stats() {
  const stats = [
    { value: `${founders.length}`, label: "Founders, no account managers" },
    { value: `${siteConfig.services.length}`, label: "Core service disciplines" },
    { value: "100%", label: "Founder-led engagements" },
  ];

  return (
    <section aria-labelledby="stats-heading" className="relative border-y border-white/10 px-6 py-16 sm:py-20">
      <h2 id="stats-heading" className="sr-only">
        Vertexa Marketing in numbers
      </h2>
      <motion.ul
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={stagger}
        className="mx-auto grid max-w-7xl grid-cols-1 gap-10 sm:grid-cols-3"
      >
        {stats.map((stat) => (
          <motion.li key={stat.label} variants={revealUp} className="text-center">
            <p className="text-7xl leading-none font-light text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.7)] sm:text-8xl">
              {stat.value}
            </p>
            <p className="mt-4 text-xs tracking-[0.22em] text-neutral-400 uppercase">{stat.label}</p>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}
