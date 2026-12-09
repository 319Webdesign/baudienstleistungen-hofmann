import type { NewsCardModel } from "@/data/news-types";
import { cn } from "@/lib/utils";
import { FeaturedNews } from "@/components/news/FeaturedNews";
import { NewsCard } from "@/components/news/NewsCard";

type NewsTeaserGridProps = {
  posts: NewsCardModel[];
  featuredTitleAs?: "h2" | "h3";
};

export function NewsTeaserGrid({
  posts,
  featuredTitleAs = "h3",
}: NewsTeaserGridProps) {
  if (posts.length === 0) return null;

  if (posts.length === 1) {
    return <FeaturedNews post={posts[0]} titleAs={featuredTitleAs} />;
  }

  return (
    <div
      className={cn(
        "grid gap-6",
        posts.length === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3",
      )}
    >
      {posts.map((post, index) => (
        <NewsCard key={post.id} post={post} index={index} />
      ))}
    </div>
  );
}
