"use client";

import { useEffect } from "react";
import { motion, useSpring, useTransform } from "framer-motion";

import { Orb, Orbit, TUBE_FILL } from "@/components/home/shapes";

// Decorative hero figure: a chrome 3D "growth arrow" — tubes tracing a
// rising chart line (up, a dip, then up again) that ends in an
// arrowhead — with planets orbiting it. The tubes draw themselves in on
// load; layers drift with the cursor at different depths.

type Pt = [number, number]; // x, y in % of the (square) figure box

const THICKNESS = 10.5; // tube thickness, % of the box

// The chart line, bottom-left → top-right.
const path: Pt[] = [
  [8, 84],
  [31, 60],
  [45, 70],
  [68, 41],
  [86, 19],
];

/** Polar offset from a point: angle in degrees, length in %. */
function offset([x, y]: Pt, deg: number, len: number): Pt {
  const r = (deg * Math.PI) / 180;
  return [x + Math.cos(r) * len, y + Math.sin(r) * len];
}

const tip = path[path.length - 1];
const before = path[path.length - 2];
const heading = (Math.atan2(tip[1] - before[1], tip[0] - before[0]) * 180) / Math.PI;

// Each tube runs from `a` to `b`. Extending its box by half the thickness
// at both ends puts the rounded caps' centres exactly on the points, so
// consecutive tubes join seamlessly.
const tubes = [
  ...path.slice(0, -1).map((a, i) => ({ a, b: path[i + 1] })),
  // Arrowhead: two short arms swept back from the tip.
  { a: tip, b: offset(tip, heading + 180 + 38, 17) },
  { a: tip, b: offset(tip, heading + 180 - 38, 17) },
].map(({ a, b }, i) => {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const width = Math.hypot(dx, dy) + THICKNESS;
  return {
    left: a[0] - THICKNESS / 2,
    top: a[1] - THICKNESS / 2,
    width,
    angle: (Math.atan2(dy, dx) * 180) / Math.PI,
    // Pivot on the start cap's centre so rotation keeps it on point `a`.
    origin: `${((THICKNESS / 2 / width) * 100).toFixed(3)}% 50%`,
    // Chart segments draw one after another; both arms draw together.
    delay: 0.35 + Math.min(i, path.length - 1) * 0.28,
  };
});

export function HeroFigure() {
  const px = useSpring(0, { stiffness: 60, damping: 20 });
  const py = useSpring(0, { stiffness: 60, damping: 20 });

  useEffect(() => {
    function onMove(event: PointerEvent) {
      px.set(event.clientX / window.innerWidth - 0.5);
      py.set(event.clientY / window.innerHeight - 0.5);
    }
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [px, py]);

  const farX = useTransform(px, (v) => v * -16);
  const farY = useTransform(py, (v) => v * -16);
  const midX = useTransform(px, (v) => v * 20);
  const midY = useTransform(py, (v) => v * 20);
  const nearX = useTransform(px, (v) => v * 44);
  const nearY = useTransform(py, (v) => v * 44);
  const rotY = useTransform(px, (v) => v * 12);
  const rotX = useTransform(py, (v) => v * -10);

  return (
    <motion.div
      aria-hidden="true"
      style={{ rotateX: rotX, rotateY: rotY, transformPerspective: 1200 }}
      className="relative aspect-square w-full max-w-160 select-none perspective-[1400px]"
    >
      {/* Cool light pooled behind the figure */}
      <div className="absolute top-1/2 left-1/2 size-[72%] -translate-1/2 rounded-full bg-(--fig-glow) opacity-20 blur-[100px]" />

      {/* Hatched disc, slowly turning */}
      <motion.div style={{ x: farX, y: farY }} className="absolute top-[0%] right-[-4%] size-[58%]">
        <div className="size-full animate-spin-slower rounded-full border border-white/15 bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.28)_0_1px,transparent_1px_11px)] motion-reduce:animate-none" />
      </motion.div>

      {/* Orbits circling the arrow (behind it) */}
      <motion.div style={{ x: farX, y: farY }} className="absolute inset-0 transform-3d">
        <Orbit size="96%" tilt="-28deg" moon="size-[7%]" />
        <Orbit size="74%" tilt="34deg" moon="size-[5%]" slow />
      </motion.div>

      {/* The growth arrow */}
      <motion.div style={{ x: midX, y: midY }} className="absolute inset-0">
        <div className="absolute inset-0 animate-bob motion-reduce:animate-none">
          {tubes.map((t, i) => (
            <div
              key={i}
              className="absolute"
              style={{
                left: `${t.left}%`,
                top: `${t.top}%`,
                width: `${t.width}%`,
                height: `${THICKNESS}%`,
                transform: `rotate(${t.angle}deg)`,
                transformOrigin: t.origin,
              }}
            >
              <div
                className="size-full animate-draw rounded-full shadow-[0_28px_50px_rgba(0,0,0,0.7)] motion-reduce:animate-none"
                style={{ background: TUBE_FILL, transformOrigin: t.origin, animationDelay: `${t.delay}s` }}
              />
            </div>
          ))}

          {/* Glint at the arrow's tip */}
          <span
            className="absolute size-[16%] -translate-1/2 animate-twinkle motion-reduce:animate-none"
            style={{ left: `${tip[0]}%`, top: `${tip[1]}%`, animationDelay: "2s" }}
          >
            <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-linear-to-r from-transparent via-white to-transparent" />
            <span className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-linear-to-b from-transparent via-white to-transparent" />
            <span className="absolute top-1/2 left-1/2 size-[18%] -translate-1/2 rounded-full bg-white blur-[3px]" />
          </span>
        </div>
      </motion.div>

      {/* Nearest layer: floating planets */}
      <motion.div style={{ x: nearX, y: nearY }} className="absolute inset-0">
        <Orb className="absolute top-[16%] left-[20%] size-[12%] animate-float motion-reduce:animate-none" />
        <Orb className="absolute top-[34%] left-[10%] size-[6%] animate-float-delayed motion-reduce:animate-none" />
        <Orb className="absolute right-[4%] bottom-[16%] size-[9%] animate-float-delayed motion-reduce:animate-none" />
      </motion.div>
    </motion.div>
  );
}
