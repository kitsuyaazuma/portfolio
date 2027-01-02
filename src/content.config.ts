import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { locales } from "./i18n/locales";

const blog = defineCollection({
  // Entries live at `src/content/blog/<locale>/<slug>.md`, so ids are `<locale>/<slug>`.
  loader: glob({
    pattern: "*/*.md",
    base: "./src/content/blog",
    // Compile with the active Markdown plugins instead of persisting rendered HTML.
    deferRender: true,
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      // Path relative to the Markdown file. Omit it to use a cover generated from the title.
      cover: image().optional(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      draft: z.boolean().default(false),
      // Set only on machine-translated entries; names the locale of the original.
      translatedFrom: z.enum(locales).optional(),
    }),
});

export const collections = { blog };
