import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ChevronRight } from "lucide-react";
import type { NewsArticle, NewsCardModel, NewsContentBlock } from "@/data/news-types";
import { formatNewsDate, getCategoryLabel, newsIndexPath } from "@/data/news-types";
import { JsonLd } from "@/components/seo/JsonLd";
import { NewsTeaserGrid } from "@/components/news/NewsTeaserGrid";
import { buildArticleJsonLd, buildBreadcrumbJsonLd, canonicalUrl } from "@/lib/seo";

type NewsStoryViewProps = {
  article: NewsArticle;
  related: NewsCardModel[];
};

function StoryBlock({ block }: { block: NewsContentBlock }) {
  if (block.type === "paragraph") {
    return <p className="text-base leading-relaxed text-ink sm:text-lg">{block.text}</p>;
  }

  if (block.type === "quote") {
    return (
      <blockquote className="border-l-4 border-orange py-1 pl-5">
        <p className="text-xl font-medium leading-snug text-primary sm:text-2xl">„{block.text}“</p>
        {block.attribution ? (
          <footer className="mt-2 text-sm text-muted">{block.attribution}</footer>
        ) : null}
      </blockquote>
    );
  }

  if (block.type === "heading") {
    const level = block.level === 3 ? 3 : 2;
    if (level === 3) {
      return <h3 className="pt-2 text-xl font-bold text-primary">{block.text}</h3>;
    }
    return <h2 className="pt-2 text-2xl font-bold leading-tight text-primary">{block.text}</h2>;
  }

  return null;
}

export function NewsStoryView({ article, related }: NewsStoryViewProps) {
  const canonical = canonicalUrl(`/aktuelles/${article.slug}`);
  const image = article.ogImage ?? article.cover;
  const breadcrumbs = [
    { name: "Startseite", href: "/" },
    { name: "Aktuelles", href: newsIndexPath },
    { name: article.title, href: `/aktuelles/${article.slug}` },
  ];
  const cover = article.cover;

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd
        data={buildArticleJsonLd({
          title: article.title,
          description: article.seoDescription || article.excerpt,
          url: canonical,
          image: image.src,
          publishedAt: article.publishedAt,
          updatedAt: article.updatedAt,
          author: article.author,
          section: getCategoryLabel(article.category),
        })}
      />

      <article>
        <header className="bg-white">
          <div className="mx-auto max-w-6xl px-4 pb-2 pt-10 sm:px-6 sm:pt-14 lg:px-8">
            <nav aria-label="Brotkrumen">
              <ol className="flex flex-wrap items-center gap-1 text-sm text-muted">
                {breadcrumbs.map((crumb, index) => {
                  const isCurrent = index === breadcrumbs.length - 1;
                  return (
                    <li key={crumb.href} className="flex min-w-0 items-center gap-1">
                      {index > 0 ? <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden /> : null}
                      {isCurrent ? (
                        <span className="break-words text-anthracite">{crumb.name}</span>
                      ) : (
                        <Link href={crumb.href} className="shrink-0 hover:text-orange">
                          {crumb.name}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ol>
            </nav>

            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-orange">
              {getCategoryLabel(article.category)}
            </p>
            <h1 className="mt-3 max-w-4xl text-balance text-3xl font-bold leading-tight text-anthracite sm:text-4xl lg:text-5xl">
              {article.title}
            </h1>
            {article.subtitle ? (
              <p className="mt-3 max-w-3xl text-lg leading-relaxed text-muted">{article.subtitle}</p>
            ) : null}
            <p className="mt-3 text-sm text-muted">
              <time dateTime={article.publishedAt}>{formatNewsDate(article.publishedAt)}</time>
            </p>
            <hr className="mt-6 border-primary/15" />
          </div>
        </header>

        <div className="bg-white">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-8 sm:px-6 sm:py-10 lg:grid-cols-[minmax(0,0.45fr)_minmax(0,0.55fr)] lg:gap-16 lg:px-8 lg:py-12">
            <figure>
              <Image
                src={cover.src}
                alt={cover.alt}
                width={cover.width ?? 1200}
                height={cover.height ?? 1600}
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className={`h-auto w-full ${cover.focus === "bottom" ? "object-bottom" : ""}`}
              />
              {cover.caption ? (
                <figcaption className="mt-3 text-sm leading-relaxed text-muted">{cover.caption}</figcaption>
              ) : null}
            </figure>

            <div className="max-w-xl space-y-4">
              {article.blocks.map((block, index) => (
                <StoryBlock key={index} block={block} />
              ))}
              {article.slogan ? (
                <p className="pt-4 text-sm font-semibold tracking-wide text-primary">{article.slogan}</p>
              ) : null}
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 ? (
        <section className="bg-surface py-16 sm:py-20" aria-labelledby="weitere-neuigkeiten">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 id="weitere-neuigkeiten" className="text-2xl font-bold text-anthracite sm:text-3xl">
              Weitere Neuigkeiten
            </h2>
            <div className="mt-10">
              <NewsTeaserGrid posts={related} />
            </div>
          </div>
        </section>
      ) : null}

      <div className="bg-white px-4 py-6 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Link
            href={newsIndexPath}
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-orange"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Zurück zu allen Neuigkeiten
          </Link>
        </div>
      </div>
    </>
  );
}
