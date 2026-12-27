/* =====================================================================
   BERRY MOTION — where every strawberry is, for a given scroll progress
   `p` and clock time `t`. Pure maths, no rendering, so it can be checked
   by `npm run check:motion`.

   The rule that keeps it smooth: at every hand-over (float → fall →
   plunge → resurface) BOTH the position and the speed match, so nothing
   ever jumps or changes direction abruptly.
   ===================================================================== */

import { CAMERA_Z, MILK_Y } from "@/config/scene";
import { local } from "@/config/timeline";
import { clamp01, smooth, smoothstep, swirlAmount, type FallPlan } from "../story";

export type BerryMotion = {
  nx: number; // -1…1 across the screen
  ny: number; // -1…1 up the screen
  z: number; // depth (negative = further away)
  scale: number;
  spinSpeed: number;
  bobSpeed: number;
  bobAmount: number;
  phase: number;
  lift: number; // how far it rises while scrolling through scene 1
};

export type BerryPose = { x: number; y: number; z: number; angle: number; scale: number };

/* ---- feel: safe to tweak ---- */
const TUMBLE = 11; // extra turning during the fall
const SINK_DEPTH = 2.2; // how deep the berries that stay under go
const DIP_DEPTH = 1.0; // how deep the ones that come back up go
const REST_DEPTH = 0.35; // how low those then sit in the milk
const SPIN_FADE = 0.03; // how quickly the milk slows the tumbling

export function berryPose(b: BerryMotion, f: FallPlan, p: number, t: number, halfW: number, halfH: number, out: BerryPose) {
  // --- Scene 1: float. Two slow waves of unrelated length per axis, so the
  // drift never visibly repeats (further berries spread wider) ---
  const depth = (CAMERA_Z - b.z) / CAMERA_Z;
  const w = t * b.bobSpeed;
  const intro = smooth(local(p, "intro"));
  const floatX = b.nx * halfW * depth + (Math.cos(w * 0.61 + b.phase) * 0.5 + Math.sin(w * 0.27 + b.phase * 2.3) * 0.35) * b.bobAmount;
  const floatY = b.ny * halfH * depth + (Math.sin(w * 0.83 + b.phase) * 0.8 + Math.sin(w * 0.37 + b.phase * 1.7) * 0.35) * b.bobAmount + intro * b.lift;
  const floatZ = b.z + Math.sin(w * 0.43 + b.phase * 1.3) * b.bobAmount * 0.6;

  // --- Scene 2: fall. Sideways it eases in and out; downward it
  // accelerates like gravity ---
  const span = f.p1 - f.p0;
  const u = clamp01((p - f.p0) / span);
  const drift = smooth(u);
  const landX = Math.cos(f.landA) * f.landR;
  const landZ = Math.sin(f.landA) * f.landR;
  out.x = floatX + (landX - floatX) * drift;
  out.y = floatY + (MILK_Y - floatY) * u * u;
  out.z = floatZ + (landZ - floatZ) * drift;
  out.angle = t * b.spinSpeed + b.spinSpeed * (intro * 4 + u * u * TUMBLE);
  out.scale = b.scale;

  // --- Scene 3: in the milk ---
  const after = p - f.p1;
  if (after > 0) {
    // it enters at the speed it was falling, then the milk brakes it
    const impactSpeed = (2 * (floatY - MILK_Y)) / span;
    const maxDepth = f.surfaces ? DIP_DEPTH : SINK_DEPTH;
    const dip = maxDepth * (1 - Math.exp((-impactSpeed * after) / maxDepth));
    // the tumbling is braked the same way
    out.angle += b.spinSpeed * ((2 * TUMBLE) / span) * SPIN_FADE * (1 - Math.exp(-after / SPIN_FADE));

    if (f.surfaces) {
      // float back up half-submerged and get carried round by the whirlpool
      const rise = smoothstep(0.012, 0.075, after);
      const start = smoothstep(0, 0.05, after); // the whirlpool takes hold gradually
      const swirl = swirlAmount(p) * start;
      const a = f.landA + after * (28 * swirl + 4 * start);
      const r = f.landR * (1 - 0.25 * swirl);
      out.x = Math.cos(a) * r;
      out.z = Math.sin(a) * r;
      out.y = MILK_Y - dip * (1 - rise) + (Math.sin(t * 1.4 + b.phase) * 0.05 - REST_DEPTH) * rise;
      out.angle += after * start * 6 * Math.sign(b.spinSpeed);
      out.scale *= 1 - smoothstep(0.615, 0.66, p); // melts away as the camera leaves
    } else {
      out.y = MILK_Y - dip;
      out.scale *= 1 - smoothstep(0.015, 0.05, after); // already hidden under the milk
    }
  }
  return out;
}

/** Garnish (scene 5): height above its resting place for amount g (0 → 1).
    It is set down softly: slows into place instead of bouncing. */
export const garnishHeight = (g: number) => 3.4 * (1 - smooth(g)) * (1 - g);
/** …and it grows in from nothing, so it never pops into view. */
export const garnishGrow = (g: number) => smoothstep(0, 0.3, g);
