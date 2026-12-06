"use client";

import { Briefcase, Cloud, ShoppingCart } from "lucide-react";

import { DarkSection, FeatureCards } from "@/components/dark/kit";

export function ServicesIndustries() {
  return (
    <DarkSection
      id="services-industries-heading"
      eyebrow="Who We Work With"
      heading="Industries We Serve"
    >
      <FeatureCards
        items={[
          {
            icon: Cloud,
            title: "SaaS Companies",
            href: "/industries/saas",
            text: "SaaS companies come to us for one of two reasons: a marketing site that isn't converting trial signups, or organic and paid acquisition that's stopped being efficient as they've scaled. We typically start with whichever service addresses the most urgent gap, then expand into a broader engagement once the first project proves the work.",
          },
          {
            icon: ShoppingCart,
            title: "D2C & E-commerce",
            href: "/industries/ecommerce",
            text: "D2C and e-commerce brands usually need some combination of a storefront that can handle real order volume, paid acquisition that stays profitable as spend scales, and a brand identity that turns one-time buyers into repeat customers. We've supported D2C brands across single services and full-stack engagements covering all of them.",
          },
          {
            icon: Briefcase,
            title: "B2B & Professional Services",
            href: "/industries/b2b",
            text: "B2B and professional services firms typically need credibility-building work — websites and content that signal expertise to procurement teams and enterprise buyers, SEO that captures long research cycles, and branding that doesn't look like a templated consulting deck. These engagements tend to run longer, because B2B trust gets built slowly.",
          },
        ]}
      />
    </DarkSection>
  );
}
