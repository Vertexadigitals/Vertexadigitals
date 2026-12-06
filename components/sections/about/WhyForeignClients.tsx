import { whyVertexaDifferentiators } from "@/lib/about-content";
import { NumberedPoints } from "@/components/dark/kit";
import { Eyebrow, Reveal } from "@/components/home/primitives";

export function WhyForeignClients() {
  return (
    <section aria-labelledby="why-foreign-clients-heading" className="relative px-6 py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal className="lg:sticky lg:top-32">
            <Eyebrow>Our Focus</Eyebrow>
            <h2
              id="why-foreign-clients-heading"
              className="mt-6 text-3xl leading-[1.08] font-light tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              Why We Only Work With International Clients
            </h2>
          </Reveal>
        </div>
        <NumberedPoints
          className="lg:col-span-7"
          columns={1}
          points={whyVertexaDifferentiators.map((d) => ({ title: d.title, text: d.description }))}
        />
      </div>
    </section>
  );
}
