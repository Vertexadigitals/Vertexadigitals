"use client";

import { useMemo } from "react";

import { placesFor } from "@/lib/geo";
import { Earth } from "@/components/dark/Earth";

// Hero visual: a realistic, draggable Earth with a soft atmosphere. `pins`
// are shown at their real positions on the globe; with `focus` the globe
// faces that place, otherwise it spins slowly.
export function GlobeFigure({ pins, focus }: { pins: string[]; focus?: string }) {
  const markers = useMemo(() => placesFor(pins), [pins]);
  const focusPlace = useMemo(() => (focus ? placesFor([focus])[0] : undefined), [focus]);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      {/* Atmosphere: outer haze + glow */}
      <div className="pointer-events-none absolute inset-[10%] rounded-full bg-[radial-gradient(circle,rgba(110,180,255,0.28)_58%,transparent_71%)] blur-xl" />
      <div className="absolute inset-[14%] rounded-full shadow-[0_0_70px_8px_rgba(90,160,255,0.22)]">
        <Earth markers={markers} focus={focusPlace} />
      </div>
      <div className="pointer-events-none absolute inset-[14%] rounded-full shadow-[inset_0_0_18px_2px_rgba(170,215,255,0.35)]" />
      <div className="pointer-events-none absolute inset-[4%] animate-spin-slower rounded-full border border-dashed border-white/15 motion-reduce:animate-none" />
    </div>
  );
}
