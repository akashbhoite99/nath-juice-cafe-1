"use client";

/* =====================================================================
   FallDroplets — clear water droplets streaking past with the falling
   strawberries (scene 2), like fruit freshly washed and tumbling.
   They travel with the camera so they always frame the action, and are
   stretched vertically to read as fast-moving drops.
   ===================================================================== */

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { heroState } from "@/lib/progress";
import { local } from "@/config/timeline";
import { seededRandom, range } from "@/lib/random";
import type { QualitySettings } from "@/config/quality";

export default function FallDroplets({ settings }: { settings: QualitySettings }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const n = settings.waterDroplets;

  const drops = useMemo(() => {
    const rand = seededRandom(9001);
    return Array.from({ length: n }, () => ({
      x: range(rand, -5, 5),
      z: range(rand, -3, 3.5),
      offset: rand(),
      speed: range(rand, 1.2, 2.4),
      size: range(rand, 0.025, 0.05),
    }));
  }, [n]);

  const material = useMemo(
    () =>
      settings.physicalMaterials
        ? new THREE.MeshPhysicalMaterial({ color: "#ffffff", roughness: 0.02, clearcoat: 1, transparent: true, opacity: 0.35, envMapIntensity: 3, ior: 1.33 })
        : new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.05, transparent: true, opacity: 0.35, envMapIntensity: 3 }),
    [settings.physicalMaterials],
  );
  const geometry = useMemo(() => new THREE.SphereGeometry(1, 12, 10), []);
  const tmp = useMemo(() => ({ m: new THREE.Matrix4(), p: new THREE.Vector3(), q: new THREE.Quaternion(), s: new THREE.Vector3() }), []);

  useFrame(({ camera }) => {
    const m = mesh.current;
    if (!m) return;
    const fall = local(heroState.current, "fall");
    // fade the whole effect in and out at the edges of scene 2
    const presence = Math.min(1, fall * 8, (1 - fall) * 6);
    m.visible = presence > 0;
    if (!m.visible) return;

    for (let i = 0; i < drops.length; i++) {
      const d = drops[i];
      // loops from above the view to below it as you scroll through the fall
      const cycle = (fall * d.speed * 3 + d.offset) % 1;
      tmp.p.set(d.x, camera.position.y + 4.5 - cycle * 11, d.z);
      const s = d.size * presence;
      tmp.s.set(s, s * 2.2, s); // motion stretch
      tmp.m.compose(tmp.p, tmp.q, tmp.s);
      m.setMatrixAt(i, tmp.m);
    }
    m.instanceMatrix.needsUpdate = true;
  });

  return <instancedMesh ref={mesh} args={[geometry, material, n]} frustumCulled={false} />;
}
