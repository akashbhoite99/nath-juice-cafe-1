/* =====================================================================
   Shared hero state, read every frame by the 3D scene.
   A plain object on purpose: it changes 60-120 times a second.
   ===================================================================== */

export const heroState = {
  /** Raw scroll progress 0–1 from ScrollTrigger */
  target: 0,
  /** Smoothed progress the 3D actually uses */
  current: 0,
  /** How fast `current` is moving (progress per second) */
  velocity: 0,
  /** Seconds the scene has been animating. Never jumps after a hiccup. */
  time: 0,
  /** Pointer position, -1 → 1 on each axis (for parallax) */
  pointer: { x: 0, y: 0 },
  /** ?capture: only the finished glass, for making the still photo */
  capture: false,
};

/** Moves `current` toward `target` like a critically damped spring.
    Unlike a plain "move 10% closer each frame", its SPEED is also smooth, so
    the separate notches of a mouse wheel melt into one continuous glide.
    This is the exact solution, so it looks the same at 30, 60 or 144 fps. */
export function stepProgress(state: { target: number; current: number; velocity: number }, stiffness: number, dt: number) {
  const offset = state.current - state.target;
  const k = (state.velocity + stiffness * offset) * dt;
  const decay = Math.exp(-stiffness * dt);
  state.velocity = (state.velocity - stiffness * k) * decay;
  state.current = state.target + (offset + k) * decay;
  if (state.current < 0 || state.current > 1) {
    state.current = Math.min(1, Math.max(0, state.current));
    state.velocity = 0;
  }
}
