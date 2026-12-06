"use client";

import { DarkFAQ } from "@/components/dark/kit";
import { homepageFaqs } from "@/lib/faq-data";

export function HomepageFAQ() {
  return <DarkFAQ id="faq-heading" heading="Frequently asked questions" faqs={homepageFaqs} />;
}
