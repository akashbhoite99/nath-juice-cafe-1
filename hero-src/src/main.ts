/* =====================================================================
   Hero — the scroll-controlled 3D story. The HTML (text panels, backdrop,
   loading screen) is printed by template-parts/hero.php; this file brings
   it to life.
     high / lite → 3D canvas + scroll story
     static      → one calm screen with a photo (no WebGL, "reduce motion"
                   is on, the 3D failed, or the device is too slow)
   ===================================================================== */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scenes, sceneAt, textFade } from "@/config/timeline";
import { onLoadProgress, setLoadProgress } from "@/lib/loading";
import { heroState } from "@/lib/progress";
import { detectTier } from "./quality-tier";

gsap.registerPlugin(ScrollTrigger);
// don't recalculate when the mobile address bar shows/hides (avoids jumps)
ScrollTrigger.config({ ignoreMobileResize: true });

const root = document.querySelector<HTMLElement>("[data-njc-hero]");
if (root) start(root);

function start(root: HTMLElement) {
  const $ = (name: string) => root.querySelector<HTMLElement>(`[data-hero="${name}"]`)!;
  const [backdrop, stage, track, loader, bar] = ["backdrop", "stage", "track", "loader", "bar"].map($);
  const params = new URLSearchParams(window.location.search);
  const capture = params.has("capture"); // freeze on the finished milkshake, nothing else visible

  const tier = detectTier();
  root.dataset.tier = tier;
  if (tier === "static") return;

  let scene: { setActive: (on: boolean) => void; destroy: () => void } | undefined;
  let active = true;
  let failed = false;

  /* ---------- scroll → progress, and the text-panel fades ---------- */
  const ctx = gsap.context(() => {
    if (capture) return;
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: track,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5,
        onUpdate: (self) => {
          heroState.target = self.progress;
        },
      },
    });
    scenes.forEach(({ id, range: [a, b] }, i) => {
      const el = root.querySelector(`[data-scene="${id}"]`);
      if (!el) return;
      const fade = (b - a) * textFade;
      if (i > 0) tl.fromTo(el, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: fade }, a);
      if (i < scenes.length - 1) tl.to(el, { autoAlpha: 0, y: -40, duration: fade }, b - fade);
    });
    // giant word: behind the floating berries, away during the milk, back
    // behind the finished milkshake
    const word = root.querySelector('[data-hero="word"]');
    if (word) {
      tl.fromTo(word, { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -80, duration: 0.12 }, 0.2);
      tl.fromTo(word, { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.1, immediateRender: false }, 0.8);
    }
    tl.set({}, {}, 1); // pin the timeline length to exactly 1

    // render only while any part of the hero is on screen
    ScrollTrigger.create({
      trigger: track,
      start: "top bottom",
      end: "bottom top",
      onToggle: (self) => {
        active = self.isActive;
        backdrop.classList.toggle("invisible", !active);
        scene?.setActive(active);
      },
    });
  }, root);

  if (capture) {
    document.documentElement.classList.add("capture");
    heroState.target = heroState.current = 1;
    heroState.capture = true;
  }

  const onMove = (e: PointerEvent) => {
    heroState.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    heroState.pointer.y = 1 - (e.clientY / window.innerHeight) * 2;
  };
  window.addEventListener("pointermove", onMove, { passive: true });

  /* ---------- loading note: only when the 3D takes unusually long ---------- */
  const showLoader = (on: boolean) => {
    loader.classList.toggle("opacity-0", !on);
    loader.classList.toggle("invisible", !on);
  };
  const atTop = window.scrollY <= window.innerHeight * 0.5;
  const showTimer = atTop && !capture ? window.setTimeout(() => showLoader(true), 1500) : 0;
  const giveUpTimer = window.setTimeout(() => showLoader(false), 12000);
  const endLoading = () => {
    clearTimeout(showTimer);
    clearTimeout(giveUpTimer);
    showLoader(false);
  };
  onLoadProgress((v) => {
    const percent = `${Math.round(v * 100)}`;
    bar.style.width = `${percent}%`;
    bar.parentElement!.setAttribute("aria-valuenow", percent);
  });

  /* ---------- anything goes wrong → the still version ---------- */
  const fail = () => {
    if (failed) return;
    failed = true;
    endLoading();
    window.removeEventListener("pointermove", onMove);
    ctx.revert();
    backdrop.classList.remove("invisible");
    root.dataset.tier = "static";
    // let React finish what it is doing before taking the canvas away
    setTimeout(() => {
      scene?.destroy();
      ScrollTrigger.refresh();
    }, 0);
  };

  setLoadProgress(0.15);
  import("./mount")
    .then(({ mount }) => {
      if (failed) return;
      scene = mount(stage, {
        tier,
        onReady: () => {
          stage.classList.remove("opacity-0");
          endLoading();
        },
        onFail: fail,
        // only while still at the start: switching mid-story would jump the page
        onTooSlow: () => {
          if (heroState.target >= 0.03 || window.scrollY >= window.innerHeight * 0.5) return;
          console.info("3D hero: device too slow, switching to the still version");
          fail();
        },
      });
      if (!active) scene.setActive(false);
    })
    .catch((error) => {
      console.warn("3D hero could not load, showing the still version instead:", error);
      fail();
    });

  if (params.has("debug")) debugReadout(tier);
}

/** Small readout for tuning. Add ?debug to the URL. */
function debugReadout(tier: string) {
  const el = document.createElement("pre");
  el.style.cssText = "position:fixed;bottom:1rem;left:1rem;z-index:60;padding:.75rem;border-radius:.5rem;background:#333d;color:#fff8e1;font:12px monospace";
  document.body.append(el);
  let last = performance.now();
  let frames = 0;
  let fps = 0;
  const tick = (now: number) => {
    frames++;
    if (now - last > 500) {
      fps = Math.round((frames * 1000) / (now - last));
      frames = 0;
      last = now;
    }
    el.textContent = `tier     ${tier}\nscroll   ${heroState.target.toFixed(3)}\nsmoothed ${heroState.current.toFixed(3)}\nscene    ${sceneAt(heroState.current)}\nfps      ${fps}`;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
