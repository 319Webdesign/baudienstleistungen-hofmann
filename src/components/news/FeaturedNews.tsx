import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { NewsCardModel } from "@/data/news-types";
import { FadeIn } from "@/components/ui/FadeIn";

type FeaturedNewsProps = {
  post: NewsCardModel;
  titleAs?: "h2" | "h3";
  priority?: boolean;
};

export function FeaturedNews({
  post,
  titleAs = "h2",
  priority = false,
}: FeaturedNewsProps) {
  const Title = titleAs;
  const portrait = Boolean(
    post.cover.width && post.cover.height && post.cover.height > post.cover.width,
  );

  return (
    <FadeIn as="article">
      <Link
        href={post.href}
        className={`group grid overflow-hidden rounded-xl bg-white shadow-[0_8px_30px_rgba(28,31,33,0.06)] transition-shadow duration-500 hover:shadow-[0_16px_40px_rgba(28,31,33,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 ${
          portrait ? "md:grid-cols-[17rem_1fr] lg:grid-cols-[20rem_1fr]" : "lg:grid-cols-[1.2fr_0.8fr]"
        }`}
      >
        <div className="flex items-center justify-center bg-surface p-4 sm:p-6">
          {post.cover.width && post.cover.height ? (
            <Image
              src={post.cover.src}
              alt={post.cover.alt}
              width={post.cover.width}
              height={post.cover.height}
              priority={priority}
              sizes={portrait ? "(max-width: 768px) 70vw, 20rem" : "(max-width: 1024px) 100vw, 58vw"}
              className={
                portrait
                  ? "h-auto max-h-80 w-auto max-w-full md:max-h-[26rem]"
                  : "h-auto w-full"
              }
            />
          ) : (
            <div className="relative aspect-[3/2] w-full lg:min-h-[26rem]">
              <Image
                src={post.cover.src}
                alt={post.cover.alt}
                fill
                priority={priority}
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
          )}
        </div>
        <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            <span className="text-orange">{post.categoryLabel}</span>
            <span aria-hidden>·</span>
            <time dateTime={post.publishedAt}>{post.publishedAtLabel}</time>
          </p>
          <Title className="mt-4 text-3xl font-bold leading-tight text-anthracite sm:text-4xl">
            {post.title}
          </Title>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            {post.excerpt}
          </p>
          <span className="mt-8 inline-flex w-fit items-center gap-2 rounded-md bg-orange px-5 py-3 text-sm font-semibold text-white transition-colors group-hover:bg-orange-light sm:text-base">
            Beitrag lesen
            <ArrowRight className="h-4 w-4" aria-hidden />
          </span>
        </div>
      </Link>
    </FadeIn>
  );
}
