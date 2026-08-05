import { z } from "zod";

/**
 * Schema for the About page's front matter (content/about.mdx).
 * The bio prose itself is the MDX body; front matter carries the
 * structured facts (product-brief.md F4) that get their own layout slots.
 */
export const aboutFrontmatterSchema = z.object({
  location: z.string().min(1),
  timezone: z.string().min(1),
  lookingFor: z.string().min(1),
  githubUsername: z.string().min(1),
  photos: z
    .array(
      z.object({
        src: z.string().min(1),
        alt: z.string().min(1),
      }),
    )
    .default([]),
});

export type AboutFrontmatter = z.infer<typeof aboutFrontmatterSchema>;

export type About = AboutFrontmatter & {
  body: string;
};
