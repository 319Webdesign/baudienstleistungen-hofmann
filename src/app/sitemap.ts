import type { MetadataRoute } from "next";
import { canonicalUrl } from "@/lib/seo";
import { services } from "@/data/services";
import { craneServiceSlug } from "@/data/craneService";
import { projects } from "@/data/projects";
import { getPublishedNews } from "@/data/news";
import { newsHref, newsIndexPath } from "@/data/news-types";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPublishedNews();
  const staticRoutes = [
    "/",
    "/leistungen",
    "/projekte",
    "/ueber-mich",
    "/kontakt",
  ];

  return [
    ...staticRoutes.map((path) => ({
      url: canonicalUrl(path),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.7,
    })),
    ...services.map((service) => ({
      url: canonicalUrl(service.href),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: service.slug === craneServiceSlug ? 0.9 : 0.8,
    })),
    ...projects.map((project) => ({
      url: canonicalUrl(project.href),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...(posts.length > 0
      ? [
          {
            url: canonicalUrl(newsIndexPath),
            lastModified: new Date(posts[0].updatedAt ?? posts[0].publishedAt),
            changeFrequency: "weekly" as const,
            priority: 0.7,
          },
          ...posts.map((post) => ({
            url: canonicalUrl(newsHref(post.slug)),
            lastModified: new Date(post.updatedAt ?? post.publishedAt),
            changeFrequency: "monthly" as const,
            priority: 0.6,
          })),
        ]
      : []),
  ];
}
