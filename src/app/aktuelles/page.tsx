import type { Metadata } from "next";
import { images } from "@/data/images";
import { getPublishedNews } from "@/data/news";
import {
  newsCategories,
  newsIndexPath,
  selectFeaturedNews,
  toNewsCard,
} from "@/data/news-types";
import { PageHero } from "@/components/ui/PageHero";
import { NewsOverview } from "@/components/news/NewsOverview";
import { CTASection } from "@/components/sections/CTASection";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd, canonicalUrl } from "@/lib/seo";

type AktuellesPageProps = {
  searchParams: Promise<{ kategorie?: string | string[] }>;
};

const description =
  "Entdecken Sie aktuelle Entwicklungen bei Baudienstleistungen Hofmann. Von neuen Maschinen und Fahrzeugen über die Erweiterung unseres Leistungsangebots bis hin zu interessanten Baustellen und Einblicken in unsere tägliche Arbeit.";

export async function generateMetadata(): Promise<Metadata> {
  const posts = await getPublishedNews();
  const featured = selectFeaturedNews(posts);
  const image = featured?.cover ?? images.hero;

  return {
    title: "News & Aktuelles",
    description,
    alternates: {
      canonical: canonicalUrl(newsIndexPath),
    },
    openGraph: {
      url: canonicalUrl(newsIndexPath),
      title: "News & Aktuelles",
      description,
      images: [{ url: image.src, alt: image.alt }],
    },
    robots:
      posts.length > 0
        ? { index: true, follow: true }
        : { index: false, follow: true },
  };
}

export default async function AktuellesPage({ searchParams }: AktuellesPageProps) {
  const params = await searchParams;
  const requested = Array.isArray(params.kategorie) ? params.kategorie[0] : params.kategorie;
  const posts = await getPublishedNews();
  const featured = selectFeaturedNews(posts);
  const used = new Set(posts.map((post) => post.category));
  const categories = newsCategories.filter((category) => used.has(category.id));
  const initialCategory = categories.some((category) => category.id === requested)
    ? requested
    : undefined;

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Startseite", href: "/" },
          { name: "Aktuelles", href: newsIndexPath },
        ])}
      />
      <PageHero
        eyebrow="Neuigkeiten aus unserem Unternehmen"
        title="News & Aktuelles"
        description={description}
        image={images.hero}
        breadcrumbs={[
          { label: "Startseite", href: "/" },
          { label: "Aktuelles" },
        ]}
      />

      {posts.length > 0 ? (
        <NewsOverview
          posts={posts.map(toNewsCard)}
          featuredId={featured?.id}
          categories={categories.map((category) => ({
            id: category.id,
            label: category.label,
          }))}
          initialCategory={initialCategory}
        />
      ) : (
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <h2 className="text-2xl font-bold text-anthracite sm:text-3xl">
              Noch keine veröffentlichten Beiträge
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              Neue Maschinen, Fahrzeuge, Baustellen und Unternehmensmeldungen erscheinen hier, sobald ein Beitrag freigegeben ist.
            </p>
          </div>
        </section>
      )}

      <CTASection
        eyebrow="Nächster Schritt"
        title="Sie planen ein Bauvorhaben?"
        description="Ob Bauarbeiten, Garten- und Landschaftsbau, mobiler Kranservice oder individuelle Baudienstleistungen – wir unterstützen Sie gerne bei Ihrem nächsten Projekt."
        primaryHref="/kontakt"
        primaryLabel="Jetzt Kontakt aufnehmen"
        secondaryHref="/leistungen"
        secondaryLabel="Unsere Leistungen entdecken"
      />
    </>
  );
}
