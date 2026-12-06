"use client";

import { DarkSection, ProcessTimeline } from "@/components/dark/kit";

type LocationHowWeWorkProps = {
  city: string;
  timezoneFriendly: string;
};

export function LocationHowWeWork({ city, timezoneFriendly }: LocationHowWeWorkProps) {
  const steps = [
    {
      number: "01",
      title: "Discovery Call",
      description: `An async-friendly first call, scheduled at a time that works for ${city} — not just for us.`,
    },
    {
      number: "02",
      title: "Proposal Within 48 Hours",
      description:
        "A clear, scoped proposal with timeline and investment, not a vague pitch deck that takes two weeks to materialize.",
    },
    {
      number: "03",
      title: `Weekly Syncs on ${timezoneFriendly}`,
      description:
        "Once work starts, weekly syncs run at a time that fits your schedule, supplemented by async updates the rest of the week.",
    },
    {
      number: "04",
      title: "Shared Dashboard + Direct Access",
      description:
        "A shared project board and direct Slack access to the founders working on your project — no account managers relaying messages.",
    },
  ];

  return (
    <DarkSection
      id="location-how-we-work-heading"
      eyebrow="How We Work"
      heading={`Remote collaboration with ${city} teams`}
    >
      <ProcessTimeline steps={steps} />
    </DarkSection>
  );
}
