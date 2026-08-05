import type { Metadata } from "next";
import { getResume } from "@/lib/content";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Resume",
  description: "Nicholas Pinto's resume.",
};

export default function ResumePage() {
  const resume = getResume();

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-6 py-16">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{resume.name}</h1>
          <p className="text-sm text-foreground/70">
            {resume.location} &middot; {resume.phone} &middot;{" "}
            <a className="hover:text-brand" href={`mailto:${resume.email}`}>
              {resume.email}
            </a>
          </p>
          <p className="text-sm text-foreground/70">
            <a
              className="hover:text-brand"
              href={resume.githubUrl}
              rel="noreferrer"
              target="_blank"
            >
              GitHub
            </a>{" "}
            &middot;{" "}
            <a
              className="hover:text-brand"
              href={resume.linkedinUrl}
              rel="noreferrer"
              target="_blank"
            >
              LinkedIn
            </a>
          </p>
        </div>
        <a
          href="/resume.pdf"
          download
          className="shrink-0 rounded-md bg-brand px-4 py-2 text-sm font-medium text-brand-foreground hover:opacity-90"
        >
          Download PDF
        </a>
      </div>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold tracking-wide text-foreground/60 uppercase">
          Education
        </h2>
        {resume.education.map((edu) => (
          <div key={edu.school} className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="font-medium">
                {edu.school} <span className="font-normal text-foreground/70">— {edu.location}</span>
              </p>
              <p className="text-sm text-foreground/70">
                {edu.degree}
                {edu.gpa ? ` — GPA: ${edu.gpa}` : ""}
              </p>
            </div>
            <p className="text-sm text-foreground/70">{edu.dates}</p>
          </div>
        ))}
      </section>

      <Separator />

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold tracking-wide text-foreground/60 uppercase">
          Technical skills
        </h2>
        <div className="flex flex-col gap-2 text-sm">
          <p>
            <span className="font-medium">Languages:</span> {resume.skills.languages.join(", ")}
          </p>
          <p>
            <span className="font-medium">Technologies:</span>{" "}
            {resume.skills.technologies.join(", ")}
          </p>
          <p>
            <span className="font-medium">Libraries:</span> {resume.skills.libraries.join(", ")}
          </p>
        </div>
      </section>

      <Separator />

      <section className="flex flex-col gap-4">
        <h2 className="text-sm font-semibold tracking-wide text-foreground/60 uppercase">
          Professional experience
        </h2>
        {resume.experience.map((job) => (
          <div key={job.organization} className="flex flex-col gap-1">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-medium">
                {job.organization} <span className="font-normal text-foreground/70">— {job.location}</span>
              </p>
              <p className="text-sm text-foreground/70">{job.dates}</p>
            </div>
            <p className="text-sm italic text-foreground/70">{job.role}</p>
            <ul className="list-disc pl-5 text-sm text-foreground/80">
              {job.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <Separator />

      <section className="flex flex-col gap-4">
        <h2 className="text-sm font-semibold tracking-wide text-foreground/60 uppercase">
          Projects
        </h2>
        {resume.projects.map((project) => (
          <div key={project.name} className="flex flex-col gap-1">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-medium">{project.name}</p>
              {project.dates && <p className="text-sm text-foreground/70">{project.dates}</p>}
            </div>
            {project.role && <p className="text-sm italic text-foreground/70">{project.role}</p>}
            <ul className="flex flex-wrap gap-2 py-1">
              {project.stack.map((tech) => (
                <li key={tech}>
                  <Badge variant="secondary">{tech}</Badge>
                </li>
              ))}
            </ul>
            <ul className="list-disc pl-5 text-sm text-foreground/80">
              {project.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <Separator />

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold tracking-wide text-foreground/60 uppercase">
          Leadership &amp; awards
        </h2>
        {resume.leadership.map((entry) => (
          <div key={entry.organization} className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
            <p>
              <span className="font-medium">{entry.role}</span>, {entry.organization}
              {entry.note ? ` — ${entry.note}` : ""}
            </p>
            {entry.dates && <p className="text-foreground/70">{entry.dates}</p>}
          </div>
        ))}
      </section>
    </div>
  );
}
