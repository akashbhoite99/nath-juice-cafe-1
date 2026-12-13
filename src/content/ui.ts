/* =====================================================================
   UI TEXT — labels, buttons and headings used across the site.
   Add a Marathi version with `mr: "..."` next to any `en`.
   ===================================================================== */

import type { Localized } from "./i18n";
import { site } from "@/config/site";

/** Navigation links. `href` = "/#" + a section id on the home page
    (the "/" makes them work from other pages too, e.g. /credits). */
export const navLinks: { href: string; label: Localized }[] = [
  { href: "/#best-sellers", label: { en: "Menu", mr: "मेनू" } },
  { href: "/#why-us", label: { en: "Why Us" } },
  // Reviews link only appears when site.showReviews is true
  ...(site.showReviews ? [{ href: "/#reviews", label: { en: "Reviews" } }] : []),
  { href: "/#visit", label: { en: "Visit" } },
  { href: "/#contact", label: { en: "Contact" } },
];

export const ui = {
  call: { en: "Call", mr: "कॉल करा" },
  callNow: { en: "Call Now" },
  whatsapp: { en: "WhatsApp" },
  orderOnWhatsapp: { en: "Order on WhatsApp" },
  openMenu: { en: "Open menu" },
  closeMenu: { en: "Close menu" },
  quickLinks: { en: "Quick Links" },
  contactUs: { en: "Contact Us" },
  openingHours: { en: "Opening Hours" },
  followUs: { en: "Follow Us" },
  getDirections: { en: "Get Directions" },
  rightsReserved: { en: "All rights reserved." },
  credits: { en: "Photo & 3D model credits" },
} satisfies Record<string, Localized>;
