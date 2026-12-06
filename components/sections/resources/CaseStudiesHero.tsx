"use client";

import { siteConfig } from "@/lib/site-config";
import { DarkHero } from "@/components/dark/kit";

type CaseStudiesHeroProps = {
  h1: string;
  subheadline: string;
};

export function CaseStudiesHero({ h1, subheadline }: CaseStudiesHeroProps) {
  return (
    <DarkHero
      id="case-studies-hero-heading"
      eyebrow="Case Studies"
      title={h1}
      description={<p>{subheadline}</p>}
      actions={[
        { label: "Email Us for Samples", href: `mailto:${siteConfig.contact.email}` },
        { label: siteConfig.cta.label, href: siteConfig.cta.href },
      ]}
    />
  );
}
