import { siteConfig } from "@/lib/site-config";
import { DarkCTA } from "@/components/dark/kit";

export function ServicesCTA() {
  return (
    <DarkCTA
      id="services-cta-heading"
      heading="Ready to grow with one trusted partner?"
      text={
        <p>
          Tell us which service you need first, or tell us everything
          you&apos;re trying to solve — we&apos;ll recommend where to start
          and show you exactly how an integrated team works in practice.
        </p>
      }
      primary={{ label: siteConfig.cta.label, href: siteConfig.cta.href }}
      secondary={{ label: "See Our Work", href: "/resources/case-studies" }}
    />
  );
}
