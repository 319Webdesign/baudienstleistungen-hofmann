import { siteConfig } from "@/lib/siteConfig";
import type { FAQItem } from "@/data/faqs";

/** Absolute Canonical-/OG-URL auf der Produktionsdomain. */
export function canonicalUrl(path: string = "/"): string {
  const normalized =
    !path || path === "/"
      ? "/"
      : path.startsWith("/")
        ? path
        : `/${path}`;
  return new URL(normalized, `${siteConfig.url}/`).href;
}

export const defaultOgImage = {
  url: "/mauer.webp",
  width: 1920,
  height: 1080,
  alt: "Mauerarbeiten und Rohbau auf der Baustelle",
} as const;

export function buildLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ConstructionBusiness"],
    "@id": `${siteConfig.url}/#business`,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.contact.phoneHref.replace("tel:", ""),
    email: siteConfig.contact.email,
    vatID: siteConfig.vatId,
    taxID: siteConfig.taxId,
    image: `${siteConfig.url}${defaultOgImage.url}`,
    founder: {
      "@type": "Person",
      name: siteConfig.owner,
      jobTitle: "Maurermeister & staatlich geprüfter Bautechniker",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.address.street,
      postalCode: siteConfig.contact.address.zip,
      addressLocality: siteConfig.contact.address.city,
      addressRegion: siteConfig.contact.address.region,
      addressCountry: "DE",
    },
    areaServed: [
      {
        "@type": "City",
        name: siteConfig.seo.location.city,
      },
      {
        "@type": "AdministrativeArea",
        name: siteConfig.seo.location.district,
      },
    ],
    openingHours: siteConfig.hours.weekdays,
  };
}

export function buildServiceJsonLd(service: {
  name: string;
  description: string;
  url: string;
  serviceType?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.serviceType ?? service.name,
    description: service.description,
    url: service.url,
    provider: {
      "@id": `${siteConfig.url}/#business`,
    },
    areaServed: [
      {
        "@type": "City",
        name: siteConfig.seo.location.city,
        containedInPlace: {
          "@type": "AdministrativeArea",
          name: siteConfig.seo.location.district,
        },
      },
    ],
  };
}

export function buildFaqJsonLd(items: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; href: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.href}`,
    })),
  };
}
