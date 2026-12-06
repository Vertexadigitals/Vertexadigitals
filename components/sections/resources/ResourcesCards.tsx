"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import type { ResourcesHubContent } from "@/lib/resources-content";
import { revealUp, stagger } from "@/components/home/primitives";
import { Orb } from "@/components/home/shapes";

type ResourcesCardsProps = {
  cards: ResourcesHubContent["cards"];
};

export function ResourcesCards({ cards }: ResourcesCardsProps) {
  return (
    <section aria-labelledby="resources-cards-heading" className="relative px-6 pb-20">
      <h2 id="resources-cards-heading" className="sr-only">
        Resources
      </h2>
      <motion.ul
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={stagger}
        className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2"
      >
        {cards.map((card, i) => (
          <motion.li key={card.href} variants={revealUp}>
            <Link
              href={card.href}
              className="group relative isolate flex h-full min-h-80 flex-col justify-between overflow-hidden rounded-[2rem] border border-white/12 bg-white/3 p-8 transition-colors duration-500 hover:border-white/30 sm:p-10"
            >
              <Orb
                className={`absolute -right-20 -bottom-20 -z-10 size-64 transition-transform duration-700 group-hover:-translate-x-4 group-hover:-translate-y-4 ${i ? "opacity-50" : "opacity-80"}`}
              />
              <span className="text-xs tracking-[0.22em] text-neutral-500 uppercase">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-3xl font-light text-white">{card.title}</h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-400 sm:text-base">{card.description}</p>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-white">
                  <span className="border-b border-white/30 pb-0.5 transition-colors group-hover:border-white">
                    {card.linkLabel}
                  </span>
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}
