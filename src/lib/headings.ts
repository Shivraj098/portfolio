export const toId = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const headings = (markdown: string) =>
  [...markdown.replace(/```[\s\S]*?```/g, "").matchAll(/^## (.+)$/gm)].map((match) =>
    match[1].trim(),
  );
