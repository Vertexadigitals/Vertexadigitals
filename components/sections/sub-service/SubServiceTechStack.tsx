import { DarkSection } from "@/components/dark/kit";

type SubServiceTechStackProps = {
  h2: string;
  paragraph: string;
  tools: string[];
};

export function SubServiceTechStack({ h2, paragraph, tools }: SubServiceTechStackProps) {
  return (
    <DarkSection id="sub-service-tech-heading" eyebrow="Stack" heading={h2} intro={<p>{paragraph}</p>}>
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
