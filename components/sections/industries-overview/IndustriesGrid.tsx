"use client";

import { industries } from "@/lib/industries-content";
import { industryIcon } from "@/lib/industry-icons";
import { DarkSection, FeatureCards } from "@/components/dark/kit";

export function IndustriesGrid() {
  return (
    <DarkSection id="industries-grid-heading" eyebrow="Eight Specialisms" heading="Industries We Serve">
      <FeatureCards
        columns={4}
        items={industries.map((industry) => ({
          icon: industryIcon(industry.icon),
          title: industry.name,
          text: industry.cardDescription,
          href: `/industries/${industry.slug}`,
        }))}
      />
    </DarkSection>
  );
}
