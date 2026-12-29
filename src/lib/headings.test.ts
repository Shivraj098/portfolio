import { describe, expect, it } from "vitest";
import { headings, toId } from "./headings";

describe("article headings", () => {
  it("skips headings inside code blocks", () => {
    expect(headings("## One\n```md\n## Not this\n```\n## Two words")).toEqual(["One", "Two words"]);
  });

  it("makes link-safe ids", () => {
    expect(toId("What neither gives you")).toBe("what-neither-gives-you");
  });
});
