import { DarkSection, ToolChips } from "@/components/dark/kit";

type IndustryToolsAndTechProps = {
  h2: string;
  paragraph: string;
  tools: string[];
};

export function IndustryToolsAndTech({ h2, paragraph, tools }: IndustryToolsAndTechProps) {
  return (
    <DarkSection id="industry-tools-heading" eyebrow="Stack" heading={h2} intro={<p>{paragraph}</p>}>
      <ToolChips tools={tools} />
    </DarkSection>
  );
}
