import { getAllProjects } from "@/lib/content";

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-6 py-16">
      <h1 className="text-2xl font-semibold tracking-tight">Projects</h1>
      <ul className="flex flex-col gap-4">
        {projects.map((project) => (
          <li key={project.slug} className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
            <h2 className="font-medium">{project.title}</h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">{project.summary}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
