import Link from "next/link";
import { ArrowLeft, ChevronRight } from "lucide-react";
import type { NewsArticle, NewsCardModel } from "@/data/news-types";
import { formatNewsDate, getCategoryLabel, newsIndexPath } from "@/data/news-types";
import type { Service } from "@/data/services";
import type { Project } from "@/data/projects";
import { CTASection } from "@/components/sections/CTASection";
import { JsonLd } from "@/components/seo/JsonLd";
import { NewsBody } from "@/components/news/NewsBody";
import { NewsOpening } from "@/components/news/NewsOpening";
import { NewsStoryView } from "@/components/news/NewsStoryView";
import { NewsTeaserGrid } from "@/components/news/NewsTeaserGrid";
import { RelatedServices } from "@/components/news/RelatedServices";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { buildArticleJsonLd, buildBreadcrumbJsonLd, canonicalUrl } from "@/lib/seo";

type NewsArticleViewProps = {
  article: NewsArticle;
  related: NewsCardModel[];
  services: Service[];
  projects: Project[];
};

export function NewsArticleView({
  article,
  related,
  services,
  projects,
}: NewsArticleViewProps) {
  const canonical = canonicalUrl(`/aktuelles/${article.slug}`);
  const image = article.ogImage ?? article.cover;
  const breadcrumbs = [
    { name: "Startseite", href: "/" },
    { name: "Aktuelles", href: newsIndexPath },
    { name: article.title, href: `/aktuelles/${article.slug}` },
  ];
  const showUpdated = Boolean(article.updatedAt && article.updatedAt !== article.publishedAt);
  const hasServiceBand = article.blocks.some((block) => block.type === "serviceBand");
  const hasServiceLinks = article.blocks.some((block) => block.type === "links");

  if (article.layoutVariant === "story") {
    return <NewsStoryView article={article} related={related} />;
  }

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
            <h1 className="mt-2 max-w-4xl text-balance break-words text-3xl font-bold leading-tight text-anthracite sm:text-4xl">
              {article.title}
            </h1>
            <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
              <time dateTime={article.publishedAt}>
                {formatNewsDate(article.publishedAt)}
              </time>
              {showUpdated && article.updatedAt ? (
                <time dateTime={article.updatedAt}>
                  Aktualisiert am {formatNewsDate(article.updatedAt)}
                </time>
              ) : null}
            </p>
            <hr className="mt-6 border-primary/15" />
          </div>
        </header>

        <NewsOpening article={article} />

        <div>
          <NewsBody blocks={article.blocks} />
          {hasServiceLinks ? null : <RelatedServices services={services} />}
          {projects.length > 0 ? (
            <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8" aria-labelledby="zugehoerige-projekte">
              <h2 id="zugehoerige-projekte" className="text-2xl font-bold text-anthracite sm:text-3xl">
                Zugehörige Projekte
              </h2>
              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {projects.map((project, index) => (
                  <ProjectCard key={project.id} project={project} index={index} />
                ))}
              </div>
            </section>
          ) : null}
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

      {hasServiceBand ? null : (
      <CTASection
        eyebrow={article.closing?.eyebrow ?? "Nächster Schritt"}
        title={article.closing?.title ?? "Sie planen ein Bauvorhaben?"}
        description={
          article.closing?.text ??
          "Ob Bauarbeiten, Garten- und Landschaftsbau, mobiler Kranservice oder individuelle Baudienstleistungen – wir unterstützen Sie gerne bei Ihrem nächsten Projekt."
        }
        primaryHref={article.closing?.primaryHref ?? "/kontakt"}
        primaryLabel={article.closing?.primaryLabel ?? "Jetzt Kontakt aufnehmen"}
        secondaryHref={article.closing?.secondaryHref ?? "/leistungen"}
        secondaryLabel={article.closing?.secondaryLabel ?? "Unsere Leistungen entdecken"}
        footnote={article.closing?.slogan}
      />
      )}
    </>
  );
}
