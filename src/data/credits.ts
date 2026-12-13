/* =====================================================================
   CREDITS for third-party assets (required by CC-BY licences).
   Add an entry for every downloaded model the site uses. The footer
   shows them automatically; with an empty list nothing is shown.
   ===================================================================== */

export type Credit = { title: string; author: string; url: string; licence: string };

export const credits: Credit[] = [
  // Uncomment each one once its model is in use:
  // { title: "Single Strawberry", author: "Andrei_Alexandrescu", url: "https://sketchfab.com/3d-models/single-strawberry-8762d4cd820745afba7eb22b0acb2cfd", licence: "CC BY 4.0" },
  // { title: "Strawberry", author: "rodrigogelmi", url: "https://sketchfab.com/3d-models/strawberry-dd6a424807614544835c8cc4529d6f0d", licence: "CC BY 4.0" },
  // { title: "Liquid Splash 2", author: "mamasneakers", url: "https://sketchfab.com/3d-models/liquid-splash-2-6624b028fa1e4ace900feab112532f11", licence: "CC BY 4.0" },
  // { title: "Liquid Splash 3", author: "mamasneakers", url: "https://sketchfab.com/3d-models/liquid-splash-3-df6c348334ca4e65966c2a9b19a48c21", licence: "CC BY 4.0" },
];

/** Menu photos — every menu image is a normal stock photo from Unsplash or
    Pexels, centre-cropped to 4:3 (1200×900 WebP). Both licences allow
    commercial use without credit, but credit is kindly given on /credits.
      Unsplash License: https://unsplash.com/license
      Pexels License:   https://www.pexels.com/license/
    When you replace a photo with the cafe's own, delete its entry here. */
export type PhotoCredit = Credit & {
  /** menu item id from src/data/menu.ts */
  item: string;
  source: "Unsplash" | "Pexels";
  authorUrl: string;
  licenceUrl: string;
};

const unsplash = { source: "Unsplash", licence: "Unsplash License", licenceUrl: "https://unsplash.com/license" } as const;
const pexels = { source: "Pexels", licence: "Pexels License", licenceUrl: "https://www.pexels.com/license/" } as const;

export const photoCredits: PhotoCredit[] = [
  { item: "mosambi-juice", title: "Photo", author: "zaira reyes", authorUrl: "https://www.pexels.com/@zaira-reyes-2088494/", url: "https://www.pexels.com/photo/clear-drinking-glass-with-orange-juice-3947278/", ...pexels },
  { item: "orange-juice", title: "Photo", author: "Mateusz Feliksik", authorUrl: "https://unsplash.com/@mateusz_feliksik", url: "https://unsplash.com/photos/orange-juice-in-clear-drinking-glass-TmOGarNOGFs", ...unsplash },
  { item: "watermelon-juice", title: "Photo", author: "Eugenia Pan'kiv", authorUrl: "https://unsplash.com/@eugenivy_now", url: "https://unsplash.com/photos/clear-glass-jar-with-red-liquid-inside-tCoqNUZLcDo", ...unsplash },
  { item: "pineapple-juice", title: "Photo", author: "Serhii Kalyn", authorUrl: "https://unsplash.com/@serhiikalyn", url: "https://unsplash.com/photos/a-glass-of-orange-juice-next-to-a-pineapple-zq3iNeFyvjU", ...unsplash },
  { item: "pomegranate-juice", title: "Photo", author: "Alexander Mils", authorUrl: "https://unsplash.com/@alexandermils", url: "https://unsplash.com/photos/clear-drinking-glass-with-red-liquid-on-brown-wooden-round-table-rt6Bb3GTq0I", ...unsplash },
  { item: "mixed-fruit-juice", title: "Photo", author: "Jugoslocos", authorUrl: "https://unsplash.com/@jugoslocos", url: "https://unsplash.com/photos/yellow-liquid-in-clear-drinking-glass-i8JfQDc4Ha8", ...unsplash },
  { item: "strawberry-milkshake", title: "Photo", author: "Sebastian Coman Photography", authorUrl: "https://unsplash.com/@sebastiancoman", url: "https://unsplash.com/photos/strawberry-shake-in-clear-drinking-glass-rwBJaJdesGg", ...unsplash },
  { item: "mango-milkshake", title: "Photo", author: "Julia Zyablova", authorUrl: "https://unsplash.com/@foyu", url: "https://unsplash.com/photos/a-glass-filled-with-a-smoothie-next-to-a-mango-KlVIYmGVRQ8", ...unsplash },
  { item: "chikoo-shake", title: "Photo", author: "Amirho3in tavkoli", authorUrl: "https://www.pexels.com/@amirho3intavkooli/", url: "https://www.pexels.com/photo/a-foamy-drink-in-a-glass-topped-with-a-few-coffee-beans-19154599/", ...pexels },
  { item: "chocolate-shake", title: "Photo", author: "Pranav Kumar Jain", authorUrl: "https://unsplash.com/@peejayvisual", url: "https://unsplash.com/photos/ice-cream-in-clear-glass-cup-U_jLPm_cR2Y", ...unsplash },
  { item: "kesar-badam-shake", title: "Photo", author: "Shameel mukkath", authorUrl: "https://www.pexels.com/@shameel-mukkath-3421394/", url: "https://www.pexels.com/photo/two-glasses-of-milk-with-cinnamon-and-nuts-15082977/", ...pexels },
  { item: "berry-blast-smoothie", title: "Photo", author: "Arvid Skywalker", authorUrl: "https://unsplash.com/@brandad", url: "https://unsplash.com/photos/pink-ice-cream-with-red-and-blue-berries-on-top-h6ccJcVHh20", ...unsplash },
  { item: "banana-oats-smoothie", title: "Photo", author: "Elena Leya", authorUrl: "https://unsplash.com/@foodistika", url: "https://unsplash.com/photos/a-banana-smoothie-in-a-glass-next-to-a-plate-of-sliced-bananas-JfWhrxbmF-U", ...unsplash },
  { item: "cold-coffee", title: "Photo", author: "Demi DeHerrera", authorUrl: "https://unsplash.com/@demidearest", url: "https://unsplash.com/photos/glass-cup-filled-with-ice-latte-on-tabletop-L-sm1B4L1Ns", ...unsplash },
  { item: "veg-grilled-sandwich", title: "Photo", author: "Pixzolo Photography", authorUrl: "https://unsplash.com/@pixzolo", url: "https://unsplash.com/photos/bread-with-cheese-fillings-on-white-ceramic-plate-ZB8NK8cB4EE", ...unsplash },
  { item: "cheese-corn-sandwich", title: "Photo", author: "Kunal Lakhotia", authorUrl: "https://www.pexels.com/@kunal-lakhotia-781256899/", url: "https://www.pexels.com/photo/grilled-paneer-corn-sandwich-with-sauces-36268517/", ...pexels },
  { item: "masala-maggi", title: "Photo", author: "Pranav Kumar Jain", authorUrl: "https://unsplash.com/@peejayvisual", url: "https://unsplash.com/photos/stainless-steel-fork-on-black-tray-bLQzUpWyGaI", ...unsplash },
  { item: "french-fries", title: "Photo", author: "Krithika Prasad", authorUrl: "https://www.pexels.com/@krithika-prasad-591747674/", url: "https://www.pexels.com/photo/crispy-seasoned-french-fries-in-wire-basket-35007479/", ...pexels },
  { item: "masala-chai", title: "Photo", author: "Ananthan Chithiraikani", authorUrl: "https://unsplash.com/@ananthan8110", url: "https://unsplash.com/photos/a-plate-of-food-that-includes-bread-and-drinks-Aug2nVY2x4o", ...unsplash },
];
