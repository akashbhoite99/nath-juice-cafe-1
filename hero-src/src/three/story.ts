/* =====================================================================
   STORY PLAN — shared, deterministic choreography for scenes 2 & 3.
   Everything is a function of scroll progress, so scrolling backwards
   plays the story in reverse and stopping freezes it like a
   high-speed product shot.

   • Each berry gets a fall window [p0, p1] (in global progress) and a
     landing point on the milk.
   • The first ("hero") berry lands in the centre and triggers the big
     milk crown splash; other landings make small splashes + ripples.
   ===================================================================== */

import { seededRandom, range } from "@/lib/random";
import { MILK_Y } from "@/config/scene";

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const smooth = (x: number) => x * x * (3 - 2 * x);
export const smoothstep = (a: number, b: number, x: number) => smooth(clamp01((x - a) / (b - a)));

/** Progress at which the hero berry hits the milk and the crown splash starts */
export const HERO_IMPACT = 0.43;
/** How long (in progress) the crown splash lasts */
export const CROWN_LENGTH = 0.1;

export type FallPlan = {
  p0: number; // starts falling
  p1: number; // hits the milk
  landR: number; // landing point, polar coords around the pool centre
  landA: number;
  surfaces: boolean; // bobs back up and swirls during mixing
};

export function createFallPlan(total: number): FallPlan[] {
  const rand = seededRandom(424242);
  const plan: FallPlan[] = [];
  for (let i = 0; i < total; i++) {
    const hero = i === 0;
    plan.push({
      p0: 0.2 + range(rand, 0, 0.06),
      p1: hero ? HERO_IMPACT : range(rand, 0.41, 0.53),
      landR: hero ? 0 : range(rand, 0.9, 3.4),
      landA: rand() * Math.PI * 2,
      surfaces: !hero && i % 3 === 1,
    });
  }
  return plan;
}

export type SplashEvent = {
  x: number;
  z: number;
  start: number; // progress
  strength: number; // 1 = hero crown
};

/** Splash events = berry landings (biggest first is the hero crown). */
export function createSplashEvents(plan: FallPlan[], max = 8): SplashEvent[] {
  return plan
    .map((f, i) => ({
      x: Math.cos(f.landA) * f.landR,
      z: Math.sin(f.landA) * f.landR,
      start: f.p1,
      strength: i === 0 ? 1 : 0.35,
    }))
    .sort((a, b) => b.strength - a.strength || a.start - b.start)
    .slice(0, max);
}

/** Rough height of the falling group of berries — the camera follows this. */
export function groupFallY(p: number) {
  const u = clamp01((p - 0.22) / (HERO_IMPACT + 0.03 - 0.22));
  return MILK_Y * u * u;
}

/** Pink mixing amount 0 → 1 */
export const mixAmount = (p: number) => smoothstep(0.47, 0.6, p);
/** Whirlpool strength 0 → 1 */
export const swirlAmount = (p: number) => smoothstep(0.46, 0.56, p);

export { MILK_Y };

/* ---------- Scenes 4–5 (glass → finished milkshake) ---------- */

/** Camera leaves the milk pool and rises to the glass */
export const glassIn = (p: number) => smoothstep(0.6, 0.665, p);
/** Pour stream: head falls in, later the tail leaves */
export const POUR = { start: 0.625, hit: 0.64, stop: 0.785, end: 0.805 };
/** Fill level of the glass 0 → 1 (eases out as it nears the top) */
export const fillLevel = (p: number) => {
  const u = clamp01((p - POUR.hit) / (0.795 - POUR.hit));
  return 1 - (1 - u) * (1 - u) * 0.15 - (1 - u) * 0.85; // mostly linear, gentle finish
};
/** Whipped cream being piped on (0 → 1) */
export const creamAmount = (p: number) => smoothstep(0.825, 0.9, p);
/** Straw sliding in (0 → 1) */
export const strawAmount = (p: number) => smoothstep(0.87, 0.925, p);
/** Garnish strawberry drops onto the cream (0 → 1) */
export const garnishAmount = (p: number) => clamp01((p - 0.895) / 0.065);
