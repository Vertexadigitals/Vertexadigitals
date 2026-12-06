"use client";

import { DarkFAQ } from "@/components/dark/kit";
import { industriesHubFaqs } from "@/lib/industries-content";

export function IndustriesFAQ() {
  return (
    <DarkFAQ
      id="industries-faq-heading"
      heading="Frequently asked questions about industry specialization"
      faqs={industriesHubFaqs}
    />
  );
}
