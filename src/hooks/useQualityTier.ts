"use client";

/* =====================================================================
   useQualityTier — decides once, on the device, how much 3D to run.
   Returns null until it has checked (first render on the client).
   Add ?tier=high|lite|static to the URL to force one for testing.
   ===================================================================== */

import { useEffect, useState } from "react";
import type { Tier } from "@/config/quality";

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function detectTier(): Tier {
  const forced = new URLSearchParams(window.location.search).get("tier");
  if (forced === "high" || forced === "lite" || forced === "static") return forced;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "static";
  if (!hasWebGL()) return "static";

  const nav = navigator as Navigator & { deviceMemory?: number };
  const cores = nav.hardwareConcurrency ?? 4;
  const memory = nav.deviceMemory ?? 4; // GB (Chrome/Android only)
  const smallScreen = window.matchMedia("(max-width: 767px)").matches;
  const touch = window.matchMedia("(pointer: coarse)").matches;

  if (cores <= 2 || memory <= 2) return "lite";
  if (smallScreen || touch) return "lite";
  return "high";
}

export function useQualityTier() {
  const [tier, setTier] = useState<Tier | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- runs once after mount; needs the browser
    setTier(detectTier());
  }, []);
  return tier;
}
