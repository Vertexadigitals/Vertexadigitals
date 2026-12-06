"use client";

import { motion } from "framer-motion";

import { founders } from "@/lib/about-content";
import { DarkSection } from "@/components/dark/kit";
import { revealUp, stagger } from "@/components/home/primitives";
import { SPHERE_FILL } from "@/components/home/shapes";

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

export function FoundersGrid() {
  return (
    <DarkSection id="founders-heading" eyebrow="Our Founders" heading="Meet the founders">
      <motion.ul
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={stagger}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        {founders.map((founder) => (
          <motion.li
            key={founder.name}
            variants={revealUp}
            className="group flex flex-col gap-6 rounded-[1.75rem] border border-white/10 bg-white/2 p-7 transition-colors duration-500 hover:border-white/30 hover:bg-white/4 sm:flex-row sm:p-8"
          >
            <span
              aria-hidden="true"
              className="flex size-20 shrink-0 items-center justify-center rounded-full text-lg font-light tracking-widest text-white shadow-[0_18px_40px_rgba(0,0,0,0.6)] transition-transform duration-500 group-hover:scale-105"
              style={{ background: SPHERE_FILL }}
            >
              {initials(founder.name)}
            </span>
            <div>
              <h3 className="text-2xl font-light text-white">{founder.name}</h3>
              <p className="mt-1 text-xs tracking-[0.18em] text-(--fig-mid) uppercase">{founder.role}</p>
              <p className="mt-4 text-sm leading-relaxed text-neutral-400">{founder.bio}</p>
            </div>
          </motion.li>
        ))}
      </motion.ul>
    </DarkSection>
  );
}
