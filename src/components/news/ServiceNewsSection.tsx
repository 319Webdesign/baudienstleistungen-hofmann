import { getPublishedNewsForService } from "@/data/news";
import { newsIndexPath, toNewsCard } from "@/data/news-types";
import { NewsTeaserGrid } from "@/components/news/NewsTeaserGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";

type ServiceNewsSectionProps = {
  serviceSlug: string;
};

export async function ServiceNewsSection({ serviceSlug }: ServiceNewsSectionProps) {
  const posts = (await getPublishedNewsForService(serviceSlug)).slice(0, 3).map(toNewsCard);
  if (posts.length === 0) return null;

  return (
    <section className="bg-surface py-16 sm:py-20 lg:py-24" aria-labelledby={`aktuelles-${serviceSlug}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            id={`aktuelles-${serviceSlug}`}
            eyebrow="Aktuelles"
            title="Neuigkeiten zu dieser Leistung"
            description="Berichte aus diesem Leistungsbereich – die Leistungsseite selbst bleibt die Übersicht für Anfragen."
          />
        </FadeIn>
        <div className="mt-12">
          <NewsTeaserGrid posts={posts} />
        </div>
        <FadeIn className="mt-10">
          <Button href={newsIndexPath} variant="outline">
            Alle Neuigkeiten entdecken
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}
