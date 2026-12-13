/* =====================================================================
   StoryPanels — the HTML text layered over the 3D scene, one panel per
   scene. Only panel 1 is visible at first; HeroExperience fades the
   others in/out with GSAP as you scroll (timing from timeline.ts).
   Real HTML text = readable by Google and screen readers.
   ===================================================================== */

import Image from "next/image";
import Button from "@/components/ui/Button";
import { ArrowIcon } from "@/components/ui/Icons";
import { heroText } from "@/content/hero";
import { site } from "@/config/site";
import { t } from "@/content/i18n";

const panel = "absolute inset-0 flex px-6";
/** soft cream glow behind text so it stays readable over the berries */
const glow = "[text-shadow:0_2px_24px_rgb(255_248_225/0.9)]";

export default function StoryPanels({ isStatic }: { isStatic: boolean }) {
  return (
    <>
      {/* 1. Intro.
          The "calm:" styles are the still version (reduce motion / no 3D):
          headline + CTA beside a photo of the finished milkshake. */}
      <div
        data-scene="intro"
        className={`${panel} flex-col items-center justify-center pt-header text-center calm:gap-4 calm:pb-6 lg:calm:flex-row lg:calm:justify-center lg:calm:gap-12 lg:calm:text-left`}
      >
        <div className="flex flex-col items-center lg:calm:max-w-2xl lg:calm:items-start">
          <Image
            src="/logo-512.webp"
            alt=""
            width={112}
            height={112}
            sizes="112px"
            priority
            className="mb-6 size-24 drop-shadow-lg sm:size-28 max-lg:calm:hidden lg:calm:size-20 short:mb-2 short:size-14"
          />
          <p className="sr-only">{t(site.name)}</p>
          <h1
            className={`max-w-4xl text-[2.5rem] leading-[1.05] font-bold text-heading min-[360px]:text-5xl sm:text-6xl lg:text-8xl max-sm:calm:text-4xl lg:calm:text-7xl short:text-4xl ${glow}`}
          >
            {t(heroText.intro.headline)}
          </h1>
          <p className={`mt-5 text-lg font-medium text-deep-orange-ink min-[360px]:text-xl sm:text-2xl max-sm:calm:mt-3 short:mt-2 short:text-lg ${glow}`}>{t(heroText.intro.tagline)}</p>

          {/* CTA only in the still version (the 3D story has it at the end) */}
          <div className="mt-10 hidden calm:flex max-sm:calm:mt-6">
            <Button href="#best-sellers" size="lg">
              {t(heroText.reveal.cta)}
              <ArrowIcon />
            </Button>
          </div>
        </div>

        {/* Still photo of the finished milkshake (made by scripts/capture-hero.mjs).
            Hidden — and so never downloaded — while the 3D story plays. */}
        <Image
          src="/images/hero-milkshake.webp"
          alt={t(heroText.reveal.imageAlt)}
          width={793}
          height={1000}
          sizes="(min-width: 1024px) 40vw, 60vw"
          className="hidden h-[34svh] w-auto object-contain calm:block max-lg:calm:order-first lg:calm:h-[68svh]"
        />

        {/* scroll indicator */}
        <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-maroon flex calm:hidden short:hidden`}>
          <span className="text-sm font-medium">{t(heroText.intro.scroll)}</span>
          <span className="flex h-10 w-6 justify-center rounded-full border-2 border-maroon/70 pt-2" aria-hidden="true">
            <span className="h-2 w-1 animate-bounce rounded-full bg-maroon" />
          </span>
        </div>

        {/* let hungry visitors jump straight to the menu */}
        <a
          href="#best-sellers"
          className={`absolute right-6 bottom-9 text-sm font-semibold text-maroon underline-offset-4 hover:text-deep-orange hover:underline hidden sm:block calm:hidden`}
        >
          {t(heroText.intro.skip)} ↓
        </a>
      </div>

      {/* 2–4. Short captions, placed low so the 3D action stays clear */}
      {(["fall", "splash", "fill"] as const).map((id, i) => (
        <div
          key={id}
          data-scene={id}
          className={`${panel} invisible items-end pb-24 opacity-0 sm:pb-28 ${i === 1 ? "justify-end text-right" : "justify-start"} sm:px-16`}
          aria-hidden={isStatic}
        >
          <p className={`max-w-md text-4xl leading-tight font-bold text-heading sm:text-5xl ${glow}`}>
            {t(heroText[id].caption)}
          </p>
        </div>
      ))}

      {/* 5. Reveal */}
      <div
        data-scene="reveal"
        className={`${panel} invisible flex-col items-center pt-[calc(var(--spacing-header)+6svh)] text-center opacity-0 short:items-start short:justify-center short:pt-header short:pl-10 short:text-left`} aria-hidden={isStatic}>
        <h2 className={`max-w-3xl text-4xl leading-tight font-bold text-heading sm:text-6xl short:max-w-[50%] short:text-4xl ${glow}`}>
          {t(heroText.reveal.headline)}
        </h2>
        <Button href="#best-sellers" size="lg" className="mt-8 short:mt-4">
          {t(heroText.reveal.cta)}
          <ArrowIcon />
        </Button>
      </div>
    </>
  );
}
