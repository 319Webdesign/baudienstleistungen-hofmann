"use client";

import { useMemo, useState } from "react";
import type { NewsCardModel } from "@/data/news-types";
import { newsIndexPath } from "@/data/news-types";
import { cn } from "@/lib/utils";
import { FeaturedNews } from "@/components/news/FeaturedNews";
import { NewsCard } from "@/components/news/NewsCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

type NewsCategoryOption = {
  id: string;
  label: string;
};

type NewsOverviewProps = {
  posts: NewsCardModel[];
  featuredId?: string;
  categories: NewsCategoryOption[];
  initialCategory?: string;
};

function resolveCategory(value: string | undefined, categories: NewsCategoryOption[]) {
  if (value && categories.some((category) => category.id === value)) return value;
  return "alle";
}

export function NewsOverview({
  posts,
  featuredId,
  categories,
  initialCategory,
}: NewsOverviewProps) {
  const [active, setActive] = useState(() => resolveCategory(initialCategory, categories));

  const selectCategory = (id: string) => {
    const next = resolveCategory(id === "alle" ? undefined : id, categories);
    setActive(next);
    const url = next === "alle" ? newsIndexPath : `${newsIndexPath}?kategorie=${next}`;
    window.history.replaceState(null, "", url);
  };
  const showFilters = categories.length >= 2;

  const featured = useMemo(
    () => posts.find((post) => post.id === featuredId),
    [featuredId, posts],
  );

  const showFeatured = Boolean(
    featured && (active === "alle" || active === featured?.category),
  );

  const grid = posts.filter((post) => {
    if (showFeatured && post.id === featured?.id) return false;
    if (active !== "alle" && post.category !== active) return false;
    return true;
  });

  const activeLabel =
    active === "alle"
      ? "Alle Beiträge"
      : (categories.find((category) => category.id === active)?.label ?? "Beiträge");

  return (
    <>
      {showFeatured && featured ? (
        <section className="bg-surface py-16 sm:py-20 lg:py-24" aria-label="Hervorgehobener Beitrag">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <FeaturedNews post={featured} />
          </div>
        </section>
      ) : null}

      {posts.length > 1 ? (
        <section className="bg-white py-16 sm:py-20 lg:py-24" aria-labelledby="alle-neuigkeiten">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading id="alle-neuigkeiten" title="Alle Neuigkeiten im Überblick" />

            {showFilters ? (
              <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Neuigkeiten filtern">
                <FilterButton active={active === "alle"} onClick={() => selectCategory("alle")}>
                  Alle Beiträge
                </FilterButton>
                {categories.map((category) => (
                  <FilterButton
                    key={category.id}
                    active={active === category.id}
                    onClick={() => selectCategory(category.id)}
                  >
                    {category.label}
                  </FilterButton>
                ))}
              </div>
            ) : null}

            <p className="sr-only" aria-live="polite">
              {grid.length === 1
                ? `1 Beitrag in ${activeLabel}`
                : `${grid.length} Beiträge in ${activeLabel}`}
            </p>

            {grid.length > 0 ? (
              <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {grid.map((post, index) => (
                  <NewsCard key={post.id} post={post} index={index} />
                ))}
              </div>
            ) : (
              <p className="mt-10 text-muted">
                In dieser Kategorie ist derzeit nur der hervorgehobene Beitrag sichtbar.
              </p>
            )}
          </div>
        </section>
      ) : null}
    </>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        "rounded-md px-4 py-2 text-sm font-semibold transition-all duration-300",
        active
          ? "bg-orange text-white shadow-sm"
          : "bg-surface text-anthracite hover:bg-primary hover:text-white",
      )}
    >
      {children}
    </button>
  );
}
