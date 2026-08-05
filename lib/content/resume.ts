import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { resumeFrontmatterSchema, type Resume } from "@/lib/schema";

const RESUME_FILE = path.join(process.cwd(), "content", "resume.mdx");

/** The single resume's structured content. The only entry point for it — see docs/adr/0002. */
export function getResume(): Resume {
  const raw = fs.readFileSync(RESUME_FILE, "utf-8");
  const { data, content: body } = matter(raw);

  const result = resumeFrontmatterSchema.safeParse(data);
  if (!result.success) {
    throw new Error(`Invalid front matter in content/resume.mdx: ${result.error.message}`);
  }

  return { ...result.data, body };
}
