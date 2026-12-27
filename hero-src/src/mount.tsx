/* Starts the React/three.js part of the hero inside a normal WordPress page. */

import { createRoot } from "react-dom/client";
import Experience from "@/three/Experience";
import ThreeErrorBoundary from "./ThreeErrorBoundary";

type Options = { tier: "high" | "lite"; onReady: () => void; onFail: () => void; onTooSlow: () => void };

export function mount(el: HTMLElement, { tier, onReady, onFail, onTooSlow }: Options) {
  const root = createRoot(el);
  const render = (active: boolean) =>
    root.render(
      <ThreeErrorBoundary onError={onFail}>
        <Experience tier={tier} active={active} onReady={onReady} onLost={onFail} onTooSlow={onTooSlow} />
      </ThreeErrorBoundary>,
    );
  render(true);
  return { setActive: render, destroy: () => root.unmount() };
}
