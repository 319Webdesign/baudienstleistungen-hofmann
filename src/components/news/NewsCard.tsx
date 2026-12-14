import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { NewsCardModel } from "@/data/news-types";
import { FadeIn } from "@/components/ui/FadeIn";

type NewsCardProps = {
  post: NewsCardModel;
  index?: number;
};

export function NewsCard({ post, index = 0 }: NewsCardProps) {
  return (
    <FadeIn delay={index * 70} as="article" className="group h-full">
      <Link
        href={post.href}
        className="flex h-full flex-col overflow-hidden rounded-xl bg-white shadow-[0_8px_30px_rgba(28,31,33,0.06)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(28,31,33,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2"
      >
        <div className="relative aspect-[3/2] overflow-hidden bg-primary">
          <Image
            src={post.cover.src}
            alt={post.cover.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={`object-cover transition-transform duration-700 group-hover:scale-[1.03] ${
              post.cover.focus === "bottom" ? "object-bottom" : ""
            }`}
          />
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            <span className="text-orange">{post.categoryLabel}</span>
            <span aria-hidden>·</span>
            <time dateTime={post.publishedAt}>{post.publishedAtLabel}</time>
          </p>
          <h3 className="mt-3 text-xl font-bold leading-snug text-anthracite">
            {post.title}
          </h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted sm:text-base">
            {post.excerpt}
          </p>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors group-hover:text-orange">
            Weiterlesen
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </span>
        </div>
      </Link>
    </FadeIn>
  );
}
