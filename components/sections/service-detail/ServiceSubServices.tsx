"use client";

import { DarkSection, FeatureCards } from "@/components/dark/kit";
import type { SubService } from "@/lib/sub-services-content";

type ServiceSubServicesProps = {
  serviceName: string;
  subServices: SubService[];
};

export function ServiceSubServices({ serviceName, subServices }: ServiceSubServicesProps) {
  if (subServices.length === 0) return null;
  return (
    <DarkSection id="service-sub-services-heading" eyebrow="Specialisms" heading={`We specialize in ${serviceName}`}>
      <FeatureCards
        items={subServices.map((s) => ({
          title: s.hero.eyebrow,
          text: s.meta.description,
          href: `/services/${s.parentSlug}/${s.slug}`,
        }))}
      />
    </DarkSection>
  );
}
