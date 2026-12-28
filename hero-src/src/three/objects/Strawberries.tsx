
/* =====================================================================
   Strawberries — drawn with instancing: every part of a berry (body,
   leaves…) is ONE instanced mesh for all copies, so 18 berries cost only
   a few draw calls.

   Models: uses the downloaded models listed in src/config/models.ts.
   While they load (or if none are listed) the code-built placeholder
   is shown, then swapped out automatically.

   The movement itself lives in ../strawberry/berryMotion.ts.

   Scene 1 (intro): berries float, drift and turn slowly around the
   headline. Scroll gently lifts them while the camera pushes in.
   Scene 2 (fall): berries funnel down into the milk, tumbling faster.
   Scene 3 (splash): the hero berry makes the crown splash; most sink,
   a few bob back up and swirl round the whirlpool while it turns pink.
   Scene 5 (reveal): one extra berry drops onto the cream as the garnish.

   Layout is stored in "screen-relative" units (-1…1) and converted to
   world units every frame, so it adapts to any window shape.
   ===================================================================== */

import { lazy, Suspense, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { heroState } from "@/lib/progress";
import { seededRandom, range } from "@/lib/random";
import type { QualitySettings } from "@/config/quality";
import { flavour, look } from "@/config/flavour";
import { strawberryModels } from "@/config/models";
import { berryPose, garnishGrow, garnishHeight, type BerryMotion, type BerryPose } from "../strawberry/berryMotion";
import { orange, orangeSlice, pineapple, watermelon } from "../mixed/fruitGeometry";
import { brownie, brownieFacing, chocolateCurl, chocolatePiece, petalTopping, rosePetal } from "../sweet/sweetGeometry";
import { mangoVariant, mangoWedge } from "../mango/mangoGeometry";
import { normalise, proceduralVariant, type BerryVariant } from "../strawberry/berryParts";
import { revealPose, revealSpots, type Pose } from "../reveal/revealMotion";
import { createFallPlan, garnishAmount, smooth } from "../story";
import { CAMERA_Z, GLASS_Y } from "@/config/scene";
import { H, outerRadius } from "../milkshake/glassShape";
import { CREAM_BASE, CREAM_HEIGHT } from "../milkshake/WhippedCream";

type Berry = BerryMotion & {
  tilt: THREE.Quaternion; // starting orientation
  spinAxis: THREE.Vector3;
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

/* garnish: leaves up, leaning a little, like a berry set on the cream by hand;
   without cream it is a slice slid onto the rim, on the left as the camera sees it */
const GARNISH_TILT = new THREE.Quaternion().setFromEuler(look.cream ? new THREE.Euler(0.25, 0.6, -0.3) : new THREE.Euler(0, 0.5, 0.2));
const GARNISH_AT = look.cream
  ? new THREE.Vector3(0.05, GLASS_Y + CREAM_BASE + CREAM_HEIGHT - 0.05, 0.08)
  : new THREE.Vector3(-Math.cos(0.5), 0, Math.sin(0.5)).multiplyScalar(outerRadius(H) + 0.1).setY(GLASS_Y + H + 0.08);
const GARNISH_AXIS = new THREE.Vector3(0, 1, 0);
const GARNISH_SCALE = look.cream ? 0.36 : 0.52;

/** Half of the visible screen height at z = 0 from the resting camera (fov 35°). */
const HALF_H = Math.tan(THREE.MathUtils.degToRad(35 / 2)) * CAMERA_Z;

/** `garnish` = which variant is set on the drink at the end
    `flat` = variants that are slices: they rock instead of tumbling, so their cut side stays in view */
export function InstancedBerries({ variants, count, pieces, garnish = 0, flat = [] }: { variants: BerryVariant[]; count: number; pieces: number; garnish?: number; flat?: number[] }) {
  const aspect = useThree((s) => s.size.width / s.size.height);
  const portrait = aspect < 0.9;
  const total = count + pieces;
  const layout = useMemo(() => createLayout(total, count, portrait), [total, count, portrait]);
  const plan = useMemo(() => createFallPlan(total), [total]);

  // berry i uses variant i % n; count how many copies each variant needs
  const perVariant = variants.map((_, v) => layout.filter((_, i) => i % variants.length === v).length + (v === garnish ? 1 : 0)); // +1: garnish
  // meshRefs[variant][part]
  const meshRefs = useRef<(THREE.InstancedMesh | null)[][]>([]);

  // scratch objects reused every frame (no garbage, so no clean-up pauses)
  const tmp = useMemo(
    () => ({
      m: new THREE.Matrix4(),
      p: new THREE.Vector3(),
      q: new THREE.Quaternion(),
      spin: new THREE.Quaternion(),
      e: new THREE.Euler(),
      s: new THREE.Vector3(),
      pose: { x: 0, y: 0, z: 0, angle: 0, scale: 0 } as BerryPose,
      around: { x: 0, y: 0, z: 0, scale: 0, angle: 0, tilt: 0 } as Pose,
    }),
    [],
  );

  useFrame(() => {
    const t = heroState.time;
    const p = heroState.current;
    const n = variants.length;
    // Scene 5: a few berries (invisible since the milk) return round the glass
    const spots = revealSpots[portrait ? "portrait" : "landscape"].berries;

    for (let i = 0; i < layout.length; i++) {
      const b = layout[i];
      const pose =
        p > 0.8 && i < spots.length && !heroState.capture
          ? revealPose(spots[i], i + 20, p, t, aspect, tmp.around)
          : berryPose(b, plan[i], p, t, HALF_H * aspect, HALF_H, tmp.pose);
      tmp.spin.setFromAxisAngle(b.spinAxis, pose.angle);
      if (flat.includes(i % n)) tmp.q.setFromEuler(tmp.e.set(Math.sin(pose.angle + i) * 0.35, (p > 0.8 ? 0.5 : 0) + Math.sin(pose.angle * 0.8 + i * 2) * 0.6, b.phase + pose.angle * 0.4));
      else tmp.q.copy(b.tilt).multiply(tmp.spin);
      tmp.m.compose(tmp.p.set(pose.x, pose.y, pose.z), tmp.q, tmp.s.setScalar(pose.scale));
      const parts = meshRefs.current[i % n];
      if (parts) for (const mesh of parts) mesh?.setMatrixAt(Math.floor(i / n), tmp.m);
    }

    // --- Scene 5: the garnish berry is set down on the whipped cream ---
    const g = garnishAmount(p);
    tmp.spin.setFromAxisAngle(GARNISH_AXIS, (1 - smooth(g)) * 2.2 + (look.cream ? Math.sin(t * 0.6) * 0.05 : 0));
    tmp.q.copy(GARNISH_TILT).multiply(tmp.spin);
    tmp.m.compose(tmp.p.set(GARNISH_AT.x, GARNISH_AT.y + garnishHeight(g), GARNISH_AT.z), tmp.q, tmp.s.setScalar(GARNISH_SCALE * garnishGrow(g)));
    for (const mesh of meshRefs.current[garnish] ?? []) mesh?.setMatrixAt(perVariant[garnish] - 1, tmp.m);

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

function ProceduralBerries({ settings }: { settings: QualitySettings }) {
  const variants = useMemo(
    () => [proceduralVariant(settings.detail, settings.physicalMaterials)],
    [settings.detail, settings.physicalMaterials],
  );
  return <InstancedBerries variants={variants} count={settings.strawberries} pieces={settings.pieces} />;
}

/** Two slightly different mangoes and a wedge, so slices fall into the milk too. */
function Mangoes({ settings }: { settings: QualitySettings }) {
  const variants = useMemo(() => {
    const { detail, physicalMaterials: physical } = settings;
    const all = [mangoVariant(detail, physical, 5, 0.85), mangoVariant(detail, physical, 9, 0.45), mangoWedge(physical)];
    all.forEach(normalise);
    return all;
  }, [settings]);
  return <InstancedBerries variants={variants} count={settings.strawberries} pieces={settings.pieces} garnish={2} />;
}

const FLAT = [2, 5]; // watermelon wedge, orange slice

/** The first ones listed come back round the finished glass; the last one goes on the rim. */
function MixedFruit({ settings }: { settings: QualitySettings }) {
  const variants = useMemo(() => {
    const { detail, physicalMaterials: physical } = settings;
    const all = [orange(detail, physical), pineapple(detail, physical), watermelon(physical), proceduralVariant(detail, physical), mangoVariant(detail, physical, 5, 0.85), [orangeSlice(physical)]];
    all.forEach(normalise);
    return all;
  }, [settings]);
  return <InstancedBerries variants={variants} count={settings.strawberries} pieces={settings.pieces} garnish={5} flat={FLAT} />;
}

/** The last one listed goes on the whipped cream. */
const sweets = {
  chocolate: (physical: boolean): BerryVariant[] => [chocolatePiece(physical, 3, 2), [chocolateCurl(physical)], chocolatePiece(physical, 1, 2, "#8a4a26"), chocolatePiece(physical, 2, 2, "#56280f")],
  brownie: (physical: boolean): BerryVariant[] => [brownieFacing(physical, 3), chocolatePiece(physical, 2, 1), brownie(physical, 11)],
  rose: (physical: boolean): BerryVariant[] => [
    [rosePetal(physical, "#d81e63", "#f27aa9", 0.55)],
    [rosePetal(physical, "#ef5a96", "#ffc0d9", 0.35)],
    [rosePetal(physical, "#c4124f", "#ea5b90", 0.75)],
    [petalTopping(physical)],
  ],
};

/** These rock instead of tumbling, so the printed or crackled side stays in view */
const FACING = { chocolate: [0, 2, 3], brownie: [0, 1], rose: [] as number[] };

function Sweets({ kind, settings }: { kind: keyof typeof sweets; settings: QualitySettings }) {
  const variants = useMemo(() => {
    const all = sweets[kind](settings.physicalMaterials);
    all.forEach(normalise);
    return all;
  }, [kind, settings]);
  return <InstancedBerries variants={variants} count={settings.strawberries} pieces={settings.pieces} garnish={variants.length - 1} flat={FACING[kind]} />;
}

/** Only downloaded when src/config/models.ts lists a model. */
const ModelBerries = lazy(() => import("./ModelBerries"));

export default function Strawberries({ settings }: { settings: QualitySettings }) {
  if (flavour === "mixed") return <MixedFruit settings={settings} />;
  if (flavour === "mango") return <Mangoes settings={settings} />;
  if (flavour !== "strawberry") return <Sweets kind={flavour} settings={settings} />;
  if (strawberryModels.length === 0) return <ProceduralBerries settings={settings} />;
  // show the placeholder berries until the real models have downloaded
  return (
    <Suspense fallback={<ProceduralBerries settings={settings} />}>
      <ModelBerries settings={settings} />
    </Suspense>
  );
}
