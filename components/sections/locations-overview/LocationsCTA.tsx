import { siteConfig } from "@/lib/site-config";
import { DarkCTA } from "@/components/dark/kit";

export function LocationsCTA() {
  return (
    <DarkCTA
      id="locations-cta-heading"
      eyebrow="Not Listed?"
      heading="Don't see your city listed?"
      text={
        <p>
          These thirteen cities reflect where we&apos;ve built the most
          consistent client experience, not a hard boundary. We work with
          clients across the US, UK, EU, and Australia more broadly — tell us
          where you&apos;re based.
        </p>
      }
      primary={{ label: siteConfig.cta.label, href: siteConfig.cta.href }}
      secondary={{ label: "Our Services", href: "/services" }}
    />
  );
}
