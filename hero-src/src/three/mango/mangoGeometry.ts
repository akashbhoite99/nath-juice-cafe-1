/* =====================================================================
   MANGO — whole fruit, wedge and "hedgehog" half, all built in code
   (no downloads), in the same units as the strawberry: about 1.9 tall,
   stem up. Scenes treat them exactly like strawberries.
   ===================================================================== */

import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { range, seededRandom } from "@/lib/random";
import { createLeaf } from "../strawberry/strawberryGeometry";
import type { BerryVariant } from "../strawberry/berryParts";

/* ---------- whole mango ---------- */

/** Side profile, tip (bottom) → stem. x = radius, y = height. */
const PROFILE = [[0, -1], [0.2, -0.95], [0.42, -0.79], [0.6, -0.5], [0.7, -0.14], [0.73, 0.2], [0.67, 0.52], [0.5, 0.77], [0.26, 0.9], [0, 0.9]];

function mangoBody(detail: number) {
  const points = new THREE.SplineCurve(PROFILE.map(([x, y]) => new THREE.Vector2(x, y))).getPoints(Math.round(detail * 0.8));
  points[0].x = points[points.length - 1].x = 0;
  const g = new THREE.LatheGeometry(points, detail);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const [x, y, z] = [pos.getX(i), pos.getY(i), pos.getZ(i)];
    const low = Math.max(0, -y - 0.2);
    pos.setXYZ(
      i,
      x + 0.1 - 0.2 * y * y + low * low * 0.42, // gentle kidney curve, ending in the little beak
      y + x * 0.13 * Math.max(0, y), // one shoulder higher than the other
      z * 0.84, // mangoes are a little flat
    );
  }
  g.computeVertexNormals();
  // the first and last columns meet at the back: give them one shared normal, so no seam shows
  const n = g.attributes.normal;
  const row = points.length;
  const last = detail * row;
  const v = new THREE.Vector3();
  for (let j = 0; j < row; j++) {
    v.set(n.getX(j) + n.getX(last + j), n.getY(j) + n.getY(last + j), n.getZ(j) + n.getZ(last + j)).normalize();
    n.setXYZ(j, v.x, v.y, v.z);
    n.setXYZ(last + j, v.x, v.y, v.z);
  }
  return g;
}

/** Golden skin, a red blush on the sunny shoulder, a green hint, fine pale speckles. */
function mangoSkin(size: number, seed: number, blush: number) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const c = canvas.getContext("2d")!;
  const rand = seededRandom(seed);
  const base = c.createLinearGradient(0, 0, 0, size);
  base.addColorStop(0, "#f28a1c");
  base.addColorStop(0.3, "#fb9d14");
  base.addColorStop(0.7, "#ffb01c");
  base.addColorStop(1, "#e9b32a");
  c.fillStyle = base;
  c.fillRect(0, 0, size, size);
  const blob = (x: number, y: number, r: number, colour: string) => {
    for (const dx of [-size, 0, size]) { // repeated across the wrap, so no seam
      const g = c.createRadialGradient(x + dx, y, 0, x + dx, y, r);
      g.addColorStop(0, colour);
      g.addColorStop(1, colour.replace(/[\d.]+\)$/, "0)"));
      c.fillStyle = g;
      c.fillRect(0, 0, size, size);
    }
  };
  blob(size * 0.3, size * 0.16, size * 0.46, `rgba(214, 38, 22, ${blush})`);
  blob(size * 0.48, size * 0.3, size * 0.32, `rgba(226, 62, 24, ${blush * 0.7})`);
  blob(size * 0.85, size * 0.62, size * 0.3, "rgba(150, 170, 40, 0.38)");
  for (let i = 0; i < 26; i++) blob(rand() * size, rand() * size, size * range(rand, 0.04, 0.1), i % 2 ? "rgba(255, 205, 70, 0.16)" : "rgba(205, 85, 15, 0.12)");
  for (let i = 0; i < 620; i++) {
    c.fillStyle = `rgba(255, 236, 170, ${range(rand, 0.25, 0.6)})`;
    c.beginPath();
    c.ellipse(rand() * size, rand() * size, size * 0.0014, size * range(rand, 0.002, 0.0034), 0, 0, Math.PI * 2);
    c.fill();
  }
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

function painted(g: THREE.BufferGeometry, colour: string) {
  const col = new THREE.Color(colour);
  const n = g.attributes.position.count;
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) col.toArray(out, i * 3);
  g.setAttribute("color", new THREE.BufferAttribute(out, 3));
  return g;
}

function stemAndLeaf() {
  const stem = new THREE.CylinderGeometry(0.03, 0.055, 0.24, 8).translate(0, 0.1, 0).rotateZ(-0.2);
  const leaf = createLeaf(0.95, 0.32, 0.9).translate(0, 0.12, 0);
  return mergeGeometries([painted(stem.toNonIndexed(), "#6b4a24"), painted(leaf.toNonIndexed(), "#3b8f35")])!.translate(-0.04, 0.88, 0);
}

export function mangoVariant(detail: number, physical: boolean, seed: number, blush: number): BerryVariant {
  const map = mangoSkin(physical ? 1024 : 512, seed, blush);
  const skin = physical
    ? new THREE.MeshPhysicalMaterial({ map, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.4, sheen: 0.3, sheenColor: new THREE.Color("#ffd27a") })
    : new THREE.MeshStandardMaterial({ map, roughness: 0.45 });
  return [
    { geometry: mangoBody(detail), material: skin },
    { geometry: stemAndLeaf(), material: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, side: THREE.DoubleSide }) },
  ];
}

/* ---------- flesh ---------- */

function fleshMaterial(physical: boolean) {
  const look = { vertexColors: true, roughness: 0.3, emissive: "#ffa000", emissiveIntensity: 0.22 }; // juicy: light glows through a little
  return physical ? new THREE.MeshPhysicalMaterial({ ...look, clearcoat: 0.7, clearcoatRoughness: 0.18 }) : new THREE.MeshStandardMaterial(look);
}
const skinMaterial = () => new THREE.MeshStandardMaterial({ color: "#f08a18", roughness: 0.45, side: THREE.DoubleSide });

/** A grid of points turned into a surface. */
function surface(nu: number, nv: number, at: (u: number, v: number) => [number, number, number], colour?: (u: number, v: number) => THREE.Color) {
  const g = new THREE.PlaneGeometry(1, 1, nu, nv);
  const pos = g.attributes.position;
  const cols = new Float32Array(pos.count * 3);
  for (let j = 0, i = 0; j <= nv; j++)
    for (let k = 0; k <= nu; k++, i++) {
      pos.setXYZ(i, ...at(k / nu, j / nv));
      colour?.(k / nu, j / nv).toArray(cols, i * 3);
    }
  if (colour) g.setAttribute("color", new THREE.BufferAttribute(cols, 3));
  g.computeVertexNormals();
  return g;
}

/** A long wedge: skin outside, two cut faces, hollow where the stone was. */
export function mangoWedge(physical: boolean): BerryVariant {
  const half = 0.62; // half the wedge's angle
  const point = (r: number, phi: number, t: number): [number, number, number] => {
    const a = 0.04 + t * (Math.PI - 0.08);
    const R = Math.sin(a) * (0.24 + 0.76 * r);
    return [R * Math.cos(phi) * 0.78, Math.cos(a), R * Math.sin(phi) * 0.78];
  };
  const [deep, bright, rim, c] = [new THREE.Color("#ffa31a"), new THREE.Color("#ffc235"), new THREE.Color("#ffe07a"), new THREE.Color()];
  const flesh = (u: number, v: number) => {
    c.lerpColors(deep, bright, Math.min(1, u * 1.5));
    if (u > 0.82) c.lerp(rim, (u - 0.82) / 0.18);
    return c.multiplyScalar(0.96 + 0.04 * Math.sin(v * 70 + u * 9)); // faint fibres
  };
  const faces = mergeGeometries([
    surface(14, 40, (u, v) => point(u, half, v), flesh),
    surface(14, 40, (u, v) => point(1 - u, -half, v), (u, v) => flesh(1 - u, v)),
    surface(8, 40, (u, v) => point(0, -half + u * 2 * half, v), (_, v) => flesh(0, v)),
  ])!;
  const material = fleshMaterial(physical);
  material.side = THREE.DoubleSide;
  return [
    { geometry: faces, material },
    { geometry: surface(16, 40, (u, v) => point(1, half - u * 2 * half, v)), material: skinMaterial() },
  ];
}

/** Half a mango scored into cubes and turned out, for the floating pieces. */
export function mangoHalf(physical: boolean) {
  const dome = (x: number, y: number) => 0.3 * (1 - (x / 0.85) ** 2 - (y / 1.15) ** 2);
  const flesh: THREE.BufferGeometry[] = [painted(new THREE.SphereGeometry(1, 32, 20).scale(0.75, 1.0, 0.2).translate(0, 0, 0.03).toNonIndexed(), "#f99c12")];
  const [m, q, up, dir] = [new THREE.Matrix4(), new THREE.Quaternion(), new THREE.Vector3(0, 0, 1), new THREE.Vector3()];
  const pitch = 0.265;
  const colours = ["#ffbb2b", "#ffc438", "#ffcd48"];
  for (let i = -2; i <= 2; i++)
    for (let j = -3; j <= 3; j++) {
      const [x, y] = [i * pitch, j * pitch];
      const edge = (x / 0.74) ** 2 + (y / 0.98) ** 2;
      if (edge > 0.98) continue;
      const size = 0.225 * (1 - 0.22 * edge);
      dir.set(x * 0.75, y * 0.5, 1).normalize(); // cubes fan out as the half is turned inside out
      m.compose(new THREE.Vector3(x * 1.02, y, dome(x, y) + 0.02), q.setFromUnitVectors(up, dir), new THREE.Vector3(1, 1, 1));
      const cube = new RoundedBoxGeometry(size, size, 0.36, physical ? 2 : 1, 0.045);
      flesh.push(painted((cube.index ? cube.toNonIndexed() : cube).applyMatrix4(m), colours[(i * 2 + j + 9) % 3]));
    }
  const skin = painted(new THREE.SphereGeometry(1, 32, 20).scale(0.83, 1.08, 0.2).translate(0, 0, -0.07).toNonIndexed(), "#ffffff");
  for (const g of [...flesh, skin]) g.clearGroups();
  return {
    geometry: mergeGeometries([mergeGeometries(flesh)!, skin], true)!,
    material: [fleshMaterial(physical), skinMaterial()] as THREE.Material[],
  };
}
