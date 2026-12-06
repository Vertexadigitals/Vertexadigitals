"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Cloud,
  GraduationCap,
  HeartPulse,
  Home,
  Landmark,
  Scale,
  ShoppingCart,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { industries } from "@/lib/industries-content";
import { Eyebrow, Reveal } from "@/components/home/primitives";
import { Orb } from "@/components/home/shapes";

const iconMap: Record<string, LucideIcon> = {
  Cloud,
  ShoppingCart,
  HeartPulse,
  Landmark,
  Building2,
  Home,
  Scale,
  GraduationCap,
};

type Industry = (typeof industries)[number];

function Pill({ industry, decorative }: { industry: Industry; decorative?: boolean }) {
  const Icon = iconMap[industry.icon] ?? Cloud;
  return (
    <Link
      href={`/industries/${industry.slug}`}
      // Copies that only exist to make the loop seamless are hidden from
      // screen readers and the tab order.
      aria-hidden={decorative || undefined}
      tabIndex={decorative ? -1 : undefined}
      className="group/pill flex shrink-0 items-center gap-4 rounded-full border border-white/15 py-4 pr-5 pl-4 transition-colors duration-300 hover:border-white hover:bg-white hover:text-black sm:py-5 sm:pr-7"
    >
      <span className="flex size-11 items-center justify-center rounded-full border border-white/20 transition-colors group-hover/pill:border-black/20 sm:size-12">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <span className="text-xl font-light whitespace-nowrap sm:text-3xl">{industry.name}</span>
      <ArrowUpRight
        className="size-5 -translate-x-2 opacity-0 transition-all duration-300 group-hover/pill:translate-x-0 group-hover/pill:opacity-100"
        aria-hidden="true"
      />
    </Link>
  );
}

function Row({ items, reverse }: { items: Industry[]; reverse?: boolean }) {
  return (
    <div className="group/row flex overflow-hidden mask-[linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
      <div
        className={cn(
          "flex w-max gap-4 pr-4 group-hover/row:[animation-play-state:paused] motion-reduce:animate-none",
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        )}
      >
        {items.map((industry) => (
          <Pill key={industry.slug} industry={industry} />
        ))}
        {[...items, ...items, ...items].map((industry, i) => (
          <Pill key={`${industry.slug}-copy-${i}`} industry={industry} decorative />
        ))}
      </div>
    </div>
  );
}

export function WhoWeServe() {
  const half = Math.ceil(industries.length / 2);
  return (
    <section
      aria-labelledby="who-we-serve-heading"
      className="relative isolate overflow-hidden py-24 sm:py-32"
    >
      <Orb className="absolute top-10 -left-24 -z-10 size-72 opacity-80 blur-[2px]" />
      <Orb className="absolute -right-10 bottom-10 -z-10 size-28 animate-float motion-reduce:animate-none" />

      <Reveal className="mx-auto max-w-3xl px-6 text-center">
        <Eyebrow>Our Clients</Eyebrow>
        <h2
          id="who-we-serve-heading"
          className="mt-6 text-4xl leading-[1.05] font-light tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          Built for ambitious global brands
        </h2>
        <p className="mt-6 text-sm leading-relaxed text-neutral-400 sm:text-base">
          We&apos;re particular about who we work with — because that&apos;s
          how we deliver work we&apos;re proud of. Here are the industries
          where we&apos;ve built genuine pattern recognition.
        </p>
      </Reveal>

      <div className="mt-16 flex flex-col gap-4">
        <Row items={industries.slice(0, half)} />
        <Row items={industries.slice(half)} reverse />
      </div>
    </section>
  );
}
