/* =====================================================================
   Glass shape — one place that defines the milkshake glass profile, so
   the glass, the milkshake inside it, the cream and the condensation all
   line up. Sizes come from glassLook in src/config/scene.ts.
   Coordinates are local to the glass: y = 0 is the bottom of the glass.
   ===================================================================== */

import * as THREE from "three";
import { glassLook } from "@/config/scene";

export const WALL = 0.05; // glass thickness
export const BASE = 0.3; // thick heavy base, like a real soda glass
export const H = glassLook.height;

/** Outer radius at height y (slight tulip curve) */
export function outerRadius(y: number) {
  const t = THREE.MathUtils.clamp(y / H, 0, 1);
  return glassLook.bottomRadius + (glassLook.topRadius - glassLook.bottomRadius) * Math.pow(t, 1.35);
}
/** Inner radius at height y */
export const innerRadius = (y: number) => outerRadius(y) - WALL;

/** Height of the inside floor and the top of the milkshake when full */
export const FLOOR = BASE;
export const FULL = BASE + (H - BASE) * glassLook.fillTo;

/** Lathe profile of the whole glass (outside, rim, inside, floor). */
export function glassProfile(steps = 32) {
  const pts: THREE.Vector2[] = [];
  pts.push(new THREE.Vector2(0, 0));
  // rounded bottom edge
  for (let i = 0; i <= 4; i++) {
    const a = (-Math.PI / 2) * (1 - i / 4);
    pts.push(new THREE.Vector2(outerRadius(0) - 0.06 + Math.cos(a) * 0.06, 0.06 + Math.sin(a) * 0.06));
  }
  // outer wall going up
  for (let i = 1; i <= steps; i++) {
    const y = 0.06 + ((H - 0.06) * i) / steps;
    pts.push(new THREE.Vector2(outerRadius(y), y));
  }
  // rounded rim
  for (let i = 1; i < 6; i++) {
    const a = (Math.PI * i) / 6;
    pts.push(new THREE.Vector2(outerRadius(H) - WALL / 2 + (Math.cos(a) * WALL) / 2, H + Math.sin(a) * 0.025));
  }
  // inner wall going down
  for (let i = steps; i >= 0; i--) {
    const y = BASE + ((H - BASE) * i) / steps;
    pts.push(new THREE.Vector2(innerRadius(y), y));
  }
  pts.push(new THREE.Vector2(0, BASE));
  return pts;
}

/** Profile of the milkshake inside (a touch smaller than the inside wall). */
export function liquidProfile(steps = 24) {
  const pts: THREE.Vector2[] = [new THREE.Vector2(0, FLOOR + 0.005)];
  for (let i = 0; i <= steps; i++) {
    const y = FLOOR + 0.005 + ((H - FLOOR) * i) / steps;
    pts.push(new THREE.Vector2(innerRadius(y) - 0.008, y));
  }
  return pts;
}
