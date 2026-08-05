import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { aboutFrontmatterSchema, type About } from "@/lib/schema";

const ABOUT_FILE = path.join(process.cwd(), "content", "about.mdx");

/** The single About page's content. The only entry point for it — see docs/adr/0002. */
export function getAbout(): About {
  const raw = fs.readFileSync(ABOUT_FILE, "utf-8");
  const { data, content: body } = matter(raw);

  const result = aboutFrontmatterSchema.safeParse(data);
  if (!result.success) {
    throw new Error(`Invalid front matter in content/about.mdx: ${result.error.message}`);
  }

  return { ...result.data, body };
}
