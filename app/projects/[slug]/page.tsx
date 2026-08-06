import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProjectDetails from "@/components/ProjectDetails";
import ProjectsReturnLink from "@/components/ProjectsReturnLink";
import { projects, getProjectBySlug } from "@/data/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  return { title: `${project.name} \u2014 Case Study`, description: project.summary };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <div className="case-study-theme min-h-screen">
      <div className="mx-auto w-full max-w-content px-5 pt-28 sm:px-8 lg:px-10">
        <ProjectsReturnLink className="group inline-flex items-center gap-2 text-sm text-white/45 transition-colors hover:text-white">
          <span className="transition-transform group-hover:-translate-x-1">{"\u2190"}</span> Selected work
        </ProjectsReturnLink>
      </div>
      <ProjectDetails project={project} />
      <div className="border-t border-white/[0.07] py-16 text-center">
        <p className="text-sm text-white/35">Continue exploring</p>
        <ProjectsReturnLink className="mt-3 inline-block text-2xl font-semibold tracking-tight text-white transition-colors hover:text-accent">
          View all projects {"\u2192"}
        </ProjectsReturnLink>
      </div>
    </div>
  );
}