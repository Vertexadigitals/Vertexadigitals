import {
  Code2,
  Palette,
  PenTool,
  Search,
  Smartphone,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

import { Orb } from "@/components/home/shapes";

// Hero visual for /services: the six services orbiting one core — one
// integrated team. The ring turns slowly; each chip counter-rotates so
// its icon and label stay upright.
const SERVICES: { label: string; Icon: LucideIcon }[] = [
  { label: "Web", Icon: Code2 },
  { label: "Mobile", Icon: Smartphone },
  { label: "SEO", Icon: Search },
  { label: "Paid Ads", Icon: TrendingUp },
  { label: "Branding", Icon: Palette },
  { label: "Content", Icon: PenTool },
];

export function ServicesOrbit() {
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-md">
      <div className="absolute top-1/2 left-1/2 size-[70%] -translate-1/2 rounded-full bg-(--fig-glow) opacity-20 blur-[90px]" />
      <div className="absolute inset-[8%] rounded-full border border-white/10" />
      <div className="absolute inset-[24%] rounded-full border border-dashed border-white/15" />

      <Orb className="absolute top-1/2 left-1/2 size-[34%] -translate-1/2" />

      <div className="absolute inset-[8%] animate-spin-slower motion-reduce:animate-none">
        {SERVICES.map(({ label, Icon }, i) => {
          const angle = (i / SERVICES.length) * Math.PI * 2 - Math.PI / 2;
          return (
            <div
              key={label}
              className="absolute -translate-1/2"
              style={{ left: `${50 + 50 * Math.cos(angle)}%`, top: `${50 + 50 * Math.sin(angle)}%` }}
            >
              <div className="flex animate-spin-slower flex-col items-center gap-2 [animation-direction:reverse] motion-reduce:animate-none">
                <span className="flex size-14 items-center justify-center rounded-full border border-white/20 bg-black/80 text-white shadow-[0_0_30px_-6px_rgba(16,185,129,0.6)] backdrop-blur-md">
                  <Icon className="size-5" />
                </span>
                <span className="text-[10px] tracking-[0.2em] text-neutral-400 uppercase">{label}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
