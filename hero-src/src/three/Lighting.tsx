/* =====================================================================
   Lighting — soft warm key light, an orange rim light from behind and
   a studio "environment" built from glowing panels. The panels give glossy
   reflections WITHOUT downloading a photo of a studio, and are drawn only
   once, so they cost nothing per frame.
   ===================================================================== */

import { useLayoutEffect } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";

/** shape, brightness, colour, position (each faces the centre), scale */
const PANELS: ["rect" | "circle", number, string, [number, number, number], [number, number, number]][] = [
  ["rect", 2.5, "#ffffff", [0, 5, 2], [10, 4, 1]], // big soft box overhead
  ["rect", 2, "#ffcc80", [6, 0, 2], [8, 3, 1]], // warm strip on the right
  ["rect", 1.5, "#f57c00", [-6, 1, 0], [8, 2, 1]], // saffron strip on the left
  ["circle", 0.8, "#fff8e1", [0, -4, 3], [6, 6, 6]], // cream bounce from below
];

function studio(gl: THREE.WebGLRenderer, resolution: number) {
  const room = new THREE.Scene();
  for (const [form, intensity, color, position, scale] of PANELS) {
    const panel = new THREE.Mesh(
      form === "rect" ? new THREE.PlaneGeometry(1, 1) : new THREE.CircleGeometry(0.5, 64),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), toneMapped: false, side: THREE.DoubleSide }),
    );
    panel.position.set(...position);
    panel.scale.set(...scale);
    panel.lookAt(0, 0, 0);
    room.add(panel);
  }
  const target = new THREE.WebGLCubeRenderTarget(resolution, { type: THREE.HalfFloatType });
  new THREE.CubeCamera(0.1, 1000, target).update(gl, room);
  room.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return;
    o.geometry.dispose();
    o.material.dispose();
  });
  return target;
}

export default function Lighting({ lite }: { lite: boolean }) {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  useLayoutEffect(() => {
    const target = studio(gl, lite ? 64 : 256);
    scene.environment = target.texture;
    return () => {
      scene.environment = null;
      target.dispose();
    };
  }, [gl, scene, lite]);

  return (
    <>
      <ambientLight intensity={0.35} color="#fff3e0" />
      {/* key light: top-right-front, warm white */}
      <directionalLight position={[4, 6, 6]} intensity={2.4} color="#fff1dc" />
      {/* rim light: behind-left, brand orange — outlines the berries */}
      <directionalLight position={[-6, 2, -5]} intensity={2} color="#ffa726" />
      {/* fill from below so shadows aren't muddy */}
      <directionalLight position={[0, -5, 3]} intensity={0.5} color="#ffe0b2" />
    </>
  );
}
