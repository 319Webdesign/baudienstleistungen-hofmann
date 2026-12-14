import Image from "next/image";
import type { NewsArticle } from "@/data/news-types";

type NewsOpeningProps = {
  article: NewsArticle;
};

export function NewsOpening({ article }: NewsOpeningProps) {
  const opening = article.opening;
  const intro = opening?.intro?.trim() || article.lead.trim();
  const headline = opening?.headline?.trim();
  const stat = opening?.stat?.value.trim() ? opening.stat : undefined;
  const summary = opening?.summary?.trim();
  const hasCopy = Boolean(headline || intro || stat || summary);
  const cover = article.cover;

  return (
    <div
      className={`mx-auto grid max-w-6xl items-center gap-8 px-4 py-8 sm:px-6 sm:py-10 lg:gap-16 lg:px-8 lg:py-12 ${
        hasCopy ? "lg:grid-cols-[minmax(0,0.45fr)_minmax(0,0.55fr)]" : ""
      }`}
    >
      <figure>
        {cover.width && cover.height ? (
          <Image
            src={cover.src}
            alt={cover.alt}
            width={cover.width}
            height={cover.height}
            priority
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="h-auto w-full"
          />
        ) : (
          <div className="relative aspect-[3/2]">
            <Image
              src={cover.src}
              alt={cover.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
        )}
        {cover.caption ? (
          <figcaption className="mt-2 text-sm text-muted">{cover.caption}</figcaption>
        ) : null}
      </figure>

      {hasCopy ? (
        <div>
          {headline ? (
            <h2 className="text-2xl font-bold leading-tight text-primary sm:text-3xl">{headline}</h2>
          ) : null}
          {intro
            ? intro
                .split(/\n\n+/)
                .map((paragraph) => paragraph.trim())
                .filter(Boolean)
                .map((paragraph, index) => (
                  <p
                    key={paragraph.slice(0, 32)}
                    className={`text-lg leading-relaxed text-ink ${headline || index > 0 ? "mt-4" : ""}`}
                  >
                    {paragraph}
                  </p>
                ))
            : null}
          {stat ? (
            <>
              {headline || intro ? <hr className="my-6 border-primary/15 sm:my-7" /> : null}
              <p className="text-5xl font-bold leading-none tracking-tight text-primary sm:text-6xl">
                {stat.value}
              </p>
              {stat.text ? (
                <p className="mt-3 max-w-md text-base leading-relaxed text-muted">{stat.text}</p>
              ) : null}
            </>
          ) : null}
          {summary ? (
            <>
              {headline || intro || stat ? <hr className="my-6 border-primary/15 sm:my-7" /> : null}
              <p className="text-sm font-medium leading-relaxed tracking-wide text-ink sm:text-base">
                {summary}
              </p>
            </>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
