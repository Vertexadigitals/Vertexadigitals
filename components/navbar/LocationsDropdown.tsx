"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { getLocationsByRegion } from "@/lib/locations-content";
import { menuFocus, menuFooterLink } from "@/components/navbar/menu-styles";

type LocationsDropdownProps = {
  onNavigate: () => void;
};

const regions: { short: "US" | "UK" | "EU" | "AU"; label: string }[] = [
  { short: "US", label: "United States" },
  { short: "UK", label: "United Kingdom" },
  { short: "EU", label: "Europe" },
  { short: "AU", label: "Australia" },
];

export function LocationsDropdown({ onNavigate }: LocationsDropdownProps) {
  return (
    <div className="w-160 p-1">
      <div className="grid grid-cols-4 gap-2">
        {regions.map((region) => {
          const cities = getLocationsByRegion(region.short);
          return (
            <div key={region.short} className="rounded-2xl bg-neutral-50 p-3 dark:bg-white/4">
              <p className="mb-2 flex items-center gap-2 px-2 text-xs font-medium text-neutral-500">
                <span className="rounded-md border border-neutral-300 px-1.5 py-0.5 text-[10px] font-semibold tracking-wider text-neutral-700 dark:border-white/15 dark:text-neutral-300">
                  {region.short}
                </span>
                {region.label}
              </p>
              <ul className="flex flex-col">
                {cities.map((city) => (
                  <li key={city.slug}>
                    <Link
                      href={`/locations/${city.slug}`}
                      role="menuitem"
                      onClick={onNavigate}
                      className={cn(
                        "group flex items-center justify-between rounded-lg px-2 py-1.5 text-sm text-neutral-700 transition-colors duration-200 hover:bg-white hover:text-black dark:text-neutral-300 dark:hover:bg-white/8 dark:hover:text-white",
                        menuFocus
                      )}
                    >
                      {city.city}
                      <span
                        aria-hidden="true"
                        className="size-1 rounded-full bg-current opacity-0 transition-opacity group-hover:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="mt-2 flex justify-end border-t border-neutral-200 pt-2 dark:border-white/10">
        <Link href="/locations" role="menuitem" onClick={onNavigate} className={menuFooterLink}>
          View all locations
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
