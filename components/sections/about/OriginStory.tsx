import { originStoryParagraphs } from "@/lib/about-content";
import { DarkSection, NumberedPoints } from "@/components/dark/kit";

export function OriginStory() {
  const [anchor, ...supporting] = originStoryParagraphs;
  return (
    <DarkSection id="origin-story-heading" eyebrow="Our Story" heading="Why we built Vertexa" intro={<p>{anchor}</p>}>
      <NumberedPoints points={supporting.map((text) => ({ text }))} />
    </DarkSection>
  );
}
