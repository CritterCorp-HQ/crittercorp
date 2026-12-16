import { de } from "./de.ts";
import { en } from "./en.ts";

/** German is the source; English must have the same keys. */
export type Messages = typeof de;

export const locales = ["de", "en"] as const;
export type Locale = (typeof locales)[number];

/** The name of each language in itself, for the language switch. */
export const languageNames: Record<Locale, string> = { de: "Deutsch", en: "English" };

const messages: Record<Locale, Messages> = { de, en };

export function toLocale(value: string | undefined): Locale {
  return locales.find((locale) => locale === value) ?? "de";
}

export function useMessages(locale: Locale): Messages {
  return messages[locale];
}
