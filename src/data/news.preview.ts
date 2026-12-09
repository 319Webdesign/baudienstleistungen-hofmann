import "server-only";

import type { NewsArticle } from "@/data/news-types";

/**
 * Interne Gestaltungsdaten. Werden nur geladen, wenn `NEWS_PREVIEW=1`
 * und `NODE_ENV` nicht `production` ist. Keine echten Unternehmensmeldungen.
 */
export const previewNewsArticles: NewsArticle[] = [
  {
    id: "vorschau-entwurf",
    slug: "vorschau-entwurf",
    title: "Vorschau: Entwurf darf nicht erscheinen",
    excerpt: "Dieser Entwurf darf weder in Listen noch in der Sitemap stehen.",
    lead: "Interner Entwurf zur Prüfung des Veröffentlichungsstatus.",
    category: "unternehmen",
    publishedAt: "2026-07-01",
    status: "draft",
    featured: true,
    cover: {
      src: "/kranservice/IMG_3978.JPG",
      alt: "Krananhänger von Baudienstleistungen Hofmann mit Plane und Stromaggregat",
    },
    blocks: [{ type: "paragraph", text: "Nur ein Entwurf." }],
    relatedServices: [],
    relatedProjects: [],
  },
  {
    id: "vorschau-unternehmen",
    slug: "vorschau-unternehmen",
    title: "Vorschau: Unternehmensmeldung",
    excerpt: "Internes Layoutbeispiel für die Kategorie Unternehmen. Keine echte Meldung.",
    lead: "Dieser Text prüft nur die Darstellung. Er beschreibt keine tatsächliche Unternehmensentwicklung.",
    category: "unternehmen",
    publishedAt: "2026-06-01",
    status: "published",
    cover: {
      src: "/über-mich.jpeg",
      alt: "Thomas Hofmann – Maurermeister und staatlich geprüfter Bautechniker",
    },
    seoTitle: "Vorschau Unternehmensmeldung",
    seoDescription: "Internes Layoutbeispiel ohne echte Unternehmensmeldung.",
    blocks: [
      {
        type: "paragraph",
        text: "Fließtext für die Lesespalte. Der Inhalt ist eine interne Vorschau und keine Veröffentlichung.",
      },
    ],
    relatedServices: [],
    relatedProjects: [],
  },
  {
    id: "vorschau-baustelle",
    slug: "vorschau-baustelle",
    title: "Vorschau: Baustellenbericht",
    excerpt: "Internes Layoutbeispiel für Baustellen und Projekte. Kein konkretes Kundenprojekt.",
    lead: "Die Detailseite soll einen Baustellenbericht aufnehmen können, sobald ein echter Einsatz vorliegt.",
    category: "baustellen-projekte",
    publishedAt: "2026-05-12",
    status: "published",
    cover: {
      src: "/projekte/Projekt_Keisner/IMG_2087web.webp",
      alt: "Projekt Keisner – Umbau und Stahlträgereinbau im Bestand",
    },
    blocks: [
      {
        type: "paragraph",
        text: "Hier steht später der Bericht zur Baustelle. Dieses Beispiel verwendet ein bereits veröffentlichtes Projektfoto.",
      },
      {
        type: "list",
        items: [
          "Layout für Aufzählungen",
          "Keine erfundenen Bauleistungen",
          "Verknüpfung mit einem bestehenden Projekt",
        ],
      },
    ],
    relatedServices: ["umbau-sanierung"],
    relatedProjects: ["keisner"],
  },
  {
    id: "vorschau-leistung",
    slug: "vorschau-leistung",
    title: "Vorschau: Erweiterung des Leistungsangebots",
    excerpt: "Internes Layoutbeispiel mit Verknüpfung zum bestehenden mobilen Kranservice.",
    lead: "Ein echter Beitrag soll die Neuigkeit erzählen und auf die Leistungsseite verweisen, ohne diese zu wiederholen.",
    category: "neue-leistungen",
    publishedAt: "2026-04-03",
    status: "published",
    cover: {
      src: "/kranservice/IMG_3792.JPG",
      alt: "Mobiler Fassi F40 Ladekran von Baudienstleistungen Hofmann mit ausgefahrenem Ausleger zwischen Wohnhäusern",
    },
    blocks: [
      {
        type: "paragraph",
        text: "Die Leistungsseite bleibt die kommerzielle Seite. Dieser Block zeigt nur die interne Verlinkung.",
      },
      {
        type: "links",
        items: [
          {
            href: "/leistungen/mobiler-kranservice",
            label: "Zur Leistungsseite Mobiler Kranservice",
          },
        ],
      },
    ],
    relatedServices: ["mobiler-kranservice"],
    relatedProjects: [],
  },
  {
    id: "vorschau-fuhrpark",
    slug: "vorschau-fuhrpark",
    title: "Vorschau: Fuhrpark",
    excerpt: "Internes Layoutbeispiel für die Kategorie Fuhrpark. Kein neues Fahrzeug.",
    lead: "Fahrzeuge werden hier erst vorgestellt, wenn Angaben und Bilder vom Unternehmen vorliegen.",
    category: "fuhrpark",
    publishedAt: "2026-03-18",
    status: "published",
    cover: {
      src: "/kranservice/IMG_3980.JPG",
      alt: "Krananhänger von Baudienstleistungen Hofmann am Zugfahrzeug",
    },
    blocks: [
      {
        type: "paragraph",
        text: "Platzhaltertext für einen späteren Fahrzeugbericht.",
      },
    ],
    relatedServices: [],
    relatedProjects: [],
  },
  {
    id: "vorschau-maschine",
    slug: "vorschau-maschine",
    title: "Vorschau: Hervorgehobener Beitrag mit allen Inhaltsbausteinen",
    excerpt:
      "Internes Layoutbeispiel für den hervorgehobenen Beitrag. Enthält keine echten Maschinenangaben.",
    lead: "Dieser Beitrag ist nur für die interne Vorschau bestimmt. Technische Werte, Zitate und Kennzahlen sind ausdrücklich keine Unternehmensangaben.",
    category: "maschinenpark",
    publishedAt: "2026-02-10",
    updatedAt: "2026-02-12",
    status: "published",
    featured: true,
    author: "Thomas Hofmann",
    cover: {
      src: "/kranservice/IMG_4005.JPG",
      alt: "Fassi F40 Ladekran auf dem Krananhänger von Baudienstleistungen Hofmann",
    },
    seoTitle: "Vorschau Inhaltsbausteine Maschinenpark",
    seoDescription:
      "Interne Vorschau der News-Detailseite. Keine echte Maschinenmeldung und keine technischen Angaben.",
    blocks: [
      {
        type: "paragraph",
        text: "Der Lesetext bleibt in einer ruhigen Spalte. Bilder und Galerien dürfen breiter stehen, damit Aufnahmen von Maschinen und Baustellen wirken können.",
      },
      { type: "heading", level: 2, text: "Zwischenüberschrift" },
      {
        type: "paragraph",
        text: "Zweiter Absatz, um Abstand, Zeilenhöhe und die Hierarchie unter der Überschrift zu prüfen.",
      },
      { type: "heading", level: 3, text: "Kleinere Überschrift" },
      {
        type: "image",
        src: "/kranservice/IMG_4027.JPG",
        alt: "Fassi F40 Ladekran hebt einen Bigbag auf einem Hof",
        caption: "Bestehendes Einsatzfoto, hier nur zur Layoutprüfung.",
      },
      {
        type: "imageText",
        src: "/kranservice/IMG_3793.JPG",
        alt: "Fassi F40 Krananhänger mit ausgefahrenem Ausleger vor einem Wohnhaus",
        text: "Bild-Text-Kombination für Einsätze, bei denen ein Motiv und ein kurzer Absatz zusammengehören.",
        imagePosition: "right",
        caption: "Bestehendes Einsatzfoto.",
      },
      {
        type: "gallery",
        items: [
          {
            type: "image",
            src: "/kranservice/IMG_4025.JPG",
            alt: "Mobiler Ladekran hebt einen Bigbag über einen Anhänger",
            caption: "Galeriebild eins",
          },
          {
            type: "image",
            src: "/kranservice/IMG_3979.JPG",
            alt: "Heckansicht des Krananhängers von Baudienstleistungen Hofmann",
            caption: "Galeriebild zwei",
          },
          {
            type: "image",
            src: "/projekte/Projekt_Abel_Lippstadt/IMG_0284web.webp",
            alt: "Mobilfunkstandort Lippstadt – Betonfundament mit Betonplatte und Leerrohr",
            caption: "Galeriebild drei",
          },
          {
            type: "video",
            src: "/kranservice/IMG_3791.mp4",
            poster: "/kranservice/IMG_3792.JPG",
            alt: "Einsatzvideo des mobilen Fassi F40 Ladekrans zwischen Wohnhäusern",
            caption: "Video startet nur nach Klick und ohne automatischen Ton.",
          },
        ],
      },
      {
        type: "video",
        src: "/kranservice/IMG_4026.mp4",
        poster: "/kranservice/IMG_4027.JPG",
        alt: "Einsatzvideo: Fassi F40 Ladekran hebt einen Bigbag",
        caption: "Eigenes Video mit Posterbild. Es gibt keinen Autoplay.",
      },
      {
        type: "list",
        ordered: true,
        items: ["Erster Schritt im Layout", "Zweiter Schritt im Layout", "Dritter Schritt im Layout"],
      },
      {
        type: "specs",
        title: "Aufbau einer Datentabelle",
        rows: [
          { label: "Beispielzeile", value: "Keine echte technische Angabe" },
          { label: "Zweite Zeile", value: "Wert folgt mit dem freigegebenen Beitrag" },
        ],
      },
      {
        type: "stats",
        items: [
          { value: "–", label: "Kennzahl folgt später" },
          { value: "–", label: "Keine erfundenen Werte" },
          { value: "–", label: "Nur Layout" },
        ],
      },
      {
        type: "highlight",
        title: "Hervorhebung",
        text: "Wichtige Hinweise lassen sich vom Fließtext absetzen, ohne eine weitere Überschrift zu erzwingen.",
      },
      {
        type: "quote",
        text: "Dieser Satz prüft nur die Darstellung eines Zitats.",
        attribution: "Interne Vorschau",
      },
      {
        type: "cta",
        title: "Aufruf innerhalb des Beitrags",
        text: "Ein Beitrag kann einen eigenen Handlungshinweis enthalten.",
        primaryLabel: "Jetzt anfragen",
        primaryHref: "/kontakt",
        secondaryLabel: "Spezialprojekte",
        secondaryHref: "/leistungen/spezialprojekte",
      },
    ],
    relatedServices: ["spezialprojekte"],
    relatedProjects: ["abel-lippstadt"],
  },
  {
    id: "vorschau-maschine-2",
    slug: "vorschau-maschine-weiterer-beitrag",
    title: "Vorschau: Weiterer Maschinenbeitrag",
    excerpt: "Zweiter interner Beitrag derselben Kategorie, damit verwandte Meldungen geprüft werden können.",
    lead: "Dieser Beitrag ist älter und dient nur der Sortierung und der Rubrik „Weitere Neuigkeiten“.",
    category: "maschinenpark",
    publishedAt: "2026-01-15",
    status: "published",
    cover: {
      src: "/kranservice/IMG_4025.JPG",
      alt: "Mobiler Ladekran hebt einen Bigbag über einen Anhänger",
    },
    blocks: [
      {
        type: "paragraph",
        text: "Kurzer Folgetext ohne zusätzliche Angaben.",
      },
    ],
    relatedServices: ["spezialprojekte"],
    relatedProjects: [],
  },
];
