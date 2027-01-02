import { getRelativeLocaleUrl } from "astro:i18n";
import en from "../../messages/en.json";
import ja from "../../messages/ja.json";
import type { Locale } from "./locales";

export { type Locale, locales } from "./locales";
export type PagePath = "" | "/publications" | "/reads" | `/blog/${string}`;

const messages = { en, ja };

export function getMessages(locale: Locale) {
  return messages[locale];
}

export function localizedPath(locale: Locale, page: PagePath = "") {
  return getRelativeLocaleUrl(locale, page.slice(1));
}
