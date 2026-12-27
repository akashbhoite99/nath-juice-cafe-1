/* =====================================================================
   Berry "parts" = the meshes that make up one strawberry
   (e.g. body + leaves), each a { geometry, material } pair.
   Every variant is normalised to the same size and position, so the
   scene code doesn't care whether a berry came from a downloaded model
   or from the code-built placeholder.
   ===================================================================== */

import * as THREE from "three";
import { createLeafCap, createStrawberryBody, createStrawberryTextures } from "./strawberryGeometry";

export type BerryPart = { geometry: THREE.BufferGeometry; material: THREE.Material | THREE.Material[] };
export type BerryVariant = BerryPart[];

/** Every berry variant is scaled so its longest side is this many units. */
export const BERRY_SIZE = 1.9;

/* ---------- from a loaded glTF scene ---------- */

/** Wet, glossy fruit look for the high tier: copy the model's PBR maps into
    a physical material and add a thin clear coat. */
function upgradeMaterial(material: THREE.Material, physical: boolean): THREE.Material {
  if (!physical || !(material instanceof THREE.MeshStandardMaterial) || material instanceof THREE.MeshPhysicalMaterial) {
    return material;
  }
  const upgraded = new THREE.MeshPhysicalMaterial();
  // copy every standard property (maps, colours, roughness…) onto the physical material
  THREE.MeshStandardMaterial.prototype.copy.call(upgraded, material);
  upgraded.clearcoat = 0.35;
  upgraded.clearcoatRoughness = 0.3;
  upgraded.sheen = 0.25;
  upgraded.sheenColor = new THREE.Color("#ffb3b3");
  return upgraded;
}

/** Compressed models store positions/normals as small 16-bit integers in the
    -1…1 range (KHR_mesh_quantization). Before baking transforms into the
    geometry, convert them to full floats — otherwise values outside -1…1
    get clamped and the model is shredded. */
function toFloat32(geometry: THREE.BufferGeometry) {
  for (const name of ["position", "normal", "tangent"]) {
    const attr = geometry.getAttribute(name);
    if (!attr || (attr.array instanceof Float32Array && !(attr as THREE.InterleavedBufferAttribute).isInterleavedBufferAttribute)) continue;
    const size = attr.itemSize;
    const out = new Float32Array(attr.count * size);
    for (let i = 0; i < attr.count; i++) {
      out[i * size] = attr.getX(i); // getX/Y/Z/W already undo the integer packing
      if (size > 1) out[i * size + 1] = attr.getY(i);
      if (size > 2) out[i * size + 2] = attr.getZ(i);
      if (size > 3) out[i * size + 3] = attr.getW(i);
    }
    geometry.setAttribute(name, new THREE.BufferAttribute(out, size));
  }
  return geometry;
}

export function partsFromScene(scene: THREE.Object3D, rotationDeg: [number, number, number] = [0, 0, 0], physical = false): BerryVariant {
  scene.updateMatrixWorld(true);
  const rotate = new THREE.Matrix4().makeRotationFromEuler(
    new THREE.Euler(...(rotationDeg.map(THREE.MathUtils.degToRad) as [number, number, number])),
  );

  const parts: BerryVariant = [];
  scene.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh) return;
    const geometry = toFloat32(mesh.geometry.clone());
    geometry.applyMatrix4(mesh.matrixWorld).applyMatrix4(rotate);
    const material = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
    parts.push({ geometry, material: upgradeMaterial(material, physical) });
  });

  normalise(parts);
  return parts;
}

/** Centre the whole berry on the origin and scale it to BERRY_SIZE. */
export function normalise(parts: BerryVariant) {
  const box = new THREE.Box3();
  for (const p of parts) {
    p.geometry.computeBoundingBox();
    box.union(p.geometry.boundingBox!);
  }
  const size = box.getSize(new THREE.Vector3());
  const centre = box.getCenter(new THREE.Vector3());
  const s = BERRY_SIZE / Math.max(size.x, size.y, size.z, 1e-6);
  const m = new THREE.Matrix4().makeScale(s, s, s).multiply(new THREE.Matrix4().makeTranslation(-centre.x, -centre.y, -centre.z));
  for (const p of parts) {
    p.geometry.applyMatrix4(m);
    p.geometry.computeBoundingSphere();
  }
}

/* ---------- the code-built placeholder ---------- */

export function proceduralVariant(detail: number, physical: boolean): BerryVariant {
  const { map, bumpMap } = createStrawberryTextures(physical ? 1024 : 512);
  const shared = { map, bumpMap, bumpScale: 2.5, roughness: 0.45 };
  const body = physical
    ? new THREE.MeshPhysicalMaterial({ ...shared, clearcoat: 0.45, clearcoatRoughness: 0.35, sheen: 0.4, sheenColor: new THREE.Color("#ff9a9a") })
    : new THREE.MeshStandardMaterial(shared);
  const cap = new THREE.MeshStandardMaterial({ color: "#3d8b40", roughness: 0.55, side: THREE.DoubleSide });
  const parts: BerryVariant = [
    { geometry: createStrawberryBody(detail), material: body },
    { geometry: createLeafCap(), material: cap },
  ];
  normalise(parts);
  return parts;
}
