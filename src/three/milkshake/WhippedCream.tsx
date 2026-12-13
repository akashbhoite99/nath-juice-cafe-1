"use client";

/* =====================================================================
   WhippedCream — a swirl of cream piped onto the milkshake (scene 5).

   Built like real piping: a star-shaped nozzle profile (the ridges)
   pushed along a spiral that narrows as it climbs, ending in a soft
   peak. The geometry is stored in piping order, so revealing more of it
   as you scroll looks like the cream is being piped on live.
   A small blob of cream rides at the nozzle end so the tube never looks
   hollow while it grows.
   ===================================================================== */

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { heroState } from "@/lib/progress";
import { glassLook } from "@/config/scene";
import type { QualitySettings } from "@/config/quality";
import { H, innerRadius } from "./glassShape";
import { creamAmount, smooth } from "../story";

const TURNS = 3.2;
const RADIAL = 28; // points around the star profile
/** Height of the cream swirl above its base */
export const CREAM_HEIGHT = 0.95;
/** Glass-local Y of the cream's base (sits just inside the rim) */
export const CREAM_BASE = H - 0.1;

const ridgeProfile = (theta: number) => 1 + 0.16 * Math.cos(theta * 8); // 8-point star nozzle

/** Thickness of the cream rope along the swirl (0 → 1) */
function thickness(t: number) {
  const start = smooth(Math.min(1, t / 0.025)); // nozzle starts the rope
  const tip = Math.sqrt(Math.max(0, 1 - smooth(Math.max(0, (t - 0.86) / 0.14)))); // pulled-up peak
  return 0.21 * (1 - 0.55 * t) * start * tip;
}

function buildCream(steps: number) {
  const baseR = innerRadius(H) - 0.12;
  const points: THREE.Vector3[] = [];
  for (let i = 0; i <= 240; i++) {
    const t = i / 240;
    const a = t * TURNS * Math.PI * 2;
    const r = baseR * Math.pow(1 - t, 0.85) + 0.015;
    const y = t * CREAM_HEIGHT * 0.88 + Math.pow(Math.max(0, t - 0.9) / 0.1, 2) * CREAM_HEIGHT * 0.12;
    points.push(new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r));
  }
  const curve = new THREE.CatmullRomCurve3(points);
  const frames = curve.computeFrenetFrames(steps, false);

  const positions: number[] = [];
  const indices: number[] = [];
  const P = new THREE.Vector3();
  const v = new THREE.Vector3();
  for (let s = 0; s <= steps; s++) {
    const t = s / steps;
    curve.getPointAt(t, P);
    const N = frames.normals[s];
    const B = frames.binormals[s];
    const th = thickness(t);
    for (let j = 0; j <= RADIAL; j++) {
      const theta = (j / RADIAL) * Math.PI * 2 + t * 7; // ridges twist slightly as it's piped
      const rr = th * ridgeProfile(theta - t * 7);
      v.copy(P).addScaledVector(N, Math.cos(theta) * rr).addScaledVector(B, Math.sin(theta) * rr);
      positions.push(v.x, v.y, v.z);
    }
  }
  for (let s = 0; s < steps; s++) {
    for (let j = 0; j < RADIAL; j++) {
      const a = s * (RADIAL + 1) + j;
      const b = a + RADIAL + 1;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  return { geometry: g, curve };
}

export default function WhippedCream({ settings }: { settings: QualitySettings }) {
  const steps = settings.creamSteps;
  const { geometry, curve } = useMemo(() => buildCream(steps), [steps]);
  const mesh = useRef<THREE.Mesh>(null);
  const nozzle = useRef<THREE.Mesh>(null);

  const material = useMemo(() => {
    const color = new THREE.Color(glassLook.cream);
    const m = settings.physicalMaterials
      ? new THREE.MeshPhysicalMaterial({ color, roughness: 0.55, sheen: 1, sheenColor: new THREE.Color("#ffffff"), sheenRoughness: 0.45, clearcoat: 0.15 })
      : new THREE.MeshStandardMaterial({ color, roughness: 0.6 });
    m.emissive = new THREE.Color("#fff3e6").multiplyScalar(0.12); // airy, light-filled cream
    return m;
  }, [settings.physicalMaterials]);

  const blobGeometry = useMemo(() => new THREE.SphereGeometry(1, 20, 14), []);
  const point = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    const amount = creamAmount(heroState.current);
    const drawn = Math.floor(amount * steps);
    geometry.setDrawRange(0, drawn * RADIAL * 6);
    if (mesh.current) mesh.current.visible = drawn > 0;
    if (nozzle.current) {
      const t = drawn / steps;
      nozzle.current.visible = amount > 0 && amount < 1;
      curve.getPointAt(Math.min(t, 1), point);
      nozzle.current.position.copy(point);
      nozzle.current.scale.setScalar(Math.max(thickness(t) * 1.02, 0.001));
    }
  });

  return (
    <group position={[0, CREAM_BASE, 0]}>
      <mesh ref={mesh} geometry={geometry} material={material} visible={false} />
      <mesh ref={nozzle} geometry={blobGeometry} material={material} visible={false} />
    </group>
  );
}
