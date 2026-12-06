"use client";

import { DarkSection, FeatureCards } from "@/components/dark/kit";

type ServiceIndustriesProps = {
  serviceName: string;
  industries: { title: string; description: string }[];
};

export function ServiceIndustries({ serviceName, industries }: ServiceIndustriesProps) {
  return (
    <DarkSection id="service-industries-heading" eyebrow="Industries" heading={`Who we build ${serviceName} for`}>
      <FeatureCards items={industries.map((i) => ({ title: i.title, text: i.description }))} />
    </DarkSection>
  );
}
