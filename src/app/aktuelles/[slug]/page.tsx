import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublishedNews, getPublishedNewsBySlug } from "@/data/news";
import { getRelatedNews, newsHref, toNewsCard } from "@/data/news-types";
import { getServiceBySlug, type Service } from "@/data/services";
import { getProjectBySlug, type Project } from "@/data/projects";
import { NewsArticleView } from "@/components/news/NewsArticleView";
import { canonicalUrl } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = true;

export async function generateStaticParams() {
  const posts = await getPublishedNews();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublishedNewsBySlug(slug);
  if (!article) return {};

  const canonical = canonicalUrl(newsHref(article.slug));
  const titleText = article.seoTitle || article.title;
  const description = article.seoDescription || article.excerpt;
  const image = article.ogImage ?? article.cover;
  const socialTitle = article.seoTitleAbsolute
    ? titleText
    : `${titleText} | ${siteConfig.name}`;

  return {
    title: article.seoTitleAbsolute ? { absolute: titleText } : titleText,
    description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      title: socialTitle,
      description,
      publishedTime: article.publishedAt,
      ...(article.updatedAt ? { modifiedTime: article.updatedAt } : {}),
      images: [{ url: image.src, alt: image.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image.src],
    },
  };
}

export default async function NewsArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = await getPublishedNewsBySlug(slug);
  if (!article) notFound();

  const published = await getPublishedNews();
  const related = getRelatedNews(article, published).map(toNewsCard);
  const services = article.relatedServices
    .map((serviceSlug) => getServiceBySlug(serviceSlug))
    .filter((service): service is Service => Boolean(service));
  const projects = article.relatedProjects
    .map((projectSlug) => getProjectBySlug(projectSlug))
    .filter((project): project is Project => Boolean(project));

  return (
    <NewsArticleView
      article={article}
      related={related}
      services={services}
      projects={projects}
    />
  );
}
