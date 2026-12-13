/* 3. Milkshakes & Smoothies — two groups, each with a small sub-heading */

import Section from "@/components/ui/Section";
import ProductGrid from "@/components/ui/ProductGrid";
import { byCategory, categories, type Category } from "@/data/menu";
import { sections } from "@/content/sections";
import { t } from "@/content/i18n";

const groups: Category[] = ["shake", "smoothie"];

export default function Milkshakes() {
  return (
    <Section id="shakes" heading={sections.shakes} tone="warm">
      <div className="space-y-14">
        {groups.map((cat) => {
          const items = byCategory(cat);
          if (items.length === 0) return null; // hide empty groups
          return (
            <div key={cat}>
              <h3 className="reveal mb-6 flex items-center gap-3 text-xl font-semibold text-deep-orange-ink">
                {t(categories[cat])}
                <span className="h-px flex-1 bg-saffron/30" aria-hidden="true" />
              </h3>
              <ProductGrid items={items} />
            </div>
          );
        })}
      </div>
    </Section>
  );
}
