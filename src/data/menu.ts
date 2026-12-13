/* =====================================================================
   MENU — the one file to edit for items, prices and photos.

   HOW TO EDIT
   • Change a price:   edit `price` (in rupees, number only).
   • Add a photo:      put it in public/images/menu/ (e.g. mango-shake.webp,
                       ideally 800×600 or larger, landscape) and set
                       image: "/images/menu/mango-shake.webp".
                       With no photo, a coloured placeholder is shown.
   • Best seller:      set bestSeller: true (shows in "Our Best Sellers").
   • Hide an item:     set available: false.
   • Marathi name:     fill name.mr (shown once the language toggle is on).
   • New item:         copy any block, give it a unique `id`.

   ⚠ ALL PRICES BELOW ARE PLACEHOLDERS — replace with your real prices.
   ⚠ PHOTOS: all are stock photos (Unsplash / Pexels, see CREDITS.md),
     1200×900 WebP (4:3). To use your own: save it as 4:3, put it in
     public/images/menu/ with the same name, and delete its entry from
     photoCredits in src/data/credits.ts.
   ===================================================================== */

import type { Localized } from "@/content/i18n";

export type Category = "juice" | "shake" | "smoothie" | "cafe";

export type MenuItem = {
  id: string;
  name: Localized;
  description: Localized;
  /** Price in rupees */
  price: number;
  category: Category;
  /** Path in /public, e.g. "/images/menu/strawberry-shake.webp". Optional. */
  image?: string;
  /** Placeholder colour used when there is no photo (and for accents). */
  accent: string;
  bestSeller?: boolean;
  /** Small label on the card, e.g. "Seasonal", "New" */
  tag?: Localized;
  /** Set to false to hide without deleting */
  available?: boolean;
};

export const categories: Record<Category, Localized> = {
  juice: { en: "Fresh Juices", mr: "ताजे ज्यूस" },
  shake: { en: "Milkshakes", mr: "मिल्कशेक" },
  smoothie: { en: "Smoothies", mr: "स्मूदी" },
  cafe: { en: "Cafe Specials", mr: "कॅफे स्पेशल" },
};

export const menu: MenuItem[] = [
  /* ---------------- Fresh Juices ---------------- */
  {
    id: "mosambi-juice",
    name: { en: "Mosambi Juice", mr: "मोसंबी ज्यूस" },
    description: { en: "Sweet lime, pressed fresh to order. Light, cooling and full of vitamin C." },
    price: 60,
    category: "juice",
    accent: "#C6D94A",
    image: "/images/menu/mosambi-juice.webp",
    bestSeller: true,
  },
  {
    id: "orange-juice",
    name: { en: "Orange Juice", mr: "संत्र ज्यूस" },
    description: { en: "Juicy Nagpur oranges, squeezed fresh with no added water." },
    price: 70,
    category: "juice",
    accent: "#FB8C00",
    image: "/images/menu/orange-juice.webp",
  },
  {
    id: "watermelon-juice",
    name: { en: "Watermelon Juice", mr: "कलिंगड ज्यूस" },
    description: { en: "Chilled watermelon with a pinch of black salt and mint." },
    price: 60,
    category: "juice",
    accent: "#E53950",
    image: "/images/menu/watermelon-juice.webp",
    tag: { en: "Summer" },
  },
  {
    id: "pineapple-juice",
    name: { en: "Pineapple Juice", mr: "अननस ज्यूस" },
    description: { en: "Tangy-sweet pineapple, blended fresh and served ice cold." },
    price: 70,
    category: "juice",
    accent: "#FFC107",
    image: "/images/menu/pineapple-juice.webp",
  },
  {
    id: "pomegranate-juice",
    name: { en: "Pomegranate Juice", mr: "डाळिंब ज्यूस" },
    description: { en: "Ruby-red anar juice, pressed from fresh pomegranates." },
    price: 90,
    category: "juice",
    accent: "#B71C3C",
    image: "/images/menu/pomegranate-juice.webp",
  },
  {
    id: "mixed-fruit-juice",
    name: { en: "Mixed Fruit Juice", mr: "मिक्स फ्रूट ज्यूस" },
    description: { en: "Our house blend of seasonal fruits. Ask what's fresh today!" },
    price: 80,
    category: "juice",
    accent: "#F57C00",
    image: "/images/menu/mixed-fruit-juice.webp",
  },

  /* ---------------- Milkshakes ---------------- */
  {
    id: "strawberry-milkshake",
    name: { en: "Strawberry Milkshake", mr: "स्ट्रॉबेरी मिल्कशेक" },
    description: { en: "Our signature: fresh strawberries, chilled milk and a swirl of cream." },
    price: 110,
    category: "shake",
    accent: "#F06292",
    image: "/images/menu/strawberry-milkshake.webp",
    bestSeller: true,
    tag: { en: "Signature" },
  },
  {
    id: "mango-milkshake",
    name: { en: "Mango Milkshake", mr: "आंबा मिल्कशेक" },
    description: { en: "Thick, creamy and made with real Alphonso mango pulp." },
    price: 100,
    category: "shake",
    accent: "#FFB300",
    image: "/images/menu/mango-milkshake.webp",
    bestSeller: true,
    tag: { en: "Seasonal" },
  },
  {
    id: "chikoo-shake",
    name: { en: "Chikoo Shake", mr: "चिकू शेक" },
    description: { en: "Naturally sweet chikoo blended smooth with cold milk." },
    price: 90,
    category: "shake",
    accent: "#A1724E",
    image: "/images/menu/chikoo-shake.webp",
  },
  {
    id: "chocolate-shake",
    name: { en: "Chocolate Shake", mr: "चॉकलेट शेक" },
    description: { en: "Rich chocolate, chilled milk and a drizzle of syrup on top." },
    price: 110,
    category: "shake",
    accent: "#6D4C41",
    image: "/images/menu/chocolate-shake.webp",
  },
  {
    id: "kesar-badam-shake",
    name: { en: "Kesar Badam Shake", mr: "केसर बदाम शेक" },
    description: { en: "Saffron and almond milk, a royal classic served chilled." },
    price: 120,
    category: "shake",
    accent: "#F9A825",
    image: "/images/menu/kesar-badam-shake.webp",
  },

  /* ---------------- Smoothies ---------------- */
  {
    id: "berry-blast-smoothie",
    name: { en: "Berry Blast Smoothie", mr: "बेरी ब्लास्ट स्मूदी" },
    description: { en: "Strawberry, banana and yoghurt blended thick and fruity." },
    price: 130,
    category: "smoothie",
    accent: "#D81B60",
    image: "/images/menu/berry-blast-smoothie.webp",
  },
  {
    id: "banana-oats-smoothie",
    name: { en: "Banana Oats Smoothie", mr: "केळी ओट्स स्मूदी" },
    description: { en: "Banana, oats, honey and milk. A filling breakfast in a glass." },
    price: 120,
    category: "smoothie",
    accent: "#FFD54F",
    image: "/images/menu/banana-oats-smoothie.webp",
  },

  /* ---------------- Cafe Specials ---------------- */
  {
    id: "cold-coffee",
    name: { en: "Cold Coffee", mr: "कोल्ड कॉफी" },
    description: { en: "Creamy, frothy and just sweet enough. A cafe favourite." },
    price: 90,
    category: "cafe",
    accent: "#8D6E63",
    image: "/images/menu/cold-coffee.webp",
    bestSeller: true,
  },
  {
    id: "veg-grilled-sandwich",
    name: { en: "Veg Grilled Sandwich", mr: "व्हेज ग्रील्ड सँडविच" },
    description: { en: "Fresh veggies, green chutney and cheese, grilled golden." },
    price: 100,
    category: "cafe",
    accent: "#7CB342",
    image: "/images/menu/veg-grilled-sandwich.webp",
  },
  {
    id: "cheese-corn-sandwich",
    name: { en: "Cheese Corn Sandwich", mr: "चीज कॉर्न सँडविच" },
    description: { en: "Sweet corn and melted cheese in toasted bread." },
    price: 110,
    category: "cafe",
    accent: "#FBC02D",
    image: "/images/menu/cheese-corn-sandwich.webp",
  },
  {
    id: "masala-maggi",
    name: { en: "Masala Maggi", mr: "मसाला मॅगी" },
    description: { en: "Everyone's comfort bowl, tossed with onion, tomato and spices." },
    price: 70,
    category: "cafe",
    accent: "#FF7043",
    image: "/images/menu/masala-maggi.webp",
  },
  {
    id: "french-fries",
    name: { en: "Peri Peri Fries", mr: "पेरी पेरी फ्राईज" },
    description: { en: "Crispy golden fries with a spicy peri peri sprinkle." },
    price: 90,
    category: "cafe",
    accent: "#FFA000",
    image: "/images/menu/french-fries.webp",
  },
  {
    id: "masala-chai",
    name: { en: "Masala Chai", mr: "मसाला चहा" },
    description: { en: "Strong, gingery and freshly brewed. Perfect any time." },
    price: 25,
    category: "cafe",
    accent: "#A1887F",
    image: "/images/menu/masala-chai.webp",
  },
];

/* ---------- Helpers used by the sections (no need to edit) ---------- */

const visible = (item: MenuItem) => item.available !== false;

export const bestSellers = () => menu.filter((i) => visible(i) && i.bestSeller);

export const byCategory = (...cats: Category[]) =>
  menu.filter((i) => visible(i) && cats.includes(i.category));
