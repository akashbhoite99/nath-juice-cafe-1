/* =====================================================================
   SplashRing — a sheet of strawberry milk swirling round the finished
   glass, with drops flying off its edge.
   The sheet is a closed ribbon whose upper lip rises into rounded
   fingers. It sweeps round the glass as you scroll into the last scene,
   then keeps turning slowly.
   ===================================================================== */

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { look } from "@/config/flavour";
import { GLASS_Y } from "@/config/scene";
import { heroState } from "@/lib/progress";
import { range, seededRandom } from "@/lib/random";
import { smooth, smoothstep } from "../story";

const TAU = Math.PI * 2;
const DROPS = 26;

export default function SplashRing({ physical }: { physical: boolean }) {
  const group = useRef<THREE.Group>(null);
  const dropMesh = useRef<THREE.InstancedMesh>(null);
  const around = physical ? 200 : 120;
  const across = physical ? 16 : 10;

  const material = useMemo(() => {
    const base = { vertexColors: true, roughness: 0.22, side: THREE.DoubleSide, envMapIntensity: 0.6, emissive: look.splash[2], emissiveIntensity: look.splashGlow };
    return physical ? new THREE.MeshPhysicalMaterial({ ...base, clearcoat: 1, clearcoatRoughness: 0.08 }) : new THREE.MeshStandardMaterial(base);
  }, [physical]);

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const n = around * across;
    const colours = new Float32Array(n * 3);
    const [milk, pink, c] = [new THREE.Color(look.splash[0]), new THREE.Color(look.splash[1]), new THREE.Color()];
    const index: number[] = [];
    for (let i = 0; i < around; i++) {
      const a = (i / around) * TAU;
      for (let j = 0; j < across; j++) {
        const b = (j / across) * TAU;
        const streak = 0.5 + 0.5 * Math.sin(Math.cos(b) * 4 + a * 3 + Math.sin(a * 2) * 1.5);
        c.lerpColors(milk, pink, streak * streak * 0.75).toArray(colours, (i * across + j) * 3);
        // the last row joins the first, so there is no seam
        const [i2, j2] = [(i + 1) % around, (j + 1) % across];
        const [q, r, u, v] = [i * across + j, i2 * across + j, i2 * across + j2, i * across + j2];
        index.push(q, r, v, r, u, v);
      }
    }
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute("color", new THREE.BufferAttribute(colours, 3));
    g.setIndex(index);
    return g;
  }, [around, across]);

  const dropGeometry = useMemo(() => {
    const g = new THREE.SphereGeometry(1, 14, 10);
    const white = new Float32Array(g.getAttribute("position").count * 3).fill(1);
    g.setAttribute("color", new THREE.BufferAttribute(white, 3));
    return g;
  }, []);
  const dropMaterial = useMemo(() => {
    const m = material.clone();
    m.color.set(look.splash[3]);
    return m;
  }, [material]);
  const drops = useMemo(() => {
    const rand = seededRandom(77);
    return Array.from({ length: DROPS }, () => ({ a: rand() * TAU, r: range(rand, 1.45, 2.15), y: range(rand, -0.15, 0.75), size: range(rand, 0.022, 0.075), k: rand() * TAU }));
  }, []);
  const m = useMemo(() => new THREE.Matrix4(), []);

  useFrame(() => {
    const { current: p, time: t } = heroState;
    const g = smooth(smoothstep(0.84, 0.97, p));
    if (!group.current || !dropMesh.current) return;
    group.current.visible = g > 0 && !heroState.capture;
    if (!group.current.visible) return;
    group.current.rotation.y = -t * 0.22 - g * 2.6;

    const pos = geometry.getAttribute("position") as THREE.BufferAttribute;
    const out = pos.array as Float32Array;
    let o = 0;
    for (let i = 0; i < around; i++) {
      const a = (i / around) * TAU;
      // thin at the tail, full at the head; the sweep widens it with scroll
      const body = 0.45 + 0.55 * Math.pow(0.5 + 0.5 * Math.cos(a - 0.6), 0.8);
      const grow = g * (0.25 + 0.75 * smoothstep(0, 0.35, g * 1.35 - a / TAU + 0.35 * g));
      const amount = body * grow;
      const wave = 0.13 * Math.sin(a * 2 + t * 0.7) + 0.05 * Math.sin(a * 5 - t * 1.1);
      const f1 = Math.pow(0.5 + 0.5 * Math.sin(a * 9 + Math.sin(a * 2) * 1.6), 5);
      const f2 = Math.pow(0.5 + 0.5 * Math.sin(a * 14 + 2), 4);
      const top = (0.34 + 0.42 * f1 + 0.16 * f2 + 0.04 * Math.sin(t * 1.3 + a * 4)) * amount;
      const bottom = 0.26 * amount;
      const radius = 1.2 + 0.1 * Math.sin(a * 3 + 1) + 0.03 * Math.sin(t * 0.9 + a * 2);
      const [ca, sa] = [Math.cos(a), Math.sin(a)];
      for (let j = 0; j < across; j++) {
        const b = (j / across) * TAU;
        const h = Math.cos(b); // -1 bottom … 1 lip
        const up = h > 0 ? h * top : h * bottom;
        const thick = Math.sin(b) * (0.075 + 0.04 * Math.max(0, h) + 0.03 * f1) * (0.35 + 0.65 * amount) * Math.min(1, g * 4);
        const r = radius + 0.75 * Math.max(0, up) + up * up * 0.5 + thick; // flares outward as it rises
        out[o++] = ca * r;
        out[o++] = wave + up + thick * -0.35;
        out[o++] = sa * r;
      }
    }
    pos.needsUpdate = true;
    geometry.computeVertexNormals();

    drops.forEach((d, i) => {
      const s = d.size * smoothstep(0.35, 1, g);
      const r = 1.1 + (d.r - 1.1) * g;
      m.makeScale(s, s * 1.15, s);
      m.setPosition(Math.cos(d.a) * r, d.y * g + Math.sin(t * 0.8 + d.k) * 0.05, Math.sin(d.a) * r);
      dropMesh.current!.setMatrixAt(i, m);
    });
    dropMesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    // leans a little, so the swirl reads as an oval in front of and behind the glass
    <group position={[0, GLASS_Y + 0.75, 0]} rotation={[0.1, 0, -0.13]}>
      <group ref={group} visible={false}>
        <mesh geometry={geometry} material={material} frustumCulled={false} />
        <instancedMesh ref={dropMesh} args={[dropGeometry, dropMaterial, DROPS]} frustumCulled={false} />
      </group>
    </group>
  );
}
