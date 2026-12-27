/* =====================================================================
   Prewarm — gets every object of the story ready on the graphics card in
   a quiet moment near the start, instead of the first time it appears.
   Without this the animation hiccups when the milk or glass comes in.
     1. compileAsync: shaders are built in the background
     2. one hidden 1-pixel draw of everything uploads shapes and textures
        (the normal frame is drawn straight over it, so nobody sees it)
   ===================================================================== */

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import type * as THREE from "three";
import { whenIdle } from "@/lib/idle";

export default function Prewarm() {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const camera = useThree((s) => s.camera);
  const upload = useRef(false);

  useEffect(() => {
    let live = true;
    const cancel = whenIdle(() => {
      gl.compileAsync(scene, camera)
        .then(() => {
          upload.current = live;
        })
        .catch(() => {
          /* not critical: objects simply get ready when first shown */
        });
    }, 2000);
    return () => {
      live = false;
      cancel();
    };
  }, [gl, scene, camera]);

  useFrame(() => {
    if (!upload.current) return;
    upload.current = false;
    const restore: [THREE.Object3D, boolean, boolean][] = [];
    scene.traverse((o) => {
      restore.push([o, o.visible, o.frustumCulled]);
      o.visible = true;
      o.frustumCulled = false;
    });
    gl.setScissorTest(true);
    gl.setScissor(0, 0, 1, 1);
    gl.render(scene, camera);
    gl.setScissorTest(false);
    for (const [o, visible, culled] of restore) {
      o.visible = visible;
      o.frustumCulled = culled;
    }
  });

  return null;
}
