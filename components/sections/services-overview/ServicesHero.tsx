import { siteConfig } from "@/lib/site-config";
import { DarkHero } from "@/components/dark/kit";
import { ServicesOrbit } from "@/components/sections/services-overview/ServicesOrbit";

export function ServicesHero() {
  return (
    <DarkHero
      id="services-hero-heading"
      eyebrow="Our Services"
      title="Digital Services Built for Global Growth"
      description={
        <p>
          Six core disciplines. One integrated team. Every capability your
          brand needs to compete on the global stage — from the foundation of
          a high-performing website to the strategy behind a million-dollar
          paid acquisition campaign. We don&apos;t outsource pieces to four
          different vendors — the same integrated team plans, builds, and
          optimizes across every discipline, so nothing gets lost in
          translation between strategy and execution.
        </p>
      }
      actions={[
        { label: siteConfig.cta.label, href: siteConfig.cta.href },
        { label: "Free Audit", href: "/audit" },
      ]}
      visual={<ServicesOrbit />}
    />
  );
}
