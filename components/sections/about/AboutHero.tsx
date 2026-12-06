"use client";

import { siteConfig } from "@/lib/site-config";
import { founders } from "@/lib/about-content";
import { DarkHero } from "@/components/dark/kit";
import { Orb } from "@/components/home/shapes";

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

// Hero visual: the founders as four planets orbiting one core.
function FoundersOrbit() {
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-md">
      <div className="absolute top-1/2 left-1/2 size-[70%] -translate-1/2 rounded-full bg-(--fig-glow) opacity-20 blur-[90px]" />
      <div className="absolute inset-[10%] rounded-full border border-white/10" />
      <Orb className="absolute top-1/2 left-1/2 size-[32%] -translate-1/2" />
      <div className="absolute inset-[10%] animate-spin-slower motion-reduce:animate-none">
        {founders.map((founder, i) => {
          const angle = (i / founders.length) * Math.PI * 2 - Math.PI / 4;
          return (
            <div
              key={founder.name}
              className="absolute -translate-1/2"
              style={{ left: `${50 + 50 * Math.cos(angle)}%`, top: `${50 + 50 * Math.sin(angle)}%` }}
            >
              <div className="flex animate-spin-slower flex-col items-center gap-2 [animation-direction:reverse] motion-reduce:animate-none">
                <span className="flex size-16 items-center justify-center rounded-full border border-white/25 bg-black/80 text-sm font-light tracking-widest text-white shadow-[0_0_30px_-6px_rgba(16,185,129,0.6)] backdrop-blur-md">
                  {initials(founder.name)}
                </span>
                <span className="text-[10px] tracking-[0.2em] whitespace-nowrap text-neutral-400 uppercase">
                  {founder.name.split(" ")[0]}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function AboutHero() {
  return (
    <DarkHero
      id="about-hero-heading"
      eyebrow="About Vertexa Marketing"
      title="Building the Agency We Wanted to Hire"
      description={
        <p>
          We&apos;re four founders who got tired of watching good client work
          get diluted by agency overhead — so we built the agency we&apos;d
          actually want to hire ourselves.
        </p>
      }
      actions={[
        { label: siteConfig.cta.label, href: siteConfig.cta.href },
        { label: "Explore Services", href: "/services" },
      ]}
      visual={<FoundersOrbit />}
    />
  );
}
