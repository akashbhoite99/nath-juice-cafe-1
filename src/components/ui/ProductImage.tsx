/* =====================================================================
   ProductImage — the photo frame used by EVERY menu card.
   One look everywhere: a 4:3 frame, the same rounded corners, a cream
   background, and the photo filling it (object-fit: cover, centred).
   Photos are 1200×900 WebP (4:3), so nothing important is cropped.
   With no photo it shows a soft coloured placeholder instead (using
   the item's `accent` colour).
   Give the frame's width with `frameClassName`; it sets its own height.
   ===================================================================== */

import Image from "next/image";
import type { MenuItem } from "@/data/menu";
import type { ReactNode } from "react";
import { GlassIcon, PlateIcon } from "./Icons";
import { t } from "@/content/i18n";

type Props = {
  item: MenuItem;
  /** Tells the browser how wide the image shows, so it downloads the right size */
  sizes: string;
  /** Extra classes for the photo itself (e.g. hover zoom) */
  className?: string;
  /** Extra classes for the frame (e.g. its width) */
  frameClassName?: string;
  /** Anything drawn over the photo (e.g. a badge) */
  children?: ReactNode;
};

/** Shared frame: 4:3, rounded, cream behind the photo */
const frame = "relative aspect-[4/3] overflow-hidden rounded-2xl bg-cream";

export default function ProductImage({ item, sizes, className = "", frameClassName = "", children }: Props) {
  return (
    <div className={`${frame} ${frameClassName}`}>
      {item.image ? (
        <Image
          src={item.image}
          alt={t(item.name)}
          fill
          sizes={sizes}
          className={`object-cover object-center ${className}`}
        />
      ) : (
        <Placeholder item={item} className={className} />
      )}
      {children}
    </div>
  );
}

function Placeholder({ item, className }: { item: MenuItem; className: string }) {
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
