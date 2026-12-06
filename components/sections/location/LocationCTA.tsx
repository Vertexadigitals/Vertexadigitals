import { siteConfig } from "@/lib/site-config";
import { DarkCTA } from "@/components/dark/kit";

type LocationCTAProps = {
  h2: string;
  subhead: string;
};

export function LocationCTA({ h2, subhead }: LocationCTAProps) {
  return (
    <DarkCTA
      id="location-cta-heading"
      heading={h2}
      text={<p>{subhead}</p>}
      primary={{ label: siteConfig.cta.label, href: siteConfig.cta.href }}
      secondary={{ label: "View All Locations", href: "/locations" }}
    />
  );
}
