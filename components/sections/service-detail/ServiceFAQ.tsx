"use client";

import { DarkFAQ } from "@/components/dark/kit";
import type { ServiceFaq } from "@/lib/services-content";

type ServiceFAQProps = {
  serviceName: string;
  faqs: ServiceFaq[];
};

export function ServiceFAQ({ serviceName, faqs }: ServiceFAQProps) {
  return (
    <DarkFAQ id="service-faq-heading" heading={`Frequently asked questions about ${serviceName}`} faqs={faqs} />
  );
}
