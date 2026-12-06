"use client";

import { DarkFAQ } from "@/components/dark/kit";
import { contactFaqs } from "@/lib/contact-content";

export function ContactFAQ() {
  return <DarkFAQ id="contact-faq-heading" heading="Questions, answered" faqs={contactFaqs} />;
}
