"use client";

/* =====================================================================
   LoadingScreen — branded overlay (logo + progress bar) shown while the
   3D milkshake story downloads.

   Kept friendly and short:
   • appears only if loading takes longer than a blink (no flash on fast
     connections) and only when the visitor is at the top of the page
   • never blocks scrolling or clicks underneath
   • gives up after a few seconds — the text and menu work without 3D
   Wording: loadingText in src/content/hero.ts.
   ===================================================================== */

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLoadProgress } from "@/lib/loading";
import { heroText } from "@/content/hero";
import { site } from "@/config/site";
import { t } from "@/content/i18n";

const SHOW_AFTER_MS = 250;
const GIVE_UP_AFTER_MS = 7000;

export default function LoadingScreen({ done }: { done: boolean }) {
  const progress = useLoadProgress();
  const [shown, setShown] = useState(false);
  const [gaveUp, setGaveUp] = useState(false);

  useEffect(() => {
    if (window.scrollY > window.innerHeight * 0.5) return; // arrived mid-page: don't cover it
    const show = setTimeout(() => setShown(true), SHOW_AFTER_MS);
    const giveUp = setTimeout(() => setGaveUp(true), GIVE_UP_AFTER_MS);
    return () => {
      clearTimeout(show);
      clearTimeout(giveUp);
    };
  }, []);

  const visible = shown && !done && !gaveUp;
  const percent = Math.round((done ? 1 : progress) * 100);

  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed inset-0 z-[60] flex flex-col items-center justify-center gap-5 bg-[radial-gradient(ellipse_at_50%_42%,#FFF8E1_0%,#FFEBC6_60%,#FFD08A_100%)] transition-opacity duration-500 ${
        visible ? "opacity-100" : "invisible opacity-0"
      }`}
    >
      <Image src="/logo-512.webp" alt="" width={112} height={112} sizes="112px" className="size-28 drop-shadow-lg motion-safe:animate-pulse" />
      <p className="text-xl font-bold text-heading">{t(site.name)}</p>
      <div
        className="h-1.5 w-52 overflow-hidden rounded-full bg-saffron/20"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-label={t(heroText.loadingText)}
      >
        <div className="h-full rounded-full bg-saffron transition-[width] duration-300 ease-out" style={{ width: `${percent}%` }} />
      </div>
      <p className="text-sm font-medium text-maroon">{t(heroText.loadingText)}</p>
    </div>
  );
}
