import {
  getProjectsByFilter,
  type ProjectFilter,
} from "@/data/projects";
import type { ServiceSlug } from "@/data/services";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";

const serviceProjectFilters: Partial<
  Record<ServiceSlug, Exclude<ProjectFilter, "Alle">>
> = {
  "rohbau-betonarbeiten": "Betonarbeiten",
  "umbau-sanierung": "Umbau & Sanierung",
  "erdarbeiten-aussenanlagen": "Außenanlagen",
  spezialprojekte: "Spezialprojekte",
};

type ServiceProjectsSectionProps = {
  serviceSlug: ServiceSlug;
};

export function ServiceProjectsSection({
  serviceSlug,
}: ServiceProjectsSectionProps) {
  const filter = serviceProjectFilters[serviceSlug];
  if (!filter) return null;

  const relatedProjects = getProjectsByFilter(filter, 3);
  if (relatedProjects.length === 0) return null;

  return (
    <section
      className="bg-white py-16 sm:py-20 lg:py-24"
      aria-labelledby={`projekte-${serviceSlug}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            id={`projekte-${serviceSlug}`}
            eyebrow="Referenzen"
            title="Passende Referenzprojekte"
            description="Ausgewählte Vorhaben aus diesem Leistungsbereich."
          />
        </FadeIn>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {relatedProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
        <FadeIn className="mt-10">
          <Button href="/projekte" variant="outline">
            Alle Projekte ansehen
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}
