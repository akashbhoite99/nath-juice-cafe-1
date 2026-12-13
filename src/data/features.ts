/* =====================================================================
   "WHY CHOOSE NATH JUICE & CAFE?" — edit the points freely.
   `icon` must be one of: leaf, heart, sparkle, wallet, glass, smile
   ===================================================================== */

import type { Localized } from "@/content/i18n";

export type FeatureIcon = "leaf" | "heart" | "sparkle" | "wallet" | "glass" | "smile";

export type Feature = { icon: FeatureIcon; title: Localized; text: Localized };

export const features: Feature[] = [
  {
    icon: "leaf",
    title: { en: "Fresh Every Day" },
    text: { en: "Fruit bought fresh and cut to order. No pre-made mixes, no shortcuts." },
  },
  {
    icon: "glass",
    title: { en: "Made in Front of You" },
    text: { en: "Watch your juice or shake being made, right at the counter." },
  },
  {
    icon: "sparkle",
    title: { en: "Clean & Hygienic" },
    text: { en: "Spotless counters, filtered water and fresh ice, every single time." },
  },
  {
    icon: "wallet",
    title: { en: "Honest Prices" },
    text: { en: "Generous glasses at prices that bring you back again and again." },
  },
  {
    icon: "heart",
    title: { en: "Served with Love" },
    text: { en: "A warm smile with every order. That's the Nath way." },
  },
  {
    icon: "smile",
    title: { en: "Something for Everyone" },
    text: { en: "Juices, shakes, smoothies and cafe bites for the whole family." },
  },
];
