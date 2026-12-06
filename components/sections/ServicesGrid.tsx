"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Palette,
  PenTool,
  Search,
  Smartphone,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";
import { Eyebrow, Reveal, revealUp, stagger } from "@/components/home/primitives";
import { Orb } from "@/components/home/shapes";

const serviceIcons: Record<string, LucideIcon> = {
  "/services/web-development": Code2,
  "/services/mobile-app-development": Smartphone,
  "/services/seo": Search,
  "/services/performance-marketing": TrendingUp,
  "/services/branding-design": Palette,
  "/services/content-social-media": PenTool,
};

// Desktop: six tall panels in a row; the active one (hover / keyboard
// focus) widens to reveal its details while the rest collapse to a
// vertical label. Mobile: a plain stack with every panel open.
export function ServicesGrid() {
  const [active, setActive] = useState(0);

  return (
    <section
      aria-labelledby="services-heading"
      className="relative px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow>What We Do</Eyebrow>
            <h2
              id="services-heading"
              className="mt-6 text-4xl leading-[1.05] font-light tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Services built to scale ambitious brands globally
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <p className="text-sm leading-relaxed text-neutral-400 sm:text-base">
              From the foundation of a high-performing website to the strategy
              behind a million-dollar ad campaign — we cover every pillar of
              digital growth under one roof. Six core services. One integrated
              team. Zero handoffs between agencies. As an international digital
              agency, we build every engagement to the same standard, whether
              you&apos;re a startup in Austin or an enterprise in London.
            </p>
          </Reveal>
        </div>

        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={stagger}
          className="mt-14 flex flex-col gap-3 lg:h-[34rem] lg:flex-row"
        >
          {siteConfig.services.map((service, i) => {
            const Icon = serviceIcons[service.href] ?? Code2;
            const isActive = active === i;
            return (
              <motion.li
                key={service.href}
                variants={revealUp}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={cn(
                  "group relative isolate overflow-hidden rounded-[2rem] border transition-[flex-grow,border-color,background-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:min-w-0",
                  isActive
                    ? "border-white/25 bg-white/4 lg:grow-[5]"
                    : "border-white/10 bg-transparent lg:grow"
                )}
                style={{ flexBasis: 0 }}
              >
                {/* Orange planet that rises into the open panel */}
                <Orb
                  className={cn(
                    "absolute -right-16 -bottom-16 -z-10 size-56 transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isActive ? "lg:translate-y-0 lg:opacity-100" : "lg:translate-y-24 lg:opacity-0"
                  )}
                />

                {/* Collapsed (desktop only): number + vertical title */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-0 hidden flex-col items-center justify-between py-8 transition-opacity duration-500 lg:flex",
                    isActive ? "pointer-events-none opacity-0" : "opacity-100"
                  )}
                >
                  <span className="text-xs text-neutral-500">0{i + 1}</span>
                  <span className="rotate-180 text-lg font-light whitespace-nowrap text-neutral-300 [writing-mode:vertical-rl]">
                    {service.name}
                  </span>
                </div>

                {/* Open panel content */}
                <div
                  className={cn(
                    "flex h-full flex-col p-7 sm:p-9 lg:w-[32rem] lg:max-w-full",
                    "transition-opacity duration-500",
                    isActive ? "lg:opacity-100 lg:delay-200" : "lg:pointer-events-none lg:opacity-0"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="flex size-12 items-center justify-center rounded-full border border-white/25">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs text-neutral-500">0{i + 1} / 06</span>
                  </div>
                  <h3 className="mt-8 text-3xl font-light text-white lg:mt-auto">
                    {service.name}
                  </h3>
                  <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-400">
                    {service.description}
                  </p>
                  <Link
                    href={service.href}
                    className="mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-white/80 px-6 py-2.5 text-xs font-medium tracking-[0.16em] text-white uppercase transition-colors duration-300 hover:bg-white hover:text-black"
                  >
                    <span className="sr-only">Learn more about </span>
                    <span aria-hidden="true">Explore</span>
                    <span className="sr-only">{service.name}</span>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
