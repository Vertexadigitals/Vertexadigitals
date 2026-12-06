"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { getLocationsByRegion } from "@/lib/locations-content";
import { DarkSection } from "@/components/dark/kit";
import { revealUp, stagger } from "@/components/home/primitives";

const regions: { short: "US" | "UK" | "EU" | "AU"; label: string }[] = [
  { short: "US", label: "United States" },
  { short: "UK", label: "United Kingdom" },
  { short: "EU", label: "European Union" },
  { short: "AU", label: "Australia" },
];

export function LocationsGrid() {
  return (
    <DarkSection id="locations-grid-heading" eyebrow="13 Cities" heading="Locations We Serve">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={stagger}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {regions.map((region) => {
          const cities = getLocationsByRegion(region.short);
          return (
            <motion.div
              key={region.short}
              variants={revealUp}
              className="rounded-[1.75rem] border border-white/10 bg-white/2 p-6"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-light text-white">{region.label}</h3>
                <span className="rounded-full border border-white/20 px-2.5 py-1 text-[10px] tracking-wider text-neutral-300">
                  {region.short}
                </span>
              </div>
              <ul className="mt-6 flex flex-col gap-1">
                {cities.map((city) => (
                  <li key={city.slug}>
                    <Link
                      href={`/locations/${city.slug}`}
                      className="group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-neutral-300 transition-colors hover:bg-white hover:text-black"
                    >
                      Serving {city.city}
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </motion.div>
    </DarkSection>
  );
}
