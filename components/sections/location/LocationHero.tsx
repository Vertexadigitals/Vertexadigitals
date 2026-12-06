"use client";

import { siteConfig } from "@/lib/site-config";
import { DarkHero } from "@/components/dark/kit";
import { GlobeFigure } from "@/components/dark/GlobeFigure";

type LocationHeroProps = {
  eyebrow: string;
  h1: string;
  subheadline: string;
  city: string;
};

export function LocationHero({ eyebrow, h1, subheadline, city }: LocationHeroProps) {
  return (
    <DarkHero
      id="location-hero-heading"
      eyebrow={eyebrow}
      title={h1}
      description={<p>{subheadline}</p>}
      actions={[
        { label: siteConfig.cta.label, href: siteConfig.cta.href },
        { label: "View All Locations", href: "/locations" },
      ]}
      visual={<GlobeFigure pins={[city]} focus={city} />}
    />
  );
}
