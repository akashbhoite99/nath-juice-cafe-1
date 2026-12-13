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

/** Menu photos from Unsplash (items not listed here use Nath Juice & Cafe's own photos).
    All menu images are cut out and placed on one cream background.
    Unsplash photos (https://unsplash.com/license): free for
    commercial use, credit not required but kindly given on /credits.
    Remove an entry when you replace that photo with your own. */
export type PhotoCredit = Credit & { item: string; licenceUrl: string };

const unsplash = "https://unsplash.com/license";

export const photoCredits: PhotoCredit[] = [
  { item: "mosambi-juice", title: "Photo", author: "Rajasekhar R", url: "https://unsplash.com/photos/a-glass-of-lemonade-with-limes-and-limes-U4mCZiti-aM", licence: "Unsplash License", licenceUrl: unsplash },
  { item: "orange-juice", title: "Photo", author: "Mateusz Feliksik", url: "https://unsplash.com/photos/orange-juice-in-clear-drinking-glass-TmOGarNOGFs", licence: "Unsplash License", licenceUrl: unsplash },
  { item: "watermelon-juice", title: "Photo", author: "Eugenia Pan'kiv", url: "https://unsplash.com/photos/clear-glass-jar-with-red-liquid-inside-tCoqNUZLcDo", licence: "Unsplash License", licenceUrl: unsplash },
  { item: "pineapple-juice", title: "Photo", author: "Serhii Kalyn", url: "https://unsplash.com/photos/a-glass-of-orange-juice-next-to-a-pineapple-zq3iNeFyvjU", licence: "Unsplash License", licenceUrl: unsplash },
  { item: "pomegranate-juice", title: "Photo", author: "Alexander Mils", url: "https://unsplash.com/photos/clear-drinking-glass-with-red-liquid-on-brown-wooden-round-table-rt6Bb3GTq0I", licence: "Unsplash License", licenceUrl: unsplash },
  { item: "mixed-fruit-juice", title: "Photo", author: "Jugoslocos", url: "https://unsplash.com/photos/yellow-liquid-in-clear-drinking-glass-i8JfQDc4Ha8", licence: "Unsplash License", licenceUrl: unsplash },
  { item: "chikoo-shake", title: "Photo", author: "Shmily Digital Photography", url: "https://unsplash.com/photos/a-nut-on-a-tree-branch-with-leaves-Z7RnbqB3kwU", licence: "Unsplash License", licenceUrl: unsplash },
  { item: "chocolate-shake", title: "Photo", author: "Pranav Kumar Jain", url: "https://unsplash.com/photos/ice-cream-in-clear-glass-cup-U_jLPm_cR2Y", licence: "Unsplash License", licenceUrl: unsplash },
  { item: "kesar-badam-shake", title: "Photo", author: "Jyoti Singh", url: "https://unsplash.com/photos/brown-ceramic-candle-holder-with-red-candle-gG7TEKvQDgc", licence: "Unsplash License", licenceUrl: unsplash },
  { item: "berry-blast-smoothie", title: "Photo", author: "Arvid Skywalker", url: "https://unsplash.com/photos/pink-ice-cream-with-red-and-blue-berries-on-top-h6ccJcVHh20", licence: "Unsplash License", licenceUrl: unsplash },
  { item: "banana-oats-smoothie", title: "Photo", author: "Elena Leya", url: "https://unsplash.com/photos/a-banana-smoothie-in-a-glass-next-to-a-plate-of-sliced-bananas-JfWhrxbmF-U", licence: "Unsplash License", licenceUrl: unsplash },
  { item: "masala-maggi", title: "Photo", author: "Pranav Kumar Jain", url: "https://unsplash.com/photos/stainless-steel-fork-on-black-tray-bLQzUpWyGaI", licence: "Unsplash License", licenceUrl: unsplash },
  { item: "french-fries", title: "Photo", author: "Mitchell Luo", url: "https://unsplash.com/photos/a-basket-of-french-fries-sitting-on-top-of-a-wooden-table-ChXHveqrb28", licence: "Unsplash License", licenceUrl: unsplash },
  { item: "masala-chai", title: "Photo", author: "Ananthan Chithiraikani", url: "https://unsplash.com/photos/a-glass-of-orange-juice-and-some-toast-on-a-plate-DPBWHb2X81w", licence: "Unsplash License", licenceUrl: unsplash },
];
