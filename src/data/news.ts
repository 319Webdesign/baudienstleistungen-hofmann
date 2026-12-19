import "server-only";

import { getProjectBySlug } from "@/data/projects";
import { getServiceBySlug } from "@/data/services";
import {
  getCategoryLabel,
  newsCategories,
  type NewsArticle,
  type NewsCategoryId,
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
 * Persönliche Geschichte: `category: "baustellenalltag"` und `layoutVariant: "story"`.
 * Der neueste veröffentlichte Baustellenalltag-Beitrag erscheint automatisch auf „Über mich“.
 * Kategoriefilter: `/aktuelles?kategorie=baustellenalltag`
 * Leistungen verknüpfen: Slug aus `services.ts`, z. B. `"mobiler-kranservice"`.
 * Projekte verknüpfen: Slug aus `projects.ts`.
 * Externe Video- oder Social-Embeds sind nicht vorgesehen.
 */

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const beastImage = {
  width: 1536,
  height: 2048,
  focus: "bottom",
} as const;

const craneJobImage = {
  width: 1200,
  height: 1600,
} as const;

const jobImage = {
  width: 1200,
  height: 1600,
} as const;

const openingImage = {
  width: 1536,
  height: 2048,
} as const;

const claddingImage = {
  width: 2048,
  height: 1536,
} as const;

const jobVideo = {
  width: 480,
  height: 848,
} as const;

const jobMedia = "/aktuelles/wanddurchbrueche-stahltraeger-reinheim-spachbruecken";

const rueckbauMedia = "/projekte/mobilabbau";
const rueckbauImage = {
  width: 1200,
  height: 1600,
} as const;
const rueckbauVideo = {
  width: 576,
  height: 1024,
} as const;

export const newsArticles: NewsArticle[] = [
  {
    id: "acht-tonnen-am-haken-rueckbau-mobilfunkstandort-2026",
    slug: "acht-tonnen-am-haken-rueckbau-mobilfunkstandort",
    title: "8 Tonnen am Haken – Rückbau mitten im Wald",
    excerpt:
      "Acht Tonnen schwer, mitten im Wald und wenig Platz zum Arbeiten. Ein außergewöhnliches Rückbauprojekt, bei dem schwere Technik und durchdachte Baustellenlogistik gefragt waren.",
    lead: "Acht Tonnen schwer, mitten im Wald und wenig Platz zum Arbeiten. Ein außergewöhnliches Rückbauprojekt, bei dem schwere Technik und durchdachte Baustellenlogistik gefragt waren.",
    category: "baustellen-projekte",
    publishedAt: "2026-12-19",
    status: "published",
    cover: {
      src: `${rueckbauMedia}/rueckbau-mobilfunkstandort-lkw-kran.webp`,
      alt: "Großer Lkw-Ladekran von BBL Mietservice im Wald neben einem Mobilfunkmast",
      ...rueckbauImage,
    },
    seoTitle: "8 Tonnen am Haken – Rückbau im Wald | BD Hofmann",
    seoTitleAbsolute: true,
    seoDescription:
      "Acht Tonnen, wenig Platz und schwere Krantechnik: Einblicke in den außergewöhnlichen Rückbau eines Mobilfunkstandortes durch BD Hofmann.",
    ogImage: {
      src: `${rueckbauMedia}/rueckbau-mobilfunkstandort-lkw-kran.webp`,
      alt: "Großer Lkw-Ladekran von BBL Mietservice im Wald neben einem Mobilfunkmast",
      ...rueckbauImage,
    },
    relatedServices: ["spezialprojekte", "mobiler-kranservice"],
    relatedProjects: ["rueckbau-mobilfunkstandort"],
    opening: {
      headline: "Wenn acht Tonnen bewegt werden müssen …",
      stat: {
        value: "8 Tonnen",
        text: "Gewicht des Trafogebäudes beim Rückbau des Mobilfunkstandortes.",
      },
      summary: "Mitten im Wald. Wenig Platz. Schwere Technik im Einsatz.",
    },
    blocks: [
      {
        type: "paragraph",
        text: "Nicht jeder Arbeitstag bei Baudienstleistungen Hofmann beginnt auf einer gewöhnlichen Baustelle.",
      },
      {
        type: "paragraph",
        text: "Dieses Mal führte uns der Weg mitten in den Wald – zum Rückbau eines Mobilfunkstandortes mit einem rund acht Tonnen schweren Trafogebäude.",
      },
      {
        type: "paragraph",
        text: "Acht Tonnen bewegt man natürlich nicht mal eben mit der Schubkarre. Deshalb durfte bei diesem Projekt etwas größere Technik zum Einsatz kommen.",
      },
      {
        type: "heading",
        text: "Viel Gewicht, wenig Platz",
      },
      {
        type: "paragraph",
        text: "Die besondere Herausforderung bestand nicht allein im Gewicht des Gebäudes, sondern auch in den beengten Platzverhältnissen innerhalb des Waldgebietes.",
      },
      {
        type: "paragraph",
        text: "Zwischen Bäumen und vorhandenen baulichen Anlagen musste der Kraneinsatz auf die örtlichen Gegebenheiten abgestimmt werden.",
      },
      {
        type: "mediaPair",
        image: {
          src: `${rueckbauMedia}/rueckbau-trafogebaeude-kraneinsatz.webp`,
          alt: "Lkw-Ladekran zwischen Trafogebäude und Bäumen auf dem Mobilfunkstandort",
          ...rueckbauImage,
        },
        video: {
          src: `${rueckbauMedia}/mobilfunkstandort-rueckbau-trafogebaeude-kran.mp4`,
          alt: "Trafogebäude hängt am Lkw-Ladekran über dem Einsatzfahrzeug",
          caption: "Das rund acht Tonnen schwere Trafogebäude am Kran.",
          poster: `${rueckbauMedia}/mobilfunkstandort-rueckbau-trafogebaeude-kran-poster.webp`,
          ...rueckbauVideo,
        },
      },
      {
        type: "heading",
        text: "Mit dem Abtransport war es noch nicht getan",
      },
      {
        type: "paragraph",
        text: "Nach der Entfernung des Trafogebäudes wurden auch die vorhandenen Streifenfundamente zurückgebaut und die Fläche anschließend wieder eingeebnet.",
      },
      {
        type: "paragraph",
        text: "Damit konnte ein weiteres außergewöhnliches Spezialprojekt erfolgreich abgeschlossen werden.",
      },
      {
        type: "video",
        src: `${rueckbauMedia}/mobilfunkstandort-rueckbau-streifenfundament-heben.mp4`,
        alt: "Streifenfundament wird mit dem Kran aus der Baugrube gehoben",
        caption: "Rückbau eines Streifenfundaments.",
        poster: `${rueckbauMedia}/mobilfunkstandort-rueckbau-streifenfundament-heben-poster.webp`,
        ...rueckbauVideo,
      },
      {
        type: "heading",
        text: "Genau solche Herausforderungen machen unseren Beruf interessant",
      },
      {
        type: "paragraph",
        text: "Abwechslungsreiche Baustellen, besondere Aufgaben und immer wieder neue Herausforderungen – genau das macht die Arbeit bei Baudienstleistungen Hofmann aus.",
      },
      {
        type: "paragraph",
        text: "Und wenn es einmal etwas schwerer wird, finden wir auch dafür eine passende Lösung.",
      },
      {
        type: "paragraph",
        text: "BD Hofmann – Bauen. Sanieren. Gestalten.",
      },
      {
        type: "cta",
        eyebrow: "Das vollständige Projekt",
        title: "Ein außergewöhnlicher Rückbau im Detail",
        text: "Entdecken Sie den vollständigen Projektablauf, weitere Baustellenaufnahmen und die besonderen Herausforderungen beim Rückbau dieses Mobilfunkstandortes.",
        primaryLabel: "Zum vollständigen Projekt",
        primaryHref: "/projekte/rueckbau-mobilfunkstandort",
      },
    ],
  },
  {
    id: "wanddurchbrueche-stahltraeger-reinheim-2026",
    slug: "wanddurchbrueche-stahltraeger-reinheim-spachbruecken",
    title:
      "Präzise Wanddurchbrüche und Stahlträgereinbau – erfolgreicher Praxiseinsatz in Reinheim-Spachbrücken",
    excerpt:
      "Beim Bauvorhaben Schüler in Reinheim-Spachbrücken, dem Heimatdorf unseres Firmeninhabers Thomas Hofmann, konnten wir ein weiteres interessantes Projekt im Bereich Umbau und Sanierung im Bestand erfolgreich realisieren.",
    lead: "Beim Bauvorhaben Schüler in Reinheim-Spachbrücken, dem Heimatdorf unseres Firmeninhabers Thomas Hofmann, konnten wir ein weiteres interessantes Projekt im Bereich Umbau und Sanierung im Bestand erfolgreich realisieren.\n\nNeben der handwerklichen Ausführung stand bei diesem Bauvorhaben insbesondere der erstmalige Einsatz unserer neuen Diamanttrenntechnik im Mittelpunkt.",
    category: "baustellen-projekte",
    publishedAt: "2026-12-14",
    status: "published",
    featured: true,
    cover: {
      src: `${jobMedia}/husqvarna-k4000-wandschnitt.jpeg`,
      alt: "Fachkraft von Baudienstleistungen Hofmann schneidet mit einer roten Husqvarna-Diamanttrennmaschine eine Innenwand. Unter der Schnittstelle steht ein blauer Eimer.",
      ...jobImage,
    },
    seoTitle: "Wanddurchbrüche und Stahlträger in Reinheim-Spachbrücken – BD Hofmann",
    seoTitleAbsolute: true,
    seoDescription:
      "Bauvorhaben Schüler in Reinheim-Spachbrücken: Wanddurchbrüche, Stahlträger HEA 140 mit Brandschutzverkleidung und erster Einsatz der Husqvarna K 4000.",
    ogImage: {
      src: `${jobMedia}/husqvarna-k4000-wandschnitt.jpeg`,
      alt: "Fachkraft von Baudienstleistungen Hofmann schneidet mit einer roten Husqvarna-Diamanttrennmaschine eine Innenwand. Unter der Schnittstelle steht ein blauer Eimer.",
      ...jobImage,
    },
    relatedServices: ["umbau-sanierung"],
    relatedProjects: ["schueler-spachbruecken"],
    opening: {
      headline: "Schneiden. Öffnen. Abfangen.",
      stat: {
        value: "HEA 140",
        text: "Stahlträger mit anschließender Brandschutzverkleidung zur Aufnahme der Lasten im Bereich der neu geschaffenen Wandöffnung.",
      },
      summary: "Präzise Schnittführung. Kontrollierter Rückbau. Fachgerechter Stahlträgereinbau.",
    },
    blocks: [
      {
        type: "imageText",
        eyebrow: "Der Praxiseinsatz",
        title: "Neue Raumgestaltung durch bauliche Veränderungen im Bestand",
        src: `${jobMedia}/wandoeffnung-stahltraeger.jpeg`,
        alt: "Neue Wandöffnung im Mauerwerk mit Stahlträger unter der Betondecke. Der angrenzende Raum ist mit Folie abgehängt, rechts führt eine Terrassentür nach draußen.",
        caption: "Neue Wandöffnung mit eingebautem Stahlträger.",
        width: openingImage.width,
        height: openingImage.height,
        imagePosition: "right",
        text: "Im Rahmen der Umbaumaßnahme wurde eine großzügige Wandöffnung im vorhandenen Mauerwerk hergestellt. Ziel war es, die bestehenden Räumlichkeiten miteinander zu verbinden und dadurch neue Möglichkeiten der Wohnraumgestaltung zu schaffen.\n\nDie vorhandene Wandkonstruktion wurde gezielt zurückgebaut und durch den Einbau eines Stahlträgers HEA 140 konstruktiv abgefangen. Abschließend erhielt der Stahlträger eine Brandschutzverkleidung.\n\nGerade bei Eingriffen in bestehende Gebäudestrukturen sind handwerkliche Erfahrung, technisches Verständnis und eine präzise Arbeitsweise von besonderer Bedeutung.",
      },
      {
        type: "image",
        src: `${jobMedia}/stahltraeger-brandschutz.jpeg`,
        alt: "Stahlträger unter einer Betondecke mit heller Brandschutzverkleidung. Seitlich verlaufen Elektroleitungen am Mauerwerk, darunter hängt Schutzfolie.",
        caption: "Stahlträger HEA 140 mit Brandschutzverkleidung.",
        ...claddingImage,
      },
      {
        type: "image",
        src: `${jobMedia}/wanddurchbruch-gegenseite.jpeg`,
        alt: "Fachkraft mit rotem Schutzhelm blickt durch eine frisch hergestellte Öffnung in einer Innenwand aus Betonsteinen.",
        caption: "Blick durch die geschnittene Wandöffnung.",
        ...jobImage,
      },
      {
        type: "section",
        eyebrow: "Neue Technik im Einsatz",
        title: "Husqvarna K 4000 – mehr Präzision beim Bauen im Bestand",
        text: "Ein besonderes Highlight dieses Bauvorhabens war der erstmalige Einsatz unserer neuen elektrisch betriebenen Husqvarna K 4000.\n\nMit dieser leistungsstarken Diamanttrennmaschine war es uns bei diesem Projekt erstmals möglich, das vorhandene Mauerwerk vollständig von einer Wandseite aus zu durchtrennen.\n\nDas Ergebnis sind außergewöhnlich saubere und geradlinige Schnittkanten, die einen gezielten Rückbau des Mauerwerks ermöglichen und den Aufwand für anschließende Nacharbeiten reduzieren können.\n\nInsbesondere bei Umbau- und Sanierungsarbeiten innerhalb bestehender Wohngebäude bietet diese Technik entscheidende Vorteile:",
        items: [
          "Präzise und saubere Schnittführung",
          "Einseitiges Durchtrennen geeigneter Wandquerschnitte",
          "Kontrollierter Rückbau vorhandener Bauteile",
          "Reduzierung von Erschütterungen gegenüber rein stemmenden Verfahren",
          "Wassergebundene Staubreduzierung",
          "Geringerer Aufwand bei nachfolgenden Arbeiten",
        ],
        closing:
          "Mit der Anschaffung dieser Maschine erweitern wir gezielt unsere technischen Möglichkeiten im Bereich Wanddurchbrüche, Mauerwerkstrennarbeiten und kontrollierter Rückbau.",
      },
      {
        type: "video",
        src: `${jobMedia}/husqvarna-k4000-einsatz.mp4`,
        poster: `${jobMedia}/husqvarna-k4000-einsatz-poster.jpg`,
        alt: "Fachkraft von Baudienstleistungen Hofmann führt mit der Husqvarna K 4000 einen senkrechten Schnitt in einer Innenwand. Eine Führungsschiene liegt an der Wand, darunter steht ein blauer Eimer.",
        caption: "Senkrechter Schnitt mit der Husqvarna K 4000.",
        ...jobVideo,
      },
      {
        type: "section",
        eyebrow: "Handwerk trifft moderne Technik",
        title: "Kontinuierliche Weiterentwicklung für unsere Kunden",
        text: "Bei Baudienstleistungen Hofmann investieren wir kontinuierlich in moderne Maschinen und professionelle Ausrüstung, um auch anspruchsvolle Aufgaben im Gebäudebestand effizient und mit hoher handwerklicher Qualität ausführen zu können.\n\nDabei verbinden wir die langjährige Erfahrung eines Maurer- und Stahlbetonbaumeisters und Bautechnikers mit leistungsfähiger, zeitgemäßer Baustellentechnik.",
      },
      {
        type: "section",
        eyebrow: "Unsere Leistungen im Bereich Bauen im Bestand",
        title: "Wir schaffen Raum für neue Möglichkeiten.",
        text: "Ob offene Wohnbereiche, größere Türöffnungen oder individuelle Veränderungen bestehender Raumstrukturen – wir unterstützen Sie bei der Umsetzung Ihrer baulichen Vorstellungen.",
        items: [
          "Wanddurchbrüche in tragendem und nicht tragendem Mauerwerk",
          "Herstellung und Vergrößerung von Tür- und Fensteröffnungen",
          "Einbau von Stahlträgern und Stahlstützen nach statischen Vorgaben",
          "Brandschutzverkleidungen von Stahlkonstruktionen",
          "Diamanttrennarbeiten",
          "Kontrollierte Abbruch- und Rückbauarbeiten",
          "Umbau- und Sanierungsarbeiten im Gebäudebestand",
        ],
        closing:
          "Wir freuen uns auf weitere spannende Projekte in Reinheim, im Landkreis Darmstadt-Dieburg und der gesamten Region.",
      },
      {
        type: "serviceBand",
        title: "Sie planen einen Wanddurchbruch oder eine bauliche Veränderung in Ihrem Gebäude?",
        text: "Sprechen Sie uns an.",
        primaryLabel: "Projekt anfragen",
        primaryHref: "/kontakt",
        slogan: "BD Hofmann – Bauen. Sanieren. Gestalten.",
      },
    ],
  },
  {
    id: "feierabend-tetris-2026",
    slug: "wenn-der-feierabend-ruft",
    title: "Wenn der Feierabend ruft – Tetris für Handwerker",
    excerpt:
      "Feierabend auf der Baustelle: Unser Ford Ranger „The Beast“ zeigt, dass auch das Zusammenpacken der Werkzeuge eine handwerkliche Herausforderung sein kann.",
    lead: "Auch die schönste Baustelle muss irgendwann aufgeräumt werden.",
    category: "baustellenalltag",
    publishedAt: "2026-12-14",
    status: "published",
    layoutVariant: "story",
    slogan: "BD Hofmann – Bauen. Sanieren. Gestalten.",
    cover: {
      src: "/aktuelles/wenn-der-feierabend-ruft/ford-ranger-the-beast-baustellenalltag.webp",
      alt: "Ford Ranger von Baudienstleistungen Hofmann mit Werkzeugen und Maschinen nach einem Baustelleneinsatz.",
      caption: "The Beast – bereit für den Feierabend.",
      ...beastImage,
    },
    seoTitle: "Wenn der Feierabend ruft – Baustellenalltag | BD Hofmann",
    seoTitleAbsolute: true,
    seoDescription:
      "Tetris für Handwerker: Ein humorvoller Einblick in den Baustellenalltag von Baudienstleistungen Hofmann und unseren Ford Ranger „The Beast“.",
    ogImage: {
      src: "/aktuelles/wenn-der-feierabend-ruft/ford-ranger-the-beast-baustellenalltag.webp",
      alt: "Ford Ranger von Baudienstleistungen Hofmann mit Werkzeugen und Maschinen nach einem Baustelleneinsatz.",
      ...beastImage,
    },
    relatedServices: [],
    relatedProjects: [],
    blocks: [
      {
        type: "paragraph",
        text: "Auch die schönste Baustelle muss irgendwann aufgeräumt werden. Dabei stellt man manchmal fest, wie viele Maschinen man eigentlich für ein einziges Bauvorhaben benötigt.",
      },
      {
        type: "paragraph",
        text: "Unser Ford Ranger, liebevoll „The Beast“ genannt, durfte wieder einmal zeigen, was in ihm steckt.",
      },
      {
        type: "paragraph",
        text: "Zum Glück war der Heimweg überschaubar – einmal die Straße hoch.",
      },
      {
        type: "paragraph",
        text: "Was aussieht wie ein fortgeschrittenes Tetris-Spiel für Handwerker, ist das Ergebnis eines erfolgreichen Arbeitseinsatzes.",
      },
      {
        type: "quote",
        text: "Wir nehmen unsere Arbeit sehr ernst – uns selbst zum Glück nicht immer ganz so sehr.",
      },
      {
        type: "paragraph",
        text: "Denn neben handwerklicher Qualität, Zuverlässigkeit und Leidenschaft für den Bau darf eines nicht fehlen: eine ordentliche Portion Humor!",
      },
    ],
  },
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
    case "mediaPair":
      assertLocalAsset(block.image.src, `${label} Bild`);
      if (!block.image.alt.trim()) throw new Error(`${label}: Alt-Text des Bilds fehlt.`);
      assertMedia({ type: "video", ...block.video }, `${label} Video`);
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

export async function getLatestPublishedNewsByCategory(
  category: NewsCategoryId,
): Promise<NewsArticle | undefined> {
  const articles = await getPublishedNews();
  return articles.find((article) => article.category === category);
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
