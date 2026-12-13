/* 2. Fresh Juices — every item with category "juice" */

import Section from "@/components/ui/Section";
import ProductGrid from "@/components/ui/ProductGrid";
import { byCategory } from "@/data/menu";
import { sections } from "@/content/sections";

export default function FreshJuices() {
  return (
    <Section id="juices" heading={sections.juices} tone="cream">
      <ProductGrid items={byCategory("juice")} />
    </Section>
  );
}
