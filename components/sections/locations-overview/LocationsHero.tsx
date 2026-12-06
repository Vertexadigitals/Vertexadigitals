"use client";

import { siteConfig } from "@/lib/site-config";
import { DarkHero } from "@/components/dark/kit";
import { GlobeFigure } from "@/components/dark/GlobeFigure";

export function LocationsHero() {
  return (
    <DarkHero
      id="locations-hero-heading"
      eyebrow="Locations"
      title="Serving Brands Across the US, UK, EU, and Australia"
      description={
        <p>
          We&apos;re a remote agency based in Udaipur, India — not physically
          present in any of the cities below. What we&apos;ve built instead
          is genuine timezone overlap, market-specific understanding, and a
          working rhythm that holds up across the distance, city by city.
        </p>
      }
      actions={[
        { label: siteConfig.cta.label, href: siteConfig.cta.href },
        { label: "Our Services", href: "/services" },
      ]}
      visual={<GlobeFigure pins={["New York", "London", "Berlin", "Sydney"]} />}
    />
  );
}
