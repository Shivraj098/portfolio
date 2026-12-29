import { evaluate } from "@mdx-js/mdx";
import rehypeShiki from "@shikijs/rehype";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import * as runtime from "react/jsx-runtime";
import remarkGfm from "remark-gfm";
import { ArticleList } from "@/components/notebook";
import { CopyPre } from "@/components/copy-pre";
import { headings, toId } from "@/lib/headings";
import { getArticles } from "@/lib/notebook";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getArticles().map(({ slug }) => ({ slug }));
}

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return getArticles().find((article) => article.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await find(params);
  return {
    title: article?.title,
    description: article?.summary,
    alternates: { canonical: `/notebook/${article?.slug}` },
  };
}

export default async function Page({ params }: Props) {
  const article = await find(params);
  if (!article) notFound();
  const { default: Content } = await evaluate(article.content, {
    ...runtime,
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      [
        rehypeShiki,
        { themes: { light: "github-light", dark: "github-dark-default" }, defaultColor: false },
      ],
    ],
  });

  return (
    <article className="shell max-w-3xl py-20">
      <p className="font-mono text-sm text-muted">
        {article.topic}, {article.date}
      </p>
      <h1 className="mt-3 font-display text-5xl">{article.title}</h1>
      <nav aria-label="Contents" className="mt-8">
        <ul className="grid gap-2 text-sm">
          {headings(article.content).map((heading) => (
            <li key={heading}>
              <a className="text-accent" href={`#${toId(heading)}`}>
                {heading}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="prose-notes mt-8">
        <Content
          components={{
            pre: CopyPre,
            h2: ({ children }) => <h2 id={toId(String(children))}>{children}</h2>,
          }}
        />
      </div>
      <aside className="mt-16 border-t border-line pt-10">
        <h2 className="mb-6 text-xl font-medium">More from the notebook</h2>
        <ArticleList articles={getArticles().filter((other) => other.slug !== article.slug)} />
      </aside>
    </article>
  );
}
