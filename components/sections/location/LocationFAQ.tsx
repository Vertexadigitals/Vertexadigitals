"use client";

import { DarkFAQ } from "@/components/dark/kit";
import type { LocationFaq } from "@/lib/locations-content";

type LocationFAQProps = {
  city: string;
  faqs: LocationFaq[];
};

export function LocationFAQ({ city, faqs }: LocationFAQProps) {
  return (
    <DarkFAQ id="location-faq-heading" heading={`Frequently asked questions about working with ${city} clients`} faqs={faqs} />
  );
}
