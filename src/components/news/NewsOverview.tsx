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
  categories: NewsCategoryOption[];
  initialCategory?: string;
};

const HIGHLIGHT_COUNT = 3;

function resolveCategory(value: string | undefined, categories: NewsCategoryOption[]) {
  if (value && categories.some((category) => category.id === value)) return value;
  return "alle";
}

export function NewsOverview({
  posts,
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

  const filtered = useMemo(
    () =>
      active === "alle"
        ? posts
        : posts.filter((post) => post.category === active),
    [active, posts],
  );

  const highlighted = filtered.slice(0, HIGHLIGHT_COUNT);
  const rest = filtered.slice(HIGHLIGHT_COUNT);

  const activeLabel =
    active === "alle"
      ? "Alle Beiträge"
      : (categories.find((category) => category.id === active)?.label ?? "Beiträge");

  return (
    <>
      <section className="bg-surface py-16 sm:py-20 lg:py-24" aria-labelledby="neueste-beitraege">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading id="neueste-beitraege" title="Neueste Beiträge" />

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
            {filtered.length === 1
              ? `1 Beitrag in ${activeLabel}`
              : `${filtered.length} Beiträge in ${activeLabel}`}
          </p>

          {highlighted.length > 0 ? (
            <div className="mt-10 grid gap-8">
              {highlighted.map((post, index) => (
                <FeaturedNews
                  key={post.id}
                  post={post}
                  titleAs={index === 0 ? "h2" : "h3"}
                  priority={index === 0}
                />
              ))}
            </div>
          ) : (
            <p className="mt-10 text-muted">In dieser Kategorie sind derzeit keine Beiträge sichtbar.</p>
          )}
        </div>
      </section>

      {rest.length > 0 ? (
        <section className="bg-white py-16 sm:py-20 lg:py-24" aria-labelledby="weitere-neuigkeiten">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading id="weitere-neuigkeiten" title="Weitere Neuigkeiten" />
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((post, index) => (
                <NewsCard key={post.id} post={post} index={index} />
              ))}
            </div>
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
