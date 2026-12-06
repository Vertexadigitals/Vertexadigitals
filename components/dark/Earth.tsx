"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";
import type { Place } from "@/lib/geo";

// A rotating, lit 3D Earth drawn on a canvas from NASA's Blue Marble
// texture (public domain, /images/earth.webp — equirectangular 2:1,
// longitude −180° at the left edge).
//
// - `markers` are pinned at their real latitude/longitude; they turn with
//   the globe and fade out when they rotate behind it.
// - `focus` turns the globe to face that place and keeps it there with a
//   gentle sway; without it the globe spins slowly on its own.
// - Drag to spin (left/right) and tilt (up/down); on release it coasts,
//   then eases back to the focus (or its automatic spin).
//
// Per-pixel normals and lighting are computed once; the lat/lon lookup is
// rebuilt only when the tilt changes, so a normal frame is one texture
// lookup per pixel. It pauses off-screen and never auto-moves for visitors
// who prefer reduced motion.

const TEXTURE = "/images/earth.webp";
const AUTO_TURNS_PER_SECOND = 1 / 60;
const AXIAL_TILT = (23.5 * Math.PI) / 180;
const MAX_PITCH = 1.05;
const AMBIENT = 0.07;
const COS_T = Math.cos(AXIAL_TILT);
const SIN_T = Math.sin(AXIAL_TILT);

// Direction the sunlight comes from (x right, y down, z toward the viewer).
const SUN = (() => {
  const v = [-0.72, -0.38, 0.58];
  const len = Math.hypot(v[0], v[1], v[2]);
  return v.map((c) => c / len);
})();

const toRad = (deg: number) => (deg * Math.PI) / 180;

/** Globe rotation (in turns) that puts a longitude at the centre. */
const yawFor = (lon: number) => ((((lon + 180) / 360 - 0.5) % 1) + 1) % 1;

/** Tilt that brings a latitude to the vertical centre. */
const pitchFor = (lat: number) =>
  Math.max(-MAX_PITCH, Math.min(MAX_PITCH, Math.atan(Math.tan(toRad(lat)) * COS_T)));

/** Screen position (−1…1) and facing (z > 0 = visible) of a lat/lon. */
function project(lat: number, lon: number, yaw: number, pitch: number) {
  const phi = toRad(lat);
  const lambda = 2 * Math.PI * ((lon + 180) / 360 - yaw - 0.5);
  const gx = Math.cos(phi) * Math.sin(lambda);
  const gy = -Math.sin(phi);
  const z1 = Math.cos(phi) * Math.cos(lambda);
  // Re-apply the axial tilt, then the viewer's pitch.
  const nx = gx * COS_T - gy * SIN_T;
  const y1 = gx * SIN_T + gy * COS_T;
  const cosP = Math.cos(pitch);
  const sinP = Math.sin(pitch);
  return { x: nx, y: y1 * cosP + z1 * sinP, z: -y1 * sinP + z1 * cosP };
}

export function Earth({
  className,
  markers = [],
  focus,
}: {
  className?: string;
  markers?: Place[];
  focus?: Place;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const markerRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const markersKey = JSON.stringify(markers);
  const focusKey = focus ? `${focus.lat},${focus.lon}` : "";

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const places: Place[] = JSON.parse(markersKey);
    const target = focusKey ? focusKey.split(",").map(Number) : null;

    const size = Math.round(Math.min(560, canvas.clientWidth * Math.min(2, window.devicePixelRatio || 1)));
    canvas.width = size;
    canvas.height = size;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = true;
    let cancelled = false;

    // View state. `yaw` is in turns (0–1), `pitch` in radians.
    const homeYaw = target ? yawFor(target[1]) : 0.35; // default: Atlantic
    const homePitch = target ? pitchFor(target[0]) : 0.12;
    let yaw = homeYaw;
    let pitch = homePitch;
    let builtPitch = Number.NaN;
    let velocity = target || reduceMotion ? 0 : AUTO_TURNS_PER_SECOND; // turns/s
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let lastMoveTime = 0;

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      lastMoveTime = performance.now();
      velocity = 0;
      canvas.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const now = performance.now();
      const width = canvas.clientWidth || 1;
      const dYaw = -(e.clientX - lastX) / width / 2; // half a turn per globe width
      yaw = (yaw + dYaw + 1) % 1;
      pitch = Math.max(-MAX_PITCH, Math.min(MAX_PITCH, pitch + ((e.clientY - lastY) / width) * 1.5));
      velocity = dYaw / (Math.max(1, now - lastMoveTime) / 1000);
      lastX = e.clientX;
      lastY = e.clientY;
      lastMoveTime = now;
    };
    const onPointerUp = (e: PointerEvent) => {
      dragging = false;
      if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
      // A drag that stopped before release shouldn't fling the globe.
      if (performance.now() - lastMoveTime > 80) velocity = 0;
    };
    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);

    const placeMarkers = () => {
      places.forEach((place, i) => {
        const el = markerRefs.current[i];
        if (!el) return;
        const p = project(place.lat, place.lon, yaw, pitch);
        el.style.left = `${(0.5 + p.x / 2) * 100}%`;
        el.style.top = `${(0.5 + p.y / 2) * 100}%`;
        el.style.opacity = String(Math.max(0, Math.min(1, (p.z - 0.05) * 5)));
      });
    };

    const img = new Image();
    img.decoding = "async";
    img.src = TEXTURE;
    img.onload = () => {
      if (cancelled) return;
      const tw = img.width;
      const th = img.height;
      const texCanvas = document.createElement("canvas");
      texCanvas.width = tw;
      texCanvas.height = th;
      const texCtx = texCanvas.getContext("2d");
      if (!texCtx) return;
      texCtx.drawImage(img, 0, 0);
      const tex = texCtx.getImageData(0, 0, tw, th).data;

      // Screen-space sphere: visible pixels, their normals, lighting, edge alpha.
      const r = size / 2;
      const idx: number[] = [];
      const nxs: number[] = [];
      const nys: number[] = [];
      const nzs: number[] = [];
      const lights: number[] = [];
      const alphas: number[] = [];
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          const nx = (x + 0.5 - r) / r;
          const ny = (y + 0.5 - r) / r;
          const d = nx * nx + ny * ny;
          if (d > 1) continue;
          const nz = Math.sqrt(1 - d);
          const sun = Math.max(0, nx * SUN[0] + ny * SUN[1] + nz * SUN[2]);
          idx.push(y * size + x);
          nxs.push(nx);
          nys.push(ny);
          nzs.push(nz);
          // Soft terminator + slight limb darkening; keep a little detail on the night side.
          lights.push(AMBIENT + (1 - AMBIENT) * Math.pow(sun, 0.85) * (0.82 + 0.18 * nz));
          alphas.push(Math.round(Math.min(1, (1 - Math.sqrt(d)) * r) * 255));
        }
      }
      const count = idx.length;
      const lon = new Float32Array(count);
      const row = new Int32Array(count);

      // Map each screen pixel to a texture column/row for a given pitch.
      const build = (p: number) => {
        const cosP = Math.cos(p);
        const sinP = Math.sin(p);
        for (let k = 0; k < count; k++) {
          const y1 = nys[k] * cosP - nzs[k] * sinP;
          const z1 = nys[k] * sinP + nzs[k] * cosP;
          const gx = nxs[k] * COS_T + y1 * SIN_T;
          const gy = -nxs[k] * SIN_T + y1 * COS_T;
          const latitude = Math.asin(Math.max(-1, Math.min(1, -gy)));
          lon[k] = (Math.atan2(gx, z1) / (2 * Math.PI) + 0.5) * tw;
          row[k] = Math.min(th - 1, Math.max(0, Math.floor((0.5 - latitude / Math.PI) * th))) * tw;
        }
        builtPitch = p;
      };

      const frame = ctx.createImageData(size, size);
      const out = frame.data;
      const draw = () => {
        // (Written so the first frame builds too: builtPitch starts as NaN.)
        if (!(Math.abs(pitch - builtPitch) <= 0.004)) build(pitch);
        const offset = yaw * tw;
        for (let k = 0; k < count; k++) {
          let u = (lon[k] + offset) % tw;
          if (u < 0) u += tw;
          const t = (row[k] + (u | 0)) * 4;
          const o = idx[k] * 4;
          const s = lights[k];
          out[o] = tex[t] * s;
          out[o + 1] = tex[t + 1] * s;
          out[o + 2] = tex[t + 2] * s;
          out[o + 3] = alphas[k];
        }
        ctx.putImageData(frame, 0, 0);
        placeMarkers();
      };

      let last = performance.now();
      const loop = (now: number) => {
        if (cancelled) return;
        const dt = Math.min(0.1, (now - last) / 1000);
        last = now;
        if (visible) {
          if (!dragging) {
            if (target && !reduceMotion) {
              // Coast, then ease back to the focus with a gentle sway.
              velocity *= Math.exp(-dt * 3);
              const swayYaw = homeYaw + 0.03 * Math.sin(now / 2600);
              let diff = swayYaw - yaw;
              diff -= Math.round(diff); // shortest way round
              yaw = (((yaw + velocity * dt + diff * Math.min(1, dt * 1.4)) % 1) + 1) % 1;
              pitch += (homePitch - pitch) * Math.min(1, dt * 1.4);
            } else {
              const cruise = reduceMotion ? 0 : AUTO_TURNS_PER_SECOND;
              velocity += (cruise - velocity) * Math.min(1, dt * 1.6);
              yaw = (((yaw + velocity * dt) % 1) + 1) % 1;
            }
          }
          draw();
        }
        raf = requestAnimationFrame(loop);
      };

      draw();
      raf = requestAnimationFrame(loop);
    };

    placeMarkers();
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(canvas);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
    };
  }, [markersKey, focusKey]);

  return (
    <div className={cn("relative size-full", className)}>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        title="Drag to spin the globe"
        className="block size-full cursor-grab touch-pan-y rounded-full active:cursor-grabbing"
      />
      {markers.map((place, i) => (
        <span
          key={place.label}
          ref={(el) => {
            markerRefs.current[i] = el;
          }}
          aria-hidden="true"
          className="pointer-events-none absolute flex items-center gap-2 opacity-0"
          style={{ transform: "translate(-6px, -50%)" }}
        >
          <span className="relative flex size-3 shrink-0">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-white/80 motion-reduce:animate-none" />
            <span className="relative inline-flex size-3 rounded-full border-2 border-black bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)]" />
          </span>
          <span className="rounded-full border border-white/25 bg-black/75 px-3 py-1 text-xs whitespace-nowrap text-white backdrop-blur-md">
            {place.label}
          </span>
        </span>
      ))}
    </div>
  );
}
