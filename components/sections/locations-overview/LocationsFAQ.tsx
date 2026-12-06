"use client";

import { DarkFAQ } from "@/components/dark/kit";
import { locationsHubFaqs } from "@/lib/locations-content";

export function LocationsFAQ() {
  return (
    <DarkFAQ id="locations-faq-heading" heading="Frequently asked questions about our remote model" faqs={locationsHubFaqs} />
  );
}
