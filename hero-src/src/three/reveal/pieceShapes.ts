/* Code-built strawberry slice and leaf: no downloads. */

import * as THREE from "three";
import { range, seededRandom } from "@/lib/random";

export function canvasTexture(size: number, draw: (g: CanvasRenderingContext2D, s: number) => void) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  draw(c.getContext("2d")!, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** Use x/y (-1…1) as texture coordinates. */
export function planarUV(g: THREE.BufferGeometry) {
  const pos = g.getAttribute("position");
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = pos.getX(i) / 2 + 0.5;
    uv[i * 2 + 1] = pos.getY(i) / 2 + 0.5;
  }
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  return g;
}

/** Outline of a strawberry cut lengthwise. `k` scales it (1 = the skin). */
function berryOutline<T extends THREE.Path | CanvasRenderingContext2D>(path: T, k = 1, dy = 0) {
  const y = (v: number) => v * k + dy;
  path.moveTo(0, y(0.84));
  path.bezierCurveTo(0.38 * k, y(0.9), 0.8 * k, y(0.74), 0.76 * k, y(0.3));
  path.bezierCurveTo(0.72 * k, y(-0.25), 0.3 * k, y(-0.92), 0, y(-0.95));
  path.bezierCurveTo(-0.3 * k, y(-0.92), -0.72 * k, y(-0.25), -0.76 * k, y(0.3));
  path.bezierCurveTo(-0.8 * k, y(0.74), -0.38 * k, y(0.9), 0, y(0.84));
  return path;
}

export function createSlice(physical: boolean) {
  const geometry = planarUV(
    new THREE.ExtrudeGeometry(berryOutline(new THREE.Shape()), { depth: 0.16, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.05, bevelSegments: 4, curveSegments: 24 }),
  );
  geometry.translate(0, 0, -0.08);
  const map = canvasTexture(512, (g, s) => {
    const rand = seededRandom(31);
    g.fillStyle = "#d3122b";
    g.fillRect(0, 0, s, s);
    g.setTransform(s / 2, 0, 0, -s / 2, s / 2, s / 2); // draw in the same -1…1 units, y up
    const layer = (k: number, dy: number, colour: string, blur: number) => {
      g.filter = `blur(${blur}px)`;
      g.fillStyle = colour;
      g.beginPath();
      berryOutline(g, k, dy);
      g.fill();
    };
    layer(0.93, 0, "#ee3a4b", 6);
    layer(0.74, 0.02, "#fb7f86", 14);
    layer(0.5, 0.06, "#ffc9c4", 14);
    layer(0.3, 0.1, "#fff1ea", 10);
    // pale fibres running from the core to the seeds
    g.filter = "blur(1.5px)";
    g.lineCap = "round";
    for (let i = 0; i < 46; i++) {
      const a = (i / 46) * Math.PI * 2 + range(rand, -0.04, 0.04);
      const [dx, dy] = [Math.cos(a), Math.sin(a)];
      const end = range(rand, 0.6, 0.7);
      g.strokeStyle = `rgba(255,236,228,${range(rand, 0.25, 0.6)})`;
      g.lineWidth = range(rand, 0.008, 0.02);
      g.beginPath();
      g.moveTo(dx * 0.2, 0.08 + dy * 0.32);
      g.lineTo(dx * end * 0.9, 0.02 + dy * end * 1.05);
      g.stroke();
    }
    g.filter = "none";
  });
  const face = physical
    ? new THREE.MeshPhysicalMaterial({ map, roughness: 0.35, clearcoat: 0.6, clearcoatRoughness: 0.2 })
    : new THREE.MeshStandardMaterial({ map, roughness: 0.35 });
  const skin = new THREE.MeshStandardMaterial({ color: "#c90f26", roughness: 0.35 });
  return { geometry, material: [face, skin] as THREE.Material[] };
}

/** Oval with a saw-tooth edge (strawberry), or long and smooth (mango). */
export function createLeaf(long = false) {
  const outline = new THREE.Shape();
  const teeth = long ? 24 : 11;
  const tooth = long ? 0 : 0.06;
  const side = (sign: number, i: number) => {
    const u = i / teeth;
    const w = Math.sin(Math.PI * Math.pow(u, 0.8)) * (long ? 0.34 : 0.62);
    return new THREE.Vector2(sign * w, -0.95 + u * 1.9);
  };
  outline.moveTo(0, -0.95);
  for (let i = 1; i <= teeth; i++) {
    const a = side(1, i);
    if (i < teeth) outline.lineTo(a.x + tooth, a.y + tooth * 0.8);
    outline.lineTo(a.x, a.y);
  }
  for (let i = teeth - 1; i >= 1; i--) {
    const a = side(-1, i);
    outline.lineTo(a.x, a.y);
    outline.lineTo(a.x - tooth, a.y + tooth * 0.8);
  }
  // a grid cut to the outline, so the leaf can bend smoothly
  const map = canvasTexture(512, (g, s) => {
    g.setTransform(s / 2, 0, 0, -s / 2, s / 2, s / 2);
    const path = new Path2D();
    outline.getPoints().forEach((v, i) => (i ? path.lineTo(v.x, v.y) : path.moveTo(v.x, v.y)));
    path.closePath();
    g.save();
    g.clip(path);
    const fill = g.createLinearGradient(-0.6, 0, 0.6, 0);
    fill.addColorStop(0, "#2f8a35");
    fill.addColorStop(0.5, "#5cb947");
    fill.addColorStop(1, "#277a30");
    g.fillStyle = fill;
    g.fillRect(-1, -1, 2, 2);
    g.lineCap = "round";
    for (const [colour, off, width] of [["rgba(18,78,28,.55)", -0.018, 0.026], ["rgba(196,232,150,.9)", 0, 0.014]] as const) {
      g.strokeStyle = colour;
      g.lineWidth = width * 1.8;
      g.beginPath();
      g.moveTo(0, -1 + off);
      g.lineTo(0, 0.9 + off);
      g.stroke();
      g.lineWidth = width;
      for (let i = 0; i < 8; i++) {
        const y = -0.78 + i * 0.19;
        for (const sign of [-1, 1]) {
          g.beginPath();
          g.moveTo(0, y + off);
          g.quadraticCurveTo(sign * 0.3, y + 0.1 + off, sign * 0.62, y + 0.34 + off);
          g.stroke();
        }
      }
    }
    g.restore();
  });
  const geometry = new THREE.PlaneGeometry(2, 2, 12, 16);
  const pos = geometry.getAttribute("position");
  for (let i = 0; i < pos.count; i++) {
    const [x, y] = [pos.getX(i), pos.getY(i)];
    pos.setZ(i, Math.abs(x) * 0.4 - y * y * 0.32 + Math.sin(y * 7) * Math.abs(x) * 0.07); // folded along the middle, curled at the ends
  }
  geometry.computeVertexNormals();
  return { geometry, material: new THREE.MeshStandardMaterial({ map, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.45 }) as THREE.Material };
}
