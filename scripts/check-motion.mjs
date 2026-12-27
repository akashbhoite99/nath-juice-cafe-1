/* Checks that no strawberry ever jumps: sweeps the whole story in tiny steps
   and fails if any berry's position or speed changes abruptly. */
import { build } from "esbuild";

export async function load(source) {
  const r = await build({ stdin: { contents: source, resolveDir: "hero-src/src", loader: "ts" }, bundle: true, write: false, format: "esm", tsconfig: "hero-src/tsconfig.json" });
  return import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
}

export const SOURCE = `
export { berryPose, garnishHeight, garnishGrow } from "@/three/strawberry/berryMotion";
export { createFallPlan, garnishAmount } from "@/three/story";
export { introPose, introSpots, revealPose, revealSpots } from "@/three/reveal/revealMotion";
export { stepProgress } from "@/lib/progress";
export { seededRandom, range } from "@/lib/random";
export { smoothing } from "@/config/timeline";`;

const HALF_H = Math.tan((17.5 * Math.PI) / 180) * 9;
export function sampleBerries({ createFallPlan, seededRandom, range }, n = 28) {
  const rand = seededRandom(7);
  return createFallPlan(n).map((plan) => ({
    plan,
    b: { nx: range(rand, -1, 1), ny: range(rand, -1, 1), z: range(rand, -6, 3), scale: 0.35, spinSpeed: range(rand, 0.12, 0.35), bobSpeed: range(rand, 0.4, 0.8), bobAmount: range(rand, 0.08, 0.2), phase: rand() * 6.28, lift: range(rand, 0.3, 0.9) },
  }));
}

/** Largest instant jump in position, size and speed over the whole story.
    `scale` jumps are counted only while the berry could be seen. */
export function measure(pose, berries) {
  const dp = 1e-6;
  const worst = { position: 0, size: 0, speed: 0 };
  const at = (x, p) => ({ ...pose(x.b, x.plan, p, 5, HALF_H * 1.7, HALF_H, {}) });
  const gap = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
  for (const x of berries) {
    // the only places a jump can hide are the hand-over points
    for (const p of [0.2, 0.4, 0.6, 0.62, 0.66, x.plan.p0, x.plan.p1, x.plan.p1 + 0.03, x.plan.p1 + 0.04]) {
      const [a, b, c, d] = [at(x, p - 2 * dp), at(x, p - dp), at(x, p + dp), at(x, p + 2 * dp)];
      worst.position = Math.max(worst.position, b.scale > 0.01 ? gap(b, c) : 0);
      worst.size = Math.max(worst.size, Math.abs(b.scale - c.scale) / x.b.scale);
      const v = (m, n) => ["x", "y", "z"].map((k) => (n[k] - m[k]) / dp);
      const [v1, v2] = [v(a, b), v(c, d)];
      if (b.scale > 0.01 && gap(b, c) < 1e-3) worst.speed = Math.max(worst.speed, Math.hypot(...v1.map((q, i) => q - v2[i])));
    }
  }
  return worst;
}

if (import.meta.url === new URL(process.argv[1].replaceAll("\\", "/"), "file:///").href || process.argv[1].endsWith("check-motion.mjs")) {
  const m = await load(SOURCE);
  const w = measure(m.berryPose, sampleBerries(m));
  console.log("largest jump  position %s  size %s  speed %s", w.position.toFixed(5), w.size.toFixed(5), w.speed.toFixed(3));
  // floating pieces: sweep both screens and look for jumps, or pieces that
  // are still visible at the moment they are swapped (p = 0.36 and 0.84)
  let piece = 0;
  for (const [pose, spots, from, to, hidden] of [[m.introPose, m.introSpots, 0, 0.36, 0.36], [m.revealPose, m.revealSpots, 0.8, 1, 0.8]]) {
    for (const aspect of [0.46, 1.78]) {
      Object.values(spots[aspect < 0.9 ? "portrait" : "landscape"]).flat().forEach((spot, i) => {
        piece = Math.max(piece, pose(spot, i, hidden, 5, aspect, {}).scale);
        for (let p = from; p < to; p += 0.0005) {
          const [a, b] = [pose(spot, i, p, 5, aspect, {}), pose(spot, i, p + 0.0005, 5, aspect, {})];
          piece = Math.max(piece, Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z, a.scale - b.scale) / 40);
        }
      });
    }
  }
  console.log("floating pieces: largest step %s", piece.toFixed(5));
  const ok = piece < 0.002 && w.position < 0.001 && w.size < 0.001 && w.speed < 1;
  console.log(ok ? "OK: the strawberries move without jumps" : "FAILED: a strawberry jumps");
  process.exit(ok ? 0 : 1);
}
