import { locationParagraph } from "@/lib/about-content";
import { GlobeFigure } from "@/components/dark/GlobeFigure";
import { Eyebrow, Reveal } from "@/components/home/primitives";

export function Location() {
  return (
    <section aria-labelledby="location-heading" className="relative px-6 py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <Eyebrow>Where We Are</Eyebrow>
          <h2
            id="location-heading"
            className="mt-6 text-3xl leading-[1.08] font-light tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            Based in Udaipur, serving the world
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-neutral-400 sm:text-base">{locationParagraph}</p>
        </Reveal>
        <GlobeFigure pins={["Udaipur", "London", "Berlin"]} focus="Udaipur" />
      </div>
    </section>
  );
}
