"use client";

import { DarkFAQ } from "@/components/dark/kit";

type BlogFAQSectionProps = {
  faqs: { question: string; answer: string }[];
};

export function BlogFAQSection({ faqs }: BlogFAQSectionProps) {
  if (faqs.length === 0) return null;
  return <DarkFAQ id="blog-faq-heading" heading="Frequently Asked Questions" faqs={faqs} />;
}
