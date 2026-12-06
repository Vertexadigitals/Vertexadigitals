"use client";

import { siteConfig } from "@/lib/site-config";
import { serviceIcon } from "@/lib/service-icons";
import { DarkHero } from "@/components/dark/kit";
import { ServiceFigure } from "@/components/dark/ServiceFigure";

type SubServiceHeroProps = {
  eyebrow: string;
  h1: string;
  subheadline: string;
  parentName: string;
  parentSlug: string;
};

export function SubServiceHero({ eyebrow, h1, subheadline, parentName, parentSlug }: SubServiceHeroProps) {
  return (
    <DarkHero
      id="sub-service-hero-heading"
      eyebrow={eyebrow}
      title={h1}
      description={<p>{subheadline}</p>}
      actions={[
        { label: siteConfig.cta.label, href: siteConfig.cta.href },
        { label: `View ${parentName}`, href: `/services/${parentSlug}` },
      ]}
      visual={<ServiceFigure icon={serviceIcon(parentSlug)} />}
    />
  );
}
