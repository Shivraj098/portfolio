import type { Metadata } from "next";
import { ArticleList, Exploring } from "@/components/notebook";
import { getArticles } from "@/lib/notebook";

export const metadata: Metadata = {
  title: "Engineering Notebook",
  alternates: { canonical: "/notebook" },
};

export default function Page() {
  const articles = getArticles();
  const topics = [...new Set(articles.map((article) => article.topic))];

  return (
    <div className="shell py-20">
      <h1 className="font-display text-5xl">Engineering Notebook</h1>
      {topics.map((topic) => (
        <section key={topic} className="mt-12">
          <h2 className="mb-6 text-xl font-medium">{topic}</h2>
          <ArticleList articles={articles.filter((article) => article.topic === topic)} />
        </section>
      ))}
      <Exploring heading="h2" />
    </div>
  );
}
