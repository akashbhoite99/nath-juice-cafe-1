/* =====================================================================
   Button — a styled link (every button on this site goes somewhere:
   a section, a phone call or WhatsApp).
   Variants:
     primary   saffron background, charcoal text (passes contrast)
     secondary deep-orange background, bold white text
     outline   transparent with a maroon border
     whatsapp  fresh-green background, white text
   ===================================================================== */

import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline" | "whatsapp";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-saffron text-charcoal hover:bg-sunshine",
  secondary: "bg-deep-orange text-white font-bold hover:bg-saffron hover:text-charcoal",
  outline: "border-2 border-maroon text-maroon hover:bg-maroon hover:text-cream",
  // Darker green than #4CAF50 so white text stays readable
  whatsapp: "bg-[#2E7D32] text-white hover:bg-fresh-green",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm gap-1.5",
  md: "h-11 px-5 text-base gap-2",
  lg: "h-14 px-7 text-lg gap-2.5",
};

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  variant?: Variant;
  size?: Size;
  children: ReactNode;
};

export default function Button({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...rest
}: ButtonProps) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center rounded-full font-semibold whitespace-nowrap shadow-soft transition duration-200 hover:-translate-y-0.5 hover:shadow-lift focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-maroon motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {children}
    </a>
  );
}
