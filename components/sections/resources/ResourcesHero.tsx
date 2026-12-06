"use client";

import { DarkHero } from "@/components/dark/kit";

type ResourcesHeroProps = {
  h1: string;
  subheadline: string;
};

export function ResourcesHero({ h1, subheadline }: ResourcesHeroProps) {
  return (
    <DarkHero
      id="resources-hero-heading"
      eyebrow="Resources"
      title={h1}
      description={<p>{subheadline}</p>}
      actions={[
        { label: "Read the Blog", href: "/resources/blogs" },
        { label: "Free Audit", href: "/audit" },
      ]}
    />
  );
}
