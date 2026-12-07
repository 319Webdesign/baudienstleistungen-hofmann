import { services } from "@/data/services";
import { craneServiceSlug } from "@/data/craneService";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";
import { getCraneCover } from "@/lib/loadCraneMedia";

const badges: Record<string, string> = {
  "rohbau-betonarbeiten": "ROHBAU",
  "umbau-sanierung": "UMBAU",
  "erdarbeiten-aussenanlagen": "AUSSEN",
  spezialprojekte: "SPEZIAL",
  [craneServiceSlug]: "KRAN",
};

export function ServiceGrid() {
  const cover = getCraneCover();
  const listed = services.map((service) =>
    service.slug === craneServiceSlug && cover
      ? { ...service, image: cover }
      : service,
  );

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24" id="leistungen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Leistungen"
            title={
              <>
                Leistungen im Überblick.
                <br />
                Ein Ansprechpartner.
              </>
            }
            description="Von Rohbau und Betonarbeiten bis zum mobilen Kranservice – klar strukturiert und persönlich betreut."
          />
        </FadeIn>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {listed.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              badge={badges[service.id]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
