import { getPublishedNews } from "@/data/news";
import { newsIndexPath, toNewsCard } from "@/data/news-types";
import { NewsTeaserGrid } from "@/components/news/NewsTeaserGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";

export async function HomeNewsSection() {
  const posts = (await getPublishedNews()).slice(0, 3).map(toNewsCard);
  if (posts.length === 0) return null;

  return (
    <section className="bg-surface py-16 sm:py-20 lg:py-24" id="aktuelles" aria-labelledby="aktuelles-start">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            id="aktuelles-start"
            eyebrow="Immer auf dem neuesten Stand"
            title="Aktuelles bei Hofmann"
            description="Erfahren Sie mehr über neue Maschinen, Fahrzeuge, aktuelle Projekte und die kontinuierliche Weiterentwicklung unseres Leistungsangebots."
          />
        </FadeIn>
        <div className="mt-12">
          <NewsTeaserGrid posts={posts} />
        </div>
        <FadeIn className="mt-10 text-center">
          <Button href={newsIndexPath} variant="secondary" size="lg">
            Alle Neuigkeiten entdecken
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}
