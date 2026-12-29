import { describe, expect, it } from "vitest";
import { getArticles } from "./notebook";

describe("notebook content", () => {
  it("has complete metadata on every published article", () => {
    const articles = getArticles();
    expect(articles.length).toBeGreaterThan(0);
    for (const { title, summary, topic, date } of articles) {
      expect([title, summary, topic]).not.toContain("undefined");
      expect(date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });
});
