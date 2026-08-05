import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllProjects, getProjectBySlug } from "@/lib/content";
import { Badge } from "@/components/ui/badge";

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const isPlaceholder = project.status === "placeholder";

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-6 py-16">
      <Link href="/projects" className="text-sm text-foreground/70 hover:text-brand">
        &larr; All projects
      </Link>

      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-semibold tracking-tight">{project.title}</h1>
        {isPlaceholder && <Badge variant="outline">In progress</Badge>}
      </div>

      <p className="text-foreground/70">{project.summary}</p>

      <ul className="flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <li key={tech}>
            <Badge variant="secondary">{tech}</Badge>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-4 text-sm">
        {project.repoUrl && (
          <a
            className="hover:text-brand"
            href={project.repoUrl}
            rel="noreferrer"
            target="_blank"
          >
            Repository
          </a>
        )}
        {project.demoUrl && (
          <a
            className="hover:text-brand"
            href={project.demoUrl}
            rel="noreferrer"
            target="_blank"
          >
            Demo
          </a>
        )}
      </div>

      <article className="prose prose-neutral dark:prose-invert max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-a:text-brand">
        <MDXRemote source={project.body} />
      </article>
    </div>
  );
}
