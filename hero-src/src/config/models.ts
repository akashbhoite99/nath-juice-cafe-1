/* =====================================================================
   3D MODELS USED BY THE SCENE
   Put optimised .glb files in the theme folder assets/models/.

   strawberries: list one or more. Berries in the scene alternate between
   them for natural variety. If the list is empty, the code-built
   placeholder strawberry is used.

   rotation (degrees, x/y/z) stands a model upright: tip DOWN, leaves UP.
   Size and centring are automatic.
   ===================================================================== */

export type ModelEntry = {
  url: string;
  rotation?: [number, number, number];
};

export const strawberryModels: ModelEntry[] = [
  // { url: new URL("../models/strawberry-a.glb", import.meta.url).href, rotation: [0, 0, 0] },
];
