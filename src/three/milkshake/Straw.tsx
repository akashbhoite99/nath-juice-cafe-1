"use client";

/* =====================================================================
   Straw — a paper straw with brand-saffron stripes that slides into the
   milkshake during the reveal (scene 5). Stripe colour: glassLook in
   src/config/scene.ts.
   ===================================================================== */

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { heroState } from "@/lib/progress";
import { glassLook } from "@/config/scene";
import { BASE } from "./glassShape";
import { strawAmount } from "../story";

const LENGTH = 3.7;
const RADIUS = 0.065;
const TILT = -0.26; // radians, leaning right

function stripeTexture() {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const g = c.getContext("2d")!;
  g.fillStyle = "#fffaf2";
  g.fillRect(0, 0, 64, 64);
  g.fillStyle = glassLook.strawStripe;
  // diagonal stripe that tiles seamlessly
  for (const off of [-64, 0, 64]) {
    g.beginPath();
    g.moveTo(off, 64);
    g.lineTo(off + 22, 64);
    g.lineTo(off + 86, 0);
    g.lineTo(off + 64, 0);
    g.closePath();
    g.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 18);
  tex.anisotropy = 4;
  return tex;
}

export default function Straw({ physical }: { physical: boolean }) {
  const group = useRef<THREE.Group>(null);
  const geometry = useMemo(() => new THREE.CylinderGeometry(RADIUS, RADIUS, LENGTH, 24, 1, false), []);
  const material = useMemo(() => {
    const map = stripeTexture();
    return physical
      ? new THREE.MeshPhysicalMaterial({ map, roughness: 0.6, sheen: 0.3 })
      : new THREE.MeshStandardMaterial({ map, roughness: 0.6 });
  }, [physical]);

  useFrame(() => {
    const a = strawAmount(heroState.current);
    const g = group.current;
    if (!g) return;
    g.visible = a > 0;
    // slides down from above into its resting place
    const rest = BASE + 0.12 + (LENGTH / 2) * Math.cos(TILT);
    g.position.set(0.18 + (1 - a) * 0.9, rest + (1 - a) * (1 - a) * 4.5, -0.12);
  });

  return (
    <group ref={group} visible={false} rotation={[0, 0, TILT]}>
      <mesh geometry={geometry} material={material} />
    </group>
  );
}
