"use client";

/* =====================================================================
   HeroExperience — the scroll-controlled 3D story.

   Layout
   ┌ fixed backdrop (z-0) ── warm gradient + the WebGL canvas
   └ tall scroll "track" (z-10) ── a sticky full-screen layer holding the
     text panels. Scrolling the track = moving through the story.
   The menu sections after it have solid backgrounds and slide up over
   the fixed canvas, which then stops rendering to save battery.

   Modes (decided on the device by useQualityTier)
   • high / lite → 3D canvas + scroll story
   • static      → no 3D, one calm screen: headline + CTA + milkshake photo
                   (no WebGL, "reduce motion" switched on, the 3D failed,
                   or the device was too slow even at low quality)
   A branded loading screen covers the wait while the 3D downloads.
   ===================================================================== */

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import StoryPanels from "./StoryPanels";
import DebugHud from "./DebugHud";
import LoadingScreen from "./LoadingScreen";
import ThreeErrorBoundary from "./ThreeErrorBoundary";
import { setLoadProgress } from "@/lib/loading";
import { useQualityTier } from "@/hooks/useQualityTier";
import { heroState } from "@/lib/progress";
import { scenes, scrollLength, textFade } from "@/config/timeline";

gsap.registerPlugin(ScrollTrigger, useGSAP);
// don't recalculate when the mobile address bar shows/hides (avoids jumps)
ScrollTrigger.config({ ignoreMobileResize: true });

// The 3D code is downloaded only on the client, after the text is on screen
const Experience = dynamic(() => import("@/three/Experience"), { ssr: false });

export default function HeroExperience() {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLElement>(null);
  const detected = useQualityTier();
  // switched to the still version if the 3D fails or the device can't keep up
  const [fallback, setFallback] = useState(false);
  const tier = fallback ? "static" : detected;
  const isStatic = tier === "static";
  const is3D = tier === "high" || tier === "lite";

  const [active, setActive] = useState(true); // hero on screen → render 3D
  const [ready, setReady] = useState(false); // first 3D frame drawn → fade in
  const [debug, setDebug] = useState(false);
  const [capture, setCapture] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads the URL once on the client
    setDebug(params.has("debug"));
    // ?capture: freeze on the finished milkshake with nothing else visible,
    // so scripts/capture-hero.mjs can photograph it for the still version
    if (params.has("capture")) {
      setCapture(true);
      document.documentElement.classList.add("capture");
      heroState.target = heroState.current = 1;
    }
  }, []);

  // Loading screen progress: 3D code requested
  useEffect(() => {
    if (is3D) setLoadProgress(0.15);
  }, [is3D]);

  /** 3D crashed or the graphics context was lost → still version */
  const fallBack = () => setFallback(true);
  /** Device too slow even at low quality → still version, but only while the
      visitor is still at the start (switching mid-story would jump the page) */
  const tooSlow = () => {
    if (heroState.target < 0.03 && window.scrollY < window.innerHeight * 0.5) setFallback(true);
  };

  // Pointer position for the camera parallax (window-level, because the
  // text layer sits on top of the canvas)
  useEffect(() => {
    if (!is3D) return;
    const onMove = (e: PointerEvent) => {
      heroState.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      heroState.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [is3D]);

  // Scroll → progress, and the text-panel fades
  useGSAP(
    () => {
      if (!is3D || capture || !track.current) return;

      // A) one timeline, 1 unit long = the whole story; scrubbed by scroll
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: track.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
          onUpdate: (self) => {
            heroState.target = self.progress;
          },
        },
      });

      scenes.forEach(({ id, range: [a, b] }, i) => {
        const el = root.current?.querySelector(`[data-scene="${id}"]`);
        if (!el) return;
        const fade = (b - a) * textFade;
        if (i > 0) tl.fromTo(el, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: fade }, a);
        if (i < scenes.length - 1) tl.to(el, { autoAlpha: 0, y: -40, duration: fade }, b - fade);
      });
      tl.set({}, {}, 1); // pin the timeline length to exactly 1

      // B) render the canvas only while any part of the hero is on screen
      ScrollTrigger.create({
        trigger: track.current,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => setActive(self.isActive),
      });
    },
    { dependencies: [is3D, capture], scope: root, revertOnUpdate: true },
  );

  // Track height comes from timeline.ts (in screen heights)
  const trackStyle = {
    "--len-m": scrollLength.mobile,
    "--len-d": scrollLength.desktop,
  } as React.CSSProperties;

  return (
    <div ref={root} id="top" data-tier={tier ?? undefined}>
      {/* Fixed backdrop: gradient (also the fallback) + 3D canvas */}
      <div
        className={`fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_42%,#FFF8E1_0%,#FFEBC6_55%,#FFD08A_100%)] ${active ? "" : "invisible"}`}
        aria-hidden="true"
      >
        {is3D && (
          <div data-capture className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
            <ThreeErrorBoundary onError={fallBack}>
              <Experience tier={tier} active={active} onReady={() => setReady(true)} onLost={fallBack} onTooSlow={tooSlow} />
            </ThreeErrorBoundary>
          </div>
        )}
      </div>

      {/* Scroll track with the sticky text layer */}
      <section
        ref={track}
        aria-label="Nath Juice & Cafe introduction"
        style={trackStyle}
        className={`relative z-10 ${
          isStatic ? "h-svh" : "h-[calc(var(--len-m)*100svh)] md:h-[calc(var(--len-d)*100svh)] motion-reduce:h-svh"
        }`}
      >
        <div className="sticky top-0 h-svh overflow-hidden">
          <StoryPanels isStatic={isStatic} />
        </div>
      </section>

      {is3D && !capture && <LoadingScreen done={ready} />}
      {debug && tier && <DebugHud tier={tier} />}
    </div>
  );
}
