/* =====================================================================
   FLAVOUR — which drink the hero shows. WordPress picks it from the date
   (inc/flavour.php) and writes it on the hero element before this file
   loads. Preview: add ?flavour=mango (or any name below) to the URL.
   ===================================================================== */

const milkshake = {
  /** what the fruit falls into */
  base: "#FFF7EA",
  /** whipped cream on top, fruit set on it (false = fruit slice on the rim) */
  cream: true,
};

const looks = {
  strawberry: {
    ...milkshake,
    /** colour after the fruit is mixed in */
    mixed: "#F59AB0",
    /** the drink in the glass, and its soft sheen */
    shake: "#FFA3BF",
    shakeSheen: "#ffe4ec",
    /** how much light glows through the drink and the splash */
    shakeGlow: 0.22,
    splashGlow: 0.32,
    /** splash round the glass: pale parts, streaks, glow, drops */
    splash: ["#fff0f3", "#fb86a6", "#ff8fb0", "#ffc2d2"],
  },
  mango: {
    ...milkshake,
    mixed: "#FFBE3A",
    shake: "#FFC100",
    shakeSheen: "#ffc400",
    shakeGlow: 0.3,
    splashGlow: 0.3,
    splash: ["#ffeeb0", "#ffb700", "#ffae00", "#ffd24d"],
  },
  mixed: {
    // a juice: no milk, no cream
    base: "#FFB03A",
    cream: false,
    mixed: "#FF7442",
    shake: "#FF5A14",
    shakeSheen: "#ff7a2a",
    shakeGlow: 0.3,
    splashGlow: 0.3,
    splash: ["#ffc27a", "#ff5a14", "#ff6a1a", "#ff9a4d"],
  },
  chocolate: {
    ...milkshake,
    mixed: "#94603F",
    shake: "#8A4F2E",
    shakeSheen: "#c08a66",
    shakeGlow: 0.14,
    splashGlow: 0.12,
    splash: ["#b98560", "#5f3019", "#7a4426", "#8a5030"],
  },
  rose: {
    ...milkshake,
    mixed: "#F58DBB",
    shake: "#FF78B4",
    shakeSheen: "#ffd3e6",
    shakeGlow: 0.22,
    splashGlow: 0.3,
    splash: ["#ffeaf4", "#ee4f95", "#f768a8", "#ffa3cb"],
  },
  brownie: {
    ...milkshake,
    mixed: "#B98A66",
    shake: "#B27B52",
    shakeSheen: "#e3c3a4",
    shakeGlow: 0.18,
    splashGlow: 0.18,
    splash: ["#f0dcc4", "#7d4b2c", "#a87450", "#c79a74"],
  },
};

export type Flavour = keyof typeof looks;

const chosen = typeof document === "undefined" ? "" : (document.querySelector<HTMLElement>("[data-njc-hero]")?.dataset.flavour ?? "");
export const flavour: Flavour = chosen in looks ? (chosen as Flavour) : "strawberry";
export const look = looks[flavour];
