import Image from "next/image";
import { site } from "@/config/site";
import { t } from "@/content/i18n";

/* =====================================================================
   Logo — round badge + the English name beside it (the badge itself
   is in Marathi, so the English name helps visitors who don't read it).
   Props:
     size      badge size class (default header size)
     wordmark  show the English name next to the badge
     tone      "dark" text for light backgrounds, "light" for dark ones
   To change the logo image: replace the master file in assets/logo/
   and run `node scripts/make-logo.mjs`.
   ===================================================================== */

type LogoProps = {
  size?: string;
  wordmark?: boolean;
  tone?: "dark" | "light";
};

export default function Logo({ size = "size-12", wordmark = true, tone = "dark" }: LogoProps) {
  return (
    <a href="#top" className="inline-flex shrink-0 items-center gap-2.5" aria-label={`${t(site.name)} home`}>
      {/* width/height reserve space so nothing jumps while it loads */}
      <Image src={site.logo} alt="" width={64} height={64} sizes="64px" priority className={`${size} drop-shadow-sm`} />
      {wordmark && (
        <span className="leading-tight">
          <span className={`block text-lg font-bold ${tone === "dark" ? "text-maroon" : "text-cream"}`}>
            Nath Juice
          </span>
          <span className={`block text-sm font-semibold ${tone === "dark" ? "text-deep-orange-ink" : "text-sunshine"}`}>
            &amp; Cafe
          </span>
        </span>
      )}
    </a>
  );
}
