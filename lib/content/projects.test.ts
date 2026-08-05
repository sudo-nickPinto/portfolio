import { describe, expect, it } from "vitest";
import { getAllProjects, getProjectBySlug } from "./projects";

describe("getAllProjects", () => {
  it("parses and validates every file in content/projects against the schema", () => {
    const projects = getAllProjects();
    expect(projects.length).toBeGreaterThan(0);
    for (const project of projects) {
      expect(project.slug).toBeTruthy();
      expect(project.title).toBeTruthy();
      expect(["complete", "placeholder"]).toContain(project.status);
    }
  });

  it("sorts by declared order", () => {
    const projects = getAllProjects();
    const orders = projects.map((p) => p.order);
    expect(orders).toEqual([...orders].sort((a, b) => a - b));
  });
});

describe("getProjectBySlug", () => {
  it("returns the matching project", () => {
    const [first] = getAllProjects();
    expect(getProjectBySlug(first.slug)?.title).toBe(first.title);
  });

  it("returns undefined for an unknown slug", () => {
    expect(getProjectBySlug("does-not-exist")).toBeUndefined();
  });
});
