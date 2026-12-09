import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { CraneHighlight } from "@/components/sections/CraneHighlight";
import { TrustSection } from "@/components/sections/TrustSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProjectSection } from "@/components/sections/ProjectSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { AudienceSection } from "@/components/sections/AudienceSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { HomeNewsSection } from "@/components/sections/HomeNewsSection";
import { CTASection } from "@/components/sections/CTASection";
import { siteConfig } from "@/lib/siteConfig";
import { canonicalUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: siteConfig.seo.defaultTitle,
  },
  description: siteConfig.seo.defaultDescription,
  alternates: {
    canonical: canonicalUrl("/"),
  },
  openGraph: {
    url: canonicalUrl("/"),
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServiceGrid />
      <CraneHighlight />
      <TrustSection />
      <AboutSection />
      <ProjectSection />
      <ProcessSection />
      <AudienceSection />
      <FAQSection />
      <HomeNewsSection />
      <CTASection />
    </>
  );
}
