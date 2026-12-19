import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getProjectBySlug,
  getRelatedProjects,
  projects,
} from "@/data/projects";
import { loadProjectGallery } from "@/lib/loadProjectGallery";
import { ProjectCaseStudy } from "@/components/projects/ProjectCaseStudy";
import { canonicalUrl } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  const canonical = canonicalUrl(project.href);
  const title = project.seoTitle ?? project.title;
  const description = project.seoDescription ?? project.description;
  const socialTitle = project.seoTitle
    ? project.seoTitle
    : `${project.title} | ${siteConfig.name}`;

  return {
    title: project.seoTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      url: canonical,
      title: socialTitle,
      description,
      images: [
        {
          url: project.image.src,
          alt: project.image.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [project.image.src],
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const related = getRelatedProjects(project.slug, 3);

  const gallery = loadProjectGallery(
    project.folder,
    project.title,
    project.coverFile,
    project.image,
    {
      order: project.galleryOrder,
      alts: project.galleryAlts,
    },
  );

  return (
    <ProjectCaseStudy
      project={project}
      gallery={gallery}
      related={related}
    />
  );
}
