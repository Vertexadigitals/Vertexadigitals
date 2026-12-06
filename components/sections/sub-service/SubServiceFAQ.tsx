"use client";

import { DarkFAQ } from "@/components/dark/kit";
import type { SubServiceFaq } from "@/lib/sub-services-content";

type SubServiceFAQProps = {
  serviceName: string;
  faqs: SubServiceFaq[];
};

export function SubServiceFAQ({ serviceName, faqs }: SubServiceFAQProps) {
  return (
    <DarkFAQ id="sub-service-faq-heading" heading={`Frequently asked questions about ${serviceName}`} faqs={faqs} />
  );
}
