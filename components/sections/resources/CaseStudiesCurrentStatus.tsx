import { DarkSection } from "@/components/dark/kit";

type CaseStudiesCurrentStatusProps = {
  h2: string;
  paragraphs: string[];
};

export function CaseStudiesCurrentStatus({ h2, paragraphs }: CaseStudiesCurrentStatusProps) {
  return (
    <DarkSection id="case-studies-status-heading" eyebrow="Status" heading={h2}>
      <div className="flex max-w-3xl flex-col gap-6 text-base leading-relaxed text-neutral-300 sm:text-lg">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </DarkSection>
  );
}
