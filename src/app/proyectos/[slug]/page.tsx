import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { TagBadge } from "@/components/ui/Badge";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ViewTracker } from "@/components/ViewTracker";
import { projects } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return pageMetadata({
    title: project.name,
    description: project.summary,
    path: `/proyectos/${project.slug}`,
    image: project.image,
  });
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  const otherProjects = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <>
      <ViewTracker event="view_project" params={{ project: project.slug }} />
      <Breadcrumb
        items={[{ label: "Inicio", href: "/" }, { label: "Proyectos", href: "/proyectos" }, { label: project.name }]}
      />

      <section className="mx-auto max-w-5xl px-6 py-16 md:py-24">
        <div data-animate className="relative aspect-video overflow-hidden rounded-[var(--radius-lg)]">
          <Image src={project.image} alt={project.name} fill sizes="100vw" className="object-cover" priority />
        </div>

        <div data-animate className="mt-8 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl text-text-heading">{project.name}</h1>
            <p className="mt-1 text-text-muted">
              {project.location}
              {project.duration ? ` · ${project.duration}` : ""}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <TagBadge key={tag}>{tag}</TagBadge>
            ))}
            <TagBadge tone="green">{project.status}</TagBadge>
          </div>
        </div>

        <p data-animate className="mt-6 max-w-3xl text-text-body">
          {project.summary}
        </p>

        {otherProjects.length > 0 && (
          <div className="mt-16">
            <h2 data-animate className="text-2xl text-text-heading">
              Otros proyectos
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {otherProjects.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        )}

        <div data-animate className="mt-16 text-center">
          <Button href="/cotizacion" trackEvent="click_cotizacion">Solicitar cotización para un proyecto similar</Button>
        </div>
      </section>
    </>
  );
}
