import { describe, expect, it } from "vitest";
import { getAllOtherWork } from "./other-work";

describe("getAllOtherWork", () => {
  it("parses and validates every file in content/other-work against the schema", () => {
    const entries = getAllOtherWork();
    expect(entries.length).toBeGreaterThan(0);
    for (const entry of entries) {
      expect(entry.slug).toBeTruthy();
      expect(entry.name).toBeTruthy();
      expect(entry.oneLiner).toBeTruthy();
    }
  });

  it("sorts by declared order", () => {
    const entries = getAllOtherWork();
    const orders = entries.map((e) => e.order);
    expect(orders).toEqual([...orders].sort((a, b) => a - b));
  });
});
