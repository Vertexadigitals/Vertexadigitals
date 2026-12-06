"use client";

import { MotionConfig } from "framer-motion";

// Wraps a dark-design page (see lib/theme.ts): scopes it to the dark palette and makes
// every Framer Motion animation inside honour the visitor's
// "reduce motion" OS setting. Its data-dark-page marker turns the whole
// page background black via CSS (see globals.css).
//
// --fig-*: the emerald finish of the 3D shapes (spheres, tubes, orbits);
// --fig-glow: the soft light pooled behind them.
export function DarkShell({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <div data-dark-page className="dark bg-black text-white selection:bg-white selection:text-black [--fig-dark:#03261a] [--fig-glow:#10b981] [--fig-light:#d9ffef] [--fig-mid:#10b981]">
        {children}
      </div>
    </MotionConfig>
  );
}
