/**
 * Zentrale Bildquellen – später durch echte Projektfotos ersetzen.
 * Motive: europäische Baustellenoptik (Rohbau, Beton, Erdarbeiten, Fundamente).
 */
export const images = {
  hero: {
    src: "/projekte/Urban/2efb34d2-9f03-4356-a643-1f737fd931caweb.webp",
    alt: "Projekt Urban Groß-Bieberau – Gartenanlage mit Naturstein und Terrasse",
  },
  about: {
    src: "/über-mich.jpeg",
    alt: "Thomas Hofmann – Maurermeister und staatlich geprüfter Bautechniker",
  },
  aboutStart: {
    src: "/übermich-start.jpeg",
    alt: "Thomas Hofmann – Maurermeister und staatlich geprüfter Bautechniker",
  },
  profile: {
    src: "/thomas-hofmann.webp",
    alt: "Thomas Hofmann – Maurermeister und staatlich geprüfter Bautechniker",
  },
  services: {
    rohbau: {
      src: "/projekte/Projekt_Zoga_Bau_Rohbau/IMG_0793web.webp",
      alt: "Rohbau – Kalksandsteinmauerwerk und Fertigteildecken eines Neubaus",
    },
    umbau: {
      src: "/umbau-titel.png",
      alt: "Umbau und Sanierung – Stahlträgereinbau und Kernsanierung im Bestand",
    },
    erdarbeiten: {
      src: "/aussenanlagen.png",
      alt: "Außenanlagen – Steinsitzplatz und Pflasterarbeiten im Garten",
    },
    spezial: {
      src: "/projekte/Projekt_Abel_Lippstadt/IMG_0284web.webp",
      alt: "Sonderprojekt – Mobilfunkfundament mit Betonplatte und Leerrohr",
    },
  },
  projects: {
    fundament: {
      src: "/projekte/Projekt_Abel_Lippstadt/IMG_0284web.webp",
      alt: "Mobilfunkstandort Lippstadt – Betonfundament mit Betonplatte und Leerrohr",
    },
    stahltraeger: {
      src: "/projekte/Projekt_Keisner/IMG_2087web.webp",
      alt: "Projekt Keisner – Umbau und Stahlträgereinbau im Bestand",
    },
    anbau: {
      src: "/projekte/Projekt_Abel_Rüsselsheim/IMG_1695web.webp",
      alt: "Mobilfunkstandort Rüsselsheim – Betonplatte mit Leerrohr und Plattenbelag",
    },
    pflaster: {
      src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1000&q=80",
      alt: "Pflasterarbeiten und Außenanlage",
    },
    lichtmast: {
      src: "/projekte/Projekt_Schräder_Geßner/terrasse.jpeg",
      alt: "Projekt Schräder · Geßner – Lärchenholzterrasse und neu gestalteter Außenbereich",
    },
  },
  details: {
    schalung: {
      src: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=1200&q=80",
      alt: "Schalungsarbeiten",
    },
    bewehrung: {
      src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
      alt: "Bewehrungsarbeiten",
    },
  },
} as const;

export type ImageAsset = { src: string; alt: string };

export type GalleryMedia = ImageAsset & {
  type: "image" | "video";
};
