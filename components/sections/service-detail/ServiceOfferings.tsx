"use client";

import { DarkSection, FeatureCards } from "@/components/dark/kit";
import type { ServiceOffering } from "@/lib/services-content";

type ServiceOfferingsProps = {
  serviceName: string;
  offerings: ServiceOffering[];
};

export function ServiceOfferings({ serviceName, offerings }: ServiceOfferingsProps) {
  return (
    <DarkSection
      id="service-offerings-heading"
      eyebrow="What's Included"
      heading={`What ${serviceName} with Vertexa includes`}
    >
      <FeatureCards items={offerings.map((o) => ({ title: o.title, text: o.description }))} />
    </DarkSection>
  );
}
