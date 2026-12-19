import type { Metadata } from "next";
import { CraneServiceView } from "@/components/crane/CraneServiceView";
import { ServiceNewsSection } from "@/components/news/ServiceNewsSection";
import { CTASection } from "@/components/sections/CTASection";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";
import { getProjectBySlug } from "@/data/projects";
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

function CraneReferenceProject() {
  const project = getProjectBySlug("rueckbau-mobilfunkstandort");
  if (!project) return null;

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24" aria-labelledby="kran-referenzprojekt">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            id="kran-referenzprojekt"
            eyebrow="Referenzprojekt"
            title="Rückbau mit schwerer Krantechnik"
            description="Beim Rückbau eines Mobilfunkstandortes im Wald wurde ein großer Lkw-Ladekran eingesetzt. Das Fahrzeug gehört nicht zum Fuhrpark von Baudienstleistungen Hofmann. Die Arbeiten zeigen, wie Baustellenlogistik und Krankoordination bei beengten Platzverhältnissen zusammenkommen."
          />
        </FadeIn>
        <div className="mt-12 max-w-md">
          <ProjectCard project={project} />
        </div>
      </div>
    </section>
  );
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
      <CraneReferenceProject />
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
