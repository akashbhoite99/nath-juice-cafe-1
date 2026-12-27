/* =====================================================================
   PROCEDURAL STRAWBERRY (placeholder until public/models/strawberry.glb)
   Built entirely in code:
     • body  – a "lathe" (a profile spun around the Y axis) with a small
               organic wobble so no two sides look identical
     • skin  – a painted canvas texture: red gradient + yellow seeds,
               plus a matching bump map so seeds sit in little dimples
     • cap   – green leaves + stem merged into one mesh
   Strawberry is ~1.9 units tall, tip at y = -1, cap at y ≈ 0.8.
   ===================================================================== */

import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/* ---------- Body ---------- */

/** Side profile, tip (bottom) → top. x = radius, y = height. */
const PROFILE = [
  [0.0, -1.0],
  [0.16, -0.92],
  [0.38, -0.68],
  [0.57, -0.36],
  [0.7, -0.02],
  [0.76, 0.3],
  [0.72, 0.56],
  [0.55, 0.74],
  [0.28, 0.82],
  [0.0, 0.8],
];

export function createStrawberryBody(detail = 40) {
  const curve = new THREE.SplineCurve(PROFILE.map(([x, y]) => new THREE.Vector2(x, y)));
  const points = curve.getPoints(Math.round(detail * 0.7));
  points[0].x = 0; // close the tip
  points[points.length - 1].x = 0; // close the top

  const geo = new THREE.LatheGeometry(points, detail);

  // Organic wobble: push vertices in/out a little based on angle + height.
  // Whole-number multiples of the angle keep the seam seamless.
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const angle = Math.atan2(v.z, v.x);
    const k = 1 + 0.045 * Math.sin(3 * angle + v.y * 3.5) + 0.025 * Math.sin(5 * angle - v.y * 7);
    pos.setXYZ(i, v.x * k, v.y, v.z * k);
  }
  geo.computeVertexNormals();
  return geo;
}

/* ---------- Skin textures ---------- */

export function createStrawberryTextures(size = 512) {
  const color = document.createElement("canvas");
  const bump = document.createElement("canvas");
  color.width = bump.width = size;
  color.height = bump.height = size;
  const c = color.getContext("2d")!;
  const b = bump.getContext("2d")!;

  // Canvas top (y=0) = top of the berry, bottom = the tip
  const grad = c.createLinearGradient(0, 0, 0, size);
  grad.addColorStop(0, "#F0605E"); // lighter, slightly orange under the leaves
  grad.addColorStop(0.18, "#E0283F");
  grad.addColorStop(0.65, "#C8102E");
  grad.addColorStop(1, "#9E0B24"); // deeper at the tip
  c.fillStyle = grad;
  c.fillRect(0, 0, size, size);

  b.fillStyle = "rgb(128,128,128)";
  b.fillRect(0, 0, size, size);

  // Seeds in staggered rows. The texture wraps ~2× wider around the berry
  // than it is tall, so seeds are drawn half as wide to look round.
  const rows = 15;
  const perRow = 20;
  const s = size / 512; // scale factor if size changes
  for (let r = 0; r < rows; r++) {
    const y = size * (0.08 + (0.88 * r) / (rows - 1));
    for (let i = 0; i < perRow; i++) {
      const jitter = Math.sin(r * 12.9898 + i * 78.233) * 0.5; // stable pseudo-random
      const x = ((i + (r % 2) * 0.5 + jitter * 0.25) / perRow) * size;
      const draw = (px: number) => {
        // dimple
        c.fillStyle = "rgba(110, 0, 20, 0.45)";
        c.beginPath();
        c.ellipse(px, y, 5 * s, 9 * s, 0, 0, Math.PI * 2);
        c.fill();
        b.fillStyle = "rgb(55,55,55)";
        b.beginPath();
        b.ellipse(px, y, 5 * s, 9 * s, 0, 0, Math.PI * 2);
        b.fill();
        // seed
        c.fillStyle = "#F2D16B";
        c.beginPath();
        c.ellipse(px, y - 1.5 * s, 2 * s, 4.2 * s, 0, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = "rgba(255,255,255,0.7)";
        c.beginPath();
        c.ellipse(px - 0.6 * s, y - 3 * s, 0.7 * s, 1.3 * s, 0, 0, Math.PI * 2);
        c.fill();
        b.fillStyle = "rgb(210,210,210)";
        b.beginPath();
        b.ellipse(px, y - 1.5 * s, 2 * s, 4.2 * s, 0, 0, Math.PI * 2);
        b.fill();
      };
      draw(x);
      // repeat across the wrap-around edge so the seam is invisible
      if (x < 12 * s) draw(x + size);
      if (x > size - 12 * s) draw(x - size);
    }
  }

  const map = new THREE.CanvasTexture(color);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  const bumpMap = new THREE.CanvasTexture(bump);
  return { map, bumpMap };
}

/* ---------- Leaf cap ---------- */

export function createLeaf(length: number, droop: number, angle: number) {
  const w = length * 0.26;
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(w, length * 0.2, w * 1.1, length * 0.65, 0, length);
  shape.bezierCurveTo(-w * 1.1, length * 0.65, -w, length * 0.2, 0, 0);

  const geo = new THREE.ShapeGeometry(shape, 8);
  // fold along the middle vein so the leaf isn't paper-flat
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    pos.setZ(i, Math.abs(x) * 0.55 - (y / length) ** 2 * 0.06);
  }
  geo.rotateX(-Math.PI / 2 - droop); // lie flat, then tip downward
  geo.rotateY(angle); // spread around the top
  geo.computeVertexNormals();
  return geo;
}

export function createLeafCap() {
  const parts: THREE.BufferGeometry[] = [];
  const count = 8;
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + Math.sin(i * 3.1) * 0.15;
    const length = 0.72 + Math.sin(i * 7.7) * 0.08;
    // small droop: leaves spread over the shoulders without sinking into the body
    const droop = 0.12 + Math.cos(i * 5.3) * 0.1;
    parts.push(createLeaf(length, droop, angle));
  }
  const stem = new THREE.CylinderGeometry(0.025, 0.045, 0.3, 8);
  stem.translate(0, 0.15, 0);
  stem.rotateZ(0.18);
  parts.push(stem);

  // ShapeGeometry and CylinderGeometry share the same attributes, so they merge
  const cap = mergeGeometries(parts.map((p) => p.toNonIndexed()))!;
  cap.translate(0, 0.83, 0); // (normals were computed per part above — keep them smooth)
  return cap;
}
