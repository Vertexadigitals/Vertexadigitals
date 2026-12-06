"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { siteConfig } from "@/lib/site-config";
import { revealUp, stagger } from "@/components/home/primitives";
import { CAPSULE_FILL, Orb, Stars } from "@/components/home/shapes";

const pill =
  "inline-flex items-center justify-center rounded-full border border-white/80 px-7 py-2.5 text-xs font-medium tracking-[0.18em] text-white uppercase transition-colors duration-300 hover:bg-white hover:text-black";

// Closing scene that echoes the hero: copy on the left, a cluster of
// planets and a capsule on the right.
export function FinalCTA() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="relative isolate mx-auto grid max-w-7xl items-center gap-10 overflow-hidden rounded-[2.5rem] border border-white/10 bg-linear-to-br from-white/4 to-transparent px-8 py-16 sm:px-14 sm:py-20 lg:grid-cols-2">
        <Stars count={18} seed={55} shooting />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="relative z-10"
        >
          <motion.p variants={revealUp} className="text-xs tracking-[0.25em] text-neutral-400 uppercase">
            Ready to Start?
          </motion.p>
          <motion.h2
            id="final-cta-heading"
            variants={revealUp}
            className="mt-5 text-4xl leading-[1.05] font-light tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Let&apos;s build something great together.
          </motion.h2>
          <motion.p variants={revealUp} className="mt-6 max-w-md text-sm leading-relaxed text-neutral-400 sm:text-base">
            Tell us about your project. Whether you have a clear scope or
            you&apos;re still exploring possibilities, we&apos;ll respond within
            24–48 hours with thoughtful next steps. No sales pressure — just a
            conversation about what&apos;s possible.
          </motion.p>
          <motion.div variants={revealUp} className="mt-9 flex flex-wrap gap-4">
            <Link href={siteConfig.cta.href} className={pill}>
              Start a Project
            </Link>
            <a href={`mailto:${siteConfig.contact.email}`} className={pill}>
              Email Us
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto aspect-square w-full max-w-md"
        >
          <div className="absolute inset-[15%] rounded-full bg-(--fig-glow) opacity-20 blur-[90px]" />
          <Orb className="absolute top-[18%] left-[22%] size-[52%] animate-float motion-reduce:animate-none" />
          <Orb className="absolute top-[8%] right-[6%] size-[16%] animate-float-delayed motion-reduce:animate-none" />
          <Orb className="absolute bottom-[10%] left-[8%] size-[11%] animate-float-delayed motion-reduce:animate-none" />
          <div
            className="absolute right-[4%] bottom-[14%] h-[46%] w-[15%] origin-bottom rotate-28 rounded-full shadow-[-20px_20px_50px_rgba(0,0,0,0.7)]"
            style={{ background: CAPSULE_FILL }}
          />
          <div className="absolute inset-0 animate-spin-slower rounded-full border border-dashed border-white/15 motion-reduce:animate-none" />
        </motion.div>
      </div>
    </section>
  );
}
