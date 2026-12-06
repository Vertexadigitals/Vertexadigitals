"use client";

import { DarkSection, ProcessTimeline } from "@/components/dark/kit";
import type { IndustryProcessStep } from "@/lib/industries-content";

type IndustryProcessProps = {
  h2: string;
  steps: IndustryProcessStep[];
};

export function IndustryProcess({ h2, steps }: IndustryProcessProps) {
  return (
    <DarkSection id="industry-process-heading" eyebrow="Process" heading={h2}>
      <ProcessTimeline steps={steps} />
    </DarkSection>
  );
}
