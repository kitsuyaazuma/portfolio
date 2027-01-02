import { satteri } from "@astrojs/markdown-satteri";
import partytown from "@astrojs/partytown";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import icon from "astro-icon";
import { loadEnv } from "vite";
import { blogExternalLinks } from "./src/lib/blog-external-links";
import { blogHeadingLinks } from "./src/lib/blog-heading-links";
import { blogLinkCards } from "./src/lib/blog-link-cards";

const site = process.env.SITE_URL ?? "https://www.azu-kitsu.com";
const analyticsId =
  process.env.PUBLIC_GA_ID ??
  loadEnv(process.env.NODE_ENV ?? "production", process.cwd(), "PUBLIC_")
    .PUBLIC_GA_ID;

export default defineConfig({
  site,
  output: "static",
  trailingSlash: "always",
  markdown: {
    processor: satteri({
      hastPlugins: [blogLinkCards(), blogHeadingLinks, blogExternalLinks(site)],
    }),
  },
  integrations: [
    {
      name: "blog-markdown-watch",
      hooks: {
        "astro:config:setup": ({ addWatchFile, command }) => {
          if (command !== "dev") return;

          for (const path of [
            "./src/lib/blog-external-links.ts",
            "./src/lib/blog-heading-links.ts",
            "./src/lib/blog-link-cards.ts",
            "./src/data/books.ts",
          ]) {
            addWatchFile(new URL(path, import.meta.url));
          }
        },
      },
    },
    icon(),
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        return pathname !== "/" && pathname !== "/404.html";
      },
      i18n: {
        defaultLocale: "en",
        locales: { en: "en", ja: "ja" },
      },
    }),
    ...(analyticsId
      ? [partytown({ config: { forward: ["dataLayer.push"] } })]
      : []),
  ],
  vite: { plugins: [tailwindcss()] },
  i18n: {
    locales: ["en", "ja"],
    defaultLocale: "en",
    routing: { prefixDefaultLocale: true },
  },
});
