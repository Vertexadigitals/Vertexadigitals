import { DarkSection } from "@/components/dark/kit";

type ServiceTechStackProps = {
  intro: string;
  tools: string[];
};

export function ServiceTechStack({ intro, tools }: ServiceTechStackProps) {
  return (
    <DarkSection
      id="service-tech-heading"
      eyebrow="Stack"
      heading={<>Technologies &amp; tools we use</>}
      intro={<p>{intro}</p>}
    >
      <ul className="flex flex-wrap gap-3">
        {tools.map((tool) => (
          <li
            key={tool}
            className="rounded-full border border-white/15 bg-white/3 px-5 py-2.5 text-sm text-neutral-200 transition-colors duration-300 hover:border-white hover:bg-white hover:text-black"
          >
            {tool}
          </li>
        ))}
      </ul>
    </DarkSection>
  );
}
