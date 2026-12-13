/* =====================================================================
   Footer — logo, tagline, quick links, contact, hours, socials.
   All details come from src/config/site.ts.
   ===================================================================== */

import Link from "next/link";
import Logo from "./Logo";
import Container from "@/components/ui/Container";
import { ClockIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { site, telLink, whatsappLink } from "@/config/site";
import { navLinks, ui } from "@/content/ui";
import { t } from "@/content/i18n";

export default function Footer() {
  const { address, contact, hours, socials } = site;
  const socialLinks = [
    { label: "Instagram", href: socials.instagram },
    { label: "Facebook", href: socials.facebook },
  ].filter((s) => s.href); // hide any that are empty

  return (
    <footer className="relative z-10 bg-maroon text-cream">
      {/* thin brand gradient strip */}
      <div className="h-1.5 bg-brand-gradient" aria-hidden="true" />

      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="space-y-4">
          <Logo size="size-16" tone="light" />
          <p className="text-lg font-semibold text-sunshine">{t(site.tagline)}</p>
          <p className="text-sm text-cream/80">{t(site.description)}</p>
        </div>

        {/* Quick links */}
        <div>
          <h2 className="mb-4 font-semibold text-sunshine">{t(ui.quickLinks)}</h2>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-cream/85 hover:text-sunshine">
                  {t(link.label)}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="mb-4 font-semibold text-sunshine">{t(ui.contactUs)}</h2>
          <ul className="space-y-3 text-cream/85">
            <li className="flex gap-3">
              <PinIcon className="mt-0.5 size-5 shrink-0 text-sunshine" />
              <address className="not-italic">
                {address.line1}
                <br />
                {address.line2}, {address.city} {address.pincode}
              </address>
            </li>
            <li>
              <a href={telLink} className="flex gap-3 hover:text-sunshine">
                <PhoneIcon className="size-5 shrink-0 text-sunshine" />
                {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-sunshine">
                <WhatsAppIcon className="size-5 shrink-0 text-sunshine" />
                {t(ui.whatsapp)}
              </a>
            </li>
          </ul>
        </div>

        {/* Hours + socials */}
        <div>
          <h2 className="mb-4 font-semibold text-sunshine">{t(ui.openingHours)}</h2>
          <ul className="space-y-2 text-cream/85">
            {hours.map((h) => (
              <li key={h.days} className="flex gap-3">
                <ClockIcon className="mt-0.5 size-5 shrink-0 text-sunshine" />
                <span>
                  <span className="font-medium text-cream">{h.days}</span>
                  <br />
                  {h.time}
                </span>
              </li>
            ))}
          </ul>

          {socialLinks.length > 0 && (
            <>
              <h2 className="mt-6 mb-3 font-semibold text-sunshine">{t(ui.followUs)}</h2>
              <ul className="flex gap-4">
                {socialLinks.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-cream/85 hover:text-sunshine">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </Container>

      <div className="border-t border-cream/15">
        <Container className="py-5 pb-24 text-center text-sm text-cream/70 lg:pb-5">
          © {site.copyrightYear} {t(site.name)}. {t(ui.rightsReserved)}
          {/* licences (CC BY) require crediting photographers and 3D artists */}
          <Link href="/credits" className="mt-2 block text-xs text-cream/60 underline underline-offset-2 hover:text-sunshine">
            {t(ui.credits)}
          </Link>
        </Container>
      </div>
    </footer>
  );
}
