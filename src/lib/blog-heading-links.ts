import { satteriHeadingIdsPlugin } from "@astrojs/markdown-satteri";
import { defineHastPlugin, type PluginFactoryContext } from "satteri";

export function blogHeadingLinks({ fileURL }: PluginFactoryContext) {
  if (!fileURL?.pathname.includes("/src/content/blog/")) return;

  return [
    satteriHeadingIdsPlugin(),
    defineHastPlugin({
      name: "blog-heading-links",
      element: {
        filter: ["h2", "h3", "h4", "h5", "h6"],
        visit(heading, ctx) {
          const id = heading.properties.id;
          const title = ctx.textContent(heading).trim();
          if (typeof id !== "string" || !id || !title) return;

          ctx.setProperty(heading, "tabIndex", -1);
          ctx.prependChild(heading, {
            type: "element",
            tagName: "a",
            properties: {
              href: `#${encodeURIComponent(id)}`,
              ariaLabel: title,
              ariaDescribedBy: ["section-link-copy-hint"],
              className: ["blog-heading-link", "not-prose"],
            },
            children: [],
          });
        },
      },
    }),
  ];
}
