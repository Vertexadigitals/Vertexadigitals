"use client";

import { DarkSection, FeatureCards } from "@/components/dark/kit";
import { serviceIcon } from "@/lib/service-icons";
import type { IndustryServiceItem } from "@/lib/industries-content";

type IndustryServicesProps = {
  h2: string;
  intro: string;
  services: IndustryServiceItem[];
};

export function IndustryServices({ h2, intro, services }: IndustryServicesProps) {
  return (
    <DarkSection id="industry-services-heading" eyebrow="What We Do" heading={h2} intro={<p>{intro}</p>}>
      <FeatureCards
        items={services.map((s) => ({
          icon: serviceIcon(s.relevantServiceSlug),
          title: s.name,
          text: s.description,
          href: s.relevantSubServiceSlug
            ? `/services/${s.relevantServiceSlug}/${s.relevantSubServiceSlug}`
            : `/services/${s.relevantServiceSlug}`,
        }))}
      />
    </DarkSection>
  );
}
