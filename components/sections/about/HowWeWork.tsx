"use client";

import { DarkSection, ProcessTimeline } from "@/components/dark/kit";

const steps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We start by understanding your business deeply — your goals, customers, competition, technical constraints, and what success looks like. The founders ask the hard questions other agencies skip.",
  },
  {
    number: "02",
    title: "Strategy",
    description:
      "We translate insights into a clear, actionable plan: scope, timeline, key milestones, success metrics, and risk areas. You see the entire roadmap before a single line of code gets written.",
  },
  {
    number: "03",
    title: "Execution",
    description:
      "The founders build, design, optimize, and iterate directly. Weekly demos, transparent project boards, and direct Slack/Loom access mean you always know exactly where things stand.",
  },
  {
    number: "04",
    title: "Growth",
    description:
      "Launch is the start, not the finish. We track every metric, identify what's working, double down on wins, and continuously optimize — turning your initial investment into long-term advantage.",
  },
];

export function HowWeWork() {
  return (
    <DarkSection id="how-we-work-heading" eyebrow="How We Work" heading="A clear process. No guesswork.">
      <ProcessTimeline steps={steps} />
    </DarkSection>
  );
}
