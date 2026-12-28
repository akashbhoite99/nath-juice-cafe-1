
/* =====================================================================
   Experience — everything drawn in the hero's WebGL canvas (made in mount.tsx).
   Loaded lazily by main.ts, so the page text (printed by WordPress)
   appears first and the 3D code downloads afterwards.
   ===================================================================== */

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei/core/PerformanceMonitor";
import CameraRig from "./CameraRig";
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
  /** called after the first frame is drawn, to fade the canvas in */
  onReady: () => void;
  /** still too slow after lowering sharpness */
  onTooSlow: () => void;
};

// 3D code has arrived → loading bar at 50%; model downloads fill the rest
setLoadProgress(0.5);
THREE.DefaultLoadingManager.onProgress = (_url, loaded, total) => setLoadProgress(0.5 + 0.45 * (loaded / total));

export default function Experience({ tier, onReady, onTooSlow }: Props) {
  const settings = quality[tier];
  const get = useThree((s) => s.get);
  const [laterScenes, setLaterScenes] = useState(false);

  useEffect(() => {
    // two frames: the first one draws the fruit, the second is after it is on screen
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setLoadProgress(1);
        onReady();
        whenIdle(() => setLaterScenes(true));
      }),
    );
  }, [onReady]);

  // A "decline" = the frame rate stayed low for a few seconds (measured by
  // PerformanceMonitor). Hidden/background tabs don't count.
  const declines = useRef(0);
  const onDecline = () => {
    if (document.visibilityState !== "visible") return;
    // lower the sharpness in small steps, so the change is hard to notice
    const { viewport, setDpr } = get();
    if (viewport.dpr > 1) return setDpr(viewport.dpr > 1.5 ? 1.5 : viewport.dpr > 1.25 ? 1.25 : 1);
    declines.current += 1;
    if (declines.current >= 2) onTooSlow();
  };

  return (
    <>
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
    </>
  );
}
