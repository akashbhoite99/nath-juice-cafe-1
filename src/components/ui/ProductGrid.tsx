import type { MenuItem } from "@/data/menu";
import ProductCard from "./ProductCard";

/* =====================================================================
   ProductGrid
   • Phones: a swipeable row (the next card peeks in to show it scrolls).
   • Tablet and up: a grid, 2 → 3 → 4 columns.
   ===================================================================== */
export default function ProductGrid({ items, showBestSeller }: { items: MenuItem[]; showBestSeller?: boolean }) {
  return (
    <ul
      className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 xl:grid-cols-4"
    >
      {items.map((item) => (
        // reveal-sm: fade-in on tablet/desktop only (it would fight the swipe row on phones)
        <li key={item.id} className="reveal-sm w-[78%] shrink-0 snap-start sm:w-auto">
          <ProductCard item={item} showBestSeller={showBestSeller} />
        </li>
      ))}
    </ul>
  );
}
