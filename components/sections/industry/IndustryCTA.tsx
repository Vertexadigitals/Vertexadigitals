import { siteConfig } from "@/lib/site-config";
import { DarkCTA } from "@/components/dark/kit";

type IndustryCTAProps = {
  h2: string;
  subhead: string;
};

export function IndustryCTA({ h2, subhead }: IndustryCTAProps) {
  return (
    <DarkCTA
      id="industry-cta-heading"
      heading={h2}
      text={<p>{subhead}</p>}
      primary={{ label: siteConfig.cta.label, href: siteConfig.cta.href }}
      secondary={{ label: "View All Industries", href: "/industries" }}
    />
  );
}
