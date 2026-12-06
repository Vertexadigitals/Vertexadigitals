"use client";

import { Sparkles } from "lucide-react";

import { DarkSection, FeatureCards } from "@/components/dark/kit";
import type { SubServiceUseCase } from "@/lib/sub-services-content";

type SubServiceUseCasesProps = {
  h2: string;
  cases: SubServiceUseCase[];
};

export function SubServiceUseCases({ h2, cases }: SubServiceUseCasesProps) {
  return (
    <DarkSection id="sub-service-use-cases-heading" eyebrow="Use Cases" heading={h2}>
      <FeatureCards items={cases.map((c) => ({ icon: Sparkles, title: c.title, text: c.description }))} />
    </DarkSection>
  );
}
