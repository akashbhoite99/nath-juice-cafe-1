/* Slices and leaves drifting on the opening screen and round the
   finished milkshake. Each kind is one instanced mesh (one draw call).
   Positions: revealMotion.ts. Shapes: pieceShapes.ts. */

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { flavour } from "@/config/flavour";
import { heroState } from "@/lib/progress";
import { orangeSlice } from "../mixed/fruitGeometry";
import { mangoHalf } from "../mango/mangoGeometry";
import { createLeaf, createSlice } from "./pieceShapes";
import { introPose, introSpots, revealPose, revealSpots, type PieceKind, type Pose } from "./revealMotion";

const MAX = 6;
/** How far each kind may lean from facing the camera (slices show their cut side) */
const LEAN: Record<PieceKind, number> = { slices: 0.45, leaves: 0.8 };

export default function FloatingPieces({ physical }: { physical: boolean }) {
  const aspect = useThree((s) => s.size.width / s.size.height);
  const meshes = useRef<Partial<Record<PieceKind, THREE.InstancedMesh | null>>>({});
  const kinds = useMemo(() => ({ slices: flavour === "mango" ? mangoHalf(physical) : flavour === "mixed" ? orangeSlice(physical) : createSlice(physical), leaves: createLeaf(flavour !== "strawberry") }), [physical]);
  const tmp = useMemo(
    () => ({ m: new THREE.Matrix4(), p: new THREE.Vector3(), q: new THREE.Quaternion(), e: new THREE.Euler(), s: new THREE.Vector3(), pose: { x: 0, y: 0, z: 0, scale: 0, angle: 0, tilt: 0 } as Pose }),
    [],
  );

  useFrame(() => {
    const { current: p, time: t } = heroState;
    const intro = p < 0.6;
    const shown = !heroState.capture && (p < 0.36 || p > 0.84);
    const shape = aspect < 0.9 ? "portrait" : "landscape";
    for (const kind of Object.keys(kinds) as PieceKind[]) {
      const mesh = meshes.current[kind];
      if (!mesh) continue;
      mesh.visible = shown;
      if (!shown) continue;
      const spots = (intro ? introSpots : revealSpots)[shape][kind];
      const seed = kind === "slices" ? 0 : 7;
      mesh.count = spots.length;
      spots.forEach((spot, i) => {
        const o = (intro ? introPose : revealPose)(spot, i + seed, p, t, aspect, tmp.pose);
        const lean = LEAN[kind];
        tmp.e.set(o.tilt * lean, (intro ? 0 : 0.5) + Math.sin(o.angle) * lean, o.angle);
        tmp.m.compose(tmp.p.set(o.x, o.y, o.z), tmp.q.setFromEuler(tmp.e), tmp.s.setScalar(o.scale));
        mesh.setMatrixAt(i, tmp.m);
      });
      mesh.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <>
      {(Object.keys(kinds) as PieceKind[]).map((kind) => (
        <instancedMesh
          key={kind}
          ref={(el) => {
            meshes.current[kind] = el;
          }}
          args={[kinds[kind].geometry, kinds[kind].material, MAX]}
          frustumCulled={false}
        />
      ))}
    </>
  );
}
