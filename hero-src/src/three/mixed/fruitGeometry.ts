/* =====================================================================
   MIXED FRUIT — orange, orange slice, pineapple and watermelon wedge,
   built in code like the strawberry and mango. Stem / crown up.
   ===================================================================== */

import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { range, seededRandom } from "@/lib/random";
import { canvasTexture, planarUV } from "../reveal/pieceShapes";
import { createLeaf } from "../strawberry/strawberryGeometry";
import type { BerryVariant } from "../strawberry/berryParts";

const TAU = Math.PI * 2;

function glossy(physical: boolean, look: THREE.MeshStandardMaterialParameters, clearcoat = 0.4): THREE.MeshStandardMaterial {
  return physical ? new THREE.MeshPhysicalMaterial({ ...look, clearcoat, clearcoatRoughness: 0.3 }) : new THREE.MeshStandardMaterial(look);
}
const leafMaterial = (color: string) => new THREE.MeshStandardMaterial({ color, roughness: 0.5, side: THREE.DoubleSide });

/* ---------- orange ---------- */

export function orange(detail: number, physical: boolean): BerryVariant {
  const pores = canvasTexture(512, (g, s) => {
    const rand = seededRandom(12);
    g.fillStyle = "#909090";
    g.fillRect(0, 0, s, s);
    for (let i = 0; i < 2600; i++) {
      g.fillStyle = `rgba(40,40,40,${range(rand, 0.15, 0.5)})`;
      g.beginPath();
      g.ellipse(rand() * s, rand() * s, range(rand, 1, 2), range(rand, 2, 3.6), 0, 0, TAU);
      g.fill();
    }
  });
  pores.colorSpace = THREE.NoColorSpace;
  const cap = [0, 1, 2, 3, 4].map((i) => createLeaf(0.2, 0.1, (i / 5) * TAU));
  const leaf = createLeaf(0.75, 0.2, 0.7);
  const stem = new THREE.CylinderGeometry(0.035, 0.05, 0.14, 8).translate(0, 0.05, 0);
  return [
    { geometry: new THREE.SphereGeometry(0.95, detail, Math.round(detail * 0.7)).scale(1, 0.94, 1), material: glossy(physical, { color: "#ff8605", bumpMap: pores, bumpScale: 1.6, roughness: 0.42 }) },
    { geometry: mergeGeometries([...cap, leaf, stem].map((g) => g.toNonIndexed()))!.translate(0, 0.9, 0), material: leafMaterial("#3f8f37") },
  ];
}

/** A round slice, both cut faces showing. */
export function orangeSlice(physical: boolean) {
  const map = canvasTexture(512, (g, s) => {
    g.translate(s / 2, s / 2);
    g.scale(s / 2, s / 2);
    const disc = (r: number, colour: string) => {
      g.fillStyle = colour;
      g.beginPath();
      g.arc(0, 0, r, 0, TAU);
      g.fill();
    };
    disc(1.02, "#ff8a00");
    disc(0.93, "#ffe9bd");
    const rand = seededRandom(4);
    const n = 10;
    for (let i = 0; i < n; i++) {
      g.save();
      g.rotate((i / n) * TAU);
      const half = Math.PI / n - 0.045;
      const segment = new Path2D();
      segment.moveTo(0.09, 0);
      segment.lineTo(Math.cos(half) * 0.8, Math.sin(half) * 0.8);
      segment.quadraticCurveTo(0.9, 0, Math.cos(half) * 0.8, -Math.sin(half) * 0.8);
      segment.closePath();
      g.lineJoin = "round";
      g.lineWidth = 0.05;
      const fill = g.createLinearGradient(0.05, 0, 0.86, 0);
      fill.addColorStop(0, "#ffc04a");
      fill.addColorStop(0.5, "#ff9d16");
      fill.addColorStop(1, "#ff8a08");
      g.fillStyle = g.strokeStyle = fill;
      g.fill(segment);
      g.stroke(segment);
      g.clip(segment); // juice cells
      for (let k = 0; k < 34; k++) {
        const r = range(rand, 0.2, 0.84);
        g.fillStyle = k % 2 ? "rgba(255,222,130,.42)" : "rgba(240,105,0,.26)";
        g.beginPath();
        g.ellipse(r, range(rand, -0.26, 0.26) * r, 0.075, 0.017, range(rand, -0.25, 0.25), 0, TAU);
        g.fill();
      }
      g.restore();
    }
    disc(0.05, "#fff0cc");
  });
  const face = glossy(physical, { map, roughness: 0.28, emissive: "#ff9a1a", emissiveMap: map, emissiveIntensity: 0.18 }, 0.7);
  const skin = new THREE.MeshStandardMaterial({ color: "#ff8605", roughness: 0.45 });
  // cylinder groups: side, top, bottom
  return { geometry: new THREE.CylinderGeometry(0.95, 0.95, 0.17, 56).rotateX(Math.PI / 2) as THREE.BufferGeometry, material: [skin, face, face] as THREE.Material[] };
}

/* ---------- pineapple ---------- */

export function pineapple(detail: number, physical: boolean): BerryVariant {
  const size = physical ? 1024 : 512;
  const [cols, rows] = [11, 8];
  /** draws the diamond pattern; `eye` paints one "eye" of the skin */
  const pattern = (g: CanvasRenderingContext2D, s: number, eye: (w: number, h: number) => void) => {
    const [w, h] = [s / cols, s / rows];
    for (let j = -1; j <= rows * 2 + 1; j++)
      for (let i = -1; i <= cols; i++) {
        g.save();
        g.translate((i + (j % 2 ? 0.5 : 0) + 0.5) * w, (j / 2) * h);
        g.beginPath();
        g.moveTo(0, -h / 2);
        g.lineTo(w / 2, 0);
        g.lineTo(0, h / 2);
        g.lineTo(-w / 2, 0);
        g.closePath();
        g.clip();
        eye(w, h);
        g.restore();
      }
  };
  const map = canvasTexture(size, (g, s) =>
    pattern(g, s, (w, h) => {
      const fill = g.createRadialGradient(0, h * 0.06, 0, 0, 0, h * 0.5);
      fill.addColorStop(0, "#ffd24a");
      fill.addColorStop(0.45, "#f3a51f");
      fill.addColorStop(0.8, "#c9741a");
      fill.addColorStop(1, "#6d5a1c");
      g.fillStyle = fill;
      g.fillRect(-w, -h, w * 2, h * 2);
      g.fillStyle = "#8a4d14";
      g.beginPath();
      g.moveTo(-w * 0.09, h * 0.05);
      g.quadraticCurveTo(0, h * 0.12, w * 0.09, h * 0.05);
      g.lineTo(0, -h * 0.17);
      g.fill();
    }),
  );
  const bump = canvasTexture(512, (g, s) =>
    pattern(g, s, (w, h) => {
      const fill = g.createRadialGradient(0, 0, 0, 0, 0, h * 0.46);
      fill.addColorStop(0, "#fff");
      fill.addColorStop(1, "#000");
      g.fillStyle = fill;
      g.fillRect(-w, -h, w * 2, h * 2);
    }),
  );
  bump.colorSpace = THREE.NoColorSpace;
  const profile = [[0, -0.95], [0.24, -0.93], [0.42, -0.78], [0.51, -0.5], [0.53, -0.2], [0.49, 0.1], [0.36, 0.32], [0.16, 0.41], [0, 0.42]];
  const points = new THREE.SplineCurve(profile.map(([x, y]) => new THREE.Vector2(x, y))).getPoints(Math.round(detail * 0.7));
  points[0].x = points[points.length - 1].x = 0;
  const crown: THREE.BufferGeometry[] = [];
  for (const [n, length, rise, y] of [[9, 0.44, 0.45, 0.36], [8, 0.58, 0.85, 0.38], [6, 0.7, 1.2, 0.4], [3, 0.74, 1.42, 0.4]])
    for (let i = 0; i < n; i++) crown.push(createLeaf(length, -rise, (i / n) * TAU + n).translate(0, y, 0));
  return [
    { geometry: new THREE.LatheGeometry(points, detail), material: glossy(physical, { map, bumpMap: bump, bumpScale: 7, roughness: 0.5 }, 0.2) },
    { geometry: mergeGeometries(crown.map((g) => g.toNonIndexed()))!, material: leafMaterial("#3d8a4a") },
  ];
}

/* ---------- watermelon wedge ---------- */

export function watermelon(physical: boolean): BerryVariant {
  const [tip, radius, half] = [-0.92, 1.62, 0.52];
  const shape = new THREE.Shape();
  shape.moveTo(0, tip);
  shape.lineTo(Math.cos(Math.PI / 2 - half) * radius, tip + Math.sin(Math.PI / 2 - half) * radius); // needed: a first arc would replace the tip
  shape.absarc(0, tip, radius, Math.PI / 2 - half, Math.PI / 2 + half, false);
  shape.closePath();
  const geometry = planarUV(new THREE.ExtrudeGeometry(shape, { depth: 0.26, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.03, bevelSegments: 2, curveSegments: 28 }));
  const map = canvasTexture(512, (g, s) => {
    g.setTransform(s / 2, 0, 0, -s / 2, s / 2, s / 2); // -1…1 units, y up
    const fill = g.createRadialGradient(0, tip, 0, 0, tip, radius + 0.04);
    for (const [at, colour] of [[0, "#ff5a5f"], [0.55, "#f23a48"], [0.8, "#f4525a"], [0.86, "#ffc2b4"], [0.9, "#f4f7d2"], [0.945, "#a9d56e"], [0.97, "#2f7d32"], [1, "#1f5f28"]] as const) fill.addColorStop(at, colour);
    g.fillStyle = fill;
    g.fillRect(-1, -1, 2, 2);
    for (const [r, n] of [[0.62, 3], [0.9, 4], [1.16, 5]])
      for (let i = 0; i < n; i++) {
        const a = Math.PI / 2 + ((i + 0.5) / n - 0.5) * half * 1.7;
        g.save();
        g.translate(Math.cos(a) * r, tip + Math.sin(a) * r);
        g.rotate(a - Math.PI / 2);
        g.fillStyle = "#2a1512";
        g.beginPath();
        g.ellipse(0, 0, 0.028, 0.055, 0, 0, TAU);
        g.fill();
        g.restore();
      }
  });
  // edge: green round the rind, red along the two cuts
  const pos = geometry.getAttribute("position");
  const colours = new Float32Array(pos.count * 3);
  const [rind, flesh] = [new THREE.Color("#2b7a30"), new THREE.Color("#ee3c49")];
  for (let i = 0; i < pos.count; i++) (Math.hypot(pos.getX(i), pos.getY(i) - tip) > radius - 0.06 ? rind : flesh).toArray(colours, i * 3);
  geometry.setAttribute("color", new THREE.BufferAttribute(colours, 3));
  return [{ geometry, material: [glossy(physical, { map, roughness: 0.35 }, 0.5), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45 })] }];
}
