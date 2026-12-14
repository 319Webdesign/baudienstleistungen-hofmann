import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getLatestPublishedNewsByCategory } from "@/data/news";
import { newsHref, newsIndexPath } from "@/data/news-types";
import { Button } from "@/components/ui/Button";

const categoryHref = `${newsIndexPath}?kategorie=baustellenalltag`;

export async function BaustellenalltagSection() {
  const latest = await getLatestPublishedNewsByCategory("baustellenalltag");

  return (
    <section className="bg-surface py-16 sm:py-20 lg:py-24" aria-labelledby="menschliche-seite">
      <div
        className={`mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:gap-16 lg:px-8 ${
          latest ? "lg:grid-cols-[minmax(0,0.45fr)_minmax(0,0.55fr)]" : ""
        }`}
      >
        {latest ? (
          <figure>
            <Image
              src={latest.cover.src}
              alt={latest.cover.alt}
              width={latest.cover.width ?? 1200}
              height={latest.cover.height ?? 1600}
              sizes="(max-width: 1024px) 100vw, 45vw"
              className={`h-auto w-full ${latest.cover.focus === "bottom" ? "object-bottom" : ""}`}
            />
          </figure>
        ) : null}

        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
            Die menschliche Seite von Hofmann
          </p>
          <h2
            id="menschliche-seite"
            className="mt-2 text-3xl font-bold leading-tight text-primary sm:text-4xl"
          >
            Ernst bei der Arbeit. Humor im Alltag.
          </h2>
          <span className="mt-4 block h-0.5 w-10 bg-orange" aria-hidden />
          <div className="mt-5 space-y-4 text-base leading-relaxed text-ink sm:text-lg">
            <p>
              Handwerkliche Qualität, Zuverlässigkeit und Leidenschaft für den Bau stehen bei uns an erster Stelle.
              Doch bei aller Professionalität darf auch der Spaß an der Arbeit nicht zu kurz kommen.
            </p>
            <p>
              Ob besondere Situationen auf der Baustelle, kleine Herausforderungen im Arbeitsalltag oder einfach ein
              Moment zum Schmunzeln – hinter jedem Bauvorhaben stecken Menschen und Geschichten.
            </p>
            <p>Genau diese persönlichen Einblicke möchten wir hier mit Ihnen teilen.</p>
          </div>

          {latest ? (
            <div className="mt-8 border-t border-primary/15 pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">Neuester Einblick</p>
              <h3 className="mt-2 text-xl font-bold leading-snug text-primary">{latest.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">{latest.excerpt}</p>
              <Link
                href={newsHref(latest.slug)}
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-orange"
              >
                Geschichte lesen
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          ) : null}

          <div className="mt-8">
            <Button href={categoryHref} variant="outline">
              Einblicke in unseren Baustellenalltag
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
