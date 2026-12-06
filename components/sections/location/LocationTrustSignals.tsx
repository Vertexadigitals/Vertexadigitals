import { Check } from "lucide-react";

import { DarkSection } from "@/components/dark/kit";

type LocationTrustSignalsProps = {
  city: string;
  regionShort: "US" | "UK" | "EU" | "AU";
};

const currencyByRegion: Record<LocationTrustSignalsProps["regionShort"], string> = {
  US: "USD",
  UK: "GBP",
  EU: "EUR",
  AU: "AUD",
};

export function LocationTrustSignals({ city, regionShort }: LocationTrustSignalsProps) {
  const currency = currencyByRegion[regionShort];
  const trustPoints = [
    "International data privacy compliance",
    "Native English communication",
    "Premium delivery standards",
    "Founder-led project access",
    `Transparent pricing in ${currency}`,
  ];

  return (
    <DarkSection id="location-trust-heading" eyebrow="Standards" heading={`Built for ${city} business standards`}>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {trustPoints.map((point) => (
          <li
            key={point}
            className="group flex items-center gap-3 rounded-full border border-white/12 bg-white/2 py-3 pr-5 pl-3 transition-colors duration-300 hover:border-white/30 lg:flex-col lg:items-start lg:rounded-[1.75rem] lg:p-6"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-black">
              <Check className="size-4" aria-hidden="true" />
            </span>
            <span className="text-sm text-neutral-200">{point}</span>
          </li>
        ))}
      </ul>
    </DarkSection>
  );
}
