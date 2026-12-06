import Link from "next/link";

import { solidPillClass } from "@/components/dark/kit";
import { Orb } from "@/components/home/shapes";

type BlogMidCtaProps = {
  heading: string;
  subheading: string;
  buttonText: string;
  buttonLink: string;
};

export function BlogMidCta({ heading, subheading, buttonText, buttonLink }: BlogMidCtaProps) {
  return (
    <aside className="relative isolate my-12 overflow-hidden rounded-[2rem] border border-white/12 bg-white/4 px-8 py-12 text-center">
      <Orb className="absolute -top-20 -right-16 -z-10 size-52 opacity-60" />
      <p className="text-2xl font-light tracking-tight text-white sm:text-3xl">{heading}</p>
      <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-neutral-400">{subheading}</p>
      <div className="mt-8">
        <Link href={buttonLink} className={solidPillClass}>
          {buttonText}
        </Link>
      </div>
    </aside>
  );
}
