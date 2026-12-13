/* =====================================================================
   QUALITY TIERS — how much 3D work each kind of device gets.
   "high": desktops and strong phones · "lite": most phones/tablets
   "static": no 3D at all (no WebGL, or "reduce motion" switched on)
   ===================================================================== */

export type Tier = "high" | "lite" | "static";

export type QualitySettings = {
  strawberries: number;
  /** Extra small berries that join the fall (scene 2) */
  pieces: number;
  /** Max device pixel ratio the canvas renders at (sharpness vs speed) */
  maxDpr: number;
  antialias: boolean;
  /** Use the more expensive glossy "physical" materials */
  physicalMaterials: boolean;
  /** Segments around each strawberry (smoothness) */
  detail: number;
  /** Mouse parallax on the camera */
  parallax: boolean;
  /** Water droplets falling with the berries (scene 2) */
  waterDroplets: number;
  /** Milk droplets thrown by the splashes (scene 3) */
  milkDroplets: number;
  /** Grid resolution of the milk surface (ripples need detail) */
  poolSegments: number;
  /** Condensation beads on the cold glass (scene 4) */
  condensation: number;
  /** Smoothness of the whipped cream swirl */
  creamSteps: number;
};

export const quality: Record<Exclude<Tier, "static">, QualitySettings> = {
  high: {
    strawberries: 18,
    pieces: 10,
    maxDpr: 2,
    antialias: true,
    physicalMaterials: true,
    detail: 40,
    parallax: true,
    waterDroplets: 40,
    milkDroplets: 140,
    poolSegments: 180,
    condensation: 160,
    creamSteps: 320,
  },
  lite: {
    strawberries: 10,
    pieces: 4,
    maxDpr: 1.5,
    antialias: false,
    physicalMaterials: false,
    detail: 24,
    parallax: false,
    waterDroplets: 14,
    milkDroplets: 50,
    poolSegments: 96,
    condensation: 50,
    creamSteps: 160,
  },
};
