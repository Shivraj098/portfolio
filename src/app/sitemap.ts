import type { MetadataRoute } from "next";
import { flagships } from "@/content/projects";
import { getArticles } from "@/lib/notebook";
import { siteUrl } from "@/lib/url";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/about",
    "/resume",
    "/contact",
    "/notebook",
    "/engineering/resumable-conversation",
    ...flagships.map(({ slug }) => `/projects/${slug}`),
    ...getArticles().map(({ slug }) => `/notebook/${slug}`),
  ].map((route) => ({ url: `${siteUrl}${route}` }));
}
