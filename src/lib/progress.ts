/* =====================================================================
   Shared hero state, read every frame by the 3D scene.
   It is a plain object (not React state) on purpose: scrolling updates
   it 60×/second, and React re-renders would make that slow.
   ===================================================================== */

export const heroState = {
  /** Raw scroll progress 0–1 from ScrollTrigger */
  target: 0,
  /** Smoothed progress the 3D actually uses (eases toward target) */
  current: 0,
  /** Pointer position, -1 → 1 on each axis (for parallax) */
  pointer: { x: 0, y: 0 },
};
