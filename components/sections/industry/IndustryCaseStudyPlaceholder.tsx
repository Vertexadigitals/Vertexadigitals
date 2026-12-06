import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/home/primitives";
import { Orb } from "@/components/home/shapes";

type IndustryCaseStudyPlaceholderProps = {
  h2: string;
  text: string;
};

export function IndustryCaseStudyPlaceholder({ h2, text }: IndustryCaseStudyPlaceholderProps) {
  return (
    <section aria-labelledby="industry-case-study-heading" className="relative px-6 py-16 sm:py-20">
      <Reveal className="relative isolate mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-white/12 bg-white/3 p-8 sm:p-12">
        <Orb className="absolute -top-24 -right-24 -z-10 size-64 opacity-60" />
        <p className="text-xs tracking-[0.22em] text-neutral-500 uppercase">Case Studies</p>
        <h2
          id="industry-case-study-heading"
          className="mt-4 max-w-2xl text-3xl leading-tight font-light tracking-tight text-white sm:text-4xl"
        >
          {h2}
        </h2>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-neutral-400 sm:text-base">{text}</p>
        <Link
          href="/resources/case-studies"
          className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-white"
        >
          <span className="border-b border-white/30 pb-0.5 transition-colors group-hover:border-white">
            See what we&apos;re building toward
          </span>
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
        </Link>
      </Reveal>
    </section>
  );
}
