/* =====================================================================
   ProductCard — large image, name, description, price and a quick
   "Order" button that opens WhatsApp with the item pre-filled.
   All content comes from src/data/menu.ts.
   ===================================================================== */

import type { MenuItem } from "@/data/menu";
import ProductImage from "./ProductImage";
import { WhatsAppIcon } from "./Icons";
import { formatPrice } from "@/lib/format";
import { whatsappLink } from "@/config/site";
import { sectionText } from "@/content/sections";
import { t } from "@/content/i18n";

type Props = {
  item: MenuItem;
  /** Show the "Best Seller" badge (off inside the Best Sellers section itself) */
  showBestSeller?: boolean;
};

export default function ProductCard({ item, showBestSeller = true }: Props) {
  const name = t(item.name);
  const badge = item.tag ? t(item.tag) : showBestSeller && item.bestSeller ? t(sectionText.bestSellerBadge) : null;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-card bg-white shadow-soft ring-1 ring-saffron/10 transition duration-300 hover:-translate-y-1.5 hover:shadow-lift motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      {/* Image (shared 4:3 frame, see ProductImage) */}
      <ProductImage
        item={item}
        sizes="(min-width: 1280px) 300px, (min-width: 640px) 45vw, 92vw"
        frameClassName="m-3 mb-0"
        className="transition duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      >
        {badge && (
          <span className="absolute top-3 left-3 rounded-full bg-maroon px-3 py-1 text-xs font-semibold text-cream shadow">
            {badge}
          </span>
        )}
      </ProductImage>

      {/* Text */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold text-heading">{name}</h3>
          <span className="shrink-0 rounded-full bg-sunshine/30 px-3 py-0.5 font-bold text-maroon">
            {formatPrice(item.price)}
          </span>
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/75">{t(item.description)}</p>

        <a
          href={whatsappLink(t(sectionText.orderItemMessage) + name)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${t(sectionText.order)} ${name} on WhatsApp`}
          className="mt-4 inline-flex items-center gap-1.5 self-start rounded-full text-sm font-semibold text-[#2E7D32] hover:text-deep-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon"
        >
          <WhatsAppIcon className="size-4" />
          {t(sectionText.order)}
        </a>
      </div>
    </article>
  );
}
