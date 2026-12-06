"use client";

import { DarkFAQ } from "@/components/dark/kit";
import { homepageFaqs } from "@/lib/faq-data";

export function AboutFAQ() {
  return (
    <DarkFAQ id="about-faq-heading" heading="Frequently asked questions about our digital agency" faqs={homepageFaqs} />
  );
}
