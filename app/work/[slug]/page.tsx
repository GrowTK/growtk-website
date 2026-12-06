import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectSlides } from "@/components/sections/projects/project-slides";
import { projectsShowcase } from "@/content/projects";

// Every project has a live page, hidden ones too (umr, dentavanta): hidden only keeps
// them off the homepage, case studies and service pages, so they work by direct link.
const allProjects = projectsShowcase.items;

export function generateStaticParams() {
  return allProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = allProjects.find((p) => p.slug === slug);
  if (!project) return {};
  return { title: project.name, description: project.tagline };
}

/**
 * Full-screen case-study deck. Projects with their own deck (see DECKS in
 * project-slides.tsx) get live product slides; the rest get cover + overview.
 */
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = allProjects.find((p) => p.slug === slug);
  if (!project) notFound();

  return <ProjectSlides project={project} />;
}
