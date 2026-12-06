import { Gauge, Search, Accessibility, ShieldCheck } from "lucide-react";

import { Orb, Orbit } from "@/components/home/shapes";

// Decorative hero visual for /audit: an emerald score ring that sweeps in,
// circled by orbiting planets and the four areas the audit checks.
const CHECKS = [
  { label: "Performance", Icon: Gauge, pos: "top-[6%] left-[2%]" },
  { label: "SEO", Icon: Search, pos: "top-[12%] right-[0%]" },
  { label: "Accessibility", Icon: Accessibility, pos: "bottom-[14%] left-[-2%]" },
  { label: "Best Practices", Icon: ShieldCheck, pos: "bottom-[6%] right-[2%]" },
];

export function AuditGauge() {
  const r = 120;
  const circumference = 2 * Math.PI * r;

  return (
    <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-md perspective-[1400px]">
      <div className="absolute top-1/2 left-1/2 size-[70%] -translate-1/2 rounded-full bg-(--fig-glow) opacity-20 blur-[90px]" />

      <Orbit size="98%" tilt="-20deg" moon="size-[7%]" />
      <Orbit size="80%" tilt="28deg" moon="size-[5%]" slow />

      {/* Score ring */}
      <svg viewBox="0 0 300 300" className="absolute inset-[14%] size-[72%] -rotate-90">
        <defs>
          <linearGradient id="gauge-stroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--fig-light)" />
            <stop offset="55%" stopColor="var(--fig-mid)" />
            <stop offset="100%" stopColor="var(--fig-dark)" />
          </linearGradient>
        </defs>
        <circle cx="150" cy="150" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="18" />
        <circle
          cx="150"
          cy="150"
          r={r}
          fill="none"
          stroke="url(#gauge-stroke)"
          strokeWidth="18"
          strokeLinecap="round"
          strokeDasharray={circumference}
          className="animate-gauge motion-reduce:animate-none"
          style={{ ["--gauge-length" as string]: `${circumference}`, strokeDashoffset: circumference * 0.08 }}
        />
      </svg>

      {/* Centre */}
      <div className="absolute inset-[30%] flex flex-col items-center justify-center rounded-full border border-white/10 bg-black/60 text-center backdrop-blur-sm">
        <Orb className="size-10 animate-float motion-reduce:animate-none" />
        <p className="mt-3 text-[10px] tracking-[0.3em] text-neutral-400 uppercase">Site health</p>
        <p className="mt-1 text-sm font-light text-white">Instant report</p>
      </div>

      {/* Check pills */}
      {CHECKS.map(({ label, Icon, pos }, i) => (
        <span
          key={label}
          className={`absolute ${pos} flex animate-float items-center gap-2 rounded-full border border-white/15 bg-black/70 px-3.5 py-2 text-xs text-white backdrop-blur-md motion-reduce:animate-none`}
          style={{ animationDelay: `${i * -1.4}s` }}
        >
          <span className="flex size-6 items-center justify-center rounded-full bg-white text-black">
            <Icon className="size-3.5" />
          </span>
          {label}
        </span>
      ))}
    </div>
  );
}
