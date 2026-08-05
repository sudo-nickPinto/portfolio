import Link from "next/link";
import { getAllProjects } from "@/lib/content";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  const projects = getAllProjects();

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-12 px-6 py-16">
      <section className="flex flex-col items-center gap-4 text-center">
        <h1 className="text-3xl font-semibold tracking-tight">Nicholas Pinto</h1>
        <p className="max-w-md text-foreground/70">
          Software engineer building things that ship and get used — an iOS platform in
          production for 130+ EMS personnel, a large-scale network analysis of YouTube&apos;s
          recommendation system, and this site.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/resume"
            className="rounded-md bg-brand px-4 py-2 text-sm font-medium text-brand-foreground hover:opacity-90"
          >
            Resume
          </Link>
          <a
            href="mailto:scout.pinto@gmail.com"
            className="rounded-md border border-foreground/20 px-4 py-2 text-sm font-medium hover:bg-muted"
          >
            Contact
          </a>
        </div>
      </section>

      <section className="flex flex-col gap-4">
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
                  <CardContent>
                    <p className="text-sm text-foreground/70">{project.summary}</p>
                  </CardContent>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/projects" className="self-center text-sm hover:text-brand">
          All projects &rarr;
        </Link>
      </section>
    </div>
  );
}
