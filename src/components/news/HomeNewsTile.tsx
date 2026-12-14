import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { NewsCardModel } from "@/data/news-types";
import { newsIndexPath } from "@/data/news-types";
import { FadeIn } from "@/components/ui/FadeIn";

type HomeNewsTileProps = {
  post: NewsCardModel;
  index?: number;
};

export function HomeNewsTile({ post, index = 0 }: HomeNewsTileProps) {
  return (
    <FadeIn delay={index * 80} className="h-full">
      <Link
        href={newsIndexPath}
        className="group relative block h-full min-h-[420px] overflow-hidden rounded-[1.25rem] bg-primary shadow-[0_12px_40px_rgba(28,61,90,0.12)] ring-2 ring-orange transition-shadow duration-500 hover:shadow-[0_20px_50px_rgba(217,45,32,0.22)] sm:min-h-[460px] lg:min-h-[480px]"
        aria-label={`News & Aktuelles: ${post.title}`}
      >
        <Image
          src={post.cover.src}
          alt={post.cover.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={`object-cover ${post.cover.focus === "bottom" ? "object-bottom" : "object-center"}`}
        />
        <div className="absolute inset-x-0 top-0 h-1.5 bg-orange" aria-hidden />
        <div
          className="absolute inset-0 bg-gradient-to-t from-primary via-primary/55 to-primary/15"
          aria-hidden
        />

        <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 px-5 pt-5 sm:px-6 sm:pt-6">
          <span className="rounded-full bg-orange px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
            News & Aktuelles
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
          {post.publishedAt ? (
            <time
              dateTime={post.publishedAt}
              className="text-xs font-semibold uppercase tracking-[0.14em] text-orange-light"
            >
              {post.publishedAtLabel}
            </time>
          ) : null}
          <h3 className="mt-2 line-clamp-4 text-lg font-bold leading-snug text-white">
            {post.title}
          </h3>
          <span className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-orange px-4 py-2 text-sm font-semibold text-white">
            Aktuelles entdecken
            <ArrowRight className="h-4 w-4" aria-hidden />
          </span>
        </div>
      </Link>
    </FadeIn>
  );
}
