import { siteConfig } from "@/lib/site-config";
import { DarkCTA } from "@/components/dark/kit";

type ServiceCTAProps = {
  heading: string;
  text: string;
};

export function ServiceCTA({ heading, text }: ServiceCTAProps) {
  return (
    <DarkCTA
      id="service-cta-heading"
      heading={heading}
      text={<p>{text}</p>}
      primary={{ label: siteConfig.cta.label, href: siteConfig.cta.href }}
      secondary={{ label: "See Our Work", href: "/resources/case-studies" }}
    />
  );
}
