import { Clock } from "lucide-react";

import { DarkSection, NumberedPoints, ToolChips } from "@/components/dark/kit";

type LocationTimezoneProps = {
  h2: string;
  paragraphs: string[];
  overlapHours: string;
  communicationTools: string[];
};

export function LocationTimezone({ h2, paragraphs, overlapHours, communicationTools }: LocationTimezoneProps) {
  const [anchor, ...supporting] = paragraphs;
  return (
    <DarkSection id="location-timezone-heading" eyebrow="Time Zones" heading={h2} intro={<p>{anchor}</p>}>
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="relative overflow-hidden rounded-[1.75rem] border border-white/15 bg-white/4 p-7 lg:col-span-5">
          <span className="flex size-12 items-center justify-center rounded-full bg-white text-black">
            <Clock className="size-5" aria-hidden="true" />
          </span>
          <p className="mt-6 text-xs tracking-[0.22em] text-neutral-500 uppercase">Overlap window</p>
          <p className="mt-2 text-lg leading-relaxed font-light text-white">{overlapHours}</p>
          <p className="mt-8 text-xs tracking-[0.22em] text-neutral-500 uppercase">How we stay in touch</p>
          <div className="mt-4">
            <ToolChips tools={communicationTools} />
          </div>
        </div>
        <NumberedPoints className="lg:col-span-7"
          columns={1} points={supporting.map((text) => ({ text }))} />
      </div>
    </DarkSection>
  );
}
