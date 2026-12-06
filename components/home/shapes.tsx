import { cn } from "@/lib/utils";

// Shared 3D-style primitives for the home page. Colours come from the
// --fig-* variables HomeShell sets, so every shape re-tints in one place.

/** Lit chrome sphere: hot highlight top-left, falling into shadow. */
export const SPHERE_FILL =
  "radial-gradient(circle at 32% 28%, #ffffff 0%, var(--fig-light) 9%, var(--fig-mid) 38%, var(--fig-dark) 72%, #040405 100%)";

/** Cylinder shading across a vertical capsule's width. */
export const CAPSULE_FILL =
  "linear-gradient(90deg, var(--fig-dark) 0%, var(--fig-mid) 22%, var(--fig-light) 44%, #ffffff 48%, var(--fig-mid) 70%, var(--fig-dark) 100%)";

/** Cylinder shading across a horizontal tube's height (lit from above). */
export const TUBE_FILL =
  "linear-gradient(180deg, #ffffff 0%, var(--fig-light) 14%, var(--fig-mid) 42%, var(--fig-dark) 76%, #3a3d46 100%)";

export function Orb({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("rounded-full shadow-[0_24px_60px_rgba(0,0,0,0.6)]", className)}
      style={{ background: SPHERE_FILL, ...style }}
    />
  );
}

/**
 * A ring tipped back in 3D with a moon riding it. The moon counter-spins
 * and un-tips so it stays a round ball facing the viewer. Place inside a
 * positioned parent that sets a `perspective`.
 */
export function Orbit({
  size,
  tilt,
  slow,
  moon,
}: {
  size: string;
  tilt: string;
  slow?: boolean;
  moon: string;
}) {
  const speed = slow ? "animate-spin-slower" : "animate-spin-slow";
  return (
    <div
      aria-hidden="true"
      className="absolute top-1/2 left-1/2 transform-3d"
      style={{
        width: size,
        height: size,
        transform: `translate(-50%, -50%) rotate(${tilt}) rotateX(72deg)`,
      }}
    >
      <div className={`relative size-full rounded-full border border-white/25 transform-3d ${speed} motion-reduce:animate-none`}>
        <div className={`absolute top-0 left-1/2 -translate-1/2 transform-3d ${moon}`}>
          <div className={`size-full transform-3d [animation-direction:reverse] ${speed} motion-reduce:animate-none`}>
            <Orb className="size-full [transform:rotateX(-72deg)]" />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Small deterministic PRNG so star positions match on server and client. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Field of twinkling stars (absolute, fills its positioned parent),
 * optionally with a couple of shooting stars streaking across.
 */
export function Stars({
  count = 16,
  seed = 7,
  shooting = false,
  className,
}: {
  count?: number;
  seed?: number;
  shooting?: boolean;
  className?: string;
}) {
  const rand = seeded(seed);
  const stars = Array.from({ length: count }, () => ({
    left: rand() * 100,
    top: rand() * 100,
    size: rand() > 0.6 ? 3 : 2,
    delay: rand() * 3.6,
  }));

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}
    >
      {stars.map((s, i) => (
        <span
          key={i}
          className="absolute animate-twinkle rounded-full bg-white shadow-[0_0_10px_2px_rgba(255,255,255,0.7)] motion-reduce:animate-none"
          style={{
            left: `${s.left.toFixed(2)}%`,
            top: `${s.top.toFixed(2)}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay.toFixed(2)}s`,
          }}
        />
      ))}
      {shooting &&
        [
          { top: "12%", left: "30%", delay: "1.5s" },
          { top: "34%", left: "70%", delay: "6s" },
        ].map((s) => (
          <span
            key={s.left}
            className="absolute h-px w-40 animate-shoot bg-linear-to-l from-transparent via-white/70 to-white motion-reduce:hidden"
            style={{ top: s.top, left: s.left, animationDelay: s.delay }}
          />
        ))}
    </div>
  );
}
