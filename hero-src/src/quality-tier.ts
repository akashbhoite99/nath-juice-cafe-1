/* Decides once, on the device, how much 3D to run.
   Add ?tier=high|lite|static to the URL to force one for testing. */

import type { Tier } from "@/config/quality";

function hasWebGL() {
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
}

export function detectTier(): Tier {
  const forced = new URLSearchParams(window.location.search).get("tier");
  if (forced === "high" || forced === "lite" || forced === "static") return forced;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "static";
  if (!hasWebGL()) return "static";

  const nav = navigator as Navigator & { deviceMemory?: number };
  const cores = nav.hardwareConcurrency ?? 4;
  const memory = nav.deviceMemory ?? 4; // GB (Chrome/Android only)
  const small = window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;
  return cores <= 2 || memory <= 2 || small ? "lite" : "high";
}
