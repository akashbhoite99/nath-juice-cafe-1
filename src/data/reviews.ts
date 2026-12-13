/* =====================================================================
   CUSTOMER REVIEWS
   Replace these with REAL reviews (e.g. copied from Google, with the
   customer's permission or first name + initial only).

   ⚠ THE NAMES AND TEXT BELOW ARE MADE-UP SAMPLES, not real customers.
     Every entry with placeholder: true shows a "Sample" badge on the
     site so it can never be mistaken for a real review. Before launch,
     replace them with real reviews and delete the placeholder line.
   ===================================================================== */

import type { Localized } from "@/content/i18n";

export type Review = {
  name: string;
  /** 1–5 */
  rating: number;
  text: Localized;
  /** e.g. "Google review", "Regular customer" */
  source?: string;
  placeholder?: boolean;
};

export const reviews: Review[] = [
  {
    name: "Priya S.",
    rating: 5,
    text: { en: "The strawberry milkshake is thick, fresh and not too sweet. Our go-to stop after evening classes!" },
    source: "Sample review",
    placeholder: true,
  },
  {
    name: "Rohan K.",
    rating: 5,
    text: { en: "Juices are made right in front of you. Clean counter, friendly staff and very fair prices." },
    source: "Sample review",
    placeholder: true,
  },
  {
    name: "Sneha P.",
    rating: 4,
    text: { en: "Great cold coffee and a crispy grilled sandwich. Gets busy on weekends but worth the short wait." },
    source: "Sample review",
    placeholder: true,
  },
  {
    name: "Amit D.",
    rating: 5,
    text: { en: "Best mosambi juice near Somwar Peth. No water, no shortcuts — you can taste the difference." },
    source: "Sample review",
    placeholder: true,
  },
  {
    name: "Neha J.",
    rating: 5,
    text: { en: "Tried the mango shake in season and came back three days in a row. Generous glass, lovely taste." },
    source: "Sample review",
    placeholder: true,
  },
  {
    name: "Vikram T.",
    rating: 4,
    text: { en: "Quick service even at peak time. Watermelon juice with mint is perfect for Pune summers." },
    source: "Sample review",
    placeholder: true,
  },
];
