/* =====================================================================
   3D MODELS USED BY THE SCENE
   Files are made by `node scripts/prepare-models.mjs` (see docs/MODELS.md).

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
  // { url: "/models/strawberry-a.glb", rotation: [0, 0, 0] },
  // { url: "/models/strawberry-b.glb", rotation: [0, 0, 0] },
];
