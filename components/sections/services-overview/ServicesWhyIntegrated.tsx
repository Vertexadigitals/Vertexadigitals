import { DarkSection, NumberedPoints } from "@/components/dark/kit";

const supportingPoints = [
  "When a paid campaign underperforms, is it the targeting, the landing page, the brand messaging, or the product itself? With four agencies each owning one piece, you get four different explanations and no clear answer. With one integrated team, there's nowhere to point fingers.",
  "Strategy degrades every time it gets handed to a new team. The positioning your branding agency developed gets diluted by the time your content agency writes copy, and diluted further by the time your ad agency builds creative around it.",
  "Deadline slippage compounds across vendors too — your website launch waits on your branding agency, your content calendar waits on your website, and every delay cascades into the next.",
  "We don't do everything. We do six things exceptionally well — the six things ambitious global brands actually need.",
];

export function ServicesWhyIntegrated() {
  return (
    <DarkSection
      id="why-integrated-heading"
      eyebrow="Why One Team"
      heading="Why Integrated Beats Fragmented"
      intro={
        <p>
          Hiring six specialists across six different agencies means six
          kickoff calls, six sets of status updates, and six relationships to
          manage before any actual work gets coordinated. Every hour your team
          spends translating between vendors who don&apos;t talk to each other
          is an hour not spent on the decisions that actually need your
          attention.
        </p>
      }
    >
      <NumberedPoints points={supportingPoints.map((text) => ({ text }))} />
    </DarkSection>
  );
}
