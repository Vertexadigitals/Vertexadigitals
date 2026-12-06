import { siteConfig } from "@/lib/site-config";
import { DarkCTA } from "@/components/dark/kit";

export function ResourcesCTA() {
  return (
    <DarkCTA
      id="resources-cta-heading"
      eyebrow="Want Examples?"
      heading="Want examples before the library fills in?"
      text={
        <p>
          Reach out directly and we&apos;ll walk you through relevant samples
          of our thinking and process, even the parts that haven&apos;t made it
          into a formal write-up yet.
        </p>
      }
      primary={{ label: siteConfig.cta.label, href: siteConfig.cta.href }}
      secondary={{ label: "Email Us", href: `mailto:${siteConfig.contact.email}`, external: true }}
    />
  );
}
