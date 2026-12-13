"use client";

/* =====================================================================
   CameraRig — runs FIRST every frame:
   1. eases the shared scroll progress toward the real scrollbar value
   2. moves the camera along the story:
        Scene 1  slow push-in
        Scene 2  follows the berries down, tilting to look at the milk
        Scene 3  hovers over the milk and slowly orbits while it mixes
   3. adds a gentle mouse parallax on top (desktop only)
        Scene 4  rises out of the milk to the glass being filled
        Scene 5  slow turn round the finished milkshake (hero shot)
   ===================================================================== */

import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { heroState } from "@/lib/progress";
import { local, smoothing } from "@/config/timeline";
import { GLASS_Y, MILK_Y } from "@/config/scene";
import { glassIn, groupFallY } from "./story";

/** Camera's resting distance from the centre of the scene */
export const CAMERA_Z = 9;

const ease = (x: number) => x * x * (3 - 2 * x);
const lerp = THREE.MathUtils.lerp;

const target = new THREE.Vector3();
const lookAt = new THREE.Vector3();
const smoothLook = new THREE.Vector3();

export default function CameraRig({ parallax }: { parallax: boolean }) {
  useFrame(({ camera, size }, delta) => {
    const aspect = size.width / size.height;
    const dt = Math.min(delta, 0.1); // avoid a big jump after a paused tab

    // 1. smooth scroll progress (frame-rate independent)
    heroState.current = THREE.MathUtils.damp(heroState.current, heroState.target, smoothing, dt);
    const p = heroState.current;

    // 2. story camera path
    const intro = ease(local(p, "intro"));
    const fall = ease(local(p, "fall"));
    const splash = ease(local(p, "splash"));

    // Scene 1 → 2: push in, then follow the berries down, slowly tilting to
    // look down at the milk (the camera never overtakes the falling group)
    const lookY = Math.max(groupFallY(p) - 1.2 * fall, MILK_Y + 0.6);
    let y = Math.max(lookY + 4.9 * fall, MILK_Y + 5.5 * fall);
    let z = lerp(CAMERA_Z - intro * 1.4, 8.2, fall);
    let x = 0;
    lookAt.set(0, lookY, 0);

    // Scene 3: slow orbit round the pool, drifting a little closer
    if (splash > 0) {
      const angle = splash * 0.55;
      const radius = lerp(8.2, 7.2, splash);
      x = Math.sin(angle) * radius;
      z = Math.cos(angle) * radius;
      y = lerp(MILK_Y + 5.5, MILK_Y + 4.6, splash);
      lookAt.set(0, MILK_Y + 0.6, 0);
    }

    // Scene 4: rise out of the milk to the glass. On wide screens the glass
    // sits right of centre (the caption is bottom-left); on phones, centred.
    const toGlass = ease(glassIn(p));
    const reveal = ease(local(p, "reveal"));
    if (toGlass > 0) {
      const portrait = aspect < 0.9;
      const dist = portrait ? 12.5 : 9.5;
      const shiftX = portrait ? 0 : -1.35;
      // scene 4 pose: slightly above the rim, looking at the middle of the glass
      const gx = shiftX * 0.6;
      const gy = GLASS_Y + 2.6;
      const gz = dist;
      const lx = shiftX;
      const ly = GLASS_Y + (portrait ? 1.0 : 1.25);

      // scene 5 pose: centred hero shot, a slow quarter-turn round the
      // glass; looking above it so it sits under the headline
      const angle = reveal * 0.5;
      // phones held sideways: text sits on the left, so the glass goes right
      const short = size.height < 540 && aspect > 1.2;
      const rDist = portrait ? 17 : 13;
      const rx = Math.sin(angle) * rDist;
      const rz = Math.cos(angle) * rDist;
      const ry = GLASS_Y + 4;
      const rly = GLASS_Y + (portrait ? 4.6 : short ? 2.2 : 3.7);
      const rlx = short ? -2.4 : 0;

      x = lerp(x, lerp(gx, rx, reveal), toGlass);
      y = lerp(y, lerp(gy, ry, reveal), toGlass);
      z = lerp(z, lerp(gz, rz, reveal), toGlass);
      lookAt.set(lerp(lookAt.x, lerp(lx, rlx, reveal), toGlass), lerp(lookAt.y, lerp(ly, rly, reveal), toGlass), lerp(lookAt.z, 0, toGlass));
    }

    // 3. mouse parallax
    const px = parallax ? heroState.pointer.x * 0.45 : 0;
    const py = parallax ? heroState.pointer.y * 0.25 : 0;

    target.set(x + px, y + py, z);
    camera.position.x = THREE.MathUtils.damp(camera.position.x, target.x, 6, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, target.y, 6, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, target.z, 6, dt);
    smoothLook.lerp(lookAt, 1 - Math.exp(-6 * dt));
    camera.lookAt(smoothLook);
  });

  return null;
}
