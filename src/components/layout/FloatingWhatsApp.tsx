/* Floating WhatsApp button — mobile and tablet only (hidden from lg up,
   where the header already shows a WhatsApp button). */

import { whatsappLink } from "@/config/site";
import { ui } from "@/content/ui";
import { t } from "@/content/i18n";
import { WhatsAppIcon } from "@/components/ui/Icons";

export default function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t(ui.orderOnWhatsapp)}
      className="fixed right-4 z-40 inline-flex size-14 items-center justify-center rounded-full bg-[#2E7D32] text-white shadow-lift transition hover:scale-105 hover:bg-fresh-green motion-reduce:transition-none lg:hidden"
      // keep clear of the iPhone home bar
      style={{ bottom: "max(1rem, env(safe-area-inset-bottom))" }}
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
