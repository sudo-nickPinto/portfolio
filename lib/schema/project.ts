import { z } from "zod";

/**
 * Schema for a project's front matter (content/projects/*.mdx).
 * Validated at read time in lib/content/projects.ts — a malformed
 * front matter field fails the build rather than rendering silently.
 */
export const projectFrontmatterSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
  order: z.number().int().nonnegative(),
  stack: z.array(z.string()).min(1),
  repoUrl: z.string().url().optional(),
  demoUrl: z.string().url().optional(),
  featured: z.boolean().default(false),
  /**
   * "placeholder" gates Phase 6 (docs/product-brief.md §3 F3) — the write-up
   * structure exists but real content is blocked on assets not yet ready.
   */
  status: z.enum(["complete", "placeholder"]).default("complete"),
});

export type ProjectFrontmatter = z.infer<typeof projectFrontmatterSchema>;

export type Project = ProjectFrontmatter & {
  body: string;
};
