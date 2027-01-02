import { type CollectionEntry, getCollection } from "astro:content";
import { type Locale, locales } from "../i18n";

export type BlogPost = CollectionEntry<"blog"> & {
  locale: Locale;
  slug: string;
};

function parseId(id: string): { locale: Locale; slug: string } {
  const [locale, slug, ...rest] = id.split("/");
  if (!locales.includes(locale as Locale) || !slug || rest.length > 0) {
    throw new Error(
      `Blog entry "${id}" must live at src/content/blog/<${locales.join("|")}>/<slug>.md`,
    );
  }
  return { locale: locale as Locale, slug };
}

/** Published posts for every locale, newest first. Drafts appear only in `astro dev`. */
export async function getAllPosts(): Promise<BlogPost[]> {
  const entries = await getCollection(
    "blog",
    ({ id, data: { cover, draft } }) => {
      if (cover && cover.width * 21 !== cover.height * 40) {
        throw new Error(
          `Blog post "${id}" has a ${cover.width} × ${cover.height} cover. Use a 40:21 image (for example, 1600 × 840 px).`,
        );
      }
      return import.meta.env.DEV || !draft;
    },
  );
  return entries
    .map((entry) => ({ ...entry, ...parseId(entry.id) }))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function formatDate(date: Date, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "ja" ? "ja-JP" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Asia/Tokyo",
  }).format(date);
}
