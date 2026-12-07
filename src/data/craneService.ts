import type { FAQItem } from "./faqs";
import { siteConfig } from "@/lib/siteConfig";
import { craneInquiryHref } from "@/data/content";

/**
 * Inhalte der Leistungsseite „Mobiler Kranservice“.
 *
 * Bilder und Videos später nach public/kranservice/ legen.
 * Optionale Alt-Texte über craneMediaAlts, Schlüssel ist der Dateiname.
 * News und die Projektkategorie „Kranarbeiten & Baustellenlogistik“
 * werden angebunden, sobald diese Bereiche existieren. Bis dahin keine
 * leeren Referenz- oder News-Blöcke anzeigen.
 */
export const craneServiceSlug = "mobiler-kranservice" as const;

export const craneServicePath = "/leistungen/mobiler-kranservice" as const;

export const craneInquiryHrefPath = craneInquiryHref;

export const craneMeta = {
  title: "Mobiler Kranservice & Kranarbeiten",
  description:
    "Mobiler Kranservice mit Fassi F40 Ladekran und Bedienpersonal aus Reinheim. Hebearbeiten, Montage und Baustellenlogistik auch bei beengten Platzverhältnissen.",
} as const;

/** Dateiname → Alt-Text. Neue Dateien ohne Eintrag erhalten einen sachlichen Standardtext. */
export const craneMediaAlts: Record<string, string> = {
  "IMG_3792.JPG":
    "Mobiler Fassi F40 Ladekran von Baudienstleistungen Hofmann mit ausgefahrenem Ausleger zwischen Wohnhäusern",
  "IMG_3793.JPG":
    "Fassi F40 Krananhänger mit ausgefahrenem Ausleger vor einem Wohnhaus",
  "IMG_4005.JPG":
    "Fassi F40 Ladekran auf dem Krananhänger von Baudienstleistungen Hofmann",
  "IMG_4027.JPG":
    "Fassi F40 Ladekran hebt einen Bigbag auf einem Hof",
  "IMG_4025.JPG":
    "Mobiler Ladekran hebt einen Bigbag über einen Anhänger",
  "IMG_3978.JPG":
    "Krananhänger von Baudienstleistungen Hofmann mit Plane und Stromaggregat",
  "IMG_3980.JPG":
    "Krananhänger von Baudienstleistungen Hofmann am Zugfahrzeug",
  "IMG_3979.JPG":
    "Heckansicht des Krananhängers von Baudienstleistungen Hofmann",
  "IMG_3791.mp4":
    "Einsatzvideo des mobilen Fassi F40 Ladekrans zwischen Wohnhäusern",
  "IMG_3791.MOV":
    "Einsatzvideo des mobilen Fassi F40 Ladekrans zwischen Wohnhäusern",
  "IMG_4026.mp4":
    "Einsatzvideo: Fassi F40 Ladekran hebt einen Bigbag",
  "IMG_4026.MOV":
    "Einsatzvideo: Fassi F40 Ladekran hebt einen Bigbag",
};

/**
 * Sichtbare Reihenfolge. Erstes Bild wird Hero und Startseitenbild,
 * das zweite die Bild-Text-Sektion, das dritte die Technik-Sektion.
 */
export const craneMediaOrder = [
  "IMG_3792.JPG",
  "IMG_4027.JPG",
  "IMG_4005.JPG",
  "IMG_4025.JPG",
  "IMG_3793.JPG",
  "IMG_3978.JPG",
  "IMG_3980.JPG",
  "IMG_3979.JPG",
  "IMG_3791.mp4",
  "IMG_4026.mp4",
  "IMG_3791.MOV",
  "IMG_4026.MOV",
] as const;

export const craneHero = {
  eyebrow: "Mobiler Kranservice & Baustellenlogistik",
  title: "Kleine Stellfläche. Große Möglichkeiten.",
  action: "Heben. Versetzen. Montieren.",
  description:
    "Mit unserem mobilen Fassi-Ladekran bieten wir flexible und wirtschaftliche Lösungen für anspruchsvolle Hebe-, Versetz- und Montagearbeiten.",
  lead: "Durch die kompakte Bauweise unseres Krananhängers erreichen wir auch Einsatzorte, an denen große Kranfahrzeuge aufgrund beengter Platzverhältnisse nur eingeschränkt eingesetzt werden können.",
  tagline:
    "Flexibel im Einsatz. Präzise in der Ausführung. Persönlich in der Abwicklung.",
} as const;

export const craneStats = [
  {
    id: "reichweite",
    value: "12,50 m",
    label: "Reichweite",
    text: "Bis zu ca. 12,50 Meter. Die nutzbare Reichweite hängt von Auslegerstellung und Einsatzort ab.",
  },
  {
    id: "anhaenger",
    value: "3,5 t",
    label: "Tandem-Krananhänger",
    text: "Angabe zum Anhänger, nicht zur Hubkraft des Krans.",
  },
  {
    id: "hubmoment",
    value: "4 mt",
    label: "Hubmomentklasse",
    text: "Ca. 4 Metertonnen. Das Hubmoment ist keine maximale Traglast.",
  },
  {
    id: "funk",
    value: "Funk",
    label: "Funkfernsteuerung",
    text: "Präzise Bedienung mit Funkfernsteuerung.",
  },
  {
    id: "autark",
    value: "Autark",
    label: "Eigenes Aggregat",
    text: "Autarker Betrieb über das bordeigene Stromaggregat.",
  },
] as const;

export const craneFlexibility = {
  title: "Professionelle Kranarbeiten, auch wenn der Platz begrenzt ist.",
  intro:
    "Ob im privaten Garten, auf innerstädtischen Baustellen, in Hinterhöfen oder auf schwer zugänglichen Grundstücken – unser mobiler Kranservice eröffnet vielseitige Möglichkeiten.",
  paragraphs: [
    "Dank der Funkfernsteuerung können Lasten präzise und mit direktem Blick auf den Arbeitsbereich positioniert werden. Auch das Heben über Mauern, Zäune, Hecken und andere Hindernisse ist möglich.",
    "Unser Kranservice steht sowohl Privatkunden als auch Gewerbe- und Handwerksbetrieben als eigenständig buchbare Dienstleistung inklusive Bedienpersonal zur Verfügung.",
  ],
  points: [
    "Kompakte Bauweise",
    "Einsatzmöglichkeiten bei beengten Platzverhältnissen",
    "Flexible Einsatzplanung",
    "Präzise Bedienung durch Funkfernsteuerung",
    "Autarker Betrieb durch eigenes Stromaggregat",
    "Stationärer Betrieb über einen 400-V-Stromanschluss",
    "Individuelle Unterstützung bei Hebe- und Montagearbeiten",
  ],
  region: `Baudienstleistungen Hofmann aus ${siteConfig.contact.address.city} setzt den mobilen Kranservice im Landkreis ${siteConfig.seo.location.district} und in der näheren Umgebung ein. Ob der Einsatz an Ihrem Ort möglich ist, klären wir mit der Anfrage.`,
} as const;

export const craneUseCaseGroups = [
  {
    id: "garten",
    title: "Garten- und Landschaftsbau",
    text: "Versetzen von Winkelstützelementen, Blockstufen, Natursteinen und großen Findlingen. Unterstützung beim Bau von Trockenmauern, Treppenanlagen und anspruchsvollen Gartengestaltungen.",
    items: [
      "Winkelstützelemente, Blockstufen, Natursteine und Findlinge",
      "Trockenmauern und Treppenanlagen",
      "Anspruchsvolle Gartengestaltungen",
    ],
  },
  {
    id: "tiefbau",
    title: "Tiefbau und Betonbau",
    text: "Einheben von geeigneten Zisternen, Schachtringen, Fundamentplatten und Betonfertigteilen. Unterstützung bei Betonierarbeiten sowie beim Einbringen von Schotter, Kies, Splitt und weiteren Schüttgütern.",
    items: [
      "Zisternen, Schachtringe und Fundamentplatten",
      "Betonfertigteile und Betonage mittels Betonsilo",
      "Schotter, Kies, Splitt und weitere Schüttgüter",
    ],
  },
  {
    id: "hochbau",
    title: "Hochbau und Sanierung",
    text: "Heben und Positionieren von Stahlträgern, Baumaterialien und Bauteilen. Unterstützung bei Montagearbeiten, Rückbauarbeiten und Gebäudesanierungen.",
    items: [
      "Stahlträger, Baumaterialien und Bauteile",
      "Montage- und Rückbauarbeiten",
      "Gebäudesanierungen",
    ],
  },
  {
    id: "dach",
    title: "Dachdecker und Zimmerer",
    text: "Unterstützung bei Materialtransporten, dem Heben von Holzbalken und Bauelementen sowie der Baustellenversorgung in größeren Höhen.",
    items: [
      "Materialtransport für Dach und Holzbau",
      "Heben von Holzbalken und Bauelementen",
      "Baustellenversorgung in größeren Höhen",
    ],
  },
  {
    id: "logistik",
    title: "Baustellenlogistik",
    text: "Transport und Positionierung von Baumaterialien, Big Bags, Betonkübeln und geeigneten Maschinen. Materialversorgung auch über bestehende Mauern, Zäune und andere Hindernisse hinweg.",
    items: [
      "Baumaterialien, Big Bags und Betonkübel",
      "Geeignete Maschinen",
      "Versorgung über Mauern, Zäune und Hindernisse",
    ],
  },
  {
    id: "individuell",
    title: "Individuelle Kraneinsätze",
    text: "Sie haben eine besondere Aufgabenstellung? Gerne prüfen wir gemeinsam mit Ihnen die Einsatzmöglichkeiten unseres mobilen Krans und entwickeln eine passende Lösung.",
    items: [],
  },
] as const;

export const craneSpecs = [
  { label: "Kranmodell", value: "Fassi F40 Ladekran" },
  { label: "Anhänger", value: "3,5-Tonnen-Tandem-Krananhänger" },
  { label: "Hubmomentklasse", value: "Ca. 4 Metertonnen" },
  { label: "Reichweite", value: "Bis ca. 12,50 Meter" },
  { label: "Hydraulische Ausschübe", value: "4" },
  { label: "Manuelle Ausschübe", value: "1" },
  { label: "Steuerung", value: "Funkfernsteuerung" },
  { label: "Autarker Betrieb", value: "Eigenes Stromaggregat" },
  { label: "Stationärer Betrieb", value: "400-V-Stromanschluss" },
] as const;

export const craneSpecNote =
  "Die tatsächlichen Einsatzmöglichkeiten und zulässigen Lasten hängen von den jeweiligen Einsatzbedingungen, der Ausladung und den technischen Vorgaben ab.";

export const craneAudiences = [
  {
    id: "privat",
    title: "Privatkunden",
    text: "Unterstützung bei Gartenprojekten, Natursteinarbeiten, Zisternen und individuellen Bauvorhaben.",
  },
  {
    id: "handwerk",
    title: "Handwerksbetriebe",
    text: "Unterstützung für Dachdecker, Zimmerer, Garten- und Landschaftsbauer sowie weitere Handwerksunternehmen.",
  },
  {
    id: "gewerbe",
    title: "Gewerbe- und Bauunternehmen",
    text: "Unterstützung bei Baustellenlogistik, Materialtransport, Montagearbeiten und individuellen Hebearbeiten.",
  },
] as const;

export const craneStaffNotice = {
  title:
    "Unser mobiler Kranservice wird grundsätzlich inklusive Bedienpersonal angeboten.",
  text: "Es handelt sich nicht um eine reine Vermietung des Krananhängers ohne Bedienpersonal.",
} as const;

export const craneProcess = [
  {
    step: "01",
    title: "Anfrage stellen",
    text: "Sie beschreiben Ihr Bauvorhaben und die benötigten Kranarbeiten.",
  },
  {
    step: "02",
    title: "Einsatzmöglichkeiten abstimmen",
    text: "Anforderungen, örtliche Gegebenheiten und technische Möglichkeiten werden individuell geprüft.",
  },
  {
    step: "03",
    title: "Kraneinsatz durchführen",
    text: "Nach Abstimmung und Terminvereinbarung erfolgt der Einsatz inklusive Bedienpersonal.",
  },
] as const;

export const craneFaqs: FAQItem[] = [
  {
    id: "kran-arbeiten",
    question: "Welche Arbeiten können mit dem mobilen Kran durchgeführt werden?",
    answer:
      "Mit dem Fassi F40 Ladekran auf dem 3,5-Tonnen-Tandem-Krananhänger unterstützen wir Hebe-, Versetz- und Montagearbeiten. Dazu gehören Garten- und Landschaftsbau, Tief- und Betonbau einschließlich Betonage mittels Betonsilo, Hochbau und Sanierung, Unterstützung für Dachdecker und Zimmerer sowie Baustellenlogistik. Auch das Heben über Mauern, Zäune und Hecken ist möglich, wenn die örtlichen Bedingungen es zulassen. Ob ein Einsatz möglich ist, prüfen wir anhand Ihres Vorhabens.",
  },
  {
    id: "kran-platz",
    question: "Kann der Kran auch bei beengten Platzverhältnissen eingesetzt werden?",
    answer:
      "Durch die kompakte Bauweise des Krananhängers erreichen wir auch private Gärten, innerstädtische Baustellen, Hinterhöfe und schwer zugängliche Grundstücke, an denen große Kranfahrzeuge nur eingeschränkt eingesetzt werden können. Ob Zufahrt, Stellfläche und Abstützung vor Ort ausreichen, klären wir im Einzelfall.",
  },
  {
    id: "kran-reichweite",
    question: "Wie groß ist die Reichweite des Ladekrans?",
    answer:
      "Die Reichweite des Fassi F40 beträgt bis zu ca. 12,50 Meter. Die nutzbare Reichweite hängt von der Auslegerstellung, der Abstützung und den Bedingungen am Einsatzort ab.",
  },
  {
    id: "kran-personal",
    question: "Wird der Kran inklusive Bedienpersonal angeboten?",
    answer:
      "Ja. Der mobile Kranservice wird grundsätzlich inklusive Bedienpersonal angeboten. Es handelt sich nicht um eine Vermietung des Krananhängers ohne Bedienpersonal.",
  },
  {
    id: "kran-strom",
    question: "Kann der Kran ohne externen Stromanschluss betrieben werden?",
    answer:
      "Ja. Für den autarken Betrieb steht ein eigenes Stromaggregat zur Verfügung. Alternativ ist ein stationärer Betrieb über einen 400-V-Stromanschluss möglich.",
  },
  {
    id: "kran-privat",
    question: "Können auch Privatkunden einen Kraneinsatz anfragen?",
    answer:
      "Ja. Der Kranservice richtet sich an Privatkunden, Handwerksbetriebe sowie Gewerbe- und Bauunternehmen, zum Beispiel für Gartenprojekte, Natursteinarbeiten, Zisternen oder andere Hebe- und Montagearbeiten.",
  },
  {
    id: "kran-last",
    question: "Wie viel Gewicht kann der Kran heben?",
    answer:
      "Eine pauschale maximale Traglast nennen wir nicht. Der Fassi F40 liegt in einer Hubmomentklasse von ca. 4 Metertonnen. Die zulässige Last hängt unter anderem von der Ausladung und den konkreten Einsatzbedingungen ab und muss für jedes Vorhaben einzeln geprüft werden. Die Angabe von 3,5 Tonnen bezieht sich auf den Tandem-Krananhänger, nicht auf die Hubkraft.",
  },
  {
    id: "kran-kosten",
    question: "Was kostet ein mobiler Kraneinsatz?",
    answer:
      "Die Kosten richten sich nach Art und Dauer des Einsatzes, der Anfahrt und den örtlichen Bedingungen. Einen Festpreis nennen wir erst nach Prüfung Ihres Vorhabens. Die Anfrage ist unverbindlich.",
  },
  {
    id: "kran-unterlagen",
    question: "Welche Informationen werden für eine Anfrage benötigt?",
    answer:
      "Hilfreich sind eine kurze Beschreibung des Vorhabens, der Einsatzort, der gewünschte Zeitraum sowie – sofern bekannt – ungefähres Gewicht und Abmessungen des Materials. Im Formular sind Name, E-Mail, Telefonnummer, Einsatzort und die Beschreibung des Vorhabens erforderlich. Unternehmen, Zeitraum und Lastangaben sind freiwillig.",
  },
];

export const craneClosing = {
  eyebrow: "Kraneinsatz",
  title: "Sie benötigen Unterstützung bei Ihrem nächsten Bauvorhaben?",
  description:
    "Ob Gartenprojekt, Materialtransport, Montagearbeiten oder individuelle Baustellenlogistik – fragen Sie Ihren mobilen Kraneinsatz unverbindlich an. Gemeinsam prüfen wir die Möglichkeiten für Ihr Vorhaben.",
  primaryLabel: "Jetzt Kraneinsatz anfragen",
  secondaryLabel: "Telefonisch beraten lassen",
} as const;

export const craneHighlight = {
  eyebrow: "Neu in unserem Leistungsangebot",
  title: "Kleine Stellfläche. Große Möglichkeiten.",
  description:
    "Heben, versetzen und montieren mit dem kompakten Fassi-Ladekran – auch dort, wo große Kranfahrzeuge kaum Platz finden. Inklusive Bedienpersonal.",
  points: [
    "Kompakte Bauweise des Fassi F40 Ladekrans",
    "Bis zu ca. 12,50 Meter Reichweite",
    "Präzise Positionierung per Funkfernsteuerung",
    "Bedienpersonal inklusive",
  ],
} as const;
