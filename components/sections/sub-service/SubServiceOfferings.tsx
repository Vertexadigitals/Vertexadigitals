"use client";

import { DarkSection, FeatureCards } from "@/components/dark/kit";
import type { SubServiceOffering } from "@/lib/sub-services-content";

type SubServiceOfferingsProps = {
  h2: string;
  items: SubServiceOffering[];
};

export function SubServiceOfferings({ h2, items }: SubServiceOfferingsProps) {
  return (
    <DarkSection id="sub-service-offerings-heading" eyebrow="What's Included" heading={h2}>
      <FeatureCards items={items.map((i) => ({ title: i.title, text: i.description }))} />
    </DarkSection>
  );
}
