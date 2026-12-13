/* =====================================================================
   3D MODEL LIST for scripts/prepare-models.mjs

   For each model:
     source   folder or .zip in assets/models/raw/ (what you downloaded)
     out      the optimised file the website loads (in public/models/)
     triangles  target triangle count after slimming (lower = faster)
     texture  max texture size in pixels (1024 is plenty on screen)

   After adding a model here, run:   node scripts/prepare-models.mjs
   Then list it in src/config/models.ts so the scene uses it.
   ===================================================================== */

const models = [
  {
    name: "strawberry-a",
    source: "assets/models/raw/single-strawberry", // Andrei_Alexandrescu — "Single Strawberry"
    out: "public/models/strawberry-a.glb",
    triangles: 16000,
    texture: 1024,
  },
  {
    name: "strawberry-b",
    source: "assets/models/raw/strawberry-gelmi", // rodrigogelmi — "Strawberry"
    out: "public/models/strawberry-b.glb",
    triangles: 16000,
    texture: 1024,
  },
  {
    name: "splash-a",
    source: "assets/models/raw/liquid-splash-2", // mamasneakers — "Liquid Splash 2" (Phase 4)
    out: "public/models/splash-a.glb",
    triangles: 60000,
    texture: 1024,
  },
  {
    name: "splash-b",
    source: "assets/models/raw/liquid-splash-3", // mamasneakers — "Liquid Splash 3" (Phase 4)
    out: "public/models/splash-b.glb",
    triangles: 60000,
    texture: 1024,
  },
];
export default models;
