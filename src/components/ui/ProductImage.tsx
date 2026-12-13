/* =====================================================================
   ProductImage — shows the item's photo if it has one, otherwise a
   soft coloured placeholder (using the item's `accent` colour) so the
   layout looks finished before real photos arrive.
   The parent must be `relative` and give the size (e.g. aspect-[4/3]).
   ===================================================================== */

import Image from "next/image";
import type { MenuItem } from "@/data/menu";
import { GlassIcon, PlateIcon } from "./Icons";
import { t } from "@/content/i18n";

type Props = {
  item: MenuItem;
  /** Tells the browser how wide the image shows, so it downloads the right size */
  sizes: string;
  className?: string;
};

export default function ProductImage({ item, sizes, className = "" }: Props) {
  if (item.image) {
    return (
      <Image
        src={item.image}
        alt={t(item.name)}
        fill
        sizes={sizes}
        className={`object-cover ${className}`}
      />
    );
  }

  const Icon = item.category === "cafe" ? PlateIcon : GlassIcon;
  return (
    <div
      role="img"
      aria-label={`${t(item.name)} (photo coming soon)`}
      className={`absolute inset-0 grid place-items-center overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(circle at 30% 25%, #ffffffcc 0%, transparent 45%),
                     radial-gradient(circle at 70% 80%, ${item.accent}55 0%, transparent 60%),
                     linear-gradient(135deg, ${item.accent}33 0%, ${item.accent}88 100%)`,
      }}
    >
      {/* decorative bubbles */}
      <span className="absolute top-6 right-8 size-6 rounded-full bg-white/50" aria-hidden="true" />
      <span className="absolute bottom-8 left-10 size-3 rounded-full bg-white/60" aria-hidden="true" />
      <span className="absolute right-14 bottom-12 size-10 rounded-full" style={{ background: `${item.accent}44` }} aria-hidden="true" />
      <Icon className="size-16 text-white drop-shadow-md" />
    </div>
  );
}
