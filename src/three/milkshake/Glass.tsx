"use client";

/* =====================================================================
   Glass — a clear soda glass with a thick base and rounded rim.

   How it looks like glass without expensive refraction:
   • almost-invisible body (real glass reflects light, it hardly
     "colours" what is behind it)
   • the studio reflections from Lighting.tsx glide over it
   • edges facing away from you get more opaque (Fresnel effect), and
     bright reflections become solid highlights — the two cues our eyes
     use to read "glass"
   Drawn in two passes (inside faces, then outside faces) so the far
   wall shows through the near wall correctly.

   Condensation: tiny water beads form on the outside where the cold
   milkshake has reached, like a chilled glass.
   ===================================================================== */

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { heroState } from "@/lib/progress";
import { seededRandom, range } from "@/lib/random";
import type { QualitySettings } from "@/config/quality";
import { BASE, FLOOR, FULL, glassProfile, outerRadius } from "./glassShape";
import { fillLevel, smoothstep } from "../story";

function glassMaterial(physical: boolean, side: THREE.Side) {
  const params = {
    color: "#000000", // glass barely scatters light; reflections do the work
    roughness: 0.04,
    metalness: 0,
    transparent: true,
    opacity: 0.1,
    depthWrite: false,
    envMapIntensity: 2.2,
    side,
  };
  const m = physical
    ? new THREE.MeshPhysicalMaterial({ ...params, clearcoat: 1, clearcoatRoughness: 0.02, ior: 1.5, specularIntensity: 1 })
    : new THREE.MeshStandardMaterial(params);

  m.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <opaque_fragment>",
      /* glsl */ `
      #include <opaque_fragment>
      // Fresnel: glancing angles reflect more → more visible edges
      float fres = pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 2.5);
      // bright reflections show as solid highlights
      float lum = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));
      // Reflections are ADDED on top (premultiplied blending, below); alpha only
      // controls how much the glass dims what is behind it — a little, at the edges.
      gl_FragColor.rgb += vec3(fres * 0.12);
      gl_FragColor.a = clamp(0.03 + fres * 0.22 + smoothstep(0.5, 1.2, lum) * 0.3, 0.0, 1.0);
      `,
    );
  };
  // result = glass reflections + background × (1 − alpha) → clear, bright glass
  m.blending = THREE.CustomBlending;
  m.blendSrc = THREE.OneFactor;
  m.blendDst = THREE.OneMinusSrcAlphaFactor;
  m.customProgramCacheKey = () => `glass-${side}-${physical}`;
  return m;
}

export default function Glass({ settings }: { settings: QualitySettings }) {
  const physical = settings.physicalMaterials;
  const geometry = useMemo(() => new THREE.LatheGeometry(glassProfile(physical ? 40 : 24), physical ? 96 : 56), [physical]);
  const inside = useMemo(() => glassMaterial(physical, THREE.BackSide), [physical]);
  const outside = useMemo(() => glassMaterial(physical, THREE.FrontSide), [physical]);

  /* ---------- condensation beads ---------- */
  const beads = useRef<THREE.InstancedMesh>(null);
  const beadList = useMemo(() => {
    const rand = seededRandom(31337);
    return Array.from({ length: settings.condensation }, () => {
      const y = range(rand, BASE * 0.6, FULL - 0.05);
      const a = rand() * Math.PI * 2;
      const big = rand() > 0.85;
      return { y, a, size: big ? range(rand, 0.025, 0.04) : range(rand, 0.008, 0.02), delay: range(rand, 0.005, 0.05) };
    });
  }, [settings.condensation]);
  const beadGeometry = useMemo(() => new THREE.SphereGeometry(1, 10, 8), []);
  const beadMaterial = useMemo(() => {
    const params = { color: "#ffffff", roughness: 0.02, transparent: true, opacity: 0.45, envMapIntensity: 3 };
    return physical ? new THREE.MeshPhysicalMaterial({ ...params, clearcoat: 1 }) : new THREE.MeshStandardMaterial(params);
  }, [physical]);
  const tmp = useMemo(
    () => ({ m: new THREE.Matrix4(), p: new THREE.Vector3(), q: new THREE.Quaternion(), s: new THREE.Vector3(), z: new THREE.Vector3(0, 0, 1), n: new THREE.Vector3() }),
    [],
  );

  useFrame(() => {
    const mesh = beads.current;
    if (!mesh) return;
    const p = heroState.current;
    const levelY = FLOOR + (FULL - FLOOR) * fillLevel(p);
    for (let i = 0; i < beadList.length; i++) {
      const b = beadList[i];
      // a bead appears shortly after the cold milkshake rises past its height
      const reached = (levelY - b.y) / (FULL - FLOOR); // > 0 once the level is above it
      const grow = smoothstep(0, b.delay * 4, reached);
      const r = outerRadius(b.y);
      tmp.n.set(Math.cos(b.a), 0, Math.sin(b.a));
      tmp.p.set(tmp.n.x * r, b.y, tmp.n.z * r);
      tmp.q.setFromUnitVectors(tmp.z, tmp.n);
      const s = b.size * grow;
      tmp.s.set(s, s * 1.25, s * 0.45); // flattened against the glass, slightly drooping
      tmp.m.compose(tmp.p, tmp.q, tmp.s);
      mesh.setMatrixAt(i, tmp.m);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      <mesh geometry={geometry} material={inside} renderOrder={2} />
      <mesh geometry={geometry} material={outside} renderOrder={4} />
      <instancedMesh ref={beads} args={[beadGeometry, beadMaterial, beadList.length]} renderOrder={5} frustumCulled={false} />
    </group>
  );
}
