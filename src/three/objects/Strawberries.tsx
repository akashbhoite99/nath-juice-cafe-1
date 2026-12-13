"use client";

/* =====================================================================
   Strawberries — drawn with instancing: every part of a berry (body,
   leaves…) is ONE instanced mesh for all copies, so 18 berries cost only
   a few draw calls.

   Models: uses the downloaded models listed in src/config/models.ts.
   While they load (or if none are listed) the code-built placeholder
   is shown, then swapped out automatically.

   Scene 1 (intro): berries float, drift and turn slowly around the
   headline. Scroll gently lifts them while the camera pushes in.
   Scene 2 (fall): berries funnel down into the milk, tumbling faster.
   Scene 3 (splash): the hero berry makes the crown splash; most sink,
   a few bob back up and swirl round the whirlpool while it turns pink.
   Scene 5 (reveal): one extra berry drops onto the cream as the garnish.

   Layout is stored in "screen-relative" units (-1…1) and converted to
   world units every frame, so it adapts to any window shape.
   ===================================================================== */

import { Suspense, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import type { GLTFLoader } from "three-stdlib";
import { MeshoptDecoder } from "meshoptimizer/decoder";
import { heroState } from "@/lib/progress";
import { local } from "@/config/timeline";
import { seededRandom, range } from "@/lib/random";
import type { QualitySettings } from "@/config/quality";
import { strawberryModels } from "@/config/models";
import { CAMERA_Z } from "../CameraRig";
import { partsFromScene, proceduralVariant, type BerryVariant } from "../strawberry/berryParts";
import { clamp01, createFallPlan, garnishAmount, MILK_Y, smooth, smoothstep, swirlAmount } from "../story";
import { GLASS_Y } from "@/config/scene";
import { CREAM_BASE, CREAM_HEIGHT } from "../milkshake/WhippedCream";

type Berry = {
  nx: number; // -1…1 across the screen
  ny: number; // -1…1 up the screen
  z: number; // depth (negative = further away)
  scale: number;
  tilt: THREE.Quaternion; // starting orientation
  spinAxis: THREE.Vector3;
  spinSpeed: number;
  bobSpeed: number;
  bobAmount: number;
  phase: number;
  lift: number; // how far it rises while scrolling through scene 1
};

/** Builds a pleasing layout that keeps the middle clear for the headline. */
function createLayout(total: number, count: number, portrait: boolean): Berry[] {
  const rand = seededRandom(20261213);
  const berries: Berry[] = [];
  for (let i = 0; i < total; i++) {
    const piece = i >= count; // small extra berries for depth
    // three depth layers: far background, mid, near foreground
    const layer = i % 5 === 0 ? "near" : i % 3 === 0 ? "far" : "mid";
    const z = layer === "near" ? range(rand, 1.5, 3) : layer === "far" ? range(rand, -6, -3) : range(rand, -2.5, 0.5);

    let nx = range(rand, -1.05, 1.05);
    let ny = range(rand, -1.0, 1.0);

    // keep the headline area clear
    if (portrait) {
      // tall screens: text spans the width → berries go in a band above the
      // headline (but below the header) or below the tagline
      ny = i % 2 === 0 ? range(rand, 0.5, 0.76) : range(rand, -0.72, -0.52); // lower band sits above "Scroll to explore"
      // spread evenly left → right within each band (with a little jitter)
      const perBand = Math.ceil(total / 2);
      const slot = Math.floor(i / 2) + (i % 2) * 0.5; // offset the lower band
      nx = -1 + ((slot + 0.5) / perBand) * 2 + range(rand, -0.12, 0.12);
    } else if (Math.abs(nx) < 0.62 && Math.abs(ny) < 0.8) {
      nx = Math.sign(nx || 1) * range(rand, 0.66, 1.05);
    }

    const tilt = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(range(rand, -0.9, 0.9), range(rand, 0, Math.PI * 2), range(rand, -0.9, 0.9)),
    );
    // phones are narrow, so berries are shrunk a little to avoid crowding
    const fit = (portrait ? 0.75 : 1) * (piece ? 0.45 : 1);
    berries.push({
      nx,
      ny,
      z,
      scale: fit * (layer === "near" ? range(rand, 0.34, 0.42) : layer === "far" ? range(rand, 0.32, 0.42) : range(rand, 0.26, 0.36)),
      tilt,
      spinAxis: new THREE.Vector3(range(rand, -1, 1), range(rand, 0.4, 1), range(rand, -1, 1)).normalize(),
      spinSpeed: range(rand, 0.12, 0.35) * (rand() > 0.5 ? 1 : -1),
      bobSpeed: range(rand, 0.4, 0.8),
      bobAmount: range(rand, 0.08, 0.2),
      phase: rand() * Math.PI * 2,
      lift: range(rand, 0.3, 0.9),
    });
  }
  return berries;
}

/* ---------- Renders the layout with any set of berry variants ---------- */

/* garnish: leaves up, leaning a little, like a berry set on the cream by hand */
const GARNISH_TILT = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.25, 0.6, -0.3));
const GARNISH_AXIS = new THREE.Vector3(0, 1, 0);
const GARNISH_SCALE = 0.36;

/** Lands, then two small bounces (0 → 1). */
function bounce(x: number) {
  const n = 7.5625;
  const d = 2.75;
  if (x < 1 / d) return n * x * x;
  if (x < 2 / d) return n * (x - 1.5 / d) ** 2 + 0.75;
  if (x < 2.5 / d) return n * (x - 2.25 / d) ** 2 + 0.9375;
  return n * (x - 2.625 / d) ** 2 + 0.984375;
}

/** Half of the visible screen height at z = 0 from the resting camera (fov 35°). */
const HALF_H = Math.tan(THREE.MathUtils.degToRad(35 / 2)) * CAMERA_Z;

function InstancedBerries({ variants, count, pieces }: { variants: BerryVariant[]; count: number; pieces: number }) {
  const aspect = useThree((s) => s.size.width / s.size.height);
  const portrait = aspect < 0.9;
  const total = count + pieces;
  const layout = useMemo(() => createLayout(total, count, portrait), [total, count, portrait]);
  const plan = useMemo(() => createFallPlan(total), [total]);

  // berry i uses variant i % n; count how many copies each variant needs
  const perVariant = variants.map((_, v) => layout.filter((_, i) => i % variants.length === v).length + (v === 0 ? 1 : 0)); // +1: garnish
  // meshRefs[variant][part]
  const meshRefs = useRef<(THREE.InstancedMesh | null)[][]>([]);

  // scratch objects reused every frame (no garbage)
  const tmp = useMemo(
    () => ({ m: new THREE.Matrix4(), p: new THREE.Vector3(), q: new THREE.Quaternion(), spin: new THREE.Quaternion(), s: new THREE.Vector3() }),
    [],
  );

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const p = heroState.current;
    const intro = local(p, "intro");
    // visible half-size of the screen at z = 0 for the resting camera
    const halfH = HALF_H;
    const halfW = HALF_H * aspect;
    const slot = new Array(variants.length).fill(0);

    for (let i = 0; i < layout.length; i++) {
      const b = layout[i];
      const f = plan[i];

      // --- Scene 1: floating position (further berries spread wider) ---
      const depth = (CAMERA_Z - b.z) / CAMERA_Z;
      tmp.p.set(
        b.nx * halfW * depth + Math.cos(t * b.bobSpeed * 0.7 + b.phase) * b.bobAmount * 0.6,
        b.ny * halfH * depth + Math.sin(t * b.bobSpeed + b.phase) * b.bobAmount + intro * b.lift,
        b.z,
      );
      let spinAngle = t * b.spinSpeed + intro * b.spinSpeed * 4;
      let scale = b.scale;

      // --- Scene 2: fall toward the milk (gravity-like: slow start, fast end) ---
      const u = clamp01((p - f.p0) / (f.p1 - f.p0));
      if (u > 0) {
        const landX = Math.cos(f.landA) * f.landR;
        const landZ = Math.sin(f.landA) * f.landR;
        const drift = smooth(u); // sideways: funnel toward the pool
        tmp.p.x += (landX - tmp.p.x) * drift;
        tmp.p.z += (landZ - tmp.p.z) * drift;
        tmp.p.y += (MILK_Y - tmp.p.y) * u * u; // vertical: accelerate like gravity
        spinAngle += u * u * b.spinSpeed * 14; // tumble faster as it falls
      }

      // --- Scene 3: in the milk ---
      if (p > f.p1) {
        const after = p - f.p1;
        if (f.surfaces) {
          // bob back up half-submerged and get carried round by the whirlpool
          const rise = smoothstep(0, 0.03, after);
          const a = f.landA + after * 28 * swirlAmount(p) + after * 4;
          const r = f.landR * (1 - 0.25 * swirlAmount(p));
          tmp.p.set(Math.cos(a) * r, MILK_Y - 0.9 + rise * (0.55 + 0.05 * Math.sin(t * 2 + b.phase)), Math.sin(a) * r);
          spinAngle += after * 10;
        } else {
          // plunge under and disappear
          tmp.p.y = MILK_Y - after * 40;
          scale *= 1 - clamp01(after / 0.04);
        }
      }

      // gone once the camera has left the milk for the glass (scene 4)
      if (p > 0.66) scale = 0;

      tmp.spin.setFromAxisAngle(b.spinAxis, spinAngle);
      tmp.q.copy(b.tilt).multiply(tmp.spin);
      tmp.s.setScalar(scale);
      tmp.m.compose(tmp.p, tmp.q, tmp.s);

      const v = i % variants.length;
      const parts = meshRefs.current[v];
      if (parts) for (const mesh of parts) mesh?.setMatrixAt(slot[v], tmp.m);
      slot[v]++;
    }
    // --- Scene 5: the garnish berry drops onto the whipped cream ---
    const g = garnishAmount(p);
    const restY = GLASS_Y + CREAM_BASE + CREAM_HEIGHT - 0.05;
    tmp.p.set(0.05, restY + (1 - bounce(g)) * 3.2, 0.08);
    tmp.spin.setFromAxisAngle(GARNISH_AXIS, (1 - g) * 2.2 + Math.sin(t * 0.6) * 0.05);
    tmp.q.copy(GARNISH_TILT).multiply(tmp.spin);
    tmp.s.setScalar(g > 0 ? GARNISH_SCALE : 0);
    tmp.m.compose(tmp.p, tmp.q, tmp.s);
    for (const mesh of meshRefs.current[0] ?? []) mesh?.setMatrixAt(slot[0], tmp.m);

    for (const parts of meshRefs.current) for (const mesh of parts ?? []) if (mesh) mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      {variants.map((parts, v) =>
        parts.map((part, p) => (
          <instancedMesh
            key={`${v}-${p}-${part.geometry.uuid}`}
            ref={(el) => {
              (meshRefs.current[v] ??= [])[p] = el;
            }}
            args={[part.geometry, part.material, perVariant[v]]}
            // instances move every frame, so the mesh's own bounds would be stale
            frustumCulled={false}
          />
        )),
      )}
    </group>
  );
}

/* ---------- Sources of variants ---------- */

/** Use the Meshopt decoder from the same package version that compressed the
    models (scripts/prepare-models.mjs), so the formats always match. */
const withMeshopt = (loader: GLTFLoader) => loader.setMeshoptDecoder(MeshoptDecoder);

function ProceduralBerries({ settings }: { settings: QualitySettings }) {
  const variants = useMemo(
    () => [proceduralVariant(settings.detail, settings.physicalMaterials)],
    [settings.detail, settings.physicalMaterials],
  );
  return <InstancedBerries variants={variants} count={settings.strawberries} pieces={settings.pieces} />;
}

function ModelBerries({ settings }: { settings: QualitySettings }) {
  // loads all listed models (Meshopt-compressed .glb), suspends until ready
  const gltfs = useGLTF(strawberryModels.map((m) => m.url), false, false, withMeshopt);
  const variants = useMemo(
    () => gltfs.map((g, i) => partsFromScene(g.scene, strawberryModels[i].rotation, settings.physicalMaterials)),
    [gltfs, settings.physicalMaterials],
  );
  return <InstancedBerries variants={variants} count={settings.strawberries} pieces={settings.pieces} />;
}

export default function Strawberries({ settings }: { settings: QualitySettings }) {
  if (strawberryModels.length === 0) return <ProceduralBerries settings={settings} />;
  // show the placeholder berries until the real models have downloaded
  return (
    <Suspense fallback={<ProceduralBerries settings={settings} />}>
      <ModelBerries settings={settings} />
    </Suspense>
  );
}
