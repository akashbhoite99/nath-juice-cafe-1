
/* =====================================================================
   ShakeLiquid — the pink milkshake inside the glass (scene 4):
   • the pour: a wobbling stream of strawberry milk falling from above,
     thinning as it falls (like real poured liquid)
   • the milkshake body, cut off at the current fill level
   • the top surface, with rings spreading from where the stream hits
     and little droplets jumping up at the impact
   The level rises with scroll and drops again if you scroll back.
   ===================================================================== */

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { heroState } from "@/lib/progress";
import { look } from "@/config/flavour";
import { glassLook } from "@/config/scene";
import type { QualitySettings } from "@/config/quality";
import { FLOOR, FULL, innerRadius, liquidProfile } from "./glassShape";
import { POUR, clamp01, fillLevel } from "../story";

/** Where the stream lands, measured from the glass centre */
const POUR_X = 0.14;
/** Where the stream starts (glass-local height, above the top of the screen) */
const POUR_TOP = 9;
const POUR_RADIUS = 0.07;

function shakeMaterial(physical: boolean) {
  const color = new THREE.Color(glassLook.shake);
  const m = physical
    ? new THREE.MeshPhysicalMaterial({ color, roughness: 0.32, sheen: 0.6, sheenColor: new THREE.Color(look.shakeSheen), sheenRoughness: 0.5, clearcoat: 0.4, clearcoatRoughness: 0.2 })
    : new THREE.MeshStandardMaterial({ color, roughness: 0.35 });
  // milk scatters light inside itself — lift the shadows so it looks creamy, not plastic
  m.emissive = color.clone().multiplyScalar(look.shakeGlow);
  return m;
}

export default function ShakeLiquid({ settings }: { settings: QualitySettings }) {
  const physical = settings.physicalMaterials;
  const top = useRef<THREE.Mesh>(null);
  const stream = useRef<THREE.Mesh>(null);
  const drops = useRef<THREE.InstancedMesh>(null);

  const uniforms = useMemo(
    () => ({ uLevel: { value: 0 }, uTime: { value: 0 }, uPour: { value: 0 }, uR: { value: 1 }, uHit: { value: new THREE.Vector2(POUR_X, 0) }, uLen: { value: 1 } }),
    [],
  );

  /* ---------- body: clipped at the fill level ---------- */
  const bodyGeometry = useMemo(() => new THREE.LatheGeometry(liquidProfile(), physical ? 72 : 48), [physical]);
  const bodyMaterial = useMemo(() => {
    const m = shakeMaterial(physical);
    m.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniforms);
      shader.vertexShader = "varying float vY;\n" + shader.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvY = position.y;");
      shader.fragmentShader =
        "uniform float uLevel;\nvarying float vY;\n" +
        shader.fragmentShader.replace("#include <clipping_planes_fragment>", "#include <clipping_planes_fragment>\nif (vY > uLevel) discard;");
    };
    m.customProgramCacheKey = () => "shake-body";
    return m;
  }, [physical, uniforms]);

  /* ---------- top surface with ripples ---------- */
  // a disc with many inner rings, so the ripples have vertices to move
  const topDense = useMemo(() => new THREE.RingGeometry(0.0001, 1, physical ? 96 : 56, physical ? 28 : 16).rotateX(-Math.PI / 2), [physical]);
  const topMaterial = useMemo(() => {
    const m = shakeMaterial(physical);
    m.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniforms);
      shader.vertexShader =
        /* glsl */ `
        uniform float uTime; uniform float uPour; uniform float uR; uniform vec2 uHit;
        float shakeH(vec2 p) {
          float d = distance(p, uHit);
          return uPour * (0.012 * sin(d * 30.0 - uTime * 14.0) * exp(-d * 3.0) + 0.03 * exp(-d * d * 90.0))
               + 0.003 * sin(p.x * 9.0 + uTime * 1.5);
        }
        ` + shader.vertexShader;
      shader.vertexShader = shader.vertexShader
        .replace(
          "#include <beginnormal_vertex>",
          /* glsl */ `
          #include <beginnormal_vertex>
          vec2 sp = position.xz * uR;
          float e = 0.01;
          float s0 = shakeH(sp);
          objectNormal = normalize(vec3(-(shakeH(sp + vec2(e, 0.0)) - s0) / e, 1.0, -(shakeH(sp + vec2(0.0, e)) - s0) / e));
          `,
        )
        .replace("#include <begin_vertex>", "vec3 transformed = vec3(sp.x, s0, sp.y);");
    };
    m.customProgramCacheKey = () => "shake-top";
    return m;
  }, [physical, uniforms]);

  /* ---------- pour stream ---------- */
  const streamGeometry = useMemo(() => {
    const g = new THREE.CylinderGeometry(1, 1, 1, 18, 60, true);
    g.translate(0, -0.5, 0); // top at y = 0, hangs down to y = -1
    return g;
  }, []);
  const streamMaterial = useMemo(() => {
    const m = shakeMaterial(physical);
    m.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniforms);
      shader.vertexShader = "uniform float uTime; uniform float uLen;\n" + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace(
        "#include <begin_vertex>",
        /* glsl */ `
        vec3 transformed = vec3(position);
        float wy = (position.y + 1.0) * uLen;            // world distance from the bottom end
        float fall = clamp(-position.y, 0.0, 1.0);       // 0 at top → 1 at bottom
        float rad = mix(1.0, 0.7, fall) * (1.0 + 0.1 * sin(wy * 11.0 + uTime * 22.0));
        transformed.xz *= rad;
        transformed.x += sin(wy * 2.2 + uTime * 5.0) * 0.25 * fall;  // gentle sway near the bottom
        `,
      );
    };
    m.customProgramCacheKey = () => "shake-stream";
    return m;
  }, [physical, uniforms]);

  /* ---------- droplets jumping at the impact ---------- */
  const dropCount = physical ? 18 : 8;
  const dropGeometry = useMemo(() => new THREE.SphereGeometry(1, 10, 8), []);
  const dropMaterial = useMemo(() => shakeMaterial(physical), [physical]);
  const tmp = useMemo(() => ({ m: new THREE.Matrix4(), p: new THREE.Vector3(), q: new THREE.Quaternion(), s: new THREE.Vector3() }), []);

  useFrame(({ clock }) => {
    const p = heroState.current;
    const t = clock.elapsedTime;
    const levelY = FLOOR + (FULL - FLOOR) * fillLevel(p);
    const radius = innerRadius(levelY) - 0.008;

    uniforms.uTime.value = t;
    uniforms.uLevel.value = levelY;
    uniforms.uR.value = radius;

    const hasShake = p > POUR.hit;
    if (top.current) {
      top.current.visible = hasShake;
      top.current.position.y = levelY;
    }

    // stream: head falls from above until it hits; later the tail falls away
    const head = clamp01((p - POUR.start) / (POUR.hit - POUR.start));
    const tail = clamp01((p - POUR.stop) / (POUR.end - POUR.stop));
    const headY = POUR_TOP + (levelY - POUR_TOP) * head * head;
    const tailY = POUR_TOP + (levelY - POUR_TOP) * tail * tail;
    const len = tailY - headY;
    const flowing = p > POUR.start && len > 0.02;
    uniforms.uPour.value = head >= 1 && tail < 0.6 ? 1 - tail / 0.6 : 0;
    uniforms.uLen.value = Math.max(len, 0.01);
    if (stream.current) {
      stream.current.visible = flowing;
      stream.current.position.set(POUR_X, tailY, 0);
      stream.current.scale.set(POUR_RADIUS, Math.max(len, 0.001), POUR_RADIUS);
    }

    // droplets: little arcs out of the impact point while it pours
    const mesh = drops.current;
    if (!mesh) return;
    const pour = uniforms.uPour.value;
    for (let i = 0; i < dropCount; i++) {
      const phase = (t * 1.7 + i / dropCount) % 1;
      const a = i * 2.39996; // golden angle spreads them evenly
      const reach = 0.12 + (i % 4) * 0.05;
      const up = 0.18 + (i % 3) * 0.08;
      tmp.p.set(POUR_X + Math.cos(a) * reach * phase, levelY + up * 4 * phase * (1 - phase), Math.sin(a) * reach * phase);
      const s = (0.012 + (i % 3) * 0.006) * pour * (1 - phase * 0.5);
      tmp.s.set(s, s * 1.4, s);
      tmp.m.compose(tmp.p, tmp.q, tmp.s);
      mesh.setMatrixAt(i, tmp.m);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      <mesh geometry={bodyGeometry} material={bodyMaterial} />
      <mesh ref={top} geometry={topDense} material={topMaterial} visible={false} />
      <mesh ref={stream} geometry={streamGeometry} material={streamMaterial} visible={false} frustumCulled={false} />
      <instancedMesh ref={drops} args={[dropGeometry, dropMaterial, dropCount]} frustumCulled={false} />
    </group>
  );
}
