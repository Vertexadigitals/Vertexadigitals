"use client";

import { useEffect } from "react";
import { MotionConfig } from "framer-motion";

// Wraps the home page sections: scopes them to the dark palette and makes
// every Framer Motion animation inside honour the visitor's
// "reduce motion" OS setting. While mounted it also tags <html> so the
// page background (overscroll, behind the sticky header) is black too.
//
// --fig-*: the emerald finish of the 3D shapes (spheres, tubes, orbits);
// --fig-glow: the soft light pooled behind them.
export function HomeShell({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("home-dark");
    return () => root.classList.remove("home-dark");
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="dark bg-black text-white selection:bg-white selection:text-black [--fig-dark:#03261a] [--fig-glow:#10b981] [--fig-light:#d9ffef] [--fig-mid:#10b981]">
        {children}
      </div>
    </MotionConfig>
  );
}
