/* =====================================================================
   Section — every home-page section uses this shell, so spacing and
   heading style stay consistent.
   tone:  "cream" | "white" | "maroon" (dark) | "warm" (soft orange tint)
   ===================================================================== */

import type { ReactNode } from "react";
import Container from "./Container";
import { t, type Localized } from "@/content/i18n";

type Tone = "cream" | "white" | "maroon" | "warm";

const tones: Record<Tone, string> = {
  cream: "bg-cream",
  white: "bg-white",
  maroon: "bg-maroon text-cream",
  warm: "bg-[linear-gradient(180deg,#FFF8E1_0%,#FFE9C4_100%)]",
};

type SectionProps = {
  id: string;
  heading: { eyebrow: Localized; title: Localized; intro?: Localized };
  tone?: Tone;
  /** Extra content placed to the right of the heading on large screens (e.g. a button) */
  aside?: ReactNode;
  children: ReactNode;
};

export default function Section({ id, heading, tone = "cream", aside, children }: SectionProps) {
  const dark = tone === "maroon";
  return (
    // relative + z-10 keeps sections above the fixed 3D canvas added in Phase 3
    <section id={id} aria-labelledby={`${id}-title`} className={`relative z-10 py-20 md:py-28 ${tones[tone]}`}>
      <Container>
        <div className="reveal mb-12 flex flex-col gap-6 md:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className={`mb-3 text-sm font-semibold tracking-[0.18em] uppercase ${dark ? "text-sunshine" : "text-deep-orange-ink"}`}>
              {t(heading.eyebrow)}
            </p>
            <h2 id={`${id}-title`} className={`text-3xl font-bold sm:text-4xl lg:text-5xl ${dark ? "text-cream" : "text-heading"}`}>
              {t(heading.title)}
            </h2>
            {/* small brand-gradient underline */}
            <span className="mt-5 block h-1.5 w-20 rounded-full bg-brand-gradient" aria-hidden="true" />
            {heading.intro && (
              <p className={`mt-5 text-lg ${dark ? "text-cream/80" : "text-charcoal/80"}`}>{t(heading.intro)}</p>
            )}
          </div>
          {aside}
        </div>
        {children}
      </Container>
    </section>
  );
}
