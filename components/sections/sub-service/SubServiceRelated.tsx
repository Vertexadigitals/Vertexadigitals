"use client";

import { DarkSection, FeatureCards } from "@/components/dark/kit";
import type { SubServiceRelated as SubServiceRelatedItem } from "@/lib/sub-services-content";

type SubServiceRelatedProps = {
  related?: SubServiceRelatedItem[];
  parentName: string;
  parentSlug: string;
};

export function SubServiceRelated({ related, parentName, parentSlug }: SubServiceRelatedProps) {
  return (
    <DarkSection id="sub-service-related-heading" eyebrow="Explore More" heading="Related Services">
      <FeatureCards
        items={[
          ...(related ?? []).map((item) => ({
            title: item.name,
            text: item.shortDescription,
            href: `/services/${item.parentSlug}/${item.slug}`,
          })),
          {
            title: parentName,
            text: `See the full overview of our ${parentName} service.`,
            href: `/services/${parentSlug}`,
          },
        ]}
      />
    </DarkSection>
  );
}
