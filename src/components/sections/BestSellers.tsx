/* 1. Our Best Sellers — every menu item with bestSeller: true (src/data/menu.ts) */

import Section from "@/components/ui/Section";
import ProductGrid from "@/components/ui/ProductGrid";
import Button from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { bestSellers } from "@/data/menu";
import { sections } from "@/content/sections";
import { ui } from "@/content/ui";
import { t } from "@/content/i18n";
import { whatsappLink } from "@/config/site";

export default function BestSellers() {
  return (
    <Section
      id="best-sellers"
      heading={sections.bestSellers}
      tone="white"
      aside={
        <Button href={whatsappLink()} target="_blank" rel="noopener noreferrer" variant="whatsapp" className="self-start lg:self-auto">
          <WhatsAppIcon />
          {t(ui.orderOnWhatsapp)}
        </Button>
      }
    >
      <ProductGrid items={bestSellers()} showBestSeller={false} />
    </Section>
  );
}
