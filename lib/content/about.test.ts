import { describe, expect, it } from "vitest";
import { getAbout } from "./about";

describe("getAbout", () => {
  it("parses and validates content/about.mdx against the schema", () => {
    const about = getAbout();
    expect(about.location).toBeTruthy();
    expect(about.timezone).toBeTruthy();
    expect(about.lookingFor).toBeTruthy();
    expect(about.githubUsername).toBeTruthy();
    expect(about.body.length).toBeGreaterThan(0);
  });
});
