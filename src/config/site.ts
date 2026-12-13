/* =====================================================================
   BUSINESS DETAILS — edit this file to update contact info everywhere.
   Anything marked TODO is a placeholder waiting for the real value.
   ===================================================================== */

import type { Localized } from "@/content/i18n";

/** What Google Maps searches for (used to build the map links below). */
const mapQuery = encodeURIComponent(
  "Nath Juice Centre, Narpatgiri Chowk, Anupama Heights, 398, New Mangalwar Peth Rd, Somwar Peth, Pune, Maharashtra 411001",
);

export const site = {
  name: { en: "Nath Juice & Cafe", mr: "नाथ ज्युस आणि कॅफे" } as Localized, // spelling as on the logo
  tagline: { en: "Made Fresh. Served with Love." } as Localized,
  description: {
    en: "Fresh juices, thick milkshakes and cafe favourites, made fresh and served with love.",
  } as Localized,

  /** Optimised logo made by scripts/make-logo.mjs from assets/logo/ (the master file). */
  logo: "/logo.webp",

  contact: {
    /** Phone in international format, digits only after the + (used for tel: links). */
    phone: "+917972636548",
    /** Shown to people. */
    phoneDisplay: "+91 79726 36548",
    /** WhatsApp number: country code + number, digits only, no + or spaces. */
    whatsapp: "917972636548", // same number as calls
    /** Message pre-filled when someone taps a WhatsApp button. */
    whatsappMessage: "Hi Nath Juice & Cafe! I'd like to place an order.",
    email: "", // TODO (optional)
  },

  address: {
    line1: "Anupama Heights, 398, New Mangalwar Peth Rd",
    line2: "Narpatgiri Chowk, Somwar Peth",
    city: "Pune",
    pincode: "411001",
    state: "Maharashtra",
  },

  /** Opening hours. Shown in: the footer ("Opening Hours" column) and the
      Visit Our Cafe section. (Not used in Contact, and there is no
      structured data yet.) Add more rows for different days,
      e.g. { days: "Sunday", time: "Closed" } */
  hours: [
    { days: "Every day", time: "9:00 AM – 11:00 PM" },
  ],

  /** Photo of the cafe for "Visit Our Cafe", e.g. "/images/cafe.webp". Empty = placeholder. */
  cafePhoto: "/images/cafe.webp", // shop front, from the Google listing

  /** Opens Google Maps at the cafe (for "Get Directions").
      For an exact pin: open your shop on Google Maps → Share → copy link, paste here. */
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
  /** The map shown in the Contact section (no API key needed).
      For an exact pin: Google Maps → Share → "Embed a map" → copy only the src="..." URL. */
  mapsEmbedUrl: `https://www.google.com/maps?q=${mapQuery}&output=embed`,
  /** Link to your Google reviews page. When set, the Visit section shows
      "See our reviews on Google Maps". Leave empty to hide the link. */
  googleReviewsUrl: "", // TODO

  /** Show the Customer Reviews section (and its nav link). Kept off until
      real reviews are added to src/data/reviews.ts. */
  showReviews: false,
  socials: {
    instagram: "", // TODO: full URL, leave empty to hide
    facebook: "", // TODO
  },

  /** Year in the footer copyright line. */
  copyrightYear: 2026,
} as const;

/* ---------- Link helpers (don't need editing) ---------- */

export const telLink = `tel:${site.contact.phone}`;

export const whatsappLink = (message: string = site.contact.whatsappMessage) =>
  `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
