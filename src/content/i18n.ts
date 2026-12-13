/* =====================================================================
   LANGUAGE SUPPORT (prepared, not switched on yet)
   Every piece of text is stored as { en, mr? }. English is required;
   Marathi is optional and falls back to English until it is filled in.
   The English / मराठी toggle will be added later, after approval.
   ===================================================================== */

export type Locale = "en" | "mr";

export const DEFAULT_LOCALE: Locale = "en";

export type Localized = { en: string; mr?: string };

/** Pick the text for a language, falling back to English. */
export function t(text: Localized, locale: Locale = DEFAULT_LOCALE): string {
  return (locale === "mr" && text.mr) || text.en;
}
