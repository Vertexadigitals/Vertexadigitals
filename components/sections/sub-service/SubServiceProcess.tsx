"use client";

import { DarkSection, ProcessTimeline } from "@/components/dark/kit";
import type { SubServiceProcessStep } from "@/lib/sub-services-content";

type SubServiceProcessProps = {
  h2: string;
  steps: SubServiceProcessStep[];
};

export function SubServiceProcess({ h2, steps }: SubServiceProcessProps) {
  return (
    <DarkSection id="sub-service-process-heading" eyebrow="Process" heading={h2}>
      <ProcessTimeline steps={steps} />
    </DarkSection>
  );
}
