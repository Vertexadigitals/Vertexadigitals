import { DarkSection, NumberedPoints } from "@/components/dark/kit";

type ServiceOverviewProps = {
  serviceName: string;
  paragraphs: string[];
};

export function ServiceOverview({ serviceName, paragraphs }: ServiceOverviewProps) {
  const [anchor, ...supporting] = paragraphs;
  return (
    <DarkSection
      id="service-overview-heading"
      eyebrow="Overview"
      heading={`Why ${serviceName} Matters`}
      intro={<p>{anchor}</p>}
    >
      <NumberedPoints points={supporting.map((text) => ({ text }))} />
    </DarkSection>
  );
}
