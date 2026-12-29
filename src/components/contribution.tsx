import { CodeExcerpt } from "./code-excerpt";

type Props = {
  title: string;
  problem: string;
  approach: string;
  limit: string;
  excerpt: { path: string; code: string; url: string };
};

export function Contribution({ title, problem, approach, limit, excerpt }: Props) {
  return (
    <section className="mt-16 max-w-3xl">
      <h2 className="font-display text-4xl">{title}</h2>
      {[
        ["The problem", problem],
        ["The approach", approach],
        ["Trade-offs and limits", limit],
      ].map(([heading, body]) => (
        <div key={heading} className="mt-6">
          <h3 className="font-medium">{heading}</h3>
          <p className="mt-2 leading-relaxed text-muted">{body}</p>
        </div>
      ))}
      <div className="mt-6">
        <CodeExcerpt {...excerpt} />
      </div>
    </section>
  );
}
