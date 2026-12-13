/* =====================================================================
   SECTION HEADINGS — the small label (eyebrow), title and intro line
   for each section of the home page. Edit text here.
   ===================================================================== */

import type { Localized } from "./i18n";

type Heading = { eyebrow: Localized; title: Localized; intro?: Localized };

export const sections = {
  bestSellers: {
    eyebrow: { en: "Customer Favourites" },
    title: { en: "Our Best Sellers" },
    intro: { en: "The glasses our regulars come back for, again and again." },
  },
  juices: {
    eyebrow: { en: "Pressed to Order" },
    title: { en: "Fresh Juices" },
    intro: { en: "100% fresh fruit, squeezed the moment you order. No added water." },
  },
  shakes: {
    eyebrow: { en: "Thick & Creamy" },
    title: { en: "Milkshakes & Smoothies" },
    intro: { en: "Real fruit, chilled milk and a whole lot of love in every glass." },
  },
  cafe: {
    eyebrow: { en: "Bites & Brews" },
    title: { en: "Special Cafe Menu" },
    intro: { en: "Hot snacks and cafe classics to go with your favourite drink." },
  },
  whyUs: {
    eyebrow: { en: "The Nath Difference" },
    title: { en: "Why Choose Nath Juice & Cafe?" },
  },
  reviews: {
    eyebrow: { en: "Happy Customers" },
    title: { en: "What People Say" },
  },
  visit: {
    eyebrow: { en: "Come Say Hello" },
    title: { en: "Visit Our Cafe" },
    intro: { en: "Pull up a chair, grab a glass and take a fresh break with us." },
  },
  contact: {
    eyebrow: { en: "Order & Enquiries" },
    title: { en: "Contact & Location" },
    intro: { en: "Call or WhatsApp us to order ahead. We'll have it ready when you arrive." },
  },
} satisfies Record<string, Heading>;

/* Small bits of text used inside sections */
export const sectionText = {
  order: { en: "Order" },
  orderItemMessage: { en: "Hi Nath Juice & Cafe! I'd like to order: " },
  seeAllReviews: { en: "See all reviews on Google" },
  reviewsOnGoogleMaps: { en: "See our reviews on Google Maps" },
  findUs: { en: "Find Us" },
  mapPlaceholder: { en: "Google Map will appear here once the location link is added." },
  callUs: { en: "Call Us" },
  whatsappUs: { en: "WhatsApp Us" },
  callHint: { en: "Quick questions & orders" },
  whatsappHint: { en: "Send your order, we'll confirm" },
  bestSellerBadge: { en: "Best Seller" },
} satisfies Record<string, Localized>;
