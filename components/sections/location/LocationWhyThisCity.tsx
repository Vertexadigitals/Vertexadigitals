import { DarkSection, NumberedPoints } from "@/components/dark/kit";

type LocationWhyThisCityProps = {
  h2: string;
  paragraphs: string[];
};

export function LocationWhyThisCity({ h2, paragraphs }: LocationWhyThisCityProps) {
  const [anchor, ...supporting] = paragraphs;
  return (
    <DarkSection id="location-why-city-heading" eyebrow="The Market" heading={h2} intro={<p>{anchor}</p>}>
      <NumberedPoints points={supporting.map((text) => ({ text }))} />
    </DarkSection>
  );
}
