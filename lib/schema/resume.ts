import { z } from "zod";

/**
 * Schema for the resume's front matter (content/resume.mdx). Structured
 * rather than prose so the HTML version at /resume is generated from data
 * and can't silently drift from public/resume.pdf (product-brief.md F5).
 */
const bulletList = z.array(z.string().min(1)).min(1);

export const resumeFrontmatterSchema = z.object({
  name: z.string().min(1),
  location: z.string().min(1),
  phone: z.string().min(1),
  email: z.string().email(),
  githubUrl: z.string().url(),
  linkedinUrl: z.string().url(),
  education: z
    .array(
      z.object({
        school: z.string().min(1),
        location: z.string().min(1),
        degree: z.string().min(1),
        gpa: z.string().optional(),
        dates: z.string().min(1),
      }),
    )
    .min(1),
  skills: z.object({
    languages: z.array(z.string()).min(1),
    technologies: z.array(z.string()).min(1),
    libraries: z.array(z.string()).min(1),
  }),
  experience: z
    .array(
      z.object({
        organization: z.string().min(1),
        location: z.string().min(1),
        role: z.string().min(1),
        dates: z.string().min(1),
        bullets: bulletList,
      }),
    )
    .min(1),
  projects: z
    .array(
      z.object({
        name: z.string().min(1),
        role: z.string().optional(),
        stack: z.array(z.string()).min(1),
        dates: z.string().optional(),
        bullets: bulletList,
      }),
    )
    .min(1),
  leadership: z
    .array(
      z.object({
        organization: z.string().min(1),
        role: z.string().min(1),
        dates: z.string().optional(),
        note: z.string().optional(),
      }),
    )
    .min(1),
});

export type ResumeFrontmatter = z.infer<typeof resumeFrontmatterSchema>;

export type Resume = ResumeFrontmatter & {
  body: string;
};
