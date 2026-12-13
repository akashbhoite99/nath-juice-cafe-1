/* =====================================================================
   Loading progress of the 3D hero (0 → 1), shared between the 3D code
   (which reports it) and the loading screen (which shows it).
   A tiny store with no libraries, so the loading screen itself stays
   light and appears instantly.
     0.15  3D code requested
     0.5   3D code arrived, scene starting
     →0.95 models downloading (if any are listed in src/config/models.ts)
     1     first frame drawn
   ===================================================================== */

import { useSyncExternalStore } from "react";

let progress = 0;
const listeners = new Set<() => void>();

export function setLoadProgress(value: number) {
  const next = Math.max(progress, Math.min(1, value)); // never goes backwards
  if (next === progress) return;
  progress = next;
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export const useLoadProgress = () =>
  useSyncExternalStore(
    subscribe,
    () => progress,
    () => 0,
  );
