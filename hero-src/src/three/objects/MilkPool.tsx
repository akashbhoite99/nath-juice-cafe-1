
/* =====================================================================
   MilkPool — the surface of milk the strawberries fall into (scene 3).

   A dense flat grid whose shape is moved on the GPU (vertex shader):
     • gentle always-moving waves (so it reads as liquid, never solid)
     • ripple rings spreading from every berry that lands — driven by
       scroll, so they rewind when you scroll back
     • a whirlpool dip + spiral waves while it mixes
   Lighting normals are recalculated from that shape, so reflections of
   the studio lights glide over the ripples like real liquid.
   The colour shifts from fresh milk to strawberry pink in spiral streaks
   spreading from the centre. The pool's edge fades out softly.
   ===================================================================== */

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { heroState } from "@/lib/progress";
import { MILK_Y, sceneLook } from "@/config/scene";
import { createFallPlan, createSplashEvents, mixAmount, swirlAmount } from "../story";
import type { QualitySettings } from "@/config/quality";

const MAX_IMPACTS = 8;

/* GLSL: surface height at a point on the pool (shared by shape + normals) */
const heightGLSL = /* glsl */ `
uniform float uTime;
uniform float uProgress;
uniform float uSwirl;
uniform vec4 uImpacts[${MAX_IMPACTS}]; // x, z, start progress, strength
varying vec2 vPool;

float poolHeight(vec2 p) {
  // gentle ambient waves
  float h = sin(p.x * 0.9 + uTime * 0.8) * 0.025 + sin(p.y * 1.25 - uTime * 0.65) * 0.02
          + sin((p.x + p.y) * 2.1 + uTime * 1.3) * 0.008;

  // ripple rings from each landing (radius grows with scroll progress)
  for (int i = 0; i < ${MAX_IMPACTS}; i++) {
    vec4 im = uImpacts[i];
    float age = uProgress - im.z;
    if (age > 0.0 && im.w > 0.0) {
      float d = distance(p, im.xy);
      float front = age * 55.0;
      float ring = exp(-pow((d - front) * 1.4, 2.0));
      float trail = smoothstep(front, 0.0, d) * exp(-(front - d) * 0.8); // wavelets behind the front
      h += im.w * (ring * 0.45 + trail * 0.12 * sin((d - front) * 7.0)) * exp(-age * 22.0);
      // little crater right at the impact for a moment
      h -= im.w * 0.6 * exp(-d * d * 4.0) * exp(-age * 60.0) * smoothstep(0.0, 0.004, age);
    }
  }

  // whirlpool: a soft dip in the middle + spiral waves
  float r = length(p);
  float a = atan(p.y, p.x);
  h -= uSwirl * 0.45 * exp(-r * r * 0.12);
  h += uSwirl * 0.06 * sin(a * 3.0 + r * 1.6 - uTime * 2.2) * exp(-r * 0.18) * smoothstep(0.0, 1.2, r); // flat at the very centre, where the angle is undefined
  return h;
}
`;

export default function MilkPool({ settings }: { settings: QualitySettings }) {
  const mesh = useRef<THREE.Mesh>(null);
  const total = settings.strawberries + settings.pieces;

  const events = useMemo(() => createSplashEvents(createFallPlan(total), MAX_IMPACTS), [total]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uSwirl: { value: 0 },
      uSwirlAngle: { value: 0 },
      uMix: { value: 0 },
      uMilk: { value: new THREE.Color(sceneLook.milk) },
      uPink: { value: new THREE.Color(sceneLook.pink) },
      uRadius: { value: sceneLook.poolRadius },
      uImpacts: {
        value: Array.from({ length: MAX_IMPACTS }, (_, i) =>
          events[i] ? new THREE.Vector4(events[i].x, events[i].z, events[i].start, events[i].strength) : new THREE.Vector4(),
        ),
      },
    }),
    [events],
  );

  const geometry = useMemo(() => {
    const size = sceneLook.poolRadius * 2;
    const g = new THREE.PlaneGeometry(size, size, settings.poolSegments, settings.poolSegments);
    g.rotateX(-Math.PI / 2); // lie flat (x/z), facing up
    return g;
  }, [settings.poolSegments]);

  const material = useMemo(() => {
    // glossy, creamy liquid: smooth, wet clear-coat highlight, soft sheen
    const m = settings.physicalMaterials
      ? new THREE.MeshPhysicalMaterial({
          roughness: 0.22,
          clearcoat: 1,
          clearcoatRoughness: 0.06,
          sheen: 0.6,
          sheenRoughness: 0.4,
          sheenColor: new THREE.Color("#ffffff"),
          transparent: true,
        })
      : new THREE.MeshStandardMaterial({ roughness: 0.18, transparent: true });

    m.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniforms);

      shader.vertexShader = heightGLSL + shader.vertexShader;
      shader.vertexShader = shader.vertexShader
        .replace(
          "#include <beginnormal_vertex>",
          /* glsl */ `
          #include <beginnormal_vertex>
          vec2 pp = position.xz;
          float e = 0.05;
          float h0 = poolHeight(pp);
          float hx = poolHeight(pp + vec2(e, 0.0));
          float hz = poolHeight(pp + vec2(0.0, e));
          objectNormal = normalize(vec3(-(hx - h0) / e, 1.0, -(hz - h0) / e));
          `,
        )
        .replace(
          "#include <begin_vertex>",
          /* glsl */ `
          vec3 transformed = vec3(position);
          transformed.y += h0;
          vPool = position.xz;
          `,
        );

      shader.fragmentShader =
        /* glsl */ `
        uniform float uMix;
        uniform float uSwirlAngle;
        uniform float uRadius;
        uniform vec3 uMilk;
        uniform vec3 uPink;
        varying vec2 vPool;
        ` + shader.fragmentShader;
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <color_fragment>",
        /* glsl */ `
        #include <color_fragment>
        float r = length(vPool);
        float a = atan(vPool.y, vPool.x);
        // spiral streaks that rotate with the whirlpool
        float spiral = 0.5 + 0.5 * sin(a * 2.0 + r * 1.7 - uSwirlAngle)
                     + 0.25 * sin(a * 5.0 - r * 2.9 + uSwirlAngle * 1.4);
        // pink spreads out from the centre; streaks only while mixing
        float front = uMix * 1.3 - r * 0.05;
        float pinkAmt = clamp(front + (spiral - 0.6) * 0.9 * sin(clamp(uMix, 0.0, 1.0) * 3.14159), 0.0, 1.0);
        diffuseColor.rgb = mix(uMilk, uPink, pinkAmt);
        // milk scatters light inside itself: lift the shadows a little
        totalEmissiveRadiance += diffuseColor.rgb * 0.1;
        // soft edge
        diffuseColor.a *= 1.0 - smoothstep(uRadius * 0.55, uRadius, r);
        `,
      );
    };
    m.customProgramCacheKey = () => "milk-pool";
    return m;
  }, [uniforms, settings.physicalMaterials]);

  useFrame(({ clock }) => {
    const p = heroState.current;
    uniforms.uTime.value = clock.elapsedTime;
    uniforms.uProgress.value = p;
    uniforms.uSwirl.value = swirlAmount(p);
    uniforms.uSwirlAngle.value = clock.elapsedTime * 0.4 + p * 45;
    uniforms.uMix.value = mixAmount(p);
    // only drawn between the fall and the move up to the glass
    if (mesh.current) mesh.current.visible = p > 0.24 && p < 0.68;
  });

  return <mesh ref={mesh} geometry={geometry} material={material} position={[0, MILK_Y, 0]} renderOrder={1} />;
}
