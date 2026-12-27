/* =====================================================================
   SCENE LOOK — colours and key positions of the 3D story.
   Safe to tweak; timing lives in timeline.ts.
   ===================================================================== */

import { look } from "./flavour";

export const sceneLook = {
  /** Fresh milk, or juice (colour: flavour.ts) */
  milk: look.base,
  /** Fruit milk after mixing (colour: flavour.ts) */
  pink: look.mixed,
  /** How far below the floating berries the milk surface sits (world units) */
  milkDepth: 14,
  /** Radius of the milk pool */
  poolRadius: 16,
};

/** World Y of the milk surface */
export const MILK_Y = -sceneLook.milkDepth;

/* ---------- Scenes 4–5: the glass ---------- */

export const glassLook = {
  /** Milkshake colour inside the glass */
  shake: look.shake,
  /** Whipped cream */
  cream: "#FFFBF2",
  /** Straw stripes (brand saffron on white) */
  strawStripe: "#F57C00",
  /** Glass size (world units): height, bottom and top outer radius */
  height: 2.7,
  bottomRadius: 0.72,
  topRadius: 0.95,
  /** How full it gets before the cream goes on (0–1 of the inside height) */
  fillTo: 0.93,
};

/** World Y of the bottom of the glass */
export const GLASS_Y = -1.35;

/** Camera's resting distance from the centre of the scene */
export const CAMERA_Z = 9;
