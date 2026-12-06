"use client";

import { DarkSection, FeatureCards } from "@/components/dark/kit";

type CaseStudiesWhatTheyIncludeProps = {
  h2: string;
  items: { title: string; description: string }[];
};

export function CaseStudiesWhatTheyInclude({ h2, items }: CaseStudiesWhatTheyIncludeProps) {
  return (
    <DarkSection id="case-studies-include-heading" eyebrow="What's Inside" heading={h2}>
      <FeatureCards columns={2} items={items.map((i) => ({ title: i.title, text: i.description }))} />
    </DarkSection>
  );
}
