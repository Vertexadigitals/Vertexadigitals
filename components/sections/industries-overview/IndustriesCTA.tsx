import { siteConfig } from "@/lib/site-config";
import { DarkCTA } from "@/components/dark/kit";

export function IndustriesCTA() {
  return (
    <DarkCTA
      id="industries-cta-heading"
      eyebrow="Not Listed?"
      heading="Don't see your industry listed?"
      text={
        <p>
          These eight reflect where we have the deepest pattern recognition,
          not a hard boundary on who we&apos;ll work with. Tell us about your
          business and what you&apos;re trying to solve, and we&apos;ll be
          upfront about whether we&apos;re a strong fit or whether you&apos;d
          be better served elsewhere.
        </p>
      }
      primary={{ label: siteConfig.cta.label, href: siteConfig.cta.href }}
      secondary={{ label: "Our Services", href: "/services" }}
    />
  );
}
