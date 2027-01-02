import { defineHastPlugin, type PluginFactoryContext } from "satteri";

export function blogExternalLinks(site: string) {
  const siteUrl = new URL(site);

  return ({ fileURL }: PluginFactoryContext) => {
    if (!fileURL?.pathname.includes("/src/content/blog/")) return;

    return defineHastPlugin({
      name: "blog-external-links",
      element: {
        filter: ["a"],
        visit(link, ctx) {
          const { download, href, rel, target } = link.properties;
          if (typeof href !== "string" || (target && target !== "_blank")) {
            return;
          }
          if (download != null && download !== false) return;

          const url = URL.parse(href, siteUrl);
          if (
            !url ||
            (url.protocol !== "https:" && url.protocol !== "http:") ||
            url.origin === siteUrl.origin
          ) {
            return;
          }

          ctx.setProperty(link, "target", "_blank");
          ctx.setProperty(link, "rel", [
            ...new Set([...(rel ?? []), "noopener", "noreferrer"]),
          ]);
        },
      },
    });
  };
}
