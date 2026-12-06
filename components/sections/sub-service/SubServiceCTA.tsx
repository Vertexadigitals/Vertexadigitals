import { siteConfig } from "@/lib/site-config";
import { DarkCTA } from "@/components/dark/kit";

type SubServiceCTAProps = {
  h2: string;
  subhead: string;
};

export function SubServiceCTA({ h2, subhead }: SubServiceCTAProps) {
  return (
    <DarkCTA
      id="sub-service-cta-heading"
      heading={h2}
      text={<p>{subhead}</p>}
      primary={{ label: siteConfig.cta.label, href: siteConfig.cta.href }}
      secondary={{ label: "See Our Work", href: "/resources/case-studies" }}
    />
  );
}
