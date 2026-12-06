"use client";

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

import { siteConfig } from "@/lib/site-config";
import { servicesContent } from "@/lib/services-content";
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

// Editorial list: one wide row per service — number, name, summary and
// highlight chips — with a planet that glows in behind the row on hover.
export function ServicesGrid() {
  return (
    <section aria-labelledby="services-grid-heading" className="relative px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>What We Do</Eyebrow>
            <h2
              id="services-grid-heading"
              className="mt-6 text-3xl leading-[1.08] font-light tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              Six services. One integrated approach.
            </h2>
          </div>
          <p className="text-xs tracking-[0.22em] text-neutral-500 uppercase">06 disciplines</p>
        </Reveal>

        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={stagger}
          className="mt-14 border-b border-white/10"
        >
          {siteConfig.services.map((service, i) => {
            const slug = service.href.replace("/services/", "");
            const content = servicesContent[slug];
            const Icon = serviceIcons[service.href] ?? Code2;
            return (
              <motion.li key={service.href} variants={revealUp}>
                <Link
                  href={service.href}
                  className="group relative isolate grid gap-6 overflow-hidden border-t border-white/10 px-2 py-10 transition-colors duration-500 hover:bg-white/3 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-10"
                >
                  <Orb className="absolute top-1/2 -right-24 -z-10 size-72 -translate-y-1/2 opacity-0 transition-all duration-700 group-hover:-right-10 group-hover:opacity-70" />

                  <div className="flex items-center gap-5 lg:col-span-4">
                    <span className="text-xs text-neutral-500 transition-colors group-hover:text-(--fig-mid)">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-white/20 transition-colors duration-500 group-hover:border-white group-hover:bg-white group-hover:text-black">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-2xl font-light text-white sm:text-3xl">{service.name}</h3>
                  </div>

                  <div className="lg:col-span-7">
                    <p className="text-sm leading-relaxed text-neutral-400 sm:text-base">{content.gridSummary}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {content.gridHighlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="rounded-full border border-white/12 px-3.5 py-1.5 text-xs text-neutral-300 transition-colors duration-500 group-hover:border-white/25"
                        >
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex lg:col-span-1 lg:justify-end">
                    <span className="flex size-12 items-center justify-center rounded-full border border-white/25 transition-all duration-500 group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-black">
                      <ArrowUpRight className="size-5" aria-hidden="true" />
                      <span className="sr-only">Explore {service.name}</span>
                    </span>
                  </div>
                </Link>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
