/* =====================================================================
   Loading progress of the 3D hero (0 → 1), shared between the 3D code
   (which reports it) and the loading screen in main.ts (which shows it).
   ===================================================================== */

let progress = 0;
const listeners = new Set<(value: number) => void>();

export function setLoadProgress(value: number) {
  const next = Math.max(progress, Math.min(1, value)); // never goes backwards
  if (next === progress) return;
  progress = next;
  listeners.forEach((l) => l(progress));
}

export const onLoadProgress = (l: (value: number) => void) => void listeners.add(l);
