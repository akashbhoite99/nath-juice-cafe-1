/* =====================================================================
   4. Special Cafe Menu — every item with category "cafe".
   A dark maroon section with compact side-by-side cards, so it reads
   as a different "menu board" from the drinks above.
   ===================================================================== */

import Section from "@/components/ui/Section";
import ProductImage from "@/components/ui/ProductImage";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { byCategory } from "@/data/menu";
import { sections, sectionText } from "@/content/sections";
import { formatPrice } from "@/lib/format";
import { whatsappLink } from "@/config/site";
import { t } from "@/content/i18n";

export default function CafeMenu() {
  const items = byCategory("cafe");

  return (
    <Section id="cafe" heading={sections.cafe} tone="maroon">
      <ul className="grid gap-5 md:grid-cols-2">
        {items.map((item) => {
          const name = t(item.name);
          return (
            <li key={item.id} className="reveal">
              <article className="group flex h-full items-stretch gap-4 rounded-card bg-cream/[0.06] p-3 ring-1 ring-cream/10 transition duration-300 hover:bg-cream/10 hover:ring-sunshine/40 motion-reduce:transition-none sm:gap-5">
                <div className="relative w-28 shrink-0 overflow-hidden rounded-2xl sm:w-36">
                  <ProductImage
                    item={item}
                    sizes="144px"
                    className="transition duration-500 group-hover:scale-105 motion-reduce:transition-none"
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col py-1 pr-2">
                  <div className="flex items-baseline gap-3">
                    <h3 className="font-semibold text-cream sm:text-lg">{name}</h3>
                    {/* dotted leader, like a printed menu */}
                    <span className="hidden flex-1 border-b-2 border-dotted border-cream/25 sm:block" aria-hidden="true" />
                    <span className="ml-auto shrink-0 font-bold text-sunshine sm:ml-0">{formatPrice(item.price)}</span>
                  </div>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-cream/75">{t(item.description)}</p>
                  <a
                    href={whatsappLink(t(sectionText.orderItemMessage) + name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t(sectionText.order)} ${name} on WhatsApp`}
                    className="mt-2 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-sunshine hover:text-cream"
                  >
                    <WhatsAppIcon className="size-4" />
                    {t(sectionText.order)}
                  </a>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
