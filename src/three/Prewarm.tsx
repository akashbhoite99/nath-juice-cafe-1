"use client";

/* =====================================================================
   Prewarm — prepares the GPU programs ("shaders") for every object in the
   story ahead of time, in a quiet moment, instead of the first time each
   one appears. Without this, the phone would hiccup for a moment when
   the milk or the glass first came into view.
   Uses compileAsync: where the browser supports it, the heavy part runs
   in the background without blocking the page.
   ===================================================================== */

import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { whenIdle } from "@/lib/idle";

export default function Prewarm() {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const camera = useThree((s) => s.camera);

  useEffect(
    () =>
      whenIdle(() => {
        gl.compileAsync(scene, camera).catch(() => {
          /* not critical: objects will simply compile when first shown */
        });
      }, 2000),
    [gl, scene, camera],
  );

  return null;
}
