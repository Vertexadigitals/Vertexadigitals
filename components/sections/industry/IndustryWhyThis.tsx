import { DarkSection, NumberedPoints } from "@/components/dark/kit";

type IndustryWhyThisProps = {
  h2: string;
  paragraphs: string[];
};

export function IndustryWhyThis({ h2, paragraphs }: IndustryWhyThisProps) {
  const [anchor, ...supporting] = paragraphs;
  return (
    <DarkSection id="industry-why-this-heading" eyebrow="Why It Matters" heading={h2} intro={<p>{anchor}</p>}>
      <NumberedPoints points={supporting.map((text) => ({ text }))} />
    </DarkSection>
  );
}
