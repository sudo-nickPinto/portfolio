import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { otherWorkFrontmatterSchema, type OtherWork } from "@/lib/schema";

const OTHER_WORK_DIR = path.join(process.cwd(), "content", "other-work");

function readOtherWork(fileName: string): OtherWork {
  const filePath = path.join(OTHER_WORK_DIR, fileName);
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content: body } = matter(raw);

  const result = otherWorkFrontmatterSchema.safeParse(data);
  if (!result.success) {
    throw new Error(
      `Invalid front matter in content/other-work/${fileName}: ${result.error.message}`,
    );
  }

  return { ...result.data, body };
}

/** All "other work" entries (product-brief.md F7), sorted by declared order. The only entry point for this content — see docs/adr/0002. */
export function getAllOtherWork(): OtherWork[] {
  const files = fs.readdirSync(OTHER_WORK_DIR).filter((f) => f.endsWith(".mdx"));
  return files.map(readOtherWork).sort((a, b) => a.order - b.order);
}
