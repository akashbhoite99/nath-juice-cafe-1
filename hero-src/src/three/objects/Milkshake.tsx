
/* =====================================================================
   Milkshake — scenes 4 and 5 put together:
     4. a clear glass; strawberry milk pours in and the level rises with
        your scroll; condensation forms on the cold glass
     5. whipped cream is piped on top, a striped straw slides in and a
        strawberry drops on as the garnish (garnish = Strawberries.tsx,
        so it uses the same photoreal model as the rest)
   Sits on a soft contact shadow so it reads as standing on a counter.
   Positions: GLASS_Y in src/config/scene.ts.
   ===================================================================== */

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { heroState } from "@/lib/progress";
import { look } from "@/config/flavour";
import { GLASS_Y } from "@/config/scene";
import type { QualitySettings } from "@/config/quality";
import Glass from "../milkshake/Glass";
import ShakeLiquid from "../milkshake/ShakeLiquid";
import WhippedCream from "../milkshake/WhippedCream";
import Straw from "../milkshake/Straw";
import SplashRing from "../reveal/SplashRing";

/** Soft, blurry shadow made once on a small canvas (no real-time shadow cost). */
function shadowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "rgba(90,40,20,0.55)");
  grad.addColorStop(0.45, "rgba(90,40,20,0.25)");
  grad.addColorStop(1, "rgba(90,40,20,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

export default function Milkshake({ settings }: { settings: QualitySettings }) {
  const group = useRef<THREE.Group>(null);
  const shadow = useMemo(() => shadowTexture(), []);

  useFrame(() => {
    // only drawn once the camera starts heading to the glass
    if (group.current) group.current.visible = heroState.current > 0.59;
  });

  return (
    <>
    <group ref={group} position={[0, GLASS_Y, 0]} visible={false}>
      <mesh rotation-x={-Math.PI / 2} position-y={0.002} renderOrder={1}>
        <planeGeometry args={[3.6, 3.6]} />
        <meshBasicMaterial map={shadow} transparent depthWrite={false} toneMapped={false} />
      </mesh>
      <ShakeLiquid settings={settings} />
      {look.cream && <WhippedCream settings={settings} />}
      <Straw physical={settings.physicalMaterials} />
      <Glass settings={settings} />
    </group>
    <SplashRing physical={settings.physicalMaterials} />
    </>
  );
}
