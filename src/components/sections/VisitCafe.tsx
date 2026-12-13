/* =====================================================================
   7. Visit Our Cafe — a photo of the cafe, address, hours and a
   directions button. Details come from src/config/site.ts.
   Add a cafe photo at public/images/cafe.webp and set site.cafePhoto.
   ===================================================================== */

import Image from "next/image";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import { ClockIcon, GlassIcon, PinIcon } from "@/components/ui/Icons";
import { sections, sectionText } from "@/content/sections";
import { ui } from "@/content/ui";
import { site } from "@/config/site";
import { t } from "@/content/i18n";

export default function VisitCafe() {
  const { address, hours } = site;

  return (
    <Section id="visit" heading={sections.visit} tone="cream">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Photo (or a warm placeholder until one is added) */}
        <div className="reveal relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lift">
          {site.cafePhoto ? (
            <Image src={site.cafePhoto} alt={`${t(site.name)} shop front with marigold garlands`} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          ) : (
            <div
              role="img"
              aria-label="Cafe photo coming soon"
              className="absolute inset-0 grid place-items-center bg-brand-gradient"
            >
              <span className="absolute top-10 left-12 size-24 rounded-full bg-white/25" aria-hidden="true" />
              <span className="absolute right-10 bottom-10 size-36 rounded-full bg-deep-orange/20" aria-hidden="true" />
              <div className="relative text-center text-maroon">
                <GlassIcon className="mx-auto size-20" />
                <p className="mt-3 font-semibold">Cafe photo coming soon</p>
              </div>
            </div>
          )}
        </div>

        {/* Details */}
        <div className="reveal space-y-8">
          <div className="flex gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-saffron/15 text-deep-orange">
              <PinIcon className="size-6" />
            </span>
            <div>
              <h3 className="text-lg font-semibold text-heading">{t(sectionText.findUs)}</h3>
              <address className="mt-1 leading-relaxed text-charcoal/80 not-italic">
                {address.line1}
                <br />
                {address.line2}, {address.city} {address.pincode}
                <br />
                {address.state}
              </address>
            </div>
          </div>

          <div className="flex gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-saffron/15 text-deep-orange">
              <ClockIcon className="size-6" />
            </span>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-heading">{t(ui.openingHours)}</h3>
              <dl className="mt-1 space-y-1 text-charcoal/80">
                {hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-4 border-b border-dashed border-saffron/25 py-1.5">
                    <dt className="font-medium">{h.days}</dt>
                    <dd>{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button href={site.mapsUrl} target="_blank" rel="noopener noreferrer" size="lg">
              <PinIcon />
              {t(ui.getDirections)}
            </Button>
            {/* appears once site.googleReviewsUrl is filled in */}
            {site.googleReviewsUrl && (
              <Button href={site.googleReviewsUrl} target="_blank" rel="noopener noreferrer" variant="outline" size="lg">
                {t(sectionText.reviewsOnGoogleMaps)}
              </Button>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}
