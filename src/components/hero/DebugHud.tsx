"use client";

/* Tiny on-screen readout for tuning the timeline. Add ?debug to the URL. */

import { useEffect, useRef } from "react";
import { heroState } from "@/lib/progress";
import { sceneAt } from "@/config/timeline";

export default function DebugHud({ tier }: { tier: string }) {
  const ref = useRef<HTMLPreElement>(null);

  useEffect(() => {
    let raf = 0;
    let frames = 0;
    let fps = 0;
    let last = performance.now();
    const tick = (now: number) => {
      frames++;
      if (now - last > 500) {
        fps = Math.round((frames * 1000) / (now - last));
        frames = 0;
        last = now;
      }
      if (ref.current) {
        ref.current.textContent =
          `tier     ${tier}\n` +
          `scroll   ${heroState.target.toFixed(3)}\n` +
          `smoothed ${heroState.current.toFixed(3)}\n` +
          `scene    ${sceneAt(heroState.current)}\n` +
          `fps      ${fps}`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [tier]);

  return <pre ref={ref} className="fixed bottom-4 left-4 z-[60] rounded-lg bg-charcoal/85 p-3 font-mono text-xs text-cream" />;
}
