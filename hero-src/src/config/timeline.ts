/* =====================================================================
   MASTER TIMELINE — the one file for tuning the hero story.

   The whole hero is driven by ONE number: scroll progress, 0 → 1.
   Each scene owns a slice of it. Change the numbers below to make a
   scene longer/shorter; the 3D scene AND the text panels both follow.
   Rules: ranges must be in order, touch each other, start at 0, end at 1.
   ===================================================================== */

export type SceneId = "intro" | "fall" | "splash" | "fill" | "reveal";

export const scenes: { id: SceneId; range: [number, number] }[] = [
  { id: "intro", range: [0.0, 0.2] }, //  1. floating strawberries
  { id: "fall", range: [0.2, 0.4] }, //   2. strawberries falling
  { id: "splash", range: [0.4, 0.6] }, // 3. milk splash + mixing
  { id: "fill", range: [0.6, 0.82] }, //  4. glass filling
  { id: "reveal", range: [0.82, 1.0] }, // 5. final milkshake reveal
];

/** How long the hero scrolls for, in screen heights. */
export const scrollLength = {
  mobile: 4, // phones: shorter, so the menu is reached sooner
  desktop: 5,
};

/** Part of each scene's range used to fade its text in and out (0–0.5). */
export const textFade = 0.18;

/** How quickly the 3D catches up with the scrollbar.
    Higher = snappier, lower = floatier. Good range: 5-10. */
export const smoothing = 7;

/* ---------- Helpers (no need to edit) ---------- */

export const sceneRange = (id: SceneId) => scenes.find((s) => s.id === id)!.range;

/** 0 → 1 progress *inside* one scene (clamped). */
export function local(progress: number, id: SceneId) {
  const [a, b] = sceneRange(id);
  return Math.min(1, Math.max(0, (progress - a) / (b - a)));
}

/** Which scene a progress value falls in. */
export const sceneAt = (progress: number) =>
  scenes.find((s) => progress < s.range[1])?.id ?? scenes[scenes.length - 1].id;
