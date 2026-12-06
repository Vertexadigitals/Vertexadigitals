"use client";

import { siteConfig } from "@/lib/site-config";
import { industries } from "@/lib/industries-content";
import { industryIcon } from "@/lib/industry-icons";
import { DarkHero } from "@/components/dark/kit";
import { Orb } from "@/components/home/shapes";

// Hero visual: the eight industries orbiting one core.
function IndustriesOrbit() {
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-md">
      <div className="absolute top-1/2 left-1/2 size-[70%] -translate-1/2 rounded-full bg-(--fig-glow) opacity-20 blur-[90px]" />
      <div className="absolute inset-[6%] rounded-full border border-white/10" />
      <div className="absolute inset-[26%] rounded-full border border-dashed border-white/15" />
      <Orb className="absolute top-1/2 left-1/2 size-[30%] -translate-1/2" />
      <div className="absolute inset-[6%] animate-spin-slower motion-reduce:animate-none">
        {industries.map((industry, i) => {
          const Icon = industryIcon(industry.icon);
          const angle = (i / industries.length) * Math.PI * 2 - Math.PI / 2;
          return (
            <span
              key={industry.slug}
              className="absolute flex size-12 -translate-1/2 items-center justify-center rounded-full border border-white/20 bg-black/80 text-white shadow-[0_0_26px_-6px_rgba(16,185,129,0.6)]"
              style={{ left: `${50 + 50 * Math.cos(angle)}%`, top: `${50 + 50 * Math.sin(angle)}%` }}
            >
              <span className="animate-spin-slower [animation-direction:reverse] motion-reduce:animate-none">
                <Icon className="size-5" />
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

export function IndustriesHero() {
  return (
    <DarkHero
      id="industries-hero-heading"
      eyebrow="Industries"
      title="Digital Agency Specialization by Industry"
      description={
        <p>
          We&apos;ve built genuine pattern recognition across eight industries —
          the specific challenges, terminology, and buyer behavior that make
          a generic playbook fall short. Each industry page below reflects
          real specialization, not a relabeled version of the same generic
          service description repeated with a different industry name
          swapped in.
        </p>
      }
      actions={[
        { label: siteConfig.cta.label, href: siteConfig.cta.href },
        { label: "Our Services", href: "/services" },
      ]}
      visual={<IndustriesOrbit />}
    />
  );
}
