"use client";

import { siteConfig } from "@/lib/site-config";
import { serviceIcon } from "@/lib/service-icons";
import { DarkHero } from "@/components/dark/kit";
import { ServiceFigure } from "@/components/dark/ServiceFigure";

type ServiceDetailHeroProps = {
  slug: string;
  serviceName: string;
  h1: string;
  subheadline: string;
};

export function ServiceDetailHero({ slug, serviceName, h1, subheadline }: ServiceDetailHeroProps) {
  return (
    <DarkHero
      id="service-hero-heading"
      eyebrow={serviceName}
      title={h1}
      description={<p>{subheadline}</p>}
      actions={[
        { label: siteConfig.cta.label, href: siteConfig.cta.href },
        { label: "See Our Work", href: "/resources/case-studies" },
      ]}
      visual={<ServiceFigure icon={serviceIcon(slug)} />}
    />
  );
}
