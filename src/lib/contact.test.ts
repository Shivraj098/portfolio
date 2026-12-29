import { describe, expect, it } from "vitest";
import { contactSchema } from "./contact";

const valid = {
  name: "A",
  email: "a@example.com",
  subject: "Hi",
  message: "A long enough message",
};

describe("contact validation", () => {
  it("strips line breaks from header fields", () => {
    expect(contactSchema.parse({ ...valid, subject: "Hi\r\nBcc: x" }).subject).toBe("Hi Bcc: x");
  });

  it("rejects a bad address", () => {
    expect(contactSchema.safeParse({ ...valid, email: "nope" }).success).toBe(false);
  });
});
