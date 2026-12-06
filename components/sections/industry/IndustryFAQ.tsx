"use client";

import { DarkFAQ } from "@/components/dark/kit";
import type { IndustryFaq } from "@/lib/industries-content";

type IndustryFAQProps = {
  industryName: string;
  faqs: IndustryFaq[];
};

export function IndustryFAQ({ industryName, faqs }: IndustryFAQProps) {
  return (
    <DarkFAQ
      id="industry-faq-heading"
      heading={`Frequently asked questions about working with ${industryName} brands`}
      faqs={faqs}
    />
  );
}
