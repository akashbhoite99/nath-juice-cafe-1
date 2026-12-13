/* =====================================================================
   HERO STORY TEXT — one entry per scene (same order as timeline.ts).
   Edit the words freely; timing lives in src/config/timeline.ts.
   ===================================================================== */

import type { Localized } from "./i18n";

export const heroText = {
  intro: {
    headline: { en: "Freshness in Every Sip." },
    tagline: { en: "Made Fresh. Served with Love." },
    scroll: { en: "Scroll to explore" },
    skip: { en: "Skip to menu" },
  },
  fall: { caption: { en: "Picked ripe. Washed fresh." } },
  splash: { caption: { en: "Blended with chilled milk." } },
  fill: { caption: { en: "Poured fresh, just for you." } },
  reveal: {
    headline: { en: "Your Happiness, Served Fresh." },
    cta: { en: "Explore Our Menu" },
    /** Describes the still milkshake photo (for screen readers) */
    imageAlt: { en: "A tall glass of strawberry milkshake topped with whipped cream, a fresh strawberry and a striped straw" },
  },
  /** Shown on the loading screen while the 3D story downloads */
  loadingText: { en: "Preparing your milkshake…" },
} satisfies Record<string, Localized | Record<string, Localized>>;
