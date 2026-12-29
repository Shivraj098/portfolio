import { describe, expect, it } from "vitest";
import { navLinks, site } from "./site";

describe("site config", () => {
  it("publishes no phone number", () => {
    expect(JSON.stringify(site)).not.toMatch(/\+91|\d{10}/);
  });

  it("keeps the approved navigation order", () => {
    expect(navLinks.map((link) => link.label)).toEqual([
      "Work",
      "Engineering Notebook",
      "About",
      "Resume",
      "Contact",
    ]);
  });
});
