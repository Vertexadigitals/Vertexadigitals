"use client";

import { motion } from "framer-motion";

import { DarkSection } from "@/components/dark/kit";
import { revealUp, stagger } from "@/components/home/primitives";

const supportingPoints = [
  "Every engagement is founder-led, regardless of which of the six services you're working with. It's why our estimates hold up, and why the people who scope your project are the same people accountable for its results.",
  "We hold ourselves to the same standards as the agencies our clients' competitors are paying premium rates for in New York, London, and Sydney — because that's the bar our clients actually compete against.",
  "That consistency — in standards, in accountability, in communication — is what \"integrated\" actually means in practice. Not a shared logo across six disconnected teams, but one team applying the same bar to every discipline.",
];

export function ServicesProcess() {
  return (
    <DarkSection
      id="services-approach-heading"
      eyebrow="How We Work"
      heading="Our Approach Across All Services"
      intro={
        <p>
          Every service we offer is judged by the same standard: does it move a
          number that matters to your business. A beautifully designed website
          that doesn&apos;t convert, or an ad campaign that burns budget without
          tracking ROAS, isn&apos;t success by our definition, no matter how
          polished it looks.
        </p>
      }
    >
      <motion.ul
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={stagger}
        className="grid gap-4 lg:grid-cols-3"
      >
        {supportingPoints.map((point, i) => (
          <motion.li
            key={i}
            variants={revealUp}
            className="group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/2 p-8 transition-colors duration-500 hover:border-white/30"
          >
            <span className="text-7xl leading-none font-light text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.35)] transition-colors duration-500 group-hover:[-webkit-text-stroke:1px_var(--fig-mid)]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <p className="mt-8 text-sm leading-relaxed text-neutral-400">{point}</p>
          </motion.li>
        ))}
      </motion.ul>
    </DarkSection>
  );
}
