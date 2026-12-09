import type { Metadata } from "next";
import { CraneServiceView } from "@/components/crane/CraneServiceView";
import { ServiceNewsSection } from "@/components/news/ServiceNewsSection";
import { CTASection } from "@/components/sections/CTASection";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  craneClosing,
  craneFaqs,
  craneInquiryHrefPath,
  craneMeta,
  craneServicePath,
  craneServiceSlug,
} from "@/data/craneService";
import { loadCraneMedia } from "@/lib/loadCraneMedia";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildServiceJsonLd,
  canonicalUrl,
} from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";

export async function generateMetadata(): Promise<Metadata> {
  const media = loadCraneMedia();
  const canonical = canonicalUrl(craneServicePath);

  return {
    title: craneMeta.title,
    description: craneMeta.description,
    alternates: { canonical },
    openGraph: {
      url: canonical,
      title: `${craneMeta.title} | ${siteConfig.name}`,
      description: craneMeta.description,
      ...(media.cover
        ? { images: [{ url: media.cover.src, alt: media.cover.alt }] }
        : {}),
    },
  };
}

export default function MobilerKranservicePage() {
  const media = loadCraneMedia();
  const canonical = canonicalUrl(craneServicePath);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Startseite", href: "/" },
          { name: "Leistungen", href: "/leistungen" },
          { name: "Mobiler Kranservice", href: craneServicePath },
        ])}
      />
      <JsonLd
        data={buildServiceJsonLd({
          name: "Mobiler Kranservice & Baustellenlogistik",
          serviceType: "Mobiler Kranservice",
          description: craneMeta.description,
          url: canonical,
        })}
      />
      <JsonLd data={buildFaqJsonLd(craneFaqs)} />
      <CraneServiceView media={media} />
      <ServiceNewsSection serviceSlug={craneServiceSlug} />
      <CTASection
        eyebrow={craneClosing.eyebrow}
        title={craneClosing.title}
        description={craneClosing.description}
        primaryHref={craneInquiryHrefPath}
        primaryLabel={craneClosing.primaryLabel}
        secondaryLabel={craneClosing.secondaryLabel}
      />
    </>
  );
}
