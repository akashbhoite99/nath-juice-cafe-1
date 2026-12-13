import type { Metadata, Viewport } from "next";
import { Poppins, Mukta } from "next/font/google";
import "./globals.css";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import { site } from "@/config/site";

/* English font — only the weights we use. */
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

/* Marathi font — not preloaded, so it only downloads when Marathi text
   (lang="mr") is actually on the page. */
const mukta = Mukta({
  subsets: ["devanagari"],
  weight: ["400", "600", "700"],
  variable: "--font-mukta",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: `${site.name.en} | ${site.tagline.en}`,
  description: site.description.en,
};

export const viewport: Viewport = {
  themeColor: "#F57C00",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} ${mukta.variable} antialiased`}>
      <body className="flex min-h-svh flex-col">
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
