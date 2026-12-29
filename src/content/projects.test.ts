import { describe, expect, it } from "vitest";
import excerpts from "./excerpts.json";
import { flagships } from "./projects";

describe("case study content", () => {
  it("lists the approved flagships in order", () => {
    expect(flagships.map((project) => project.slug)).toEqual([
      "realtime-canvas",
      "authstack",
      "inferrio",
    ]);
  });

  it("links every excerpt to a commit-pinned source range", () => {
    for (const { slug } of flagships) {
      expect(excerpts[slug].url).toMatch(/\/blob\/[0-9a-f]{40}\/.+#L\d+-L\d+$/);
    }
  });
});
