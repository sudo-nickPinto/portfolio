import { z } from "zod";

/**
 * Schema for the "other work" strip front matter (content/other-work/*.mdx,
 * product-brief.md F7). Two independent status axes: `productStatus`
 * describes the real-world thing (the gym app is genuinely in progress),
 * while `status` describes whether *this site's* write-up is ready —
 * the same field name and gate as lib/schema/project.ts's `status`, so a
 * single grep for `status: "placeholder"` across content/ covers both.
 */
export const otherWorkFrontmatterSchema = z.object({
  slug: z.string().min(1),
  name: z.string().min(1),
  oneLiner: z.string().min(1),
  order: z.number().int().nonnegative(),
  link: z.string().url().optional(),
  screenshotUrl: z.string().optional(),
  productStatus: z.enum(["complete", "in-progress"]).default("complete"),
  status: z.enum(["complete", "placeholder"]).default("complete"),
});

export type OtherWorkFrontmatter = z.infer<typeof otherWorkFrontmatterSchema>;

export type OtherWork = OtherWorkFrontmatter & {
  body: string;
};
