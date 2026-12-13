/* =====================================================================
   /credits — attribution for third-party photos and 3D models.
   Creative Commons "BY" licences require naming the author, linking the
   source and licence, and saying if the work was changed. The lists come
   from src/data/credits.ts.
   ===================================================================== */

import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { credits, photoCredits } from "@/data/credits";
import { menu } from "@/data/menu";
import { t } from "@/content/i18n";

export const metadata: Metadata = {
  title: "Credits",
  description: "Credits for the photos and 3D models used on this website.",
  robots: { index: false },
};

const itemName = (id: string) => {
  const item = menu.find((m) => m.id === id);
  return item ? t(item.name) : id;
};

const link = "font-medium text-deep-orange-ink underline underline-offset-2 hover:text-maroon";

export default function CreditsPage() {
  return (
    <Container className="max-w-3xl pt-[calc(var(--spacing-header)+3rem)] pb-20">
      <h1 className="text-4xl font-bold text-heading">Credits</h1>
      <p className="mt-4 text-charcoal/80">
        Thank you to the photographers and artists whose openly licensed work appears on this site. Menu photos come from Unsplash and Pexels and were
        cropped and resized to fit the menu cards.
      </p>

      <h2 className="mt-12 text-2xl font-bold text-heading">Menu photos</h2>
      <ul className="mt-4 divide-y divide-saffron/15">
        {photoCredits.map((c) => (
          <li key={c.item} className="py-3 text-sm leading-relaxed text-charcoal/85">
            <span className="font-semibold text-heading">{itemName(c.item)}:</span>{" "}
            Photo by{" "}
            <a href={c.authorUrl} target="_blank" rel="noopener noreferrer" className={link}>
              {c.author}
            </a>{" "}
            on{" "}
            <a href={c.url} target="_blank" rel="noopener noreferrer" className={link}>
              {c.source}
            </a>{" "}
            (
            <a href={c.licenceUrl} target="_blank" rel="noopener noreferrer license" className={link}>
              {c.licence}
            </a>
            )
          </li>
        ))}
      </ul>

      {credits.length > 0 && (
        <>
          <h2 className="mt-12 text-2xl font-bold text-heading">3D models</h2>
          <ul className="mt-4 divide-y divide-saffron/15">
            {credits.map((c) => (
              <li key={c.url} className="py-3 text-sm text-charcoal/85">
                <a href={c.url} target="_blank" rel="noopener noreferrer" className={link}>
                  {c.title}
                </a>{" "}
                by {c.author} ({c.licence})
              </li>
            ))}
          </ul>
        </>
      )}

      <p className="mt-12">
        <Link href="/" className={link}>
          ← Back to the home page
        </Link>
      </p>
    </Container>
  );
}
