import { siteConfig } from "@/lib/site-config";
import { DarkCTA } from "@/components/dark/kit";

export function AboutCTA() {
  return (
    <DarkCTA
      id="about-cta-heading"
      heading="Want to work with us?"
      text={<p>We&apos;d rather show you how we work than tell you. Reach out and see for yourself.</p>}
      primary={{ label: siteConfig.cta.label, href: siteConfig.cta.href }}
      secondary={{ label: "See Our Work", href: "/resources/case-studies" }}
    />
  );
}
