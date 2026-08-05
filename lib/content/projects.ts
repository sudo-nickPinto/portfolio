import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { projectFrontmatterSchema, type Project } from "@/lib/schema";

const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");

function readProject(fileName: string): Project {
  const filePath = path.join(PROJECTS_DIR, fileName);
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content: body } = matter(raw);

  const result = projectFrontmatterSchema.safeParse(data);
  if (!result.success) {
    throw new Error(
      `Invalid front matter in content/projects/${fileName}: ${result.error.message}`,
    );
  }

  return { ...result.data, body };
}

/** All projects, sorted by their declared display order. The only entry point for project content — see docs/adr/0002. */
export function getAllProjects(): Project[] {
  const files = fs.readdirSync(PROJECTS_DIR).filter((f) => f.endsWith(".mdx"));
  return files.map(readProject).sort((a, b) => a.order - b.order);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getAllProjects().find((project) => project.slug === slug);
}
