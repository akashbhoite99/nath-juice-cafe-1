
/* =====================================================================
   Experience — the ONE fixed WebGL canvas behind the hero.
   Loaded lazily by main.ts, so the page text (printed by WordPress)
   appears first and the 3D code downloads afterwards.
   ===================================================================== */

import { useRef, useState } from "react";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei/core/PerformanceMonitor";
import CameraRig from "./CameraRig";
import { CAMERA_Z } from "@/config/scene";
import Lighting from "./Lighting";
import Strawberries from "./objects/Strawberries";
import FallDroplets from "./objects/FallDroplets";
import MilkPool from "./objects/MilkPool";
import MilkSplash from "./objects/MilkSplash";
import FloatingPieces from "./reveal/FloatingPieces";
import Milkshake from "./objects/Milkshake";
import { quality } from "@/config/quality";
import { setLoadProgress } from "@/lib/loading";
import { whenIdle } from "@/lib/idle";
import Prewarm from "./Prewarm";

type Props = {
  tier: "high" | "lite";
  /** false = stop rendering (hero scrolled out of view) */
  active: boolean;
  /** called after the first frame is drawn, to fade the canvas in */
  onReady: () => void;
  /** the graphics context was lost (GPU reset, too many tabs…) */
  onLost: () => void;
  /** still too slow after lowering sharpness */
  onTooSlow: () => void;
};

// 3D code has arrived → loading screen at 50%; model downloads fill the rest
setLoadProgress(0.5);
THREE.DefaultLoadingManager.onProgress = (_url, loaded, total) => setLoadProgress(0.5 + 0.45 * (loaded / total));

export default function Experience({ tier, active, onReady, onLost, onTooSlow }: Props) {
  const settings = quality[tier];
  // start at the tier's sharpness; drop to 1 if the device struggles
  const [dpr, setDpr] = useState(Math.min(settings.maxDpr, typeof window !== "undefined" ? window.devicePixelRatio : 1));

  // A "decline" = the frame rate stayed low for a few seconds (measured by
  // PerformanceMonitor). Hidden/background tabs don't count.
  const declines = useRef(0);
  const [laterScenes, setLaterScenes] = useState(false);
  const onDecline = () => {
    if (document.visibilityState !== "visible") return;
    // lower the sharpness in small steps, so the change is hard to notice
    if (dpr > 1) return setDpr(dpr > 1.5 ? 1.5 : dpr > 1.25 ? 1.25 : 1);
    declines.current += 1;
    if (declines.current >= 2) {
      onTooSlow();
    }
  };

  return (
    <Canvas
      dpr={dpr}
      frameloop={active ? "always" : "never"}
      camera={{ fov: 35, position: [0, 0, CAMERA_Z], near: 0.1, far: 60 }}
      gl={{ antialias: settings.antialias, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        // "Neutral" tone mapping (Khronos PBR Neutral) is designed for product
        // shots: it keeps food colours true instead of shifting reds to orange
        gl.toneMapping = THREE.NeutralToneMapping;
        gl.toneMappingExposure = 1.05;
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          onLost();
        });
        requestAnimationFrame(() => {
          setLoadProgress(1);
          onReady();
          whenIdle(() => setLaterScenes(true));
        });
      }}
      aria-hidden="true"
    >
      {/* first answer to a struggling device: render fewer pixels;
          if it keeps struggling after that, fall back to the still version */}
      <PerformanceMonitor onDecline={onDecline} />
      {/* CameraRig must come first: it updates the shared progress each frame */}
      <CameraRig parallax={settings.parallax} />
      <Lighting lite={tier === "lite"} />
      <Strawberries settings={settings} />
      <FloatingPieces physical={settings.physicalMaterials} />
      {/* scenes 2–5 are set up in a quiet moment after the first frame,
          so the page stays responsive while the 3D starts */}
      {laterScenes && (
        <>
          <FallDroplets settings={settings} />
          <MilkPool settings={settings} />
          <MilkSplash settings={settings} />
          <Milkshake settings={settings} />
          <Prewarm />
        </>
      )}
    </Canvas>
  );
}
