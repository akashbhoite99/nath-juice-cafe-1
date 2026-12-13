/* =====================================================================
   6. Customer Reviews — from src/data/reviews.ts.
   Reviews marked placeholder: true show a "Sample" badge.
   The "See all reviews" button appears once site.googleReviewsUrl is set.
   ===================================================================== */

import Section from "@/components/ui/Section";
import Stars from "@/components/ui/Stars";
import Button from "@/components/ui/Button";
import { ArrowIcon } from "@/components/ui/Icons";
import { reviews } from "@/data/reviews";
import { sections, sectionText } from "@/content/sections";
import { site } from "@/config/site";
import { t } from "@/content/i18n";

/** Brand colours for the initials circles, used in turn */
const avatarColours = ["#F57C00", "#D84315", "#6D1B0E", "#2E7D32", "#BF360C", "#E65100"];

/** "Priya S." → "PS" */
const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export default function Reviews() {
  return (
    <Section
      id="reviews"
      heading={sections.reviews}
      tone="warm"
      aside={
        site.googleReviewsUrl ? (
          <Button href={site.googleReviewsUrl} target="_blank" rel="noopener noreferrer" variant="outline" className="self-start lg:self-auto">
            {t(sectionText.seeAllReviews)}
            <ArrowIcon />
          </Button>
        ) : null
      }
    >
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((r, i) => (
          <li key={i} className="reveal">
            <figure className="relative flex h-full flex-col rounded-card bg-white p-7 shadow-soft ring-1 ring-saffron/10">
              {/* big decorative quote mark */}
              <span className="absolute top-3 right-6 font-serif text-7xl leading-none text-saffron/20" aria-hidden="true">
                &ldquo;
              </span>
              <div className="flex items-center gap-3">
                <Stars rating={r.rating} />
                {r.placeholder && (
                  <span className="rounded-full bg-light-grey px-2.5 py-0.5 text-xs font-semibold text-charcoal/70">
                    {t(sectionText.sampleBadge)}
                  </span>
                )}
              </div>
              <blockquote className="mt-4 flex-1 leading-relaxed text-charcoal/85">
                <p>{t(r.text)}</p>
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                {/* initials avatar (no photos of customers without their permission) */}
                <span
                  className="grid size-11 shrink-0 place-items-center rounded-full text-sm font-bold text-white shadow-soft"
                  style={{ background: avatarColours[i % avatarColours.length] }}
                  aria-hidden="true"
                >
                  {initials(r.name)}
                </span>
                <span>
                  <span className="block font-semibold text-heading">{r.name}</span>
                  {r.source && <span className="block text-sm text-charcoal/60">{r.source}</span>}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
