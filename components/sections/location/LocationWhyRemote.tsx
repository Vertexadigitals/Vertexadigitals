import { NumberedPoints } from "@/components/dark/kit";
import { Eyebrow, Reveal } from "@/components/home/primitives";
import type { LocationWhyRemotePoint } from "@/lib/locations-content";

type LocationWhyRemoteProps = {
  h2: string;
  points: LocationWhyRemotePoint[];
};

// Sticky heading on the left; reasons scroll past on the right.
export function LocationWhyRemote({ h2, points }: LocationWhyRemoteProps) {
  return (
    <section aria-labelledby="location-why-remote-heading" className="relative px-6 py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal className="lg:sticky lg:top-32">
            <Eyebrow>Why Remote Works</Eyebrow>
            <h2
              id="location-why-remote-heading"
              className="mt-6 text-3xl leading-[1.08] font-light tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              {h2}
            </h2>
          </Reveal>
        </div>
        <NumberedPoints
          className="lg:col-span-7"
          columns={1}
          points={points.map((p) => ({ title: p.title, text: p.description }))}
        />
      </div>
    </section>
  );
}
