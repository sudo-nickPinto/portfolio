import type { Metadata } from "next";
import Link from "next/link";
import { getAllOtherWork, getAllProjects } from "@/lib/content";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Projects",
  description: "Projects Nicholas Pinto has built.",
};

export default function ProjectsPage() {
  const projects = getAllProjects();
  const otherWork = getAllOtherWork();

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-6 py-16">
      <h1 className="text-2xl font-semibold tracking-tight">Projects</h1>

      <ul className="flex flex-col gap-4">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link href={`/projects/${project.slug}`} className="block">
              <Card className="transition-colors hover:bg-muted/50">
                <CardHeader>
                  <div className="flex flex-wrap items-center gap-2">
                    <CardTitle>{project.title}</CardTitle>
                    {project.status === "placeholder" && (
                      <Badge variant="outline">In progress</Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col gap-3">
                  <p className="text-sm text-foreground/70">{project.summary}</p>
                  <ul className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <li key={tech}>
                        <Badge variant="secondary">{tech}</Badge>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </Link>
          </li>
        ))}
      </ul>

      <Separator />

      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold tracking-tight">Other work</h2>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {otherWork.map((entry) => (
            <li key={entry.slug}>
              <Card size="sm">
                <CardHeader>
                  <div className="flex flex-wrap items-center gap-2">
                    <CardTitle>{entry.name}</CardTitle>
                    {entry.productStatus === "in-progress" && (
                      <Badge variant="outline">In progress</Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col gap-2">
                  <p className="text-sm text-foreground/70">{entry.oneLiner}</p>
                  {entry.link ? (
                    <a
                      className="text-sm hover:text-brand"
                      href={entry.link}
                      rel="noreferrer"
                      target="_blank"
                    >
                      View &rarr;
                    </a>
                  ) : (
                    <span className="text-xs text-foreground/70">Link coming soon</span>
                  )}
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
