import Link from "next/link";
import { exploring } from "@/content/exploring";
import type { getArticles } from "@/lib/notebook";

export function ArticleList({ articles }: { articles: ReturnType<typeof getArticles> }) {
  return (
    <ul className="grid gap-8 md:grid-cols-3">
      {articles.map((article) => (
        <li key={article.slug}>
          <p className="font-mono text-sm text-muted">{article.topic}</p>
          <Link
            href={`/notebook/${article.slug}`}
            className="mt-2 block font-display text-2xl hover:text-accent"
          >
            {article.title}
          </Link>
          <p className="mt-2 text-muted">{article.summary}</p>
        </li>
      ))}
    </ul>
  );
}

export function Exploring({ heading: Heading = "h3" }: { heading?: "h2" | "h3" }) {
  return (
    <div className="mt-12">
      <Heading className="font-medium">Currently exploring</Heading>
      <ul className="mt-3 grid gap-3">
        {exploring.map((item) => (
          <li key={item.title} className="border-l-2 border-accent pl-4">
            {item.title}
            <span className="block text-muted">{item.note}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
