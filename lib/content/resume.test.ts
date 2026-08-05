import { describe, expect, it } from "vitest";
import { getResume } from "./resume";

describe("getResume", () => {
  it("parses and validates content/resume.mdx against the schema", () => {
    const resume = getResume();
    expect(resume.name).toBeTruthy();
    expect(resume.email).toContain("@");
    expect(resume.education.length).toBeGreaterThan(0);
    expect(resume.experience.length).toBeGreaterThan(0);
    expect(resume.projects.length).toBeGreaterThan(0);
    expect(resume.leadership.length).toBeGreaterThan(0);
  });

  it("gives every experience and project entry at least one bullet", () => {
    const resume = getResume();
    for (const job of resume.experience) {
      expect(job.bullets.length).toBeGreaterThan(0);
    }
    for (const project of resume.projects) {
      expect(project.bullets.length).toBeGreaterThan(0);
    }
  });
});
