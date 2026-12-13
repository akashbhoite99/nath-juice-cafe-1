/* =====================================================================
   8. Contact & Location — big Call / WhatsApp cards and the Google Map.
   The map appears once site.mapsEmbedUrl is filled in; until then a
   placeholder box keeps the layout in shape.
   ===================================================================== */

import Section from "@/components/ui/Section";
import { PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { sections, sectionText } from "@/content/sections";
import { site, telLink, whatsappLink } from "@/config/site";
import { t } from "@/content/i18n";

export default function Contact() {
  const cards = [
    {
      href: telLink,
      external: false,
      Icon: PhoneIcon,
      title: t(sectionText.callUs),
      hint: t(sectionText.callHint),
      value: site.contact.phoneDisplay,
      style: "bg-saffron text-charcoal",
      iconStyle: "bg-white/30",
    },
    {
      href: whatsappLink(),
      external: true,
      Icon: WhatsAppIcon,
      title: t(sectionText.whatsappUs),
      hint: t(sectionText.whatsappHint),
      value: site.contact.phoneDisplay,
      style: "bg-[#2E7D32] text-white",
      iconStyle: "bg-white/20",
    },
  ];

  return (
    <Section id="contact" heading={sections.contact} tone="white">
      <div className="grid gap-8 lg:grid-cols-5">
        {/* Call + WhatsApp */}
        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1">
          {cards.map(({ href, external, Icon, title, hint, value, style, iconStyle }) => (
            <a
              key={title}
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={`reveal group flex items-center gap-5 rounded-card p-6 shadow-soft transition duration-300 hover:shadow-lift focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-maroon motion-reduce:transition-none ${style}`}
            >
              <span className={`grid size-14 shrink-0 place-items-center rounded-2xl transition group-hover:scale-110 motion-reduce:transition-none ${iconStyle}`}>
                <Icon className="size-7" />
              </span>
              <span>
                <span className="block text-xl font-bold">{title}</span>
                <span className="block text-sm opacity-85">{hint}</span>
                <span className="mt-1 block font-semibold">{value}</span>
              </span>
            </a>
          ))}
        </div>

        {/* Map */}
        <div className="reveal relative min-h-80 overflow-hidden rounded-card bg-light-grey shadow-soft ring-1 ring-saffron/10 lg:col-span-3">
          {site.mapsEmbedUrl ? (
            <iframe
              src={site.mapsEmbedUrl}
              title={`Map showing ${t(site.name)}`}
              className="absolute inset-0 size-full border-0"
              loading="lazy" // only loads when scrolled near — keeps the page fast
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          ) : (
            <div className="absolute inset-0 grid place-items-center p-8 text-center">
              <div>
                <PinIcon className="mx-auto size-12 text-saffron" />
                <p className="mt-3 max-w-xs text-charcoal/70">{t(sectionText.mapPlaceholder)}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
