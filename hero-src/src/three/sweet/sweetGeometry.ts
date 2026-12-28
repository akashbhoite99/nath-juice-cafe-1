/* =====================================================================
   CHOCOLATE, BROWNIE and ROSE PETALS, built in code (no downloads), in
   the same units as the fruit: about 1.9 across. The scenes treat them
   exactly like strawberries.
   ===================================================================== */

import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { range, seededRandom } from "@/lib/random";
import { canvasTexture } from "../reveal/pieceShapes";
import type { BerryPart, BerryVariant } from "../strawberry/berryParts";

function shiny(physical: boolean, look: THREE.MeshStandardMaterialParameters, clearcoat: number) {
  return physical ? new THREE.MeshPhysicalMaterial({ ...look, clearcoat, clearcoatRoughness: 0.25 }) : new THREE.MeshStandardMaterial(look);
}

/* ---------- chocolate ---------- */

const chocolateMaterial = (physical: boolean, color = "#6b3519") => shiny(physical, { color, roughness: 0.34, side: THREE.DoubleSide }, 0.5);

/** A piece broken off a bar: `cols` × `rows` raised squares on a slab. */
export function chocolatePiece(physical: boolean, cols: number, rows: number, color?: string): BerryVariant {
  const [w, h, gap] = [0.78, 0.62, 0.05];
  const parts: THREE.BufferGeometry[] = [new RoundedBoxGeometry(cols * w, rows * h, 0.16, 2, 0.04)];
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++) {
      const [x, y] = [(i - (cols - 1) / 2) * w, (j - (rows - 1) / 2) * h];
      const square = new THREE.Shape();
      const [a, b] = [w / 2 - gap - 0.08, h / 2 - gap - 0.08];
      square.moveTo(-a, -b).lineTo(a, -b).lineTo(a, b).lineTo(-a, b).closePath();
      parts.push(new THREE.ExtrudeGeometry(square, { depth: 0.02, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.08, bevelSegments: 3 }).translate(x, y, 0.14));
      // a stamped edge inside each square
      const [c, d] = [a * 0.72, b * 0.66];
      const stamp = new THREE.Shape();
      stamp.moveTo(-c, -d).lineTo(c, -d).lineTo(c, d).lineTo(-c, d).closePath();
      parts.push(new THREE.ExtrudeGeometry(stamp, { depth: 0.01, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2 }).translate(x, y, 0.27));
    }
  return [{ geometry: mergeGeometries(parts.map((g) => (g.index ? g.toNonIndexed() : g)))!, material: chocolateMaterial(physical, color) }];
}

/** A shaving: a thin sheet rolled up loosely. */
export function chocolateCurl(physical: boolean, color = "#7a4122"): BerryPart {
  const outer: THREE.Vector2[] = [];
  const inner: THREE.Vector2[] = [];
  const steps = 56;
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const a = u * Math.PI * 4.1;
    const r = 0.12 + u * 0.36;
    const thick = 0.045 * Math.sin(Math.PI * Math.min(1, 0.12 + u)) + 0.012;
    outer.push(new THREE.Vector2(Math.cos(a) * (r + thick), Math.sin(a) * (r + thick)));
    inner.push(new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r));
  }
  const geometry = new THREE.ExtrudeGeometry(new THREE.Shape([...outer, ...inner.reverse()]), { depth: 1.7, steps: 14, bevelEnabled: false });
  geometry.translate(0, 0, -0.85);
  const pos = geometry.getAttribute("position");
  for (let i = 0; i < pos.count; i++) {
    const z = pos.getZ(i);
    const k = 1 - 0.28 * (z / 0.85) ** 2 * (z > 0 ? 1 : 0.4); // one end rolled tighter
    pos.setXY(i, pos.getX(i) * k + Math.sin(z * 9) * 0.012, pos.getY(i) * k + z * z * 0.14);
  }
  geometry.computeVertexNormals();
  geometry.rotateY(1.05).rotateX(0.25); // lying across, open end half towards the camera
  return { geometry, material: chocolateMaterial(physical, color) };
}

/* ---------- brownie ---------- */

/** A thick square: shiny crackled top, dark crumbly sides, chocolate chips and nuts on top. */
export function brownie(physical: boolean, seed: number): BerryVariant {
  const size = physical ? 512 : 256;
  const crumbs = (dark: string, spots: string[], n: number) =>
    canvasTexture(size, (g, s) => {
      const rand = seededRandom(seed);
      g.fillStyle = dark;
      g.fillRect(0, 0, s, s);
      for (let i = 0; i < n; i++) {
        g.fillStyle = spots[i % spots.length];
        g.beginPath();
        g.ellipse(rand() * s, rand() * s, range(rand, 0.004, 0.022) * s, range(rand, 0.003, 0.014) * s, rand() * 3, 0, Math.PI * 2);
        g.fill();
      }
    });
  const sideMap = crumbs("#4a2413", ["rgba(24,9,4,.55)", "rgba(116,64,36,.5)", "rgba(80,40,22,.6)"], 900);
  const topMap = canvasTexture(size, (g, s) => {
    const rand = seededRandom(seed + 1);
    g.fillStyle = "#7d4526";
    g.fillRect(0, 0, s, s);
    for (let i = 0; i < 60; i++) {
      g.fillStyle = i % 2 ? "rgba(160,100,62,.22)" : "rgba(70,32,16,.2)";
      g.beginPath();
      g.arc(rand() * s, rand() * s, range(rand, 0.03, 0.12) * s, 0, Math.PI * 2);
      g.fill();
    }
    // the papery crust, cracked
    g.lineCap = "round";
    for (let i = 0; i < 30; i++) {
      let [x, y, a] = [rand() * s, rand() * s, rand() * Math.PI * 2];
      const width = range(rand, 0.004, 0.012) * s;
      for (let k = 0; k < 9; k++) {
        const [nx, ny] = [x + Math.cos(a) * s * 0.035, y + Math.sin(a) * s * 0.035];
        g.lineWidth = width * (1 - k / 10);
        for (const [colour, off] of [["rgba(196,140,98,.75)", -width * 0.7], ["#35170b", 0]] as const) {
          g.strokeStyle = colour;
          g.beginPath();
          g.moveTo(x, y + off);
          g.lineTo(nx, ny + off);
          g.stroke();
        }
        [x, y, a] = [nx, ny, a + range(rand, -0.8, 0.8)];
      }
    }
  });
  const body = new RoundedBoxGeometry(1.6, 0.86, 1.6, physical ? 6 : 4, 0.1);
  const pos = body.getAttribute("position");
  for (let i = 0; i < pos.count; i++) {
    const [x, y, z] = [pos.getX(i), pos.getY(i), pos.getZ(i)];
    const bump = Math.sin(x * 9 + seed) * Math.sin(z * 8 + seed * 2) * Math.sin(y * 7 + 1) * 0.035; // same input, same shift: no gaps
    pos.setXYZ(i, x * (1 + bump), y + (y > 0 ? Math.sin(x * 5 + seed) * Math.cos(z * 4) * 0.03 : 0), z * (1 + bump));
  }
  const side = new THREE.MeshStandardMaterial({ map: sideMap, bumpMap: sideMap, bumpScale: 5, roughness: 0.85 });
  const top = shiny(physical, { map: topMap, bumpMap: topMap, bumpScale: 2, roughness: 0.5 }, 0.12);

  const rand = seededRandom(seed + 7);
  const bits: THREE.BufferGeometry[] = [];
  const [chip, nut] = [new THREE.Color("#2c1108"), new THREE.Color("#d9a86c")];
  for (let i = 0; i < 11; i++) {
    const isNut = i % 3 === 0;
    const g = isNut ? new THREE.DodecahedronGeometry(0.12, 0).scale(1.3, 0.7, 0.9) : new THREE.ConeGeometry(0.11, 0.15, 14, 3).toNonIndexed();
    g.rotateY(rand() * 6).translate(-0.58 + ((i % 4) / 3) * 1.16 + range(rand, -0.09, 0.09), 0.46, -0.52 + Math.floor(i / 4) * 0.52 + range(rand, -0.1, 0.1));
    const colours = new Float32Array(g.getAttribute("position").count * 3);
    for (let k = 0; k < colours.length; k += 3) (isNut ? nut : chip).toArray(colours, k);
    g.setAttribute("color", new THREE.BufferAttribute(colours, 3));
    bits.push(g);
  }
  return [
    { geometry: body, material: [side, side, top, side, side, side] }, // box sides: +x, -x, top, bottom, +z, -z
    { geometry: mergeGeometries(bits)!, material: shiny(physical, { vertexColors: true, roughness: 0.45 }, 0.3) },
  ];
}

/** Brownie turned so its top and two sides show. */
export function brownieFacing(physical: boolean, seed = 21): BerryVariant {
  const parts = brownie(physical, seed);
  for (const p of parts) p.geometry.rotateY(0.7).rotateX(0.62);
  return parts;
}

/* ---------- rose petals ---------- */

/** One loose petal, cupped, with its lip curled back. */
export function rosePetal(physical: boolean, deep: string, pale: string, cup: number, lipCurl = 3): BerryPart {
  const map = canvasTexture(256, (g, s) => {
    const fill = g.createLinearGradient(0, s, 0, 0);
    fill.addColorStop(0, "#fff0cf"); // creamy where it joined the flower
    fill.addColorStop(0.16, pale);
    fill.addColorStop(0.62, deep);
    fill.addColorStop(1, pale);
    g.fillStyle = fill;
    g.fillRect(0, 0, s, s);
    g.lineWidth = 1.4;
    for (let i = -9; i <= 9; i++) {
      g.strokeStyle = i % 2 ? "rgba(255,255,255,.14)" : "rgba(120,0,50,.12)";
      g.beginPath();
      g.moveTo(s / 2 + i * 3, s);
      g.quadraticCurveTo(s / 2 + i * 9, s * 0.5, s / 2 + i * 14, 0);
      g.stroke();
    }
  });
  const geometry = new THREE.PlaneGeometry(2, 2, 18, 18);
  const pos = geometry.getAttribute("position");
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const v = (pos.getY(i) + 1) / 2;
    const width = v < 0.6 ? 0.16 + 0.7 * Math.sin((Math.PI / 2) * (v / 0.6)) : 0.86 * Math.sqrt(Math.max(0, 1 - ((v - 0.6) / 0.42) ** 2));
    const wx = x * width;
    const notch = 0.13 * Math.exp(-((wx / 0.2) ** 2)) * v ** 8;
    const lip = Math.max(0, v - 0.68);
    pos.setXYZ(i, wx, -0.95 + v * 1.8 - notch - lip * lip * 1.2, wx * wx * cup + (v - 0.45) ** 2 * 0.7 - lip * lip * lipCurl + Math.sin(wx * 7 + v * 5) * 0.025);
  }
  geometry.computeVertexNormals();
  const base = { map, side: THREE.DoubleSide, roughness: 0.55 };
  const material = physical ? new THREE.MeshPhysicalMaterial({ ...base, sheen: 0.7, sheenRoughness: 0.4, sheenColor: new THREE.Color(pale) }) : new THREE.MeshStandardMaterial(base);
  return { geometry, material };
}

/** Three petals laid together, for the top of the cream. */
export function petalTopping(physical: boolean): BerryPart {
  const { geometry, material } = rosePetal(physical, "#e2286d", "#ffb3d0", 0.4, 1);
  const petals = [[0.75, 0, -0.12], [-0.75, 0.3, 0], [0, 0.15, 0.14]].map(([lean, tip, z], i) =>
    geometry.clone().translate(0, 0.95, 0).scale(i === 2 ? 0.8 : 1, i === 2 ? 0.8 : 1, 1).rotateX(-tip).rotateZ(lean).translate(0, 0, z),
  );
  return { geometry: mergeGeometries(petals)!, material };
}
