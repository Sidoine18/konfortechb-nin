import { SITE } from "./site";
export function pageMetadata(input: {
  title: string;
  description: string;
  path: string;
  image?: string | undefined;
  type?: "website" | "article";
  publishedTime?: string;
  noIndex?: boolean;
}) {
  const title = input.title.includes(SITE.name) ? input.title : `${input.title} | ${SITE.name}`;
  const url = new URL(input.path, SITE.url).href;
  const image = input.image?.startsWith("https://") ? input.image : undefined;
  return {
    meta: [
      { title },
      { name: "description", content: input.description },
      { property: "og:title", content: title },
      { property: "og:description", content: input.description },
      { property: "og:type", content: input.type ?? "website" },
      { property: "og:url", content: url },
      { property: "og:locale", content: SITE.locale },
      { property: "og:site_name", content: SITE.name },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: input.description },
      ...(image ? [
        { property: "og:image", content: image },
        { property: "og:image:alt", content: input.title },
        { name: "twitter:image", content: image },
        { name: "twitter:image:alt", content: input.title },
      ] : []),
      ...(input.publishedTime ? [{ property: "article:published_time", content: input.publishedTime }] : []),
      { name: "robots", content: input.noIndex ? "noindex, nofollow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
