import type { LegalPageContent } from "@/lib/legal-content";
import { Stars } from "@/components/home/shapes";

type LegalPageTemplateProps = {
  content: LegalPageContent;
};

// Long-form legal page: hero, then the policy with a sticky section index
// on wide screens.
export function LegalPageTemplate({ content }: LegalPageTemplateProps) {
  return (
    <article>
      <header className="relative isolate overflow-hidden px-6 pt-12 pb-12 sm:pt-16">
        <Stars count={12} seed={content.h1.length * 3} />
        <div className="mx-auto max-w-6xl">
          <p className="text-xs tracking-[0.22em] text-neutral-500 uppercase">Legal</p>
          <h1 className="mt-5 text-4xl leading-[1.05] font-light tracking-tight text-white sm:text-5xl lg:text-6xl">
            {content.h1}
          </h1>
          <p className="mt-5 text-sm text-neutral-500">Last updated: {content.lastUpdated}</p>
          <p className="mt-8 max-w-3xl text-base leading-relaxed text-neutral-300 sm:text-lg">{content.intro}</p>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-12 border-t border-white/10 px-6 pt-12 pb-24 lg:grid-cols-[240px_1fr]">
        <nav aria-label="Sections" className="hidden lg:block">
          <ol className="sticky top-32 flex flex-col gap-3 border-l border-white/10">
            {content.sections.map((section, index) => (
              <li key={section.heading}>
                <a
                  href={`#legal-section-${index}`}
                  className="-ml-px block border-l-2 border-transparent pl-4 text-sm text-neutral-500 transition-colors hover:border-white hover:text-white"
                >
                  {section.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="flex max-w-3xl flex-col gap-12">
          {content.sections.map((section, index) => {
            const headingId = `legal-section-${index}`;
            return (
              <section key={section.heading} aria-labelledby={headingId} className="scroll-mt-32">
                <h2 id={headingId} className="text-2xl font-light text-white sm:text-3xl">
                  <span className="mr-3 text-sm text-(--fig-mid)">{String(index + 1).padStart(2, "0")}</span>
                  {section.heading}
                </h2>
                <div className="mt-5 flex flex-col gap-4 text-base leading-relaxed text-neutral-400">
                  {section.paragraphs.map((paragraph, pIndex) => (
                    <p key={pIndex}>{paragraph}</p>
                  ))}
                  {section.list && (
                    <ul className="flex flex-col gap-2 pl-5 marker:text-(--fig-mid) [list-style:disc]">
                      {section.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {section.closingParagraph && <p>{section.closingParagraph}</p>}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </article>
  );
}
