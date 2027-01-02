// Kept free of `astro:*` imports so `src/content.config.ts` can use it during `astro sync`.
export const locales = ["en", "ja"] as const;
export type Locale = (typeof locales)[number];
