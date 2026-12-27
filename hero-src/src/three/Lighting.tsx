
/* =====================================================================
   Lighting — soft warm key light, an orange rim light from behind and
   a studio "environment" built from glowing panels (Lightformers).
   The environment gives glossy reflections WITHOUT downloading an HDRI
   file, and is rendered only once (frames={1}) so it costs nothing per frame.
   ===================================================================== */

import { Environment } from "@react-three/drei/core/Environment";
import { Lightformer } from "@react-three/drei/core/Lightformer";

export default function Lighting({ lite }: { lite: boolean }) {
  return (
    <>
      <ambientLight intensity={0.35} color="#fff3e0" />
      {/* key light: top-right-front, warm white */}
      <directionalLight position={[4, 6, 6]} intensity={2.4} color="#fff1dc" />
      {/* rim light: behind-left, brand orange — outlines the berries */}
      <directionalLight position={[-6, 2, -5]} intensity={2} color="#ffa726" />
      {/* fill from below so shadows aren't muddy */}
      <directionalLight position={[0, -5, 3]} intensity={0.5} color="#ffe0b2" />

      <Environment resolution={lite ? 64 : 256} frames={1}>
        {/* big soft box overhead */}
        <Lightformer form="rect" intensity={2.5} color="#ffffff" position={[0, 5, 2]} rotation-x={Math.PI / 2} scale={[10, 4, 1]} />
        {/* warm strip on the right */}
        <Lightformer form="rect" intensity={2} color="#ffcc80" position={[6, 0, 2]} rotation-y={-Math.PI / 2} scale={[8, 3, 1]} />
        {/* saffron strip on the left */}
        <Lightformer form="rect" intensity={1.5} color="#f57c00" position={[-6, 1, 0]} rotation-y={Math.PI / 2} scale={[8, 2, 1]} />
        {/* cream bounce from below */}
        <Lightformer form="circle" intensity={0.8} color="#fff8e1" position={[0, -4, 3]} rotation-x={-Math.PI / 2} scale={6} />
      </Environment>
    </>
  );
}
