"use client";

import { DarkSection, ProcessTimeline } from "@/components/dark/kit";
import type { ServiceProcessStep } from "@/lib/services-content";

type ServiceProcessProps = {
  steps: ServiceProcessStep[];
};

export function ServiceProcess({ steps }: ServiceProcessProps) {
  return (
    <DarkSection id="service-process-heading" eyebrow="Process" heading="How we deliver">
      <ProcessTimeline steps={steps.map((s) => ({ number: s.step, title: s.title, description: s.description }))} />
    </DarkSection>
  );
}
