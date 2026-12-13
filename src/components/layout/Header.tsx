"use client";

/* =====================================================================
   Header — fixed at the top.
   • Transparent over the hero, turns into a frosted cream bar once you scroll.
   • Call + WhatsApp always visible (ordering is call/WhatsApp only).
   • On mobile the nav links fold into a slide-down panel.
   Nav links come from src/content/ui.ts.
   ===================================================================== */

import { useEffect, useState } from "react";
import Logo from "./Logo";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { CloseIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { navLinks, ui } from "@/content/ui";
import { t } from "@/content/i18n";
import { telLink, whatsappLink } from "@/config/site";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Switch to the solid style after a little scrolling
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile panel with Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "bg-cream/90 shadow-soft backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-full focus:bg-maroon focus:px-4 focus:py-2 focus:text-cream"
      >
        Skip to content
      </a>

      <Container className="flex h-header items-center justify-between gap-4">
        <Logo />

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative font-medium text-charcoal transition-colors hover:text-deep-orange after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-saffron after:transition-all hover:after:w-full"
                >
                  {t(link.label)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {/* Call: icon-only on small phones, with label from sm up */}
          <Button href={telLink} variant="outline" size="sm" aria-label={t(ui.callNow)}>
            <PhoneIcon className="size-4" />
            <span className="hidden sm:inline">{t(ui.call)}</span>
          </Button>
          {/* Hidden on phones — the floating WhatsApp button covers them */}
          <span className="hidden sm:inline-flex">
            <Button href={whatsappLink()} target="_blank" rel="noopener noreferrer" variant="whatsapp" size="sm">
              <WhatsAppIcon className="size-4" />
              {t(ui.whatsapp)}
            </Button>
          </span>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t(ui.closeMenu) : t(ui.openMenu)}
            className="ml-1 inline-flex size-10 items-center justify-center rounded-full text-maroon hover:bg-saffron/15 lg:hidden"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </Container>

      {/* Mobile navigation panel */}
      <nav
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!open}
        className="border-t border-saffron/20 bg-cream lg:hidden"
      >
        <Container>
          <ul className="flex flex-col py-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-3 text-lg font-medium text-charcoal hover:bg-saffron/10 hover:text-deep-orange"
                >
                  {t(link.label)}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>
    </header>
  );
}
