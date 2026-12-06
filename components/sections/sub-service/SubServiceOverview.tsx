import { DarkSection, NumberedPoints } from "@/components/dark/kit";

type SubServiceOverviewProps = {
  h2: string;
  paragraphs: string[];
};

export function SubServiceOverview({ h2, paragraphs }: SubServiceOverviewProps) {
  const [anchor, ...supporting] = paragraphs;
  return (
    <DarkSection id="sub-service-overview-heading" eyebrow="Overview" heading={h2} intro={<p>{anchor}</p>}>
      <NumberedPoints points={supporting.map((text) => ({ text }))} />
    </DarkSection>
  );
}
