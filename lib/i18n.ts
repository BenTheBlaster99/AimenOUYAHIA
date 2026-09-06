import en from "@/messages/en.json";
import fr from "@/messages/fr.json";

export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export type Messages = typeof fr;

export const defaultLocale: Locale = "fr";
export const localeStorageKey = "portfolio-locale";

export const messagesByLocale: Record<Locale, Messages> = {
  fr,
  en: en as Messages,
};

export function isLocale(value: string | null): value is Locale {
  return value === "fr" || value === "en";
}

export function interpolate(template: string, values: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");
}
