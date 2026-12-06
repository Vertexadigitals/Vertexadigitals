"use client";

import { siteConfig } from "@/lib/site-config";
import { industryIcon } from "@/lib/industry-icons";
import { DarkHero } from "@/components/dark/kit";
import { ServiceFigure } from "@/components/dark/ServiceFigure";

type IndustryHeroProps = {
  eyebrow: string;
  h1: string;
  subheadline: string;
  icon: string;
};

export function IndustryHero({ eyebrow, h1, subheadline, icon }: IndustryHeroProps) {
  return (
    <DarkHero
      id="industry-hero-heading"
      eyebrow={eyebrow}
      title={h1}
      description={<p>{subheadline}</p>}
      actions={[
        { label: siteConfig.cta.label, href: siteConfig.cta.href },
        { label: "View All Industries", href: "/industries" },
      ]}
      visual={<ServiceFigure icon={industryIcon(icon)} />}
    />
  );
}
