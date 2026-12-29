import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const dir = path.join(process.cwd(), "content/notebook");

export function getArticles() {
  return readdirSync(dir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const { data, content } = matter(readFileSync(path.join(dir, file), "utf8"));
      return {
        slug: file.replace(/\.mdx$/, ""),
        title: String(data.title),
        summary: String(data.summary),
        date: String(data.date),
        topic: String(data.topic),
        featured: data.featured === true,
        published: data.status === "published",
        content,
      };
    })
    .filter((article) => article.published)
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}
