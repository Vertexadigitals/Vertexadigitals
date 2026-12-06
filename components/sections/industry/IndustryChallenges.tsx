import { NumberedPoints } from "@/components/dark/kit";
import { Eyebrow, Reveal } from "@/components/home/primitives";
import type { IndustryChallenge } from "@/lib/industries-content";

type IndustryChallengesProps = {
  h2: string;
  challenges: IndustryChallenge[];
};

// Sticky heading on the left; challenges scroll past on the right.
export function IndustryChallenges({ h2, challenges }: IndustryChallengesProps) {
  return (
    <section aria-labelledby="industry-challenges-heading" className="relative px-6 py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal className="lg:sticky lg:top-32">
            <Eyebrow>Challenges</Eyebrow>
            <h2
              id="industry-challenges-heading"
              className="mt-6 text-3xl leading-[1.08] font-light tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              {h2}
            </h2>
          </Reveal>
        </div>
        <NumberedPoints
          className="lg:col-span-7"
          columns={1}
          points={challenges.map((c) => ({ title: c.title, text: c.description }))}
        />
      </div>
    </section>
  );
}
