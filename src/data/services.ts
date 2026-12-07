import type { LucideIcon } from "lucide-react";
import {
  Building2,
  DraftingCompass,
  Hammer,
  Shovel,
  Truck,
} from "lucide-react";
import { images } from "./images";
import { craneServicePath, craneServiceSlug } from "./craneService";

export type ServiceSlug =
  | "rohbau-betonarbeiten"
  | "umbau-sanierung"
  | "erdarbeiten-aussenanlagen"
  | "spezialprojekte"
  | typeof craneServiceSlug;

export type ServiceImage = { src: string; alt: string };

export type Service = {
  id: ServiceSlug;
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  description: string;
  longDescription: string;
  items: string[];
  icon: LucideIcon;
  /** null, solange kein eigenes Einsatzfoto vorliegt */
  image: ServiceImage | null;
  href: string;
};

export const services: Service[] = [
  {
    id: "rohbau-betonarbeiten",
    slug: "rohbau-betonarbeiten",
    title: "Rohbau & Betonarbeiten",
    shortTitle: "Rohbau & Beton",
    description:
      "Solide Grundlagen für langlebige Bauwerke – von klassischen Mauerarbeiten bis zu individuellen Beton- und Fundamentlösungen.",
    longDescription:
      "Rohbau und Betonarbeiten bilden das tragende Gerüst jedes Bauwerks. Baudienstleistungen Hofmann übernimmt Mauerarbeiten, Fundamentierung, Schalung, Bewehrung und Betonage – fachgerecht geplant und sauber ausgeführt. Ob Neubau, Anbau, Keller oder Stützwand: Die Ausführung orientiert sich an den technischen Anforderungen und den Gegebenheiten vor Ort.",
    items: [
      "Rohbauarbeiten",
      "Mauerarbeiten",
      "Bodenplatten",
      "Streifen- und Punktfundamente",
      "Schalungsarbeiten",
      "Bewehrungsarbeiten",
      "Betonage",
      "Keller und Anbauten",
      "Stützwände",
      "Garagen und Nebengebäude",
    ],
    icon: Building2,
    image: images.services.rohbau,
    href: "/leistungen/rohbau-betonarbeiten",
  },
  {
    id: "umbau-sanierung",
    slug: "umbau-sanierung",
    title: "Umbau & Sanierung",
    shortTitle: "Umbau & Sanierung",
    description:
      "Bestehende Gebäude neu denken, Räume verändern und tragfähige Lösungen fachgerecht umsetzen.",
    longDescription:
      "Umbauten und Sanierungen erfordern Erfahrung im Bestand und ein klares Verständnis für tragende Konstruktionen. Von Wanddurchbrüchen und Stahlträgereinbauten bis zu Unterfangungen und Kernsanierungen: Die Arbeiten werden sorgfältig vorbereitet und in Abstimmung mit vorhandenen Planungsunterlagen bzw. Statikern umgesetzt.",
    items: [
      "Wanddurchbrüche",
      "Stahlträgereinbau",
      "Abbrucharbeiten",
      "Unterfangungen",
      "Deckenöffnungen",
      "tragende Konstruktionen",
      "Sanierungsarbeiten",
      "Kernsanierung",
      "Zusammenarbeit mit Statikern",
    ],
    icon: Hammer,
    image: images.services.umbau,
    href: "/leistungen/umbau-sanierung",
  },
  {
    id: "erdarbeiten-aussenanlagen",
    slug: "erdarbeiten-aussenanlagen",
    title: "Erdarbeiten & Außenanlagen",
    shortTitle: "Erdarbeiten & Außen",
    description:
      "Vom ersten Aushub bis zur fertig gestalteten Außenfläche – funktional, sauber und passend zum Grundstück.",
    longDescription:
      "Erdarbeiten und Außenanlagen schaffen die Voraussetzung für stabile Bauwerke und nutzbare Flächen. Dazu gehören Aushub, Geländemodellierung, Unterbau, Entwässerung sowie Pflasterarbeiten für Einfahrten, Terrassen und Wege – abgestimmt auf Nutzung und Grundstück.",
    items: [
      "Baggerarbeiten",
      "Erdarbeiten",
      "Aushub",
      "Geländemodellierung",
      "Pflasterarbeiten",
      "Einfahrten",
      "Terrassen",
      "Wege",
      "Entwässerung",
      "Zaun- und Außenanlagen",
    ],
    icon: Shovel,
    image: images.services.erdarbeiten,
    href: "/leistungen/erdarbeiten-aussenanlagen",
  },
  {
    id: "spezialprojekte",
    slug: "spezialprojekte",
    title: "Spezial- & Sonderprojekte",
    shortTitle: "Spezialprojekte",
    description:
      "Individuelle Bauaufgaben, die technisches Verständnis, Erfahrung und flexible Lösungen erfordern.",
    longDescription:
      "Sonderprojekte verlangen individuelle Fundament- und Konstruktionslösungen – von Mobilfunkfundamenten und technischen Anlagenfundamenten bis zu maßgeschneiderten Betonbauteilen. Baudienstleistungen Hofmann verbindet handwerkliche Ausführung mit bautechnischem Verständnis und koordinierter Umsetzung nach Planung.",
    items: [
      "Mobilfunkfundamente",
      "Sonderfundamente",
      "Lichtmastfundamente",
      "Maschinenfundamente",
      "Hebebühnenfundamente",
      "Stahlkonstruktionen",
      "individuelle Betonbauteile",
      "technische Beratung",
      "Baukoordination",
      "Sonderlösungen nach Planung",
    ],
    icon: DraftingCompass,
    image: images.services.spezial,
    href: "/leistungen/spezialprojekte",
  },
  {
    id: craneServiceSlug,
    slug: craneServiceSlug,
    title: "Mobiler Kranservice & Baustellenlogistik",
    shortTitle: "Kranservice",
    description:
      "Heben, versetzen und montieren mit dem kompakten Fassi-Ladekran – auch bei beengten Platzverhältnissen und grundsätzlich inklusive Bedienpersonal.",
    longDescription:
      "Mit unserem mobilen Fassi-Ladekran bieten wir Hebe-, Versetz- und Montagearbeiten inklusive Bedienpersonal. Die kompakte Bauweise des Krananhängers erreicht Einsatzorte, an denen große Kranfahrzeuge nur eingeschränkt Platz finden – vom privaten Garten über Hinterhöfe bis zu innerstädtischen Baustellen. Zum Leistungsumfang gehören Garten- und Landschaftsbau, Tief- und Betonbau, Hochbau und Sanierung, Unterstützung für Dachdecker und Zimmerer sowie Baustellenlogistik. Reichweite bis ca. 12,50 Meter, Funkfernsteuerung und wahlweise autarker Betrieb. Zulässige Lasten hängen von Ausladung und Einsatzbedingungen ab und werden vorab geprüft.",
    items: [
      "Garten- und Landschaftsbau",
      "Tiefbau und Betonbau",
      "Hochbau und Sanierung",
      "Dachdecker und Zimmerer",
      "Baustellenlogistik",
      "Individuelle Kraneinsätze",
      "Funkfernsteuerung",
      "Grundsätzlich inklusive Bedienpersonal",
    ],
    icon: Truck,
    image: null,
    href: craneServicePath,
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
