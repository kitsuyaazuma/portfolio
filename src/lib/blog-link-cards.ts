import { load } from "cheerio";
import ogs from "open-graph-scraper";
import {
  defineHastPlugin,
  type HastNode,
  type PluginFactoryContext,
} from "satteri";
import { bookList } from "../data/books";
import type { ArticleMetadataItem } from "../types/data";

type Element = Extract<HastNode, { type: "element" }>;
type LinkPreview = ArticleMetadataItem & { containImage?: boolean };

function element(
  tagName: string,
  {
    className,
    ...properties
  }: Omit<Element["properties"], "className"> & {
    className: string;
  },
  children: Element["children"] = [],
): Element {
  return {
    type: "element",
    tagName,
    properties: { ...properties, className: className.split(" ") },
    children,
  };
}

function webUrl(value: string | undefined, base?: string) {
  const url = value ? URL.parse(value, base) : null;
  if (
    url &&
    ["http:", "https:"].includes(url.protocol) &&
    !url.username &&
    !url.password
  ) {
    return url;
  }
}

function amazonProductPreview(html: string, url: URL) {
  if (
    !/^(?:www\.)?amazon\.(?:co\.jp|com|co\.uk)$/.test(url.hostname) ||
    !/\/(?:dp|gp\/product|gp\/aw\/d)\/[a-z0-9]{10}(?:\/|$)/i.test(url.pathname)
  ) {
    return;
  }

  const page = load(html);
  const image = page("#landingImage, #imgBlkFront, #ebooksImgBlkFront").first();
  const imageUrl = [image.attr("src"), image.attr("data-old-hires")]
    .map((source) => webUrl(source, url.href))
    .find((source) => source?.pathname.startsWith("/images/I/"))?.href;

  return { title: page("#productTitle").text().trim(), imageUrl };
}

async function fetchPreview(url: URL): Promise<LinkPreview> {
  const book = bookList.find(({ amazonUrl }) => amazonUrl === url.href);
  if (book) {
    return {
      url: url.href,
      title: book.name,
      imageUrl: book.imageUrl,
      containImage: true,
    };
  }

  const fallback = {
    url: url.href,
    title: url.href.replace(/^https?:\/\//, ""),
  };
  try {
    const { error, html, result, response } = await ogs({
      url: url.href,
      timeout: 4,
    });
    if (error) return fallback;
    const responseUrl =
      "url" in response && typeof response.url === "string"
        ? response.url
        : url.href;
    const pageUrl = webUrl(responseUrl) ?? url;
    const product = amazonProductPreview(html, pageUrl);
    return {
      url: url.href,
      title:
        product?.title ||
        result.ogTitle?.trim() ||
        result.twitterTitle?.trim() ||
        fallback.title,
      description:
        result.ogDescription?.trim() || result.twitterDescription?.trim(),
      imageUrl: product
        ? product.imageUrl
        : webUrl(
            result.ogImage?.[0]?.url ?? result.twitterImage?.[0]?.url,
            pageUrl.href,
          )?.href,
      containImage: Boolean(product),
    };
  } catch {
    return fallback;
  }
}

function renderCard(
  url: URL,
  { title, description, imageUrl, containImage }: LinkPreview,
) {
  const body = [
    element(
      "span",
      { className: "line-clamp-2 text-sm font-semibold sm:text-base" },
      [{ type: "text", value: title }],
    ),
  ];
  if (description) {
    body.push(
      element(
        "span",
        {
          className:
            "mt-1 line-clamp-2 text-sm text-base-content/70 max-sm:hidden",
        },
        [{ type: "text", value: description }],
      ),
    );
  }
  body.push(
    element(
      "span",
      { className: "mt-2 block truncate text-xs text-base-content/60" },
      [{ type: "text", value: url.hostname.replace(/^www\./, "") }],
    ),
  );

  const children = [
    element(
      "span",
      { className: "min-w-0 flex-1 self-center p-4 [overflow-wrap:anywhere]" },
      body,
    ),
  ];
  if (imageUrl) {
    children.push(
      element(
        "span",
        { className: "relative w-24 shrink-0 bg-base-200 sm:w-36" },
        [
          element("img", {
            src: imageUrl,
            alt: "",
            loading: "lazy",
            decoding: "async",
            referrerPolicy: "no-referrer",
            className: containImage
              ? "absolute inset-0 size-full object-contain p-1.5"
              : "absolute inset-0 size-full object-cover",
          }),
        ],
      ),
    );
  }
  return element(
    "a",
    {
      href: url.href,
      className:
        "not-prose my-6 flex min-h-24 overflow-hidden rounded-box border border-base-300 bg-base-100 text-base-content no-underline transition-colors hover:bg-base-200 sm:min-h-28",
    },
    children,
  );
}

export function blogLinkCards() {
  const previews = new Map<string, Promise<LinkPreview>>();

  return ({ fileURL }: PluginFactoryContext) => {
    if (!fileURL?.pathname.includes("/src/content/blog/")) return;

    return defineHastPlugin({
      name: "blog-link-cards",
      element: {
        filter: ["p"],
        async visit(paragraph, ctx) {
          if (paragraph.children.length !== 1) return;

          const parent = ctx.parent(paragraph);
          if (
            parent.type !== "root" &&
            (parent.type !== "element" || parent.tagName !== "li")
          )
            return;
          const [link] = paragraph.children;
          if (
            link.type !== "element" ||
            link.tagName !== "a" ||
            link.children.length !== 1
          )
            return;
          const [label] = link.children;
          if (label.type !== "text" || typeof link.properties.href !== "string")
            return;
          const url = webUrl(link.properties.href);
          if (
            !url ||
            URL.parse(label.value)?.href !== url.href ||
            /\.(pdf|mp4)$/i.test(url.pathname)
          )
            return;

          const request = previews.get(url.href) ?? fetchPreview(url);
          previews.set(url.href, request);
          return renderCard(url, await request);
        },
      },
    });
  };
}
