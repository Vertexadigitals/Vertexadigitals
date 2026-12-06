import { missionParagraphs } from "@/lib/about-content";
import { Eyebrow, Reveal } from "@/components/home/primitives";

// The anchor paragraph as a large statement; the rest in columns.
export function Mission() {
  const [anchor, ...supporting] = missionParagraphs;
  return (
    <section aria-labelledby="mission-heading" className="relative px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <Eyebrow>Mission</Eyebrow>
          <h2 id="mission-heading" className="mt-6 text-3xl font-light tracking-tight text-white sm:text-4xl">
            What we&apos;re building toward
          </h2>
          <p className="mt-10 max-w-5xl text-2xl leading-snug font-light text-neutral-200 sm:text-3xl lg:text-4xl">
            {anchor}
          </p>
        </Reveal>
        <div className="mt-14 grid gap-8 border-t border-white/10 pt-10 md:grid-cols-2 lg:grid-cols-3">
          {supporting.map((paragraph, index) => (
            <Reveal key={index} delay={index * 0.08}>
              <p className="text-sm leading-relaxed text-neutral-400">{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
