/* =====================================================================
   FLOATING PIECES — where the slices, leaves and extra berries
   sit on the opening screen and round the finished milkshake.

   x / y are screen positions: -1…1 from edge to edge, 0 = the middle.
   z is depth (positive = nearer). Pure maths, like berryMotion.ts.
   ===================================================================== */

import { CAMERA_Z, GLASS_Y } from "@/config/scene";
import { smoothstep } from "../story";

export type Spot = { x: number; y: number; z: number; size: number };
export type Pose = { x: number; y: number; z: number; scale: number; angle: number; tilt: number };

/** Final camera pose (scene 5); CameraRig.tsx uses it too. */
export const revealView = (portrait: boolean) => ({
  angle: 0.5,
  distance: portrait ? 16 : 11.5,
  lookY: GLASS_Y + (portrait ? 1 : 2.1),
});

const HALF = Math.tan((17.5 * Math.PI) / 180); // half the camera's 35° view

const s = (x: number, y: number, z: number, size: number): Spot => ({ x, y, z, size });

/* Round the milkshake. The bottom corners stay free for the headline and button. */
export const revealSpots = {
  landscape: {
    berries: [s(-0.55, 0.42, 1, 0.5), s(0.62, 0.3, 0.6, 0.42), s(-0.3, 0.52, -1.5, 0.3), s(0.86, 0.5, -1, 0.34)],
    slices: [s(0.36, 0.5, 1.2, 0.56), s(-0.33, 0.02, 1, 0.5), s(-0.84, 0.12, -0.5, 0.46)],
    leaves: [s(-0.8, 0.5, 0, 0.5), s(0.4, -0.32, 1, 0.55), s(0.84, 0.0, 0.5, 0.6), s(-0.2, -0.62, 1.2, 0.42), s(-0.5, -0.06, -1, 0.4)],
  },
  portrait: {
    berries: [s(-0.72, 0.5, 1, 0.5), s(0.76, 0.24, 0.6, 0.44)],
    slices: [s(0.66, 0.56, 1, 0.6), s(-0.76, 0.06, 1, 0.5)],
    leaves: [s(-0.42, 0.58, -1, 0.4), s(0.8, -0.06, 0.5, 0.55), s(-0.72, -0.2, 0.5, 0.5)],
  },
};

/* Opening screen: a few among the berries, clear of the headline. */
export const introSpots = {
  landscape: {
    slices: [s(-0.7, -0.26, 0.8, 0.36), s(0.68, -0.24, 0.6, 0.38), s(0.4, 0.62, -1, 0.42)],
    leaves: [s(-0.4, -0.8, 0, 0.5), s(0.74, 0.02, -1, 0.5), s(-0.9, 0.3, -1, 0.5), s(0.2, 0.08, -2, 0.4)],
  },
  portrait: {
    slices: [s(0.72, 0.07, 0.5, 0.26), s(-0.86, -0.04, 0, 0.22)],
    leaves: [s(-0.68, 0.07, 0, 0.26), s(0.84, -0.58, 0, 0.24)],
  },
};

export type PieceKind = "slices" | "leaves";

/** Gentle endless drift, different for every piece. */
function drift(out: Pose, i: number, t: number) {
  const k = i * 2.4;
  out.x += Math.sin(t * 0.37 + k) * 0.07;
  out.y += Math.sin(t * 0.52 + k * 1.7) * 0.1;
  out.angle = k + t * (i % 2 ? 0.16 : -0.13);
  out.tilt = Math.sin(t * 0.33 + k) * 0.35;
}

/** A piece on the opening screen. The camera then drops away and leaves it behind. */
export function introPose(spot: Spot, i: number, p: number, t: number, aspect: number, out: Pose): Pose {
  const half = HALF * (CAMERA_Z - spot.z);
  out.x = spot.x * half * aspect;
  out.y = spot.y * half + smoothstep(0, 0.24, p) * 0.5;
  out.z = spot.z;
  out.scale = spot.size * (1 - smoothstep(0.27, 0.36, p));
  drift(out, i, t);
  return out;
}

/** A piece round the finished milkshake: glides out from behind the glass and grows. */
export function revealPose(spot: Spot, i: number, p: number, t: number, aspect: number, out: Pose): Pose {
  const view = revealView(aspect < 0.9);
  const g = smoothstep(0.84 + (i % 5) * 0.008, 0.95 + (i % 5) * 0.008, p);
  const half = HALF * (view.distance - spot.z);
  const spread = 0.35 + 0.65 * g;
  const right = spot.x * half * aspect * spread;
  const c = Math.cos(view.angle);
  const n = Math.sin(view.angle);
  out.x = right;
  out.y = view.lookY + spot.y * half * spread;
  out.z = spot.z;
  out.scale = spot.size * g;
  drift(out, i, t);
  // turn the screen-facing layout to where the camera ends up
  const x = out.x;
  out.x = x * c + out.z * n;
  out.z = out.z * c - x * n;
  return out;
}
