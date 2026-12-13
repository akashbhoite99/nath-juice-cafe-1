"use client";

/* =====================================================================
   MilkSplash — the splash when the hero strawberry hits the milk.
   Built like a high-speed photo of a real milk drop:
     1. CROWN  – a thin wall of milk shoots up in a ring, its rim breaking
                 into spiky fingers, then collapses (vertex shader)
     2. JET    – a column of milk rebounds from the centre
     3. DROPLETS – beads flung from the crown rim, the jet and every
                 smaller landing; stretched along their direction of
                 travel like motion-blurred liquid
   Everything is driven by scroll progress (reversible, freezable).
   Same glossy milk material + pink mixing as the pool.
   ===================================================================== */

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { heroState } from "@/lib/progress";
import { MILK_Y, sceneLook } from "@/config/scene";
import { CROWN_LENGTH, HERO_IMPACT, clamp01, createFallPlan, createSplashEvents, mixAmount } from "../story";
import { seededRandom, range } from "@/lib/random";
import type { QualitySettings } from "@/config/quality";

const JET_START = HERO_IMPACT + 0.045;
const JET_LENGTH = 0.07;
/** How long (in progress) a droplet flies before falling back into the milk */
const DROP_FLIGHT = 0.06;

function milkMaterial(physical: boolean, side: THREE.Side = THREE.FrontSide) {
  return physical
    ? new THREE.MeshPhysicalMaterial({ roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.05, sheen: 0.5, sheenColor: new THREE.Color("#ffffff"), side })
    : new THREE.MeshStandardMaterial({ roughness: 0.18, side });
}

/* ---------- Crown shape (GPU) ---------- */
const crownGLSL = /* glsl */ `
uniform float uLife;
uniform float uTime;
vec3 crownPos(float ang, float t) {
  float rise = sin(clamp(uLife, 0.0, 1.0) * 3.14159);       // up, then back down
  float spread = 0.35 + uLife * 1.45;                        // ring widens as it rises
  // rim breaks into rounded fingers of slightly different heights
  float spikes = pow(0.5 + 0.5 * sin(ang * 9.0 + 1.3), 2.5) * (0.75 + 0.25 * sin(ang * 4.0 + 2.1))
               + pow(0.5 + 0.5 * sin(ang * 14.0 + 0.4), 4.0) * 0.3;
  float tip = smoothstep(0.45, 1.0, t);
  float height = rise * 1.25 * (0.75 + spikes * tip * 0.75);
  float radius = spread * (0.85 + 0.45 * t * t);             // flares outward at the top
  radius += tip * spikes * 0.08 * rise;                      // fingers lean outward
  radius += 0.05 * sin(ang * 13.0 + t * 6.0 + uTime * 3.0) * rise; // liquid wobble
  return vec3(cos(ang) * radius, t * height, sin(ang) * radius);
}
`;

type Drop = { event: number; angle: number; vh: number; vy: number; size: number; delay: number; r0: number };

export default function MilkSplash({ settings }: { settings: QualitySettings }) {
  const crown = useRef<THREE.Mesh>(null);
  const jet = useRef<THREE.Mesh>(null);
  const drops = useRef<THREE.InstancedMesh>(null);
  const total = settings.strawberries + settings.pieces;
  const events = useMemo(() => createSplashEvents(createFallPlan(total), 8), [total]);
  const physical = settings.physicalMaterials;

  const crownUniforms = useMemo(() => ({ uLife: { value: 0 }, uTime: { value: 0 } }), []);

  const crownGeometry = useMemo(() => {
    const g = new THREE.CylinderGeometry(1, 1, 1, physical ? 128 : 72, 18, true);
    g.translate(0, 0.5, 0); // base at y = 0, top at y = 1
    return g;
  }, [physical]);

  const crownMaterial = useMemo(() => {
    const m = milkMaterial(physical, THREE.DoubleSide);
    m.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, crownUniforms);
      shader.vertexShader = crownGLSL + shader.vertexShader;
      shader.vertexShader = shader.vertexShader
        .replace(
          "#include <beginnormal_vertex>",
          /* glsl */ `
          #include <beginnormal_vertex>
          float cAng = atan(position.z, position.x);
          float cT = position.y;
          vec3 cP = crownPos(cAng, cT);
          vec3 dA = crownPos(cAng + 0.01, cT) - cP;
          vec3 dT = crownPos(cAng, cT + 0.01) - cP;
          objectNormal = normalize(cross(dT, dA));
          `,
        )
        .replace("#include <begin_vertex>", "vec3 transformed = cP;");
    };
    m.customProgramCacheKey = () => "milk-crown";
    return m;
  }, [physical, crownUniforms]);

  // Jet: a teardrop column, scaled up and down in height
  const jetGeometry = useMemo(() => {
    const profile = [
      [0.0, 0],
      [0.32, 0],
      [0.2, 0.12],
      [0.13, 0.4],
      [0.11, 0.7],
      [0.16, 0.86],
      [0.17, 0.93],
      [0.12, 0.99],
      [0.0, 1.0],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    const curve = new THREE.SplineCurve(profile);
    return new THREE.LatheGeometry(curve.getPoints(40), 40);
  }, []);
  const jetMaterial = useMemo(() => milkMaterial(physical), [physical]);

  // Droplets
  const dropMaterial = useMemo(() => milkMaterial(physical), [physical]);
  const dropGeometry = useMemo(() => new THREE.SphereGeometry(1, physical ? 14 : 10, physical ? 10 : 8), [physical]);
  const dropList = useMemo(() => {
    const rand = seededRandom(777);
    const list: Drop[] = [];
    const n = settings.milkDroplets;
    for (let i = 0; i < n; i++) {
      const hero = i < n * 0.6; // most droplets belong to the big crown
      const jetBead = hero && i < n * 0.08; // a few beads pop off the jet tip
      const event = hero ? 0 : 1 + (i % Math.max(1, events.length - 1));
      const s = events[event]?.strength ?? 0.35;
      list.push({
        event,
        angle: rand() * Math.PI * 2,
        vh: jetBead ? range(rand, 0.05, 0.3) : range(rand, 1.2, 3.6) * s,
        vy: jetBead ? range(rand, 3.2, 4.2) : range(rand, 1.4, 3.4) * Math.sqrt(s),
        size: (jetBead ? range(rand, 0.07, 0.11) : range(rand, 0.025, 0.08)) * (hero ? 1 : 0.8),
        delay: jetBead ? JET_START - HERO_IMPACT + 0.03 : range(rand, 0, 0.025),
        r0: jetBead ? 0 : hero ? range(rand, 0.6, 1.4) : range(rand, 0.1, 0.4),
      });
    }
    return list;
  }, [settings.milkDroplets, events]);

  const tmp = useMemo(
    () => ({
      m: new THREE.Matrix4(),
      p: new THREE.Vector3(),
      q: new THREE.Quaternion(),
      s: new THREE.Vector3(),
      v: new THREE.Vector3(),
      up: new THREE.Vector3(0, 1, 0),
      milk: new THREE.Color(sceneLook.milk),
      pink: new THREE.Color(sceneLook.pink),
      col: new THREE.Color(),
    }),
    [],
  );

  useFrame(({ clock }) => {
    const p = heroState.current;
    const time = clock.elapsedTime;

    // shared colour: milk → pink
    tmp.col.lerpColors(tmp.milk, tmp.pink, mixAmount(p));
    for (const mat of [crownMaterial, jetMaterial, dropMaterial] as THREE.MeshStandardMaterial[]) {
      mat.color.copy(tmp.col);
      mat.emissive.copy(tmp.col).multiplyScalar(0.1); // milk glows softly from within
    }

    // 1. crown
    const life = (p - HERO_IMPACT) / CROWN_LENGTH;
    crownUniforms.uLife.value = clamp01(life);
    crownUniforms.uTime.value = time;
    if (crown.current) crown.current.visible = life > 0 && life < 1;

    // 2. jet
    const jl = (p - JET_START) / JET_LENGTH;
    if (jet.current) {
      jet.current.visible = jl > 0 && jl < 1;
      const h = Math.sin(clamp01(jl) * Math.PI) * 2.4;
      jet.current.scale.set(1, Math.max(h, 0.001), 1);
    }

    // 3. droplets (ballistic arcs back into the milk)
    const mesh = drops.current;
    if (!mesh) return;
    for (let i = 0; i < dropList.length; i++) {
      const d = dropList[i];
      const e = events[d.event];
      const tau = e ? (p - e.start - d.delay) / DROP_FLIGHT : -1; // 0 → 1 over its flight
      if (tau <= 0 || tau >= 1) {
        tmp.m.makeScale(0, 0, 0);
        mesh.setMatrixAt(i, tmp.m);
        continue;
      }
      const g = 2 * d.vy; // chosen so every droplet lands back at tau = 1
      const cx = Math.cos(d.angle);
      const cz = Math.sin(d.angle);
      tmp.p.set(e.x + cx * (d.r0 + d.vh * tau), MILK_Y + d.vy * tau - 0.5 * g * tau * tau, e.z + cz * (d.r0 + d.vh * tau));
      // stretch along the direction of travel
      tmp.v.set(cx * d.vh, d.vy - g * tau, cz * d.vh);
      const speed = tmp.v.length();
      tmp.q.setFromUnitVectors(tmp.up, tmp.v.normalize());
      const shrink = 1 - Math.pow(tau, 6); // shrink just before re-entering the milk
      tmp.s.set(d.size * shrink, d.size * shrink * (1 + speed * 0.35), d.size * shrink);
      tmp.m.compose(tmp.p, tmp.q, tmp.s);
      mesh.setMatrixAt(i, tmp.m);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <group position={[0, 0, 0]}>
      <mesh ref={crown} geometry={crownGeometry} material={crownMaterial} position={[0, MILK_Y - 0.05, 0]} visible={false} frustumCulled={false} />
      <mesh ref={jet} geometry={jetGeometry} material={jetMaterial} position={[0, MILK_Y - 0.1, 0]} visible={false} />
      <instancedMesh ref={drops} args={[dropGeometry, dropMaterial, dropList.length]} frustumCulled={false} />
    </group>
  );
}
