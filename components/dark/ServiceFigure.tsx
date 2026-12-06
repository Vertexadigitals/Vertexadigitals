import type { LucideIcon } from "lucide-react";

import { Orb, Orbit } from "@/components/home/shapes";

// Hero visual for a service page: a planet with two tilted orbits and the
// service's icon in a glass chip at its centre.
export function ServiceFigure({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-md perspective-[1200px]">
      <div className="absolute top-1/2 left-1/2 size-[60%] -translate-1/2 rounded-full bg-(--fig-glow) opacity-20 blur-[90px]" />
      <Orb className="absolute top-1/2 left-1/2 size-[46%] -translate-1/2" />
      <Orbit size="90%" tilt="-18deg" moon="size-[9%]" />
      <Orbit size="70%" tilt="26deg" moon="size-[6%]" slow />
      <span className="absolute top-1/2 left-1/2 flex size-[22%] -translate-1/2 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-md">
        <Icon className="size-1/2" strokeWidth={1.4} />
      </span>
    </div>
  );
}
