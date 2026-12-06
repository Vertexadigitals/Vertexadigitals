"use client";

import { DarkFAQ } from "@/components/dark/kit";
import { servicesOverviewFaqs } from "@/lib/services-content";

export function ServicesFAQ() {
  return (
    <DarkFAQ
      id="services-faq-heading"
      heading="Questions about working with us"
      faqs={servicesOverviewFaqs}
    />
  );
}
