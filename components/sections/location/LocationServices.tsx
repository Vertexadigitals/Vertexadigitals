"use client";

import { DarkSection, FeatureCards } from "@/components/dark/kit";
import { serviceIcon } from "@/lib/service-icons";
import type { LocationService } from "@/lib/locations-content";

type LocationServicesProps = {
  h2: string;
  services: LocationService[];
};

export function LocationServices({ h2, services }: LocationServicesProps) {
  return (
    <DarkSection id="location-services-heading" eyebrow="What We Do" heading={h2}>
      <FeatureCards
        columns={4}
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
