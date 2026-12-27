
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
import { heroState, stepProgress } from "@/lib/progress";
import { local, smoothing } from "@/config/timeline";
import { CAMERA_Z, GLASS_Y, MILK_Y } from "@/config/scene";
import { revealView } from "./reveal/revealMotion";
import { glassIn, groupFallY } from "./story";

const ease = (x: number) => x * x * (3 - 2 * x);
const lerp = THREE.MathUtils.lerp;

/** How tightly the camera sticks to its path. High, so it moves in step with
    the berries; the smoothness comes from the scroll progress itself. */
const FOLLOW = 12;

const sway = { x: 0, y: 0 }; // smoothed mouse parallax
const target = new THREE.Vector3();
const lookAt = new THREE.Vector3();
const smoothLook = new THREE.Vector3();

export default function CameraRig({ parallax }: { parallax: boolean }) {
  useFrame(({ camera, size }, delta) => {
    const aspect = size.width / size.height;
    const dt = Math.min(delta, 0.1); // avoid a big jump after a paused tab

    // 1. smooth scroll progress and the scene clock (frame-rate independent)
    stepProgress(heroState, smoothing, dt);
    heroState.time += dt;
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
      // glass, standing in front of the giant background word
      const view = revealView(portrait);
      const angle = reveal * view.angle;
      const rDist = view.distance;
      const rx = Math.sin(angle) * rDist;
      const rz = Math.cos(angle) * rDist;
      const ry = GLASS_Y + 4;
      const rly = view.lookY;

      x = lerp(x, lerp(gx, rx, reveal), toGlass);
      y = lerp(y, lerp(gy, ry, reveal), toGlass);
      z = lerp(z, lerp(gz, rz, reveal), toGlass);
      lookAt.set(lerp(lookAt.x, lerp(lx, 0, reveal), toGlass), lerp(lookAt.y, lerp(ly, rly, reveal), toGlass), lerp(lookAt.z, 0, toGlass));
    }

    // 3. mouse parallax
    if (parallax) {
      sway.x = THREE.MathUtils.damp(sway.x, heroState.pointer.x * 0.45, 3, dt);
      sway.y = THREE.MathUtils.damp(sway.y, heroState.pointer.y * 0.25, 3, dt);
    }

    target.set(x + sway.x, y + sway.y, z);
    camera.position.x = THREE.MathUtils.damp(camera.position.x, target.x, FOLLOW, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, target.y, FOLLOW, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, target.z, FOLLOW, dt);
    smoothLook.lerp(lookAt, 1 - Math.exp(-FOLLOW * dt));
    camera.lookAt(smoothLook);
  });

  return null;
}
