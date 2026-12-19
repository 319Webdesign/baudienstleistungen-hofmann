/**
 * Typen und reine Helfer für News & Aktuelles.
 * Beiträge selbst stehen in `news.ts`. Diese Datei enthält keine Inhalte.
 */

export const newsIndexPath = "/aktuelles" as const;

export const newsCategories = [
  { id: "maschinenpark", label: "Maschinenpark" },
  { id: "fuhrpark", label: "Fuhrpark" },
  { id: "neue-leistungen", label: "Neue Leistungen" },
  { id: "baustellen-projekte", label: "Baustellen & Projekte" },
  { id: "unternehmen", label: "Unternehmen" },
  {
    id: "baustellenalltag",
    label: "Baustellenalltag",
    description:
      "Persönliche Einblicke, besondere Momente und humorvolle Geschichten aus unserem täglichen Baustellenalltag.",
  },
] as const;

export type NewsCategoryId = (typeof newsCategories)[number]["id"];

export type NewsStatus = "draft" | "published";

/** Fachbeiträge nutzen das Standardlayout. Persönliche Geschichten die Variante `story`. */
export type NewsLayoutVariant = "story";

export type NewsImage = {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
  /** Fokus, wenn das Bild beschnitten wird. `bottom` hält Ladefläche und Werkzeug im Bild. */
  focus?: "center" | "bottom";
};

export type NewsMediaItem =
  | ({ type: "image" } & NewsImage)
  | {
      type: "video";
      src: string;
      alt: string;
      caption?: string;
      poster?: string;
    };

export type NewsSpecRow = {
  label: string;
  value: string;
};

export type NewsStat = {
  value: string;
  label: string;
};

export type NewsAudienceIcon = "home" | "hardhat" | "building";

export type NewsAudience = {
  label: string;
  icon?: NewsAudienceIcon;
};

export type NewsContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; level?: 2 | 3; text: string; eyebrow?: string }
  | {
      type: "section";
      eyebrow?: string;
      title: string;
      /** Mehrere Absätze mit einer Leerzeile trennen. */
      text: string;
      items?: string[];
      /** Absätze nach der Liste, ebenfalls mit Leerzeile trennbar. */
      closing?: string;
    }
  | ({ type: "image" } & NewsImage)
  | ({
      type: "imageText";
      eyebrow?: string;
      title?: string;
      text: string;
      imagePosition?: "left" | "right";
      features?: string[];
    } & NewsImage)
  | { type: "gallery"; items: NewsMediaItem[] }
  | {
      type: "video";
      src: string;
      alt: string;
      caption?: string;
      poster?: string;
      width?: number;
      height?: number;
    }
  | {
      type: "mediaPair";
      image: NewsImage;
      video: {
        src: string;
        alt: string;
        caption?: string;
        poster?: string;
        width?: number;
        height?: number;
      };
    }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "specs"; title?: string; rows: NewsSpecRow[] }
  | { type: "highlight"; title?: string; text: string }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "stats"; items: NewsStat[] }
  | { type: "links"; title?: string; items: Array<{ href: string; label: string }> }
  | {
      type: "cta";
      eyebrow?: string;
      title: string;
      text?: string;
      primaryLabel: string;
      primaryHref: string;
      secondaryLabel?: string;
      secondaryHref?: string;
    }
  | {
      type: "serviceBand";
      eyebrow?: string;
      title: string;
      text: string;
      audiences?: NewsAudience[];
      highlight?: string;
      primaryLabel: string;
      primaryHref: string;
      secondaryLabel?: string;
      secondaryHref?: string;
      slogan?: string;
    };

export type NewsArticle = {
  id: string;
  slug: string;
  title: string;
  /** Kurztext für Karten, Startseite und Meta-Description, falls kein SEO-Text gesetzt ist. */
  excerpt: string;
  /** Einleitung in der Beitragseröffnung. Nicht zusätzlich unter der H1 wiederholen. */
  lead: string;
  category: NewsCategoryId;
  /** ISO-Datum `YYYY-MM-DD`, ohne Uhrzeit. */
  publishedAt: string;
  updatedAt?: string;
  status: NewsStatus;
  featured?: boolean;
  /**
   * `story`: kompakte redaktionelle Geschichte ohne Kennzahlen und Verkaufsflächen.
   * Ohne Angabe bleibt das fachliche Beitrags-Layout.
   */
  layoutVariant?: NewsLayoutVariant;
  /** Optionale Zeile unter der H1, vor allem für persönliche Beiträge. */
  subtitle?: string;
  /** Schlusstext unter einer Story, zum Beispiel der Unternehmensslogan. */
  slogan?: string;
  /** Nur setzen, wenn eine konkrete Person genannt werden soll. */
  author?: string;
  cover: NewsImage;
  /**
   * Redaktionelle Eröffnung neben dem Titelbild.
   * Alle Felder sind optional. Ohne Kennzahl oder Kurzbeschreibung bleibt das Layout vollständig.
   */
  opening?: {
    headline?: string;
    /** Ersetzt `lead` in der Eröffnung, wenn ein eigener Text nötig ist. */
    intro?: string;
    stat?: { value: string; text: string };
    summary?: string;
  };
  blocks: NewsContentBlock[];
  /** Slugs aus `src/data/services.ts`, z. B. `mobiler-kranservice`. */
  relatedServices: string[];
  /** Slugs aus `src/data/projects.ts`. */
  relatedProjects: string[];
  /**
   * Erscheint im Title-Template „… | Baudienstleistungen Hofmann“.
   * Mit `seoTitleAbsolute` wird der Titel unverändert ausgegeben.
   */
  seoTitle?: string;
  seoTitleAbsolute?: boolean;
  seoDescription?: string;
  ogImage?: NewsImage;
  /** Ersetzt den allgemeinen Abschluss, wenn ein Beitrag einen eigenen CTA braucht. */
  closing?: {
    eyebrow: string;
    title: string;
    text: string;
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel?: string;
    secondaryHref?: string;
    slogan?: string;
  };
};

export type NewsCardModel = {
  id: string;
  slug: string;
  href: string;
  title: string;
  excerpt: string;
  category: NewsCategoryId;
  categoryLabel: string;
  publishedAt: string;
  publishedAtLabel: string;
  cover: NewsImage;
};

const MONTHS = [
  "Januar",
  "Februar",
  "März",
  "April",
  "Mai",
  "Juni",
  "Juli",
  "August",
  "September",
  "Oktober",
  "November",
  "Dezember",
] as const;

export function newsHref(slug: string): string {
  return `${newsIndexPath}/${slug}`;
}

export function getCategoryLabel(category: string): string {
  return newsCategories.find((entry) => entry.id === category)?.label ?? category;
}

export function formatNewsDate(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return isoDate;
  const month = MONTHS[Number(match[2]) - 1];
  if (!month) return isoDate;
  return `${Number(match[3])}. ${month} ${match[1]}`;
}

export function toNewsCard(article: NewsArticle): NewsCardModel {
  return {
    id: article.id,
    slug: article.slug,
    href: newsHref(article.slug),
    title: article.title,
    excerpt: article.excerpt,
    category: article.category,
    categoryLabel: getCategoryLabel(article.category),
    publishedAt: article.publishedAt,
    publishedAtLabel: formatNewsDate(article.publishedAt),
    cover: article.cover,
  };
}

export function getRelatedNews(
  current: NewsArticle,
  posts: NewsArticle[],
  limit = 3,
): NewsArticle[] {
  const others = posts.filter((post) => post.id !== current.id);
  const sameCategory = others.filter((post) => post.category === current.category);
  const used = new Set(sameCategory.map((post) => post.id));
  const sameService = others.filter(
    (post) =>
      !used.has(post.id) &&
      post.relatedServices.some((slug) => current.relatedServices.includes(slug)),
  );
  for (const post of sameService) used.add(post.id);
  const rest = others.filter((post) => !used.has(post.id));
  return [...sameCategory, ...sameService, ...rest].slice(0, limit);
}
