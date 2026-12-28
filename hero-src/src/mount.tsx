/* Starts the three.js part of the hero inside a normal WordPress page.
   React Three Fiber draws into our own canvas, so react-dom is not needed,
   and only the three.js parts listed here end up in the download. */

import { createRoot, extend } from "@react-three/fiber";
import { AmbientLight, DirectionalLight, Group, InstancedMesh, Mesh, MeshBasicMaterial, NeutralToneMapping, PlaneGeometry } from "three";
import { CAMERA_Z } from "@/config/scene";
import { quality } from "@/config/quality";
import { setLoadProgress } from "@/lib/loading";
import Experience from "@/three/Experience";
import ThreeErrorBoundary from "./ThreeErrorBoundary";

type Options = { tier: "high" | "lite"; onReady: () => void; onFail: () => void; onTooSlow: () => void };

// every <tag> used in src/three must be listed here
extend({ AmbientLight, DirectionalLight, Group, InstancedMesh, Mesh, MeshBasicMaterial, PlaneGeometry });

export function mount(el: HTMLElement, { tier, onReady, onFail, onTooSlow }: Options) {
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "display:block;width:100%;height:100%";
  el.append(canvas);
  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    onFail();
  });

  const settings = quality[tier];
  const root = createRoot(canvas);
  root
    .configure({
      size: { width: el.clientWidth, height: el.clientHeight, top: 0, left: 0 },
      // start at the tier's sharpness; Experience lowers it if the device struggles
      dpr: Math.min(settings.maxDpr, window.devicePixelRatio),
      camera: { fov: 35, position: [0, 0, CAMERA_Z], near: 0.1, far: 60 },
      gl: { antialias: settings.antialias, alpha: true, powerPreference: "high-performance" },
    })
    .catch(onFail);
  const store = root.render(
    <ThreeErrorBoundary onError={onFail}>
      <Experience tier={tier} onReady={onReady} onTooSlow={onTooSlow} />
    </ThreeErrorBoundary>,
  );
  // "Neutral" tone mapping (Khronos PBR Neutral) is designed for product
  // shots: it keeps food colours true instead of shifting reds to orange
  const { gl } = store.getState();
  gl.toneMapping = NeutralToneMapping;
  gl.toneMappingExposure = 1.05;
  setLoadProgress(0.9);

  const resize = new ResizeObserver(() => el.clientWidth && el.clientHeight && store.getState().setSize(el.clientWidth, el.clientHeight));
  resize.observe(el);

  return {
    /** false = stop rendering (hero scrolled out of view) */
    setActive: (on: boolean) => store.getState().setFrameloop(on ? "always" : "never"),
    destroy: () => {
      resize.disconnect();
      root.unmount();
      canvas.remove();
    },
  };
}
