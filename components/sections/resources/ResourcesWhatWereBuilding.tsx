import { DarkSection, NumberedPoints } from "@/components/dark/kit";

type ResourcesWhatWereBuildingProps = {
  h2: string;
  paragraphs: string[];
};

export function ResourcesWhatWereBuilding({ h2, paragraphs }: ResourcesWhatWereBuildingProps) {
  const [anchor, ...supporting] = paragraphs;
  return (
    <DarkSection id="resources-building-heading" eyebrow="The Library" heading={h2} intro={<p>{anchor}</p>}>
      <NumberedPoints points={supporting.map((text) => ({ text }))} />
    </DarkSection>
  );
}
