import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { DarkSection } from "@/components/dark/kit";
import { getIndustryBySlug } from "@/lib/industries-content";
import { industryIcon } from "@/lib/industry-icons";

type LocationIndustriesProps = {
  h2: string;
  industries: string[];
};

export function LocationIndustries({ h2, industries }: LocationIndustriesProps) {
  return (
    <DarkSection id="location-industries-heading" eyebrow="Industries" heading={h2}>
      <ul className="flex flex-wrap gap-3">
        {industries.map((slug) => {
          const industry = getIndustryBySlug(slug);
          if (!industry) return null;
          const Icon = industryIcon(industry.icon);
          return (
            <li key={slug}>
              <Link
                href={`/industries/${industry.slug}`}
                className="group flex items-center gap-3 rounded-full border border-white/15 py-2.5 pr-5 pl-2.5 text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-black"
              >
                <span className="flex size-9 items-center justify-center rounded-full border border-white/20 transition-colors group-hover:border-black/20">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="text-base font-light">{industry.name}</span>
                <ArrowUpRight className="size-4 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ul>
    </DarkSection>
  );
}
