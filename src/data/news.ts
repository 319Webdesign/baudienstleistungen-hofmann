import "server-only";

import { getProjectBySlug } from "@/data/projects";
import { getServiceBySlug } from "@/data/services";
import {
  getCategoryLabel,
  newsCategories,
  type NewsArticle,
  type NewsContentBlock,
  type NewsMediaItem,
} from "@/data/news-types";
import { craneInquiryHref } from "@/data/content";
import { siteConfig } from "@/lib/siteConfig";

/**
 * News & Aktuelles – einzige öffentliche Datenquelle.
 *
 * Neuen Beitrag anlegen:
 * 1. Eigene Bilder und Videos nach `public/aktuelles/<slug>/` legen.
 * 2. Ein Objekt in `newsArticles` ergänzen (Vorlage unten).
 * 3. `status: "draft"` lassen, bis Text, Bilder und Freigabe stehen.
 * 4. Zum Veröffentlichen `status` auf `"published"` setzen.
 *
 * Solange kein Beitrag veröffentlicht ist, erscheinen Navigation, Footer,
 * Startseiten-Teaser und Sitemap ohne die News-Rubrik. Entwürfe lösen
 * auf ihrer URL eine 404 aus und fehlen in allen öffentlichen Abfragen.
 *
 * Gestaltung prüfen, ohne etwas zu veröffentlichen:
 * nur im Development-Server `NEWS_PREVIEW=1` setzen (`npm run dev`).
 * Im Production-Build ist diese Vorschau abgeschaltet.
 *
 * Kategorien erweitern: Eintrag in `newsCategories` (`news-types.ts`) ergänzen.
 * Leistungen verknüpfen: Slug aus `services.ts`, z. B. `"mobiler-kranservice"`.
 * Projekte verknüpfen: Slug aus `projects.ts`.
 * Externe Video- oder Social-Embeds sind nicht vorgesehen.
 */

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const craneJobImage = {
  width: 1200,
  height: 1600,
} as const;

export const newsArticles: NewsArticle[] = [
  {
    id: "kranservice-mobilfunkbaustelle-2026",
    slug: "mobiler-kranservice-mobilfunkbaustelle",
    title: "Mobiler Kranservice – erfolgreicher Praxiseinsatz auf einer Mobilfunkbaustelle",
    excerpt:
      "Unser neuer Fassi F40 Ladekran überzeugt bereits im Baustelleneinsatz. Bei Rückbauarbeiten an einem Mobilfunkstandort wurden massive Betonfundamente mit einem Einzelgewicht von bis zu rund 1.200 kg angehoben, versetzt und verladen.",
    lead: "Unser neuer Fassi F40 Ladekran stellt seine Vielseitigkeit bereits im praktischen Baustelleneinsatz unter Beweis.",
    category: "baustellen-projekte",
    // Einpflegedatum nach Lieferung der Originalfotos. Vor dem Livegang bei Bedarf anpassen.
    publishedAt: "2026-12-09",
    status: "published",
    featured: true,
    cover: {
      src: "/aktuelles/mobiler-kranservice-mobilfunkbaustelle/fassi-f40-kranservice-mobilfunkbaustelle-01.webp",
      alt: "Fassi-Ladekran hebt ein mit Gurten gesichertes Betonfundament über die Ladefläche eines Pick-ups. Daneben steht der Anhänger von Baudienstleistungen Hofmann, im Vordergrund liegt ein weiteres Betonfundament.",
      ...craneJobImage,
    },
    seoTitle: "Mobiler Kranservice im Praxiseinsatz – BD Hofmann",
    seoTitleAbsolute: true,
    seoDescription:
      "Fassi F40 Ladekran im Baustelleneinsatz: Rückbau, Heben und Verladen von Betonfundamenten bis rund 1.200 kg. Mobiler Kranservice von BD Hofmann.",
    ogImage: {
      src: "/aktuelles/mobiler-kranservice-mobilfunkbaustelle/fassi-f40-kranservice-mobilfunkbaustelle-01.webp",
      alt: "Fassi-Ladekran hebt ein mit Gurten gesichertes Betonfundament über die Ladefläche eines Pick-ups. Daneben steht der Anhänger von Baudienstleistungen Hofmann, im Vordergrund liegt ein weiteres Betonfundament.",
      ...craneJobImage,
    },
    relatedServices: ["mobiler-kranservice", "spezialprojekte"],
    relatedProjects: [],
    opening: {
      headline: "Heben. Versetzen. Montieren.",
      stat: {
        value: "1.200 kg",
        text: "Einzelgewicht der bewegten Betonfundamente bei diesem Praxiseinsatz bis zu rund 1.200 kg.",
      },
      summary: "Kompakte Bauweise. Funkfernsteuerung. Unabhängige Energieversorgung.",
    },
    blocks: [
      {
        type: "section",
        eyebrow: "Der Praxiseinsatz",
        title: "Schwere Betonfundamente erfolgreich angehoben und verladen",
        text: "Im Rahmen von Rückbauarbeiten an einem Mobilfunkstandort wurden massive Betonfundamente mit einem Einzelgewicht von bis zu rund 1.200 kg angehoben, versetzt und verladen.",
      },
      {
        type: "imageText",
        eyebrow: "Technik im Einsatz",
        title: "Flexibler Kraneinsatz direkt auf der Baustelle",
        src: "/aktuelles/mobiler-kranservice-mobilfunkbaustelle/fassi-f40-kranservice-mobilfunkbaustelle-02.webp",
        alt: "Fassi F40 Ladekran mit ausgefahrenen Stützen hebt ein mit Gurten gesichertes Betonfundament neben dem Anhänger von Baudienstleistungen Hofmann.",
        caption: "Fassi F40 mit ausgefahrenen Stützen beim Anheben eines Betonfundaments.",
        width: craneJobImage.width,
        height: craneJobImage.height,
        imagePosition: "right",
        text: "Dank der kompakten Bauweise, der Funkfernsteuerung und der unabhängigen Energieversorgung lässt sich der Kran flexibel direkt am Einsatzort einsetzen.\n\nGerade bei Rückbauarbeiten, schweren Betonbauteilen und anspruchsvollen Platzverhältnissen erweitert der mobile Ladekran unsere bisherigen technischen Möglichkeiten erheblich.",
        features: ["Kompakte Bauweise", "Funkfernsteuerung", "Unabhängige Energieversorgung"],
      },
      {
        type: "serviceBand",
        eyebrow: "Unser mobiler Kranservice",
        title: "Nicht nur auf unseren eigenen Baustellen.",
        text: "Neben dem Einsatz auf unseren eigenen Baustellen steht unser mobiler Kranservice auch Privatkunden, Handwerksbetrieben und Bauunternehmen zur Verfügung.",
        audiences: [
          { label: "Privatkunden", icon: "home" },
          { label: "Handwerksbetriebe", icon: "hardhat" },
          { label: "Bauunternehmen", icon: "building" },
        ],
        highlight: "Unser Kranservice wird grundsätzlich inklusive Bedienpersonal angeboten.",
        primaryLabel: "Kraneinsatz anfragen",
        primaryHref: craneInquiryHref,
        secondaryLabel: "Mehr über unseren Kranservice erfahren",
        secondaryHref: "/leistungen/mobiler-kranservice",
        slogan: "BD Hofmann – Bauen. Sanieren. Gestalten.",
      },
      {
        type: "links",
        title: "Passende Dienstleistungen",
        items: [
          { href: "/leistungen/mobiler-kranservice", label: "Mobiler Kranservice" },
          { href: "/leistungen/spezialprojekte", label: "Mobilfunkfundamente und Spezialprojekte" },
        ],
      },
    ],
  },
  // {
  //   id: "fassi-f40-2026",
  //   slug: "neuer-fassi-f40-ladekran",
  //   title: "Titel des Beitrags",
  //   excerpt: "Kurztext für Karten und Suchergebnis.",
  //   lead: "Einleitung unter der Überschrift.",
  //   category: "maschinenpark",
  //   publishedAt: "2026-04-15",
  //   updatedAt: "2026-04-20",
  //   status: "draft",
  //   featured: true,
  //   author: "Thomas Hofmann",
  //   cover: {
  //     src: "/aktuelles/neuer-fassi-f40-ladekran/titel.webp",
  //     alt: "Beschreibung des Motivs",
  //   },
  //   seoTitle: "Neuer Fassi F40 Ladekran",
  //   seoDescription: "Worum es in diesem Beitrag geht.",
  //   ogImage: {
  //     src: "/aktuelles/neuer-fassi-f40-ladekran/og.webp",
  //     alt: "Beschreibung des Vorschaubilds",
  //   },
  //   relatedServices: ["mobiler-kranservice"],
  //   relatedProjects: [],
  //   blocks: [
  //     { type: "paragraph", text: "Fließtext." },
  //     { type: "heading", level: 2, text: "Zwischenüberschrift" },
  //     { type: "heading", level: 3, text: "Unterabschnitt" },
  //     {
  //       type: "image",
  //       src: "/aktuelles/neuer-fassi-f40-ladekran/detail.webp",
  //       alt: "Beschreibung",
  //       caption: "Bildunterschrift",
  //     },
  //     {
  //       type: "imageText",
  //       src: "/aktuelles/neuer-fassi-f40-ladekran/detail.webp",
  //       alt: "Beschreibung",
  //       text: "Text neben dem Bild.",
  //       imagePosition: "right",
  //     },
  //     {
  //       type: "gallery",
  //       items: [
  //         {
  //           type: "image",
  //           src: "/aktuelles/neuer-fassi-f40-ladekran/detail.webp",
  //           alt: "Beschreibung",
  //         },
  //       ],
  //     },
  //     {
  //       type: "video",
  //       src: "/aktuelles/neuer-fassi-f40-ladekran/einsatz.mp4",
  //       poster: "/aktuelles/neuer-fassi-f40-ladekran/titel.webp",
  //       alt: "Beschreibung des Videos",
  //     },
  //     { type: "list", items: ["Punkt eins", "Punkt zwei"] },
  //     {
  //       type: "specs",
  //       title: "Technische Daten",
  //       rows: [{ label: "Modell", value: "Angabe aus den Unterlagen" }],
  //     },
  //     { type: "stats", items: [{ value: "Angabe", label: "Kennzahl" }] },
  //     { type: "highlight", title: "Hinweis", text: "Hervorgehobene Information." },
  //     { type: "quote", text: "Zitat ohne Anführungszeichen.", attribution: "Name" },
  //     {
  //       type: "links",
  //       items: [
  //         { href: "/leistungen/mobiler-kranservice", label: "Mobiler Kranservice" },
  //       ],
  //     },
  //     {
  //       type: "cta",
  //       title: "Projekt besprechen",
  //       text: "Kurzer Hinweis.",
  //       primaryLabel: "Jetzt anfragen",
  //       primaryHref: "/kontakt",
  //       secondaryLabel: "Mobiler Kranservice",
  //       secondaryHref: "/leistungen/mobiler-kranservice",
  //     },
  //   ],
  // },
];

function previewAllowed(): boolean {
  return (
    process.env.NEWS_PREVIEW === "1" && process.env.NODE_ENV !== "production"
  );
}

function assertLocalAsset(src: string, label: string) {
  if (!src.startsWith("/") || src.startsWith("//")) {
    throw new Error(
      `${label}: „${src}“ muss eine lokale Datei unter public sein. Externe Video- oder Social-Embeds sind nicht erlaubt.`,
    );
  }
}

function assertMedia(media: NewsMediaItem, label: string) {
  assertLocalAsset(media.src, label);
  if (!media.alt.trim()) {
    throw new Error(`${label}: Alt-Text fehlt.`);
  }
  if (media.type === "video" && media.poster) {
    assertLocalAsset(media.poster, `${label} Poster`);
  }
}

function assertBlock(block: NewsContentBlock, label: string) {
  switch (block.type) {
    case "paragraph":
    case "heading":
    case "section":
    case "highlight":
    case "quote":
    case "list":
    case "links":
    case "cta":
    case "serviceBand":
    case "stats":
      return;
    case "image":
    case "imageText":
      assertLocalAsset(block.src, label);
      if (!block.alt.trim()) throw new Error(`${label}: Alt-Text fehlt.`);
      return;
    case "video":
      assertMedia(block, label);
      return;
    case "gallery":
      block.items.forEach((item, index) => assertMedia(item, `${label} Medium ${index + 1}`));
      return;
    case "specs":
      return;
    default: {
      const exhaustive: never = block;
      throw new Error(`Unbekannter Inhaltsblock: ${JSON.stringify(exhaustive)}`);
    }
  }
}

export function validateNewsArticles(articles: NewsArticle[]) {
  const slugs = new Set<string>();
  const ids = new Set<string>();

  for (const article of articles) {
    if (!SLUG_RE.test(article.slug)) {
      throw new Error(
        `News-Slug „${article.slug}“ ist ungültig. Erlaubt sind Kleinbuchstaben, Zahlen und Bindestriche.`,
      );
    }
    if (slugs.has(article.slug)) {
      throw new Error(`Doppelter News-Slug: ${article.slug}`);
    }
    if (ids.has(article.id)) {
      throw new Error(`Doppelte News-ID: ${article.id}`);
    }
    slugs.add(article.slug);
    ids.add(article.id);

    if (!article.title.trim()) {
      throw new Error(`News „${article.slug}“ hat keinen Titel.`);
    }
    if (!DATE_RE.test(article.publishedAt)) {
      throw new Error(
        `News „${article.slug}“: publishedAt muss das Format YYYY-MM-DD haben.`,
      );
    }
    if (article.updatedAt && !DATE_RE.test(article.updatedAt)) {
      throw new Error(
        `News „${article.slug}“: updatedAt muss das Format YYYY-MM-DD haben.`,
      );
    }
    if (!newsCategories.some((category) => category.id === article.category)) {
      throw new Error(
        `News „${article.slug}“ nutzt die unbekannte Kategorie „${article.category}“. Bitte in newsCategories ergänzen.`,
      );
    }
    assertLocalAsset(article.cover.src, `News „${article.slug}“ Titelbild`);
    if (!article.cover.alt.trim()) {
      throw new Error(`News „${article.slug}“: Alt-Text des Titelbilds fehlt.`);
    }
    if (article.ogImage) {
      assertLocalAsset(article.ogImage.src, `News „${article.slug}“ Open-Graph-Bild`);
      if (!article.ogImage.alt.trim()) {
        throw new Error(`News „${article.slug}“: Alt-Text des Open-Graph-Bilds fehlt.`);
      }
    }
    article.blocks.forEach((block, index) =>
      assertBlock(block, `News „${article.slug}“ Block ${index + 1}`),
    );
    for (const slug of article.relatedServices) {
      if (!getServiceBySlug(slug)) {
        throw new Error(
          `News „${article.slug}“ verweist auf die unbekannte Leistung „${slug}“.`,
        );
      }
    }
    for (const slug of article.relatedProjects) {
      if (!getProjectBySlug(slug)) {
        throw new Error(
          `News „${article.slug}“ verweist auf das unbekannte Projekt „${slug}“.`,
        );
      }
    }
  }
}

export async function getNewsArticles(): Promise<NewsArticle[]> {
  const extras = previewAllowed()
    ? (await import("@/data/news.preview")).previewNewsArticles
    : [];
  const articles = [...extras, ...newsArticles];
  validateNewsArticles(articles);
  return articles;
}

export async function getPublishedNews(): Promise<NewsArticle[]> {
  const articles = await getNewsArticles();
  return articles
    .filter((article) => article.status === "published")
    .sort(
      (a, b) =>
        b.publishedAt.localeCompare(a.publishedAt) ||
        a.title.localeCompare(b.title, "de"),
    );
}

export async function getPublishedNewsBySlug(
  slug: string,
): Promise<NewsArticle | undefined> {
  const articles = await getPublishedNews();
  return articles.find((article) => article.slug === slug);
}

export async function getPublishedNewsForService(
  serviceSlug: string,
): Promise<NewsArticle[]> {
  const articles = await getPublishedNews();
  return articles.filter((article) =>
    article.relatedServices.includes(serviceSlug),
  );
}

export async function getVisibleNavigation() {
  const articles = await getPublishedNews();
  const items = [...siteConfig.navigation];
  if (articles.length > 0) return items;
  return items.filter((item) => item.href !== "/aktuelles");
}

export function articleCategoryLabel(article: NewsArticle): string {
  return getCategoryLabel(article.category);
}
